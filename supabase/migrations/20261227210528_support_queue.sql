-- Keep status='open' while staff work on a conversation. Telegram routes all
-- subsequent messages to the open ticket, including replies to an admin.
alter table public.premium_support_tickets
  add column started_at timestamptz,
  add column sending_until timestamptz;

update public.premium_support_tickets t set started_at = (
  select min(m.created_at) from public.premium_support_messages m
  where m.ticket_id=t.id and m.sender_role='admin'
) where exists (
  select from public.premium_support_messages m where m.ticket_id=t.id and m.sender_role='admin'
);

create index support_queue_order on public.premium_support_tickets
  ((status='closed'), updated_at desc, id);

-- Only the Telegram-authenticated backend calls this API. Return minimal
-- previews and a stable page order, never charge IDs or Telegram identifiers.
create function public.edu_support_queue(p_staff text, p_filter text, p_offset integer)
returns jsonb language plpgsql stable security invoker set search_path = ''
as $$
begin
  if not exists (select from public.learning_profiles
     where telegram_id=p_staff and role in ('owner','admin')) then
    raise exception 'Staff access required' using errcode='42501';
  end if;
  return (
    with queue as (
      select t.id,t.telegram_id,t.updated_at,t.status='closed' as solved,
        case when t.status='closed' then 'closed' when t.started_at is null then 'new' else 'working' end as stage
      from public.premium_support_tickets t
    ), page as (
      select * from queue where p_filter='all' or stage=p_filter
      order by solved, updated_at desc, id limit 25 offset greatest(p_offset,0)
    )
    select jsonb_build_object(
      'counts', (select jsonb_build_object(
        'all',count(*),'new',count(*) filter(where stage='new'),
        'working',count(*) filter(where stage='working'),'closed',count(*) filter(where stage='closed')
      ) from queue),
      'tickets', coalesce((select jsonb_agg(jsonb_build_object(
        'id',q.id,'stage',q.stage,'updated_at',q.updated_at,
        'display_name',p.display_name,'public_id',p.public_id,
        'preview',left(m.message,140),'sender_role',m.sender_role
      ) order by q.solved,q.updated_at desc,q.id)
      from page q left join public.learning_profiles p on p.telegram_id=q.telegram_id
      left join lateral (
        select message,sender_role from public.premium_support_messages
        where ticket_id=q.id order by created_at desc,id desc limit 1
      ) m on true), '[]'::jsonb)
    )
  );
end;
$$;
revoke all on function public.edu_support_queue(text,text,integer) from public,anon,authenticated;
grant execute on function public.edu_support_queue(text,text,integer) to service_role;
