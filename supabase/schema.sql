-- Rota Segura Escolar | Aluno 04
-- Cole no Supabase: SQL Editor > New query > Run

create table if not exists checkins_transporte (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null default auth.uid(),
  aluno_nome text not null,
  evento text not null check (evento in ('embarque', 'desembarque')),
  latitude float8,
  longitude float8,
  registrado_em timestamptz default now()
);

create index if not exists checkins_user_idx on checkins_transporte (user_id, registrado_em desc);

-- Row Level Security: cada usuário só enxerga/edita o que é dele
alter table checkins_transporte enable row level security;

drop policy if exists "select_proprios" on checkins_transporte;
create policy "select_proprios" on checkins_transporte
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "insert_proprios" on checkins_transporte;
create policy "insert_proprios" on checkins_transporte
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "update_proprios" on checkins_transporte;
create policy "update_proprios" on checkins_transporte
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "delete_proprios" on checkins_transporte;
create policy "delete_proprios" on checkins_transporte
  for delete to authenticated using (auth.uid() = user_id);
