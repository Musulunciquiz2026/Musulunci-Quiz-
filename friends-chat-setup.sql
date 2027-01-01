-- MUSULUNCI SOCIAL HUB: Private direct messages between accepted friends
-- Run once in Supabase SQL Editor AFTER friends-setup.sql.
create table if not exists public.direct_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 2000),
  created_at timestamptz not null default now(),
  constraint direct_messages_no_self check (sender_id <> recipient_id)
);
create index if not exists direct_messages_pair_created_idx
  on public.direct_messages(sender_id, recipient_id, created_at);
create index if not exists direct_messages_recipient_created_idx
  on public.direct_messages(recipient_id, created_at);
alter table public.direct_messages enable row level security;
drop policy if exists "Friends can read their direct messages" on public.direct_messages;
create policy "Friends can read their direct messages" on public.direct_messages
 for select to authenticated
 using (
   auth.uid() = sender_id or auth.uid() = recipient_id
 );
-- The policies below additionally require an accepted friendship.
drop policy if exists "Friends can read messages only while friends" on public.direct_messages;
create policy "Friends can read messages only while friends" on public.direct_messages
 for select to authenticated
 using (
   exists (select 1 from public.friendships f
     where f.user_a = least(sender_id, recipient_id)
       and f.user_b = greatest(sender_id, recipient_id)
       and (auth.uid() = sender_id or auth.uid() = recipient_id))
 );
-- Remove the broad participant-only policy so friendship is always required.
drop policy if exists "Friends can read their direct messages" on public.direct_messages;
drop policy if exists "Friends can send direct messages" on public.direct_messages;
create policy "Friends can send direct messages" on public.direct_messages
 for insert to authenticated
 with check (
   auth.uid() = sender_id
   and exists (select 1 from public.friendships f
     where f.user_a = least(sender_id, recipient_id)
       and f.user_b = greatest(sender_id, recipient_id))
 );
revoke all on public.direct_messages from anon, authenticated;
grant select, insert on public.direct_messages to authenticated;
