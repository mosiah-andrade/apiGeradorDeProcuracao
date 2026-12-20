SELECT
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'clientes'
  AND column_name IN (
    'consumo_medio_kwh',
    'demanda_estimada_kw',
    'potencia_sugerida_kwp',
    'origem',
    'temperatura_lead',
    'proximo_contato_em',
    'observacoes_comerciais'
  )
ORDER BY column_name;

SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name = 'crm_atividades';

SELECT indexname, indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'crm_atividades';

SELECT relname, relrowsecurity, relforcerowsecurity
FROM pg_class
WHERE oid = 'public.crm_atividades'::regclass;

SELECT policyname, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'crm_atividades';

SELECT grantee, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name = 'crm_atividades'
ORDER BY grantee, privilege_type;
