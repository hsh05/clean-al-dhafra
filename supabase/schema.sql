-- Clean Al Dhafra: reports table and photo bucket.
-- Run this once in the Supabase dashboard: SQL Editor > New query > Run.
-- No names, emails or phone numbers are collected.

create extension if not exists pgcrypto;  -- gen_random_uuid() (built in on Postgres 13+)

create table if not exists public.reports (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  section      text not null check (section in ('pollution', 'wildlife')),
  lat          double precision not null,
  lng          double precision not null,
  place_text   text,               -- the place as the resident typed it
  details      text,               -- the resident's optional notes
  user_type    text,               -- what the resident chose in the form, e.g. 'oil' or 'turtle/injured'
  ai_category  text,               -- pollution: plastic|oil|dumping|other; wildlife: turtle|dugong|dolphin|bird|other
  ai_condition text,               -- wildlife only: healthy|injured|stranded|dead|unknown
  severity     int check (severity between 1 and 3),
  confidence   real,
  summary_en   text,
  summary_ar   text,
  team         text,               -- simulated routing, see README
  status       text not null default 'new',  -- new | in_progress | cleared
  photo_url    text,
  relevant     boolean
);

create index if not exists reports_section_created_idx on public.reports (section, created_at desc);

-- Row level security on, with no policies: the anon and authenticated
-- roles can neither read nor write. Only the service role key, used by the
-- /api functions on the server, gets through.
alter table public.reports enable row level security;

-- Photo bucket. Public, so the map can show photos by URL; uploads still
-- need the service role key because there are no storage policies for
-- other roles. Max 4 MB, images only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('report-photos', 'report-photos', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- If the insert into storage.buckets above is not allowed in your project,
-- create the bucket by hand instead: Storage > New bucket > name
-- "report-photos", turn on "Public bucket", set the file size limit to 4 MB
-- and the allowed MIME types to image/jpeg, image/png, image/webp.

-- To mark progress on a pollution report (map colours: new red,
-- in_progress amber, cleared green):
--   update public.reports set status = 'in_progress' where id = '...';
