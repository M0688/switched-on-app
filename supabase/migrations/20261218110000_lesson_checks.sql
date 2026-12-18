-- "Show Dad": the student asks a parent to check a finished lesson or piece of writing; the parent confirms it.
-- Rows are added by the show-dad edge function (service role); parents confirm with an update.
create table public.lesson_checks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('lesson', 'writing')),
  ref_id uuid not null unique,
  label text not null check (char_length(label) <= 200),
  day date not null,
  requested_at timestamptz not null default now(),
  confirmed_at timestamptz,
  confirmed_by uuid references public.profiles(id)
);
create index on public.lesson_checks (student_id, day);
alter table public.lesson_checks enable row level security;
create policy "read checks" on public.lesson_checks
  for select to authenticated using (public.can_view(student_id));
create policy "parents confirm checks" on public.lesson_checks
  for update to authenticated using (public.is_parent() and public.can_view(student_id))
  with check (public.is_parent() and public.can_view(student_id));
