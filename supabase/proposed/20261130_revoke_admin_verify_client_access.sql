-- PROPOSED, NOT APPLIED. Review first. Additive and idempotent.
-- Why: public.zad_admin_verify(username, password) checks an admin password hash.
-- The only caller in this repo is the zad-admin-auth Edge Function (service_role).
-- The migrations in this repo contain no REVOKE for it, so unless live grants were already
-- changed it may be executable by anon/authenticated through /rest/v1/rpc. Live grants were NOT checked
-- (no credentials). Run the verification query below first; apply only if anon/authenticated show EXECUTE.
--
-- Verify (read-only):
--   select grantee, privilege_type from information_schema.routine_privileges
--   where routine_schema='public' and routine_name='zad_admin_verify';
revoke all on function public.zad_admin_verify(text,text) from public, anon, authenticated;
grant execute on function public.zad_admin_verify(text,text) to service_role;
-- Rollback:
--   grant execute on function public.zad_admin_verify(text,text) to public;  -- only restores previous behaviour
