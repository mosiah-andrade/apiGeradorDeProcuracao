SELECT
    schemaname,
    tablename,
    policyname,
    roles::text AS roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('clientes', 'crm_atividades')
ORDER BY tablename, policyname;
