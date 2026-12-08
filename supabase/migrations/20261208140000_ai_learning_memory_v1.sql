create table if not exists public.ai_learning_memory (
  id bigint generated always as identity primary key,
  telegram_id text not null,
  language text not null check (language in ('en','de','es','fr','zh')),
  mistake_key text not null,
  category text not null,
  summary text not null,
  correction text not null,
  example text not null default '',
  occurrences integer not null default 1,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (telegram_id, language, mistake_key)
);
create index if not exists ai_learning_memory_user_recent_idx
  on public.ai_learning_memory (telegram_id, language, last_seen_at desc);
alter table public.ai_learning_memory enable row level security;
revoke all on public.ai_learning_memory from anon, authenticated;
grant select, insert, update, delete on public.ai_learning_memory to service_role;
create or replace function public.record_ai_learning_mistake(
  p_telegram_id text, p_language text, p_mistake_key text, p_category text,
  p_summary text, p_correction text, p_example text default ''
) returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.ai_learning_memory
    (telegram_id, language, mistake_key, category, summary, correction, example, occurrences, last_seen_at)
  values
    (p_telegram_id, p_language, p_mistake_key, p_category, p_summary, p_correction, coalesce(p_example,''), 1, now())
  on conflict (telegram_id, language, mistake_key)
  do update set category=excluded.category, summary=excluded.summary,
    correction=excluded.correction, example=excluded.example,
    occurrences=public.ai_learning_memory.occurrences+1, last_seen_at=now();
end;
$$;
revoke all on function public.record_ai_learning_mistake(text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.record_ai_learning_mistake(text,text,text,text,text,text,text) to service_role;
