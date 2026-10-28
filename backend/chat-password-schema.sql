
alter table public.cryvon_chat_logins add column purpose text not null default 'legacy';
create table public.cryvon_chat_credentials (
 id text primary key check(id='owner'), password_hash text not null,
 version uuid not null default gen_random_uuid(), updated_at timestamptz not null default now()
);
alter table public.cryvon_chat_credentials enable row level security;
revoke all on public.cryvon_chat_credentials from anon,authenticated;
grant all on public.cryvon_chat_credentials to service_role;
create function public.cryvon_chat_reset_password(p_id uuid,p_hash text,p_password_hash text) returns boolean
language plpgsql security invoker set search_path=public as $$
declare challenge cryvon_chat_logins;
begin
 select * into challenge from cryvon_chat_logins where id=p_id for update;
 if not found or challenge.purpose<>'password-reset' or challenge.used or challenge.expires_at<now() or challenge.attempts>=5 then return false; end if;
 update cryvon_chat_logins set attempts=attempts+1 where id=p_id;
 if challenge.code_hash<>p_hash then return false; end if;
 if p_password_hash !~ '^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$' then raise exception 'Invalid password hash'; end if;
 insert into cryvon_chat_credentials(id,password_hash) values('owner',p_password_hash)
 on conflict(id) do update set password_hash=excluded.password_hash,version=gen_random_uuid(),updated_at=now();
 update cryvon_chat_logins set used=true where id=p_id;
 update cryvon_chat_logins set used=true where purpose='password-reset' and not used;
 return true;
end $$;
revoke all on function public.cryvon_chat_reset_password(uuid,text,text) from public,anon,authenticated;
grant execute on function public.cryvon_chat_reset_password(uuid,text,text) to service_role;

