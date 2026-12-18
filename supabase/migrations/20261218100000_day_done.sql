-- One row per student per day once all of that day's planned lessons are done, so parents are told once.
create table public.day_done_log (
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, day)
);
alter table public.day_done_log enable row level security;
-- No policies: only the day-done function (service role) uses it.
