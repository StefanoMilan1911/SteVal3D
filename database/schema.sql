-- SteVal su NEON: schema completo. Incollalo TUTTO nel SQL Editor di Neon (progetto SteVal, branch production) e premi Run.
-- Poi registra il tuo account admin sul sito e esegui make-admin.sql.
-- Prerequisito: Data API attivo con Neon Auth (esistono i ruoli "anonymous" e "authenticated" e la funzione auth.user_id()).

-- ========== TABELLE ==========
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 120),
  title_en text not null default '' check (char_length(title_en) <= 120),
  description text not null default '' check (char_length(description) <= 4000),
  description_en text not null default '' check (char_length(description_en) <= 4000),
  category text not null default 'General' check (char_length(category) <= 40),
  price numeric(10,2) not null default 0 check (price >= 0),
  marketplace_price numeric(10,2) not null default 0 check (marketplace_price >= 0),
  marketplace_name text not null default '' check (char_length(marketplace_name) <= 40),
  marketplace_url text not null default '' check (marketplace_url = '' or marketplace_url ~* '^https?://'),
  images text[] not null default '{}',
  variants jsonb not null default '[]'::jsonb check (jsonb_typeof(variants) = 'array')
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id text,
  status text not null default 'new' check (status in ('new','confirmed','printing','shipped','done','cancelled')),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (email ~* '^\S+@\S+\.\S+$' and char_length(email) <= 120),
  phone text not null default '' check (char_length(phone) <= 30),
  note text not null default '' check (char_length(note) <= 1000),
  items jsonb not null,
  total numeric(10,2) not null default 0
);
create index if not exists orders_user_idx on public.orders(user_id);
create index if not exists orders_email_idx on public.orders(lower(email), created_at);

-- Chi può gestire il negozio. I clienti registrati NON sono qui.
create table if not exists public.admins (
  user_id text primary key
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = (select auth.user_id()));
$$;
grant execute on function public.is_admin() to anonymous, authenticated;

-- Ordine: tutto ricalcolato dal server. Il browser non può falsificare prezzi, stato, data o utente.
create or replace function public.compute_order() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  it jsonb; g jsonb; o jsonb; p record;
  lines jsonb := '[]'::jsonb; sel jsonb; chosen text; ok boolean;
  t numeric := 0; unit numeric; q int;
begin
  if jsonb_typeof(new.items) <> 'array' then raise exception 'invalid items'; end if;
  if jsonb_array_length(new.items) > 30 then raise exception 'too many items'; end if;

  -- anti-spam: al massimo 5 ordini all'ora per la stessa email
  if (select count(*) from public.orders
        where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many orders, try later';
  end if;

  for it in select * from jsonb_array_elements(new.items) loop
    select * into p from public.products where id = (it->>'id')::uuid;
    if found then
      q := least(greatest(coalesce((it->>'qty')::int, 1), 1), 99);
      unit := p.price; sel := '{}'::jsonb;
      for g in select * from jsonb_array_elements(coalesce(p.variants, '[]'::jsonb)) loop
        chosen := it->'opts'->>(g->>'name'); ok := false;
        for o in select * from jsonb_array_elements(g->'options') loop
          if o->>'label' = chosen then
            unit := unit + coalesce((o->>'price_delta')::numeric, 0);
            sel := sel || jsonb_build_object(g->>'name', o->>'label');
            ok := true; exit;
          end if;
        end loop;
        if not ok then raise exception 'invalid option for %', g->>'name'; end if;
      end loop;
      lines := lines || jsonb_build_object('id', p.id, 'title', p.title, 'price', round(unit, 2), 'qty', q, 'opts', sel);
      t := t + round(unit, 2) * q;
    end if;
  end loop;
  if jsonb_array_length(lines) = 0 then raise exception 'no valid items'; end if;
  new.items := lines; new.total := round(t, 2);
  new.status := 'new'; new.user_id := (select auth.user_id()); new.created_at := now();
  return new;
end $$;

drop trigger if exists orders_compute on public.orders;
create trigger orders_compute before insert on public.orders
for each row execute function public.compute_order();

-- ========== PERMESSI + SICUREZZA (RLS) ==========
-- Prima i permessi minimi per ruolo, poi le regole per riga.
revoke all on public.products, public.orders, public.admins from anonymous, authenticated;
grant usage on schema public to anonymous, authenticated;
grant select on public.products to anonymous, authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert on public.orders to anonymous, authenticated;
grant select, update on public.orders to authenticated;
grant select on public.admins to authenticated;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.admins enable row level security;

drop policy if exists "products public read" on public.products;
drop policy if exists "products admin insert" on public.products;
drop policy if exists "products admin update" on public.products;
drop policy if exists "products admin delete" on public.products;
drop policy if exists "orders public insert" on public.orders;
drop policy if exists "orders read own or admin" on public.orders;
drop policy if exists "orders admin update" on public.orders;
drop policy if exists "admins read self" on public.admins;

create policy "products public read" on public.products for select to anonymous, authenticated using (true);
create policy "products admin insert" on public.products for insert to authenticated with check (public.is_admin());
create policy "products admin update" on public.products for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "products admin delete" on public.products for delete to authenticated using (public.is_admin());

create policy "orders public insert" on public.orders for insert to anonymous, authenticated with check (true);
create policy "orders read own or admin" on public.orders for select to authenticated using (public.is_admin() or user_id = (select auth.user_id()));
create policy "orders admin update" on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admins read self" on public.admins for select to authenticated using (user_id = (select auth.user_id()));
