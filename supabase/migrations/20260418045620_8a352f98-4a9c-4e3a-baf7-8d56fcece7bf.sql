-- Role enum + table
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  created_at timestamp with time zone not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Users can view their own roles"
on public.user_roles for select
to authenticated
using (auth.uid() = user_id);

create policy "Admins can manage roles"
on public.user_roles for all
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

-- Channels table
create table public.channels (
  id uuid primary key default gen_random_uuid(),
  channel_id text not null unique,
  channel_name text not null,
  subscriber_count bigint not null default 0,
  thumbnail_url text not null,
  channel_url text not null,
  created_at timestamp with time zone not null default now()
);

alter table public.channels enable row level security;

create policy "Channels are viewable by everyone"
on public.channels for select
to anon, authenticated
using (true);

create policy "Admins can insert channels"
on public.channels for insert
to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update channels"
on public.channels for update
to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete channels"
on public.channels for delete
to authenticated
using (public.has_role(auth.uid(), 'admin'));

create index idx_channels_created_at on public.channels(created_at desc);