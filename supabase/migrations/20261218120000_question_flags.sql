-- A parent flags a question (from the Check screen) that looks wrong. Claude reviews it straight away;
-- open flags are kept so the question bank can be fixed later.
create table public.question_flags (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  flagged_by uuid not null references public.profiles(id),
  attempt_id uuid not null references public.attempts(id) on delete cascade,
  q_index int not null,
  session_key text not null,
  question jsonb not null,
  note text check (char_length(note) <= 1000),
  review jsonb,
  status text not null default 'open' check (status in ('open', 'fixed', 'ok')),
  created_at timestamptz not null default now(),
  unique (attempt_id, q_index)
);
alter table public.question_flags enable row level security;
create policy "read flags" on public.question_flags
  for select to authenticated using (public.can_view(student_id));
