create table if not exists public.demo_requests (
 id uuid primary key, alias varchar(32) not null, card_slug text not null, card_name text not null,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.demo_requests enable row level security;
-- Aucune policy publique. Seules les routes serveur avec la clé service_role accèdent à la table.
create index if not exists demo_requests_created_idx on public.demo_requests(created_at desc);
