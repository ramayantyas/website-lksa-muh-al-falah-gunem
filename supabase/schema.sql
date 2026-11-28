create extension if not exists pgcrypto;

create table if not exists site_settings (
  id integer primary key default 1 check (id = 1),
  site_name text not null default '',
  hero_eyebrow text not null default '',
  hero_title text not null default '',
  hero_highlight text not null default '',
  hero_title_suffix text not null default '',
  hero_description text not null default '',
  hero_location text not null default '',
  hero_since text not null default '',
  hero_image_url text not null default '',
  about_summary text not null default '',
  about_building text not null default '',
  about_purpose text not null default '',
  about_image_url text not null default '',
  about_image_alt text not null default '',
  visi text not null default '',
  footer_description text not null default '',
  address_label text not null default '',
  address_value text not null default '',
  address_href text not null default '',
  phone_label text not null default '',
  phone_value text not null default '',
  phone_href text not null default '',
  email_label text not null default '',
  email_value text not null default '',
  email_href text not null default '',
  maps_embed text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists misi_items (
  id uuid primary key default gen_random_uuid(),
  content text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tujuan_items (
  id uuid primary key default gen_random_uuid(),
  content text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists stats (
  id uuid primary key default gen_random_uuid(),
  value text not null default '',
  label text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists highlights (
  id uuid primary key default gen_random_uuid(),
  icon text not null default 'book',
  title text not null default '',
  body text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists programs (
  id uuid primary key default gen_random_uuid(),
  icon text not null default 'book',
  title text not null default '',
  body text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists pengurus (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  role text not null default '',
  photo_url text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists dokumentasi (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  date_text text not null default '',
  place text not null default '',
  body text not null default '',
  image_url text not null default '',
  image_alt text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  role text not null default '',
  quote text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists schedule (
  id uuid primary key default gen_random_uuid(),
  day text not null default '',
  hours text not null default '',
  is_open boolean not null default true,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_site_settings_updated_at on site_settings;
create trigger set_site_settings_updated_at before update on site_settings for each row execute function set_updated_at();
drop trigger if exists set_misi_items_updated_at on misi_items;
create trigger set_misi_items_updated_at before update on misi_items for each row execute function set_updated_at();
drop trigger if exists set_tujuan_items_updated_at on tujuan_items;
create trigger set_tujuan_items_updated_at before update on tujuan_items for each row execute function set_updated_at();
drop trigger if exists set_stats_updated_at on stats;
create trigger set_stats_updated_at before update on stats for each row execute function set_updated_at();
drop trigger if exists set_highlights_updated_at on highlights;
create trigger set_highlights_updated_at before update on highlights for each row execute function set_updated_at();
drop trigger if exists set_programs_updated_at on programs;
create trigger set_programs_updated_at before update on programs for each row execute function set_updated_at();
drop trigger if exists set_pengurus_updated_at on pengurus;
create trigger set_pengurus_updated_at before update on pengurus for each row execute function set_updated_at();
drop trigger if exists set_dokumentasi_updated_at on dokumentasi;
create trigger set_dokumentasi_updated_at before update on dokumentasi for each row execute function set_updated_at();
drop trigger if exists set_testimonials_updated_at on testimonials;
create trigger set_testimonials_updated_at before update on testimonials for each row execute function set_updated_at();
drop trigger if exists set_schedule_updated_at on schedule;
create trigger set_schedule_updated_at before update on schedule for each row execute function set_updated_at();

alter table site_settings enable row level security;
alter table misi_items enable row level security;
alter table tujuan_items enable row level security;
alter table stats enable row level security;
alter table highlights enable row level security;
alter table programs enable row level security;
alter table pengurus enable row level security;
alter table dokumentasi enable row level security;
alter table testimonials enable row level security;
alter table schedule enable row level security;

drop policy if exists "public read site_settings" on site_settings;
create policy "public read site_settings" on site_settings for select using (true);
drop policy if exists "admin write site_settings" on site_settings;
create policy "admin write site_settings" on site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read misi_items" on misi_items;
create policy "public read misi_items" on misi_items for select using (is_active = true);
drop policy if exists "admin write misi_items" on misi_items;
create policy "admin write misi_items" on misi_items for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read tujuan_items" on tujuan_items;
create policy "public read tujuan_items" on tujuan_items for select using (is_active = true);
drop policy if exists "admin write tujuan_items" on tujuan_items;
create policy "admin write tujuan_items" on tujuan_items for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read stats" on stats;
create policy "public read stats" on stats for select using (is_active = true);
drop policy if exists "admin write stats" on stats;
create policy "admin write stats" on stats for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read highlights" on highlights;
create policy "public read highlights" on highlights for select using (is_active = true);
drop policy if exists "admin write highlights" on highlights;
create policy "admin write highlights" on highlights for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read programs" on programs;
create policy "public read programs" on programs for select using (is_active = true);
drop policy if exists "admin write programs" on programs;
create policy "admin write programs" on programs for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read pengurus" on pengurus;
create policy "public read pengurus" on pengurus for select using (is_active = true);
drop policy if exists "admin write pengurus" on pengurus;
create policy "admin write pengurus" on pengurus for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read dokumentasi" on dokumentasi;
create policy "public read dokumentasi" on dokumentasi for select using (is_active = true);
drop policy if exists "admin write dokumentasi" on dokumentasi;
create policy "admin write dokumentasi" on dokumentasi for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read testimonials" on testimonials;
create policy "public read testimonials" on testimonials for select using (is_active = true);
drop policy if exists "admin write testimonials" on testimonials;
create policy "admin write testimonials" on testimonials for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "public read schedule" on schedule;
create policy "public read schedule" on schedule for select using (is_active = true);
drop policy if exists "admin write schedule" on schedule;
create policy "admin write schedule" on schedule for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into storage.buckets (id, name, public)
values ('content-images', 'content-images', true)
on conflict (id) do nothing;

drop policy if exists "public read content images" on storage.objects;
create policy "public read content images" on storage.objects for select using (bucket_id = 'content-images');
drop policy if exists "admin insert content images" on storage.objects;
create policy "admin insert content images" on storage.objects for insert with check (bucket_id = 'content-images' and auth.role() = 'authenticated');
drop policy if exists "admin update content images" on storage.objects;
create policy "admin update content images" on storage.objects for update using (bucket_id = 'content-images' and auth.role() = 'authenticated');
drop policy if exists "admin delete content images" on storage.objects;
create policy "admin delete content images" on storage.objects for delete using (bucket_id = 'content-images' and auth.role() = 'authenticated');
