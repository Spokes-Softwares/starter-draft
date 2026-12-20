alter table public.profiles
add last_login_as_app timestamptz,
    drop column updated_at;
grant update (last_login_as_app) on public.profiles to authenticated;