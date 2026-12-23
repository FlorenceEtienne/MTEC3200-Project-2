-- Creates the public task table used by the PocketShare event feed.
create table if not exists public.tasks ( -- Begins the tasks table definition.
  id uuid primary key default gen_random_uuid(), -- Provides the UUID used by app navigation.
  title text not null, -- Stores the event title shown on cards and details.
  host text not null, -- Stores the event organizer or host.
  category text not null, -- Stores the event category.
  event_date date not null, -- Stores the event date.
  start_time time not null, -- Stores the local event start time.
  end_time time not null, -- Stores the local event end time.
  location text not null, -- Stores the venue or location.
  description text not null, -- Stores the event description.
  tags text not null default '', -- Stores comma-separated tags consumed by the event feed.
  media_url text, -- Stores an optional image or GIF URL.
  emoji text -- Stores an optional event emoji.
); -- Finishes the tasks table definition.
alter table public.tasks enable row level security; -- Requires row-level policies for client access.
grant select on table public.tasks to anon, authenticated; -- Grants read access without granting client writes.
create policy "Public can read tasks" on public.tasks for select to anon, authenticated using (true); -- Allows the public event feed to read task rows.
notify pgrst, 'reload schema'; -- Requests that PostgREST refresh its table schema cache.
