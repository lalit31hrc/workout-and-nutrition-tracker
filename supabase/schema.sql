-- Enable PostGIS extension for geospatial features
create extension if not exists postgis;
create extension if not exists pg_cron;

-- Create profiles table
create table profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  website text,
  height_cm numeric,
  weight_kg numeric,
  fitness_level text check (fitness_level in ('beginner', 'intermediate', 'advanced')),
  dietary_budget_weekly numeric,
  dietary_preferences text[] -- e.g., ['vegetarian', 'high-protein']
);

-- Enable RLS for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create locations table for geospatial features (PostGIS)
create table user_locations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  location geography(point) not null,
  updated_at timestamp with time zone default now()
);

-- Index for spatial queries
create index user_locations_geo_index on user_locations using gist(location);

-- Enable RLS for locations
alter table user_locations enable row level security;

create policy "Locations are private by default"
  on user_locations for select
  using (auth.uid() = user_id);

-- Function to update location
create or replace function update_user_location(lat float, long float)
returns void
language plpgsql
security definer
as $$
begin
  insert into user_locations (user_id, location)
  values (auth.uid(), st_point(long, lat)::geography)
  on conflict (id) do update
  set location = excluded.location, updated_at = now();
end;
$$;

-- Function to find nearby users (privacy-preserving)
create or replace function nearby_collaborators(lat float, long float, radius_meters float default 5000)
returns table (username text, dist_meters float)
language sql
security definer
as $$
  select 
    p.username, 
    st_distance(ul.location, st_point(long, lat)::geography) as dist_meters
  from user_locations ul
  join profiles p on ul.user_id = p.id
  where st_dwithin(ul.location, st_point(long, lat)::geography, radius_meters)
  and ul.user_id != auth.uid() -- Exclude self
  order by ul.location <-> st_point(long, lat)::geography
  limit 20;
$$;


-- Create exercises table (can be populated from a seed script or API)
create table exercises (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  muscle_group text not null, -- e.g., 'chest', 'legs', 'back'
  equipment text not null, -- e.g., 'bodyweight', 'dumbbell', 'barbell'
  difficulty text check (difficulty in ('beginner', 'intermediate', 'advanced')),
  instructions text,
  video_url text
);

-- Create workouts table
create table workouts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  name text not null,
  scheduled_date date not null,
  completed boolean default false,
  created_at timestamp with time zone default now()
);

-- Create workout_items table (exercises in a workout)
create table workout_items (
  id uuid default gen_random_uuid() primary key,
  workout_id uuid references workouts(id) on delete cascade not null,
  exercise_id uuid references exercises(id) not null,
  sets int,
  reps int,
  weight_kg numeric,
  order_index int
);

-- Create meals table
create table meals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  title text not null,
  spoonacular_id int, -- ID from Spoonacular API
  ready_in_minutes int,
  servings int,
  price_per_serving numeric,
  image_url text,
  scheduled_date date not null,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),
  created_at timestamp with time zone default now()
);

-- Enable RLS for workouts and meals
alter table workouts enable row level security;
alter table workout_items enable row level security;
alter table meals enable row level security;

create policy "Users can text their own workouts" on workouts for all using (auth.uid() = user_id);
create policy "Users can text their own workout items" on workout_items for all using (
  exists (select 1 from workouts w where w.id = workout_items.workout_id and w.user_id = auth.uid())
);
create policy "Users can text their own meals" on meals for all using (auth.uid() = user_id);

-- Simple notification trigger (example for milestone logic)
create table notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  message text not null,
  read boolean default false,
  created_at timestamp with time zone default now()
);

alter table notifications enable row level security;
create policy "Users can view own notifications" on notifications for select using (auth.uid() = user_id);
