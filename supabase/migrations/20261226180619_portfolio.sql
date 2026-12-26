create table public.categories (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    slug text not null unique,
    description text,
    created_at timestamptz not null default now()
);

create table public.projects (
    id text primary key default gen_random_uuid()::text,
    title text not null,
    description text not null,
    image_url text not null default '',
    tags text[] not null default '{}',
    category_id uuid not null references public.categories (id) on delete restrict,
    link text,
    github_url text,
    featured boolean not null default false,
    created_at timestamptz not null default now()
);

create index projects_category_id_idx on public.projects (category_id);

alter table public.categories enable row level security;
alter table public.projects enable row level security;

revoke all on public.categories, public.projects from public, anon, authenticated;
grant select on public.categories, public.projects to anon, authenticated;
grant insert, update, delete on public.categories, public.projects to authenticated;

create policy "Anyone can read categories"
on public.categories for select to anon, authenticated using (true);

create policy "Anyone can read projects"
on public.projects for select to anon, authenticated using (true);

create policy "Portfolio admins can manage categories"
on public.categories for all to authenticated
using ((select auth.jwt() -> 'app_metadata' -> 'portfolio_admin') = 'true'::jsonb)
with check ((select auth.jwt() -> 'app_metadata' -> 'portfolio_admin') = 'true'::jsonb);

create policy "Portfolio admins can manage projects"
on public.projects for all to authenticated
using ((select auth.jwt() -> 'app_metadata' -> 'portfolio_admin') = 'true'::jsonb)
with check ((select auth.jwt() -> 'app_metadata' -> 'portfolio_admin') = 'true'::jsonb);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'portfolio-images', 'portfolio-images', true, 5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
);

create policy "Portfolio admins can upload portfolio images"
on storage.objects for insert to authenticated
with check (
    bucket_id = 'portfolio-images'
    and (select auth.jwt() -> 'app_metadata' -> 'portfolio_admin') = 'true'::jsonb
);
