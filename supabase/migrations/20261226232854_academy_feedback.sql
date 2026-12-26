-- Accessible only via learning-sync after Telegram authentication.
create table public.edu_feedback (
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  lesson_key text not null,
  stars smallint not null check (stars between 1 and 5),
  comment text not null default '' check (char_length(comment)<=400),
  updated_at timestamptz not null default now(),
  primary key (telegram_id,lesson_key)
);
create index edu_feedback_recent on public.edu_feedback(updated_at desc);
alter table public.edu_feedback enable row level security;
revoke all on table public.edu_feedback from public, anon, authenticated;
grant select,insert,update,delete on table public.edu_feedback to service_role;

create function public.edu_lesson_feedback(p_id text, p_action text, p_lesson text, p_stars integer, p_comment text)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  item jsonb;
begin
  if p_action='admin_feedback' then
    if not exists(select 1 from public.learning_profiles where telegram_id=p_id and role in ('owner','admin')) then
      return jsonb_build_object('success',false);
    end if;
    return jsonb_build_object('success',true,
      'summary',(select jsonb_build_object('total',count(*),'avg',round(avg(stars),2)) from public.edu_feedback),
      'lessons',(select coalesce(jsonb_agg(r),'[]') from (
        select lesson_key,count(*) as total,round(avg(stars),2) as avg from public.edu_feedback
        group by lesson_key order by avg(stars), count(*) desc, lesson_key limit 10
      ) r),
      'recent',(select coalesce(jsonb_agg(r),'[]') from (
        select lesson_key,stars,comment,updated_at from public.edu_feedback
        where comment<>'' order by updated_at desc limit 25
      ) r));
  end if;
  if p_action='feedback_delete' then
    delete from public.edu_feedback where telegram_id=p_id and lesson_key=p_lesson;
    return jsonb_build_object('success',true);
  end if;
  if not exists(select 1 from public.learning_lesson_attempts
      where telegram_id=p_id and lesson_key=p_lesson and score is not null and jsonb_array_length(answers)>0) then
    return jsonb_build_object('success',false,'error','Сначала заверши этап.');
  end if;
  if p_action='feedback_save' then
    if p_stars is null or p_stars not between 1 and 5 or char_length(coalesce(p_comment,''))>400 then
      return jsonb_build_object('success',false,'error','Проверь оценку и длину отзыва.');
    end if;
    insert into public.edu_feedback(telegram_id,lesson_key,stars,comment)
      values (p_id,p_lesson,p_stars,trim(coalesce(p_comment,'')))
      on conflict (telegram_id,lesson_key) do update
      set stars=excluded.stars,comment=excluded.comment,updated_at=now();
  elsif p_action is distinct from 'feedback_get' then
    return jsonb_build_object('success',false);
  end if;
  select jsonb_build_object('stars',stars,'comment',comment) into item
    from public.edu_feedback where telegram_id=p_id and lesson_key=p_lesson;
  return jsonb_build_object('success',true,'item',item);
end;
$$;
revoke all on function public.edu_lesson_feedback(text,text,text,integer,text) from public,anon,authenticated;
grant execute on function public.edu_lesson_feedback(text,text,text,integer,text) to service_role;
