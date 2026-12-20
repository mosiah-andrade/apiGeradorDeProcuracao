BEGIN;

-- 1. Criar dois usuÃ¡rios fictÃ­cios.
INSERT INTO auth.users (
    id, aud, role, email, encrypted_password,
    email_confirmed_at, raw_app_meta_data,
    raw_user_meta_data, created_at, updated_at
)
VALUES
(
    'a1000000-0000-4000-8000-000000000001',
    'authenticated', 'authenticated',
    'rls-user-a@example.test', '',
    now(), '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"RLS User A"}'::jsonb, now(), now()
),
(
    'b1000000-0000-4000-8000-000000000002',
    'authenticated', 'authenticated',
    'rls-user-b@example.test', '',
    now(), '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"RLS User B"}'::jsonb, now(), now()
);

-- O trigger on_auth_user_created deve criar os perfis.
-- 2. Criar um cliente para cada usuÃ¡rio.
INSERT INTO public.clientes (id, user_id, nome)
VALUES
(
    'a2000000-0000-4000-8000-000000000001',
    'a1000000-0000-4000-8000-000000000001',
    'Cliente de teste A'
),
(
    'b2000000-0000-4000-8000-000000000002',
    'b1000000-0000-4000-8000-000000000002',
    'Cliente de teste B'
);

-- 3. Criar uma atividade para cada usuÃ¡rio.
INSERT INTO public.crm_atividades (
    id, user_id, cliente_id, titulo
)
VALUES
(
    'a3000000-0000-4000-8000-000000000001',
    'a1000000-0000-4000-8000-000000000001',
    'a2000000-0000-4000-8000-000000000001',
    'Atividade A'
),
(
    'b3000000-0000-4000-8000-000000000002',
    'b1000000-0000-4000-8000-000000000002',
    'b2000000-0000-4000-8000-000000000002',
    'Atividade B'
);

-- 4. Simular usuÃ¡rio autenticado.
SET LOCAL ROLE authenticated;

DO $$
DECLARE
    qtd integer;
    negado boolean;
BEGIN
    -- USUÃRIO A
    PERFORM set_config(
        'request.jwt.claim.sub',
        'a1000000-0000-4000-8000-000000000001',
        true
    );

    PERFORM set_config(
        'request.jwt.claims',
        '{"sub":"a1000000-0000-4000-8000-000000000001","role":"authenticated"}',
        true
    );

    -- A vÃª sua atividade, mas nÃ£o a de B.
    SELECT count(*) INTO qtd
    FROM public.crm_atividades;

    IF qtd <> 1 THEN
        RAISE EXCEPTION 'FALHA: usuÃ¡rio A deveria visualizar somente uma atividade. Encontradas: %', qtd;
    END IF;

    -- A vÃª somente seu cliente.
    SELECT count(*) INTO qtd
    FROM public.clientes;

    IF qtd <> 1 THEN
        RAISE EXCEPTION 'FALHA: usuÃ¡rio A deveria visualizar somente seu cliente. Encontrados: %', qtd;
    END IF;

    -- A consegue atualizar sua atividade.
    UPDATE public.crm_atividades
    SET titulo = 'Atividade A atualizada'
    WHERE id = 'a3000000-0000-4000-8000-000000000001';

    GET DIAGNOSTICS qtd = ROW_COUNT;

    IF qtd <> 1 THEN
        RAISE EXCEPTION 'FALHA: usuÃ¡rio A nÃ£o conseguiu atualizar sua atividade.';
    END IF;

    -- A nÃ£o consegue atualizar a atividade de B.
    UPDATE public.crm_atividades
    SET titulo = 'Tentativa indevida'
    WHERE id = 'b3000000-0000-4000-8000-000000000002';

    GET DIAGNOSTICS qtd = ROW_COUNT;

    IF qtd <> 0 THEN
        RAISE EXCEPTION 'FALHA CRÃTICA: usuÃ¡rio A alterou atividade de B.';
    END IF;

    -- A nÃ£o pode criar atividade para o cliente de B.
    negado := false;

    BEGIN
        INSERT INTO public.crm_atividades (
            user_id, cliente_id, titulo
        )
        VALUES (
            auth.uid(),
            'b2000000-0000-4000-8000-000000000002',
            'Tentativa de associaÃ§Ã£o indevida'
        );
    EXCEPTION
        WHEN insufficient_privilege THEN
            negado := true;
    END;

    IF NOT negado THEN
        RAISE EXCEPTION 'FALHA CRÃTICA: A conseguiu associar atividade ao cliente de B.';
    END IF;

    -- A nÃ£o pode transferir sua atividade para o cliente de B.
    negado := false;

    BEGIN
        UPDATE public.crm_atividades
        SET cliente_id = 'b2000000-0000-4000-8000-000000000002'
        WHERE id = 'a3000000-0000-4000-8000-000000000001';
    EXCEPTION
        WHEN insufficient_privilege THEN
            negado := true;
    END;

    IF NOT negado THEN
        RAISE EXCEPTION 'FALHA CRÃTICA: A conseguiu transferir atividade para cliente de B.';
    END IF;

    -- USUÃRIO B
    PERFORM set_config(
        'request.jwt.claim.sub',
        'b1000000-0000-4000-8000-000000000002',
        true
    );

    PERFORM set_config(
        'request.jwt.claims',
        '{"sub":"b1000000-0000-4000-8000-000000000002","role":"authenticated"}',
        true
    );

    -- B vÃª somente sua prÃ³pria atividade.
    SELECT count(*) INTO qtd
    FROM public.crm_atividades;

    IF qtd <> 1 THEN
        RAISE EXCEPTION 'FALHA: usuÃ¡rio B deveria visualizar somente uma atividade. Encontradas: %', qtd;
    END IF;

    -- B vÃª somente seu cliente.
    SELECT count(*) INTO qtd
    FROM public.clientes;

    IF qtd <> 1 THEN
        RAISE EXCEPTION 'FALHA: usuÃ¡rio B deveria visualizar somente seu cliente. Encontrados: %', qtd;
    END IF;

    RAISE NOTICE 'PASSOU: todos os testes de isolamento RLS.';
END
$$;

-- Se todas as verificaÃ§Ãµes passaram, a transaÃ§Ã£o ainda serÃ¡ revertida.
ROLLBACK;

SELECT 'TESTE CONCLUIDO: transacao revertida.' AS resultado;
