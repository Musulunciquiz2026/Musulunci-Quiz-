-- MUSULUNCI SOCIAL HUB: Friends and Friend Requests
-- Run once in Supabase SQL Editor. Does not alter existing messages/community tables.
create table if not exists public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','rejected','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint friend_requests_no_self check (requester_id <> recipient_id)
);
create index if not exists friend_requests_recipient_status_idx on public.friend_requests(recipient_id,status,created_at desc);
create index if not exists friend_requests_requester_status_idx on public.friend_requests(requester_id,status,created_at desc);
create unique index if not exists friend_requests_one_pending_direction on public.friend_requests(requester_id,recipient_id) where status='pending';

create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint friendships_ordered_pair check (user_a < user_b),
  constraint friendships_unique_pair unique(user_a,user_b)
);
create index if not exists friendships_user_a_idx on public.friendships(user_a);
create index if not exists friendships_user_b_idx on public.friendships(user_b);

alter table public.friend_requests enable row level security;
alter table public.friendships enable row level security;
drop policy if exists "Users can view their friend requests" on public.friend_requests;
create policy "Users can view their friend requests" on public.friend_requests
 for select to authenticated using (auth.uid()=requester_id or auth.uid()=recipient_id);
drop policy if exists "Users can view their friendships" on public.friendships;
create policy "Users can view their friendships" on public.friendships
 for select to authenticated using (auth.uid()=user_a or auth.uid()=user_b);
revoke insert, update, delete on public.friend_requests from anon, authenticated;
revoke insert, update, delete on public.friendships from anon, authenticated;
grant select on public.friend_requests, public.friendships to authenticated;

create or replace function public.send_friend_request(target_user_id uuid)
returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare me uuid:=auth.uid(); existing_id uuid;
begin
 if me is null then raise exception 'Dole ne ka shiga asusunka.'; end if;
 if target_user_id is null or target_user_id=me then raise exception 'Ba za ka iya aika buƙata zuwa kanka ba.'; end if;
 if exists(select 1 from friendships where user_a=least(me,target_user_id) and user_b=greatest(me,target_user_id)) then raise exception 'Kun riga kun zama abokai.'; end if;
 if exists(select 1 from friend_requests where status='pending' and ((requester_id=me and recipient_id=target_user_id) or (requester_id=target_user_id and recipient_id=me))) then raise exception 'Akwai buƙatar abota da ba a kammala ba.'; end if;
 insert into friend_requests(requester_id,recipient_id) values(me,target_user_id) returning id into existing_id;
 return existing_id;
end $$;

create or replace function public.respond_friend_request(request_id uuid, accept_request boolean)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
declare me uuid:=auth.uid(); req friend_requests%rowtype;
begin
 if me is null then raise exception 'Dole ne ka shiga asusunka.'; end if;
 select * into req from friend_requests where id=request_id for update;
 if not found or req.recipient_id<>me or req.status<>'pending' then raise exception 'Ba a samu buƙatar nan ba ko kuma an riga an amsa.'; end if;
 update friend_requests set status=case when accept_request then 'accepted' else 'rejected' end,updated_at=now() where id=request_id;
 if accept_request then
   insert into friendships(user_a,user_b) values(least(req.requester_id,req.recipient_id),greatest(req.requester_id,req.recipient_id)) on conflict(user_a,user_b) do nothing;
 end if;
 return true;
end $$;

create or replace function public.cancel_friend_request(request_id uuid)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
declare me uuid:=auth.uid(); changed integer;
begin
 if me is null then raise exception 'Dole ne ka shiga asusunka.'; end if;
 update friend_requests set status='cancelled',updated_at=now() where id=request_id and requester_id=me and status='pending';
 get diagnostics changed=row_count;
 if changed=0 then raise exception 'Ba a iya soke wannan buƙata ba.'; end if;
 return true;
end $$;
revoke all on function public.send_friend_request(uuid) from public,anon;
revoke all on function public.respond_friend_request(uuid,boolean) from public,anon;
revoke all on function public.cancel_friend_request(uuid) from public,anon;
grant execute on function public.send_friend_request(uuid) to authenticated;
grant execute on function public.respond_friend_request(uuid,boolean) to authenticated;
grant execute on function public.cancel_friend_request(uuid) to authenticated;
