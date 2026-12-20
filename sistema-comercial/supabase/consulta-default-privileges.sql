SELECT
    defaclrole::regrole AS owner,
    defaclnamespace::regnamespace AS schema_name,
    defaclobjtype AS object_type,
    defaclacl::text AS default_privileges
FROM pg_default_acl
WHERE defaclnamespace = 'public'::regnamespace;
