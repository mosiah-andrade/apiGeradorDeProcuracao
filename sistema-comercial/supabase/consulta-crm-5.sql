SELECT
    policyname,
    roles::text AS roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'crm_atividades';
