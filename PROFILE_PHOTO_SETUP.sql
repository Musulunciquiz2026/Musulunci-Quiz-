-- MUSULUNCI QUIZ: group-visible member profile photos
-- Safe additive setup: does not delete quiz, group, inbox, or user data.

alter table public.profiles
  add column if not exists avatar_url text;

-- Ensure existing registered accounts have a profile row.
insert into public.profiles (user_id, display_name)
select
  u.id,
  left(coalesce(nullif(trim(u.raw_user_meta_data->>'display_name'), ''), 'Player'), 50)
from auth.users u
on conflict (user_id) do nothing;

-- Profiles contain only the public display name and profile-photo URL.
-- Allow signed-in users to read these public identity fields for group chat.
grant select, update on public.profiles to authenticated;
drop policy if exists "Authenticated users can view public group profiles" on public.profiles;
create policy "Authenticated users can view public group profiles"
  on public.profiles for select to authenticated
  using (true);

-- Public bucket means avatars can be displayed in group messages without expiring URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'profile-photos',
  'profile-photos',
  true,
  5242880,
  array['image/jpeg','image/png','image/webp','image/gif']::text[]
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif']::text[];

-- Each user may upload only into their own UUID folder.
drop policy if exists "Users upload their own profile photos" on storage.objects;
create policy "Users upload their own profile photos"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'profile-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- Public read is limited to the profile-photos bucket only.
drop policy if exists "Public can view profile photos" on storage.objects;
create policy "Public can view profile photos"
  on storage.objects for select to public
  using (bucket_id = 'profile-photos');
