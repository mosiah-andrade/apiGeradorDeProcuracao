SELECT relname, relrowsecurity, relforcerowsecurity
FROM pg_class
WHERE oid = 'public.crm_atividades'::regclass;