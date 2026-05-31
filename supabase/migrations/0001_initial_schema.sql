create table if not exists public.profiles (
  id uuid primary key,
  role text not null check (role in ('trainer', 'student')),
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.trainer_students (
  id uuid primary key,
  trainer_id uuid not null,
  student_id uuid,
  email text not null,
  status text not null default 'invited'
);
