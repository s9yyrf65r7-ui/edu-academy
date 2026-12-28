-- The client never enumerates objects. Only the server signs an owner's own image.
-- Keep existing uploads in place and invalidate public access to legacy object paths.
update storage.buckets
set public = false, file_size_limit = 1572864, allowed_mime_types = array['image/jpeg']
where id = 'edu-avatars';

do $$
begin
  if not exists (select 1 from storage.buckets where id='edu-avatars' and public is false) then
    raise exception 'Missing private avatar bucket';
  end if;
end $$;
