-- EduLab study progress & personal notes schema with strict RLS

create table if not exists public.lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create index if not exists idx_lesson_progress_user_id on public.lesson_progress(user_id);

alter table public.lesson_progress enable row level security;

create policy "Users can view own lesson progress"
  on public.lesson_progress for select
  to authenticated
  using ( (select auth.uid()) = user_id );

create policy "Users can insert own lesson progress"
  on public.lesson_progress for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "Users can update own lesson progress"
  on public.lesson_progress for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "Users can delete own lesson progress"
  on public.lesson_progress for delete
  to authenticated
  using ( (select auth.uid()) = user_id );

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  selected_index integer not null,
  is_correct boolean not null,
  updated_at timestamptz not null default now(),
  unique (user_id, question_id)
);

create index if not exists idx_quiz_attempts_user_id on public.quiz_attempts(user_id);

alter table public.quiz_attempts enable row level security;

create policy "Users can view own quiz attempts"
  on public.quiz_attempts for select
  to authenticated
  using ( (select auth.uid()) = user_id );

create policy "Users can insert own quiz attempts"
  on public.quiz_attempts for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "Users can update own quiz attempts"
  on public.quiz_attempts for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );
