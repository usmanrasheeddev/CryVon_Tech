
create table public.cryvon_chat_turns (
 id uuid primary key default gen_random_uuid(), session_id uuid not null,
 user_text text not null check(length(user_text) between 1 and 1200),
 assistant_text text, status text not null default 'pending',
 created_at timestamptz not null default now(), completed_at timestamptz
);
create index cryvon_chat_session_time on public.cryvon_chat_turns(session_id,created_at);
create index cryvon_chat_recent on public.cryvon_chat_turns(created_at desc);
create table public.cryvon_chat_limits (key text primary key, bucket bigint not null, count integer not null);
create table public.cryvon_chat_logins (
 id uuid primary key, code_hash text not null, expires_at timestamptz not null,
 attempts integer not null default 0, used boolean not null default false
);
alter table public.cryvon_chat_turns enable row level security;
alter table public.cryvon_chat_limits enable row level security;
alter table public.cryvon_chat_logins enable row level security;
revoke all on public.cryvon_chat_turns, public.cryvon_chat_limits, public.cryvon_chat_logins from anon,authenticated;
grant all on public.cryvon_chat_turns, public.cryvon_chat_limits, public.cryvon_chat_logins to service_role;
create function public.cryvon_chat_take_limit(p_key text,p_max integer,p_seconds integer) returns boolean
language plpgsql security invoker set search_path=public as $$
declare n integer; b bigint := floor(extract(epoch from now())/p_seconds);
begin
 insert into cryvon_chat_limits(key,bucket,count) values(p_key,b,1)
 on conflict(key) do update set bucket=b,count=case when cryvon_chat_limits.bucket=b then cryvon_chat_limits.count+1 else 1 end returning count into n;
 return n<=p_max;
end $$;
create function public.cryvon_chat_verify_login(p_id uuid,p_hash text) returns boolean
language plpgsql security invoker set search_path=public as $$
declare row cryvon_chat_logins;
begin
 select * into row from cryvon_chat_logins where id=p_id for update;
 if not found or row.used or row.expires_at<now() or row.attempts>=5 then return false; end if;
 update cryvon_chat_logins set attempts=attempts+1,used=(code_hash=p_hash) where id=p_id;
 return row.code_hash=p_hash;
end $$;
create function public.cryvon_chat_sessions(p_offset integer default 0) returns jsonb
language sql security invoker set search_path=public as $$
 select jsonb_build_object('total',(select count(distinct session_id) from cryvon_chat_turns),
 'sessions',coalesce((select jsonb_agg(s) from (
 select session_id,min(created_at) as started_at,max(created_at) as last_at,count(*) as turns,
 (array_agg(left(user_text,100) order by created_at))[1] as preview
 from cryvon_chat_turns group by session_id order by max(created_at) desc limit 20 offset greatest(p_offset,0)
 ) s),'[]'::jsonb));
$$;
revoke all on function public.cryvon_chat_take_limit(text,integer,integer),public.cryvon_chat_verify_login(uuid,text),public.cryvon_chat_sessions(integer) from public,anon,authenticated;
grant execute on function public.cryvon_chat_take_limit(text,integer,integer),public.cryvon_chat_verify_login(uuid,text),public.cryvon_chat_sessions(integer) to service_role;

