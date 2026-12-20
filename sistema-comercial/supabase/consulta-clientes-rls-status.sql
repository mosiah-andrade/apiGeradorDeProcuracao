SELECT
    c.relname AS tabela,
    c.relrowsecurity AS rls_habilitado,
    c.relforcerowsecurity AS rls_forcado,
    pg_get_userbyid(c.relowner) AS proprietario
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relname = 'clientes';
