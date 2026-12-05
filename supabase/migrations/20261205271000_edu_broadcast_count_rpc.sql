create or replace function public.get_edu_broadcast_counts(p_broadcast_id uuid)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'pending', count(*) filter (where status = 'pending'),
    'sending', count(*) filter (where status = 'sending'),
    'sent', count(*) filter (where status = 'sent'),
    'failed', count(*) filter (where status = 'failed'),
    'blocked', count(*) filter (where status = 'blocked')
  )
  from public.edu_broadcast_recipients
  where broadcast_id = p_broadcast_id;
$$;
revoke all on function public.get_edu_broadcast_counts(uuid) from public, anon, authenticated;
grant execute on function public.get_edu_broadcast_counts(uuid) to service_role;
