-- Testes de isolamento multiusuário do CRM.
-- Todo o conteúdo é transacional e termina em ROLLBACK: nenhum dado persiste.

BEGIN;

SELECT plan(13);

-- Confirma que a tabela está protegida e não expõe SELECT para anon.
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.crm_atividades'::regclass),
  'RLS está habilitado em crm_atividades'
);

SELECT ok(
  NOT has_table_privilege('anon', 'public.crm_atividades', 'SELECT'),
  'anon não possui privilégio SELECT em crm_atividades'
);

-- Usuários fictícios. O trigger existente cria os respectivos profiles.
INSERT INTO auth.users (
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
VALUES
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'authenticated',
    'authenticated',
    'crm-ci-a@example.invalid',
    '',
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"CRM CI A"}'::jsonb,
    now(),
    now()
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'authenticated',
    'authenticated',
    'crm-ci-b@example.invalid',
    '',
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"CRM CI B"}'::jsonb,
    now(),
    now()
  );

INSERT INTO public.clientes (id, user_id, nome)
VALUES
  (
    'aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Cliente de teste A'
  ),
  (
    'bbbbbbbb-2222-4222-8222-bbbbbbbbbbbb',
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'Cliente de teste B'
  );

INSERT INTO public.crm_atividades (id, user_id, cliente_id, titulo, tipo)
VALUES
  (
    'aaaaaaaa-3333-4333-8333-aaaaaaaaaaaa',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa',
    'Atividade A',
    'tarefa'
  ),
  (
    'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb',
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    'bbbbbbbb-2222-4222-8222-bbbbbbbbbbbb',
    'Atividade B',
    'tarefa'
  );

-- Simula uma sessão autenticada do usuário A.
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claim.sub',
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  true
);

SELECT is(
  (SELECT count(*)::integer FROM public.crm_atividades),
  1,
  'usuário A consulta somente sua atividade'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb'),
  0,
  'usuário A não consulta a atividade do usuário B'
);

INSERT INTO public.crm_atividades (user_id, cliente_id, titulo, tipo)
VALUES (
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  'aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa',
  'Nova atividade A',
  'nota'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE user_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),
  2,
  'usuário A consegue criar atividade para seu próprio cliente'
);

SELECT throws_ok(
  $$
    INSERT INTO public.crm_atividades (user_id, cliente_id, titulo, tipo)
    VALUES (
      'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
      'bbbbbbbb-2222-4222-8222-bbbbbbbbbbbb',
      'Tentativa indevida',
      'tarefa'
    )
  $$,
  '42501',
  NULL,
  'usuário A não cria atividade vinculada a cliente do usuário B'
);

UPDATE public.crm_atividades
SET titulo = 'Atividade A atualizada'
WHERE id = 'aaaaaaaa-3333-4333-8333-aaaaaaaaaaaa';

SELECT is(
  (SELECT titulo
   FROM public.crm_atividades
   WHERE id = 'aaaaaaaa-3333-4333-8333-aaaaaaaaaaaa'),
  'Atividade A atualizada',
  'usuário A consegue atualizar sua própria atividade'
);

SELECT throws_ok(
  $$
    UPDATE public.crm_atividades
    SET cliente_id = 'bbbbbbbb-2222-4222-8222-bbbbbbbbbbbb'
    WHERE id = 'aaaaaaaa-3333-4333-8333-aaaaaaaaaaaa'
  $$,
  '42501',
  NULL,
  'usuário A não transfere sua atividade para cliente do usuário B'
);

-- Tentativas contra a atividade de B devem afetar zero linhas.
UPDATE public.crm_atividades
SET titulo = 'Alteração indevida'
WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb';

DELETE FROM public.crm_atividades
WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb';

RESET ROLE;

SELECT is(
  (SELECT titulo
   FROM public.crm_atividades
   WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb'),
  'Atividade B',
  'usuário A não consegue alterar atividade do usuário B'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb'),
  1,
  'usuário A não consegue excluir atividade do usuário B'
);

-- Confirma que B consegue consultar sua própria atividade.
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claim.sub',
  'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
  true
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb'),
  1,
  'usuário B consulta sua própria atividade'
);

RESET ROLE;

-- A exclusão do cliente deve remover somente suas atividades (ON DELETE CASCADE).
DELETE FROM public.clientes
WHERE id = 'aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa';

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE cliente_id = 'aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa'),
  0,
  'excluir o cliente A remove suas atividades vinculadas'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.crm_atividades
   WHERE id = 'bbbbbbbb-4444-4444-8444-bbbbbbbbbbbb'),
  1,
  'excluir o cliente A preserva a atividade do usuário B'
);

SELECT * FROM finish();

ROLLBACK;
