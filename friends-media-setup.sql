-- MUSULUNCI SOCIAL HUB: safe incremental upgrade for private friend chat media and receipts.
-- Run ONCE in Supabase SQL Editor. It does not drop or replace existing friend/chat tables.

alter table public.direct_messages add column if not exists delivered_at timestamptz;
alter table public.direct_messages add column if not exists read_at timestamptz;
alter table public.direct_messages add column if not exists media_path text;
alter table public.direct_messages add column if not exists media_name text;
alter table public.direct_messages add column if not exists media_mime text;
alter table public.direct_messages add column if not exists media_size bigint;
alter table public.direct_messages add column if not exists media_kind text;
alter table public.direct_messages add column if not exists voice_duration integer;

-- Keep existing friend-only SELECT and INSERT policies. Restrict UPDATE to the recipient's receipt fields.
drop policy if exists "Friends can update delivery receipts" on public.direct_messages;
create policy "Friends can update delivery receipts" on public.direct_messages
 for update to authenticated
 using (auth.uid() = recipient_id)
 with check (auth.uid() = recipient_id);
revoke update on public.direct_messages from anon, authenticated;
grant update (delivered_at, read_at) on public.direct_messages to authenticated;
grant select, insert on public.direct_messages to authenticated;

-- Private bucket for one-to-one chat attachments; existing bucket settings are updated safely if it exists.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'direct-message-files',
  'direct-message-files',
  false,
  10485760,
  array[
    'audio/webm','audio/mp4','audio/ogg','audio/mpeg','audio/aac','audio/wav',
    'image/jpeg','image/png','image/webp','image/gif',
    'application/pdf','text/plain','application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint','application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- File path format: sender-uuid/recipient-uuid/random-file.ext
-- Only accepted friends may upload or read each other's attachments.
drop policy if exists "Friends can upload direct message files" on storage.objects;
create policy "Friends can upload direct message files" on storage.objects
 for insert to authenticated
 with check (
   bucket_id = 'direct-message-files'
   and (storage.foldername(name))[1] = auth.uid()::text
   and (storage.foldername(name))[2] is not null
   and exists (
     select 1 from public.friendships f
     where f.user_a = least(auth.uid(), (storage.foldername(name))[2]::uuid)
       and f.user_b = greatest(auth.uid(), (storage.foldername(name))[2]::uuid)
   )
 );

drop policy if exists "Friends can read direct message files" on storage.objects;
create policy "Friends can read direct message files" on storage.objects
 for select to authenticated
 using (
   bucket_id = 'direct-message-files'
   and (storage.foldername(name))[1] is not null
   and (storage.foldername(name))[2] is not null
   and (
     (storage.foldername(name))[1] = auth.uid()::text
     or (storage.foldername(name))[2] = auth.uid()::text
   )
   and exists (
     select 1 from public.friendships f
     where f.user_a = least((storage.foldername(name))[1]::uuid, (storage.foldername(name))[2]::uuid)
       and f.user_b = greatest((storage.foldername(name))[1]::uuid, (storage.foldername(name))[2]::uuid)
   )
 );


drop policy if exists "Senders can remove their own direct message files" on storage.objects;
create policy "Senders can remove their own direct message files" on storage.objects
 for delete to authenticated
 using (
   bucket_id = 'direct-message-files'
   and (storage.foldername(name))[1] = auth.uid()::text
 );
