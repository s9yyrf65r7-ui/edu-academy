insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('edu-avatars', 'edu-avatars', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

update public.edu_store_catalog
set active = false
where category = 'avatar' and active = true;
