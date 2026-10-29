-- Private owner-managed folders and recoverable conversation deletion.
create table public.cryvon_chat_folders (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(btrim(name)) between 1 and 40),
 created_at timestamptz not null default now()
);
create unique index cryvon_chat_folder_name on public.cryvon_chat_folders(lower(name));
create table public.cryvon_chat_session_meta (
 session_id uuid primary key,
 folder_id uuid references public.cryvon_chat_folders(id) on delete set null,
 deleted_at timestamptz,
 updated_at timestamptz not null default now()
);
create index cryvon_chat_meta_folder on public.cryvon_chat_session_meta(folder_id);
alter table public.cryvon_chat_folders enable row level security;
alter table public.cryvon_chat_session_meta enable row level security;
revoke all on public.cryvon_chat_folders, public.cryvon_chat_session_meta from public, anon, authenticated;
grant all on public.cryvon_chat_folders, public.cryvon_chat_session_meta to service_role;
insert into public.cryvon_chat_folders(name) values ('Leads'), ('Follow-up'), ('Completed');

create function public.cryvon_chat_admin_list(
 p_offset integer default 0, p_folder text default 'all', p_search text default '',
 p_from timestamptz default null, p_until timestamptz default null, p_sort text default 'newest'
) returns jsonb language sql stable security invoker set search_path=public as $$
 with summaries as materialized (
   select t.session_id,min(t.created_at) started_at,max(t.created_at) last_at,count(*) turns,
     (array_agg(left(t.user_text,140) order by t.created_at desc,t.id desc))[1] preview
   from cryvon_chat_turns t group by t.session_id
 ), base as materialized (
   select s.*,m.folder_id,m.deleted_at,f.name folder_name
   from summaries s left join cryvon_chat_session_meta m using(session_id)
   left join cryvon_chat_folders f on f.id=m.folder_id
 ), filtered as materialized (
   select b.* from base b
   where (case when p_folder='trash' then b.deleted_at is not null
     when p_folder='all' then b.deleted_at is null
     when p_folder='inbox' then b.deleted_at is null and b.folder_id is null
     else b.deleted_at is null and b.folder_id::text=p_folder end)
   and (p_from is null or b.last_at>=p_from) and (p_until is null or b.last_at<p_until)
   and (coalesce(p_search,'')='' or strpos(lower(b.session_id::text),lower(p_search))>0 or exists (
     select 1 from cryvon_chat_turns t where t.session_id=b.session_id
     and strpos(lower(t.user_text||' '||coalesce(t.assistant_text,'')),lower(p_search))>0
   ))
 ), page as (
   select * from filtered order by
     case when p_sort='oldest' then last_at end asc,
     case when p_sort<>'oldest' then last_at end desc,session_id
   limit 20 offset greatest(0,least(p_offset,100000))
 )
 select jsonb_build_object(
   'sessions',coalesce((select jsonb_agg(p) from page p),'[]'::jsonb),
   'total',(select count(*) from filtered),
   'counts',jsonb_build_object(
     'all',(select count(*) from base where deleted_at is null),
     'inbox',(select count(*) from base where deleted_at is null and folder_id is null),
     'trash',(select count(*) from base where deleted_at is not null)),
   'folders',coalesce((select jsonb_agg(x order by lower(x.name)) from (
     select f.id,f.name,count(b.session_id) filter(where b.deleted_at is null) as count
     from cryvon_chat_folders f left join base b on b.folder_id=f.id group by f.id,f.name
   ) x),'[]'::jsonb)
 );
$$;
revoke all on function public.cryvon_chat_admin_list(integer,text,text,timestamptz,timestamptz,text) from public,anon,authenticated;
grant execute on function public.cryvon_chat_admin_list(integer,text,text,timestamptz,timestamptz,text) to service_role;

create function public.cryvon_chat_admin_update(p_ids uuid[],p_action text,p_folder uuid default null)
returns integer language plpgsql security invoker set search_path=public as $$
declare affected integer;
begin
 if coalesce(cardinality(p_ids),0) not between 1 and 100 then raise exception 'Choose 1 to 100 conversations'; end if;
 if p_action not in ('move','trash','restore') then raise exception 'Invalid action'; end if;
 if p_action='move' and p_folder is not null and not exists(select 1 from cryvon_chat_folders where id=p_folder) then raise exception 'Folder not found'; end if;
 insert into cryvon_chat_session_meta(session_id,folder_id,deleted_at)
 select distinct t.session_id,case when p_action='move' then p_folder else null end,
   case when p_action='trash' then now() else null end
 from cryvon_chat_turns t where t.session_id=any(p_ids)
 on conflict(session_id) do update set
   folder_id=case when p_action='move' then excluded.folder_id else cryvon_chat_session_meta.folder_id end,
   deleted_at=case when p_action='trash' then now() when p_action='restore' then null else cryvon_chat_session_meta.deleted_at end,
   updated_at=now();
 get diagnostics affected=row_count;
 return affected;
end $$;
revoke all on function public.cryvon_chat_admin_update(uuid[],text,uuid) from public,anon,authenticated;
grant execute on function public.cryvon_chat_admin_update(uuid[],text,uuid) to service_role;
