-- À coller dans Supabase > SQL Editor (étape "recettes" et "planning").
create table public.recettes (
  id uuid primary key default gen_random_uuid(),
  auteur uuid not null references auth.users(id) on delete cascade default auth.uid(),
  titre text not null,
  repas text not null check (repas in ('petit-déjeuner','déjeuner','dîner','collation')),
  moment text check (moment in ('avant entraînement','après entraînement','autre')),
  ingredients text not null,
  etapes text not null,
  cree_le timestamptz not null default now()
);
create table public.planning (
  id uuid primary key default gen_random_uuid(),
  utilisateur uuid not null references auth.users(id) on delete cascade default auth.uid(),
  titre text not null,
  categorie text not null check (categorie in ('séance','cours','travail','autre')),
  seance_slug text,
  jour smallint not null check (jour between 1 and 7),
  debut time not null,
  fin time not null
);
alter table public.recettes enable row level security;
alter table public.planning enable row level security;
create policy "recettes lisibles par les connectés" on public.recettes for select to authenticated using (true);
create policy "ajout de ses recettes" on public.recettes for insert to authenticated with check (auth.uid() = auteur);
create policy "modif/suppression de ses recettes" on public.recettes for all to authenticated using (auth.uid() = auteur);
create policy "planning privé" on public.planning for all to authenticated using (auth.uid() = utilisateur) with check (auth.uid() = utilisateur);
