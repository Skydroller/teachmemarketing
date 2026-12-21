-- Course lessons mapped to Bunny Stream videos
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id text not null references public.courses (id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 0,
  bunny_video_id text,
  duration_seconds integer,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists lessons_course_id_idx on public.lessons (course_id, sort_order);

alter table public.lessons enable row level security;

-- Enrolled students with active access can read published lessons
create policy "Enrolled users can read published lessons"
  on public.lessons for select
  using (
    is_published = true
    and exists (
      select 1
      from public.enrollments e
      where e.user_id = auth.uid()
        and e.course_id = lessons.course_id
        and e.access_ends_at > now()
    )
  );
