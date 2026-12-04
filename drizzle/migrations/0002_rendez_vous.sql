-- Rendez-vous pris depuis le site (/rendez-vous) : visio Zoom ou appel téléphonique.
-- Les horaires sont exprimés en heure de Guadeloupe (America/Guadeloupe, sans heure d'été).
-- Le public ne lit ni n'écrit aucune table : il passe par deux fonctions,
-- rdv_creneaux_libres() (les heures libres, rien d'autre) et rdv_reserver().
-- Le compte du studio (gwada.web.studio@gmail.com) gère tout depuis /admin/rendez-vous.
-- Migration rejouable sans effet de bord.

create table if not exists public.rdv_reglages (
  id boolean primary key default true check (id),
  duree_minutes integer not null default 30 check (duree_minutes between 15 and 120),
  delai_minimum_heures integer not null default 12 check (delai_minimum_heures between 0 and 336),
  horizon_jours integer not null default 30 check (horizon_jours between 1 and 120),
  lien_visio text check (
    lien_visio is null or (char_length(lien_visio) <= 500 and lien_visio ~ '^https://')
  ),
  modifie_le timestamptz not null default now()
);
--> statement-breakpoint
insert into public.rdv_reglages (id) values (true) on conflict (id) do nothing;
--> statement-breakpoint
-- Plages d'ouverture de chaque jour (1 = lundi … 7 = dimanche).
create table if not exists public.rdv_horaires (
  id uuid primary key default gen_random_uuid(),
  jour smallint not null check (jour between 1 and 7),
  debut time not null,
  fin time not null,
  check (fin > debut)
);
--> statement-breakpoint
-- Horaires de départ, seulement si aucun n'a encore été réglé : du lundi au vendredi,
-- 12 h - 14 h et 18 h - 19 h 30.
insert into public.rdv_horaires (jour, debut, fin)
select j, plage.debut, plage.fin
from generate_series(1, 5) as j
cross join (values (time '12:00', time '14:00'), (time '18:00', time '19:30')) as plage(debut, fin)
where not exists (select 1 from public.rdv_horaires);
--> statement-breakpoint
-- Jours sans rendez-vous (examens, congés…).
create table if not exists public.rdv_fermetures (
  jour date primary key,
  note text check (char_length(note) <= 200),
  ajoute_le timestamptz not null default now()
);
--> statement-breakpoint
create table if not exists public.rendez_vous (
  id uuid primary key default gen_random_uuid(),
  cree_le timestamptz not null default now(),
  debut timestamptz not null,
  fin timestamptz not null,
  mode text not null check (mode in ('visio', 'telephone')),
  objet text not null check (char_length(objet) between 1 and 80),
  nom text not null check (char_length(nom) between 1 and 120),
  entreprise text check (char_length(entreprise) <= 200),
  email text check (char_length(email) <= 200),
  telephone text check (char_length(telephone) <= 60),
  message text check (char_length(message) <= 2000),
  fuseau text check (char_length(fuseau) <= 64),
  langue text not null default 'fr' check (langue in ('fr', 'en')),
  source text check (char_length(source) <= 60),
  statut text not null default 'confirme' check (statut in ('confirme', 'annule')),
  check (fin > debut),
  -- Deux rendez-vous confirmés ne peuvent jamais se chevaucher, même envoyés à la même seconde.
  constraint rendez_vous_sans_chevauchement
    exclude using gist (tstzrange(debut, fin) with &&) where (statut = 'confirme')
);
--> statement-breakpoint
create index if not exists rendez_vous_debut_idx on public.rendez_vous (debut);
--> statement-breakpoint
alter table public.rdv_reglages enable row level security;
--> statement-breakpoint
alter table public.rdv_horaires enable row level security;
--> statement-breakpoint
alter table public.rdv_fermetures enable row level security;
--> statement-breakpoint
alter table public.rendez_vous enable row level security;
--> statement-breakpoint
revoke all on public.rdv_reglages, public.rdv_horaires, public.rdv_fermetures, public.rendez_vous
  from anon, authenticated;
--> statement-breakpoint
grant all on public.rdv_reglages, public.rdv_horaires, public.rdv_fermetures, public.rendez_vous
  to service_role;
--> statement-breakpoint
grant select on public.rdv_reglages to authenticated;
--> statement-breakpoint
grant update (duree_minutes, delai_minimum_heures, horizon_jours, lien_visio, modifie_le)
  on public.rdv_reglages to authenticated;
--> statement-breakpoint
grant select, insert, update, delete on public.rdv_horaires to authenticated;
--> statement-breakpoint
grant select, insert, update, delete on public.rdv_fermetures to authenticated;
--> statement-breakpoint
grant select, delete on public.rendez_vous to authenticated;
--> statement-breakpoint
grant update (statut) on public.rendez_vous to authenticated;
--> statement-breakpoint
drop policy if exists "Admin lit les reglages" on public.rdv_reglages;
--> statement-breakpoint
create policy "Admin lit les reglages" on public.rdv_reglages
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin modifie les reglages" on public.rdv_reglages;
--> statement-breakpoint
create policy "Admin modifie les reglages" on public.rdv_reglages
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin gere les horaires" on public.rdv_horaires;
--> statement-breakpoint
create policy "Admin gere les horaires" on public.rdv_horaires
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin gere les jours fermes" on public.rdv_fermetures;
--> statement-breakpoint
create policy "Admin gere les jours fermes" on public.rdv_fermetures
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin lit les rendez-vous" on public.rendez_vous;
--> statement-breakpoint
create policy "Admin lit les rendez-vous" on public.rendez_vous
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin modifie les rendez-vous" on public.rendez_vous;
--> statement-breakpoint
create policy "Admin modifie les rendez-vous" on public.rendez_vous
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
drop policy if exists "Admin efface les rendez-vous" on public.rendez_vous;
--> statement-breakpoint
create policy "Admin efface les rendez-vous" on public.rendez_vous
  for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'gwada.web.studio@gmail.com');
--> statement-breakpoint
-- Créneaux encore libres, du délai minimum jusqu'à l'horizon. Seules les heures sortent.
create or replace function public.rdv_creneaux_libres()
returns table (debut timestamptz, fin timestamptz)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with reglages as (
    select duree_minutes, delai_minimum_heures, horizon_jours
    from public.rdv_reglages
    where id
  ),
  jours as (
    select (aujourdhui + n)::date as jour
    from reglages,
      lateral (select (now() at time zone 'America/Guadeloupe')::date as aujourdhui) as base,
      generate_series(0, reglages.horizon_jours) as n
  ),
  plages as (
    select jours.jour, h.debut, h.fin
    from jours
    join public.rdv_horaires h on h.jour = extract(isodow from jours.jour)
    where not exists (select 1 from public.rdv_fermetures f where f.jour = jours.jour)
  ),
  creneaux as (
    select
      ((plages.jour + plages.debut) at time zone 'America/Guadeloupe')
        + make_interval(mins => n * reglages.duree_minutes) as debut,
      ((plages.jour + plages.fin) at time zone 'America/Guadeloupe') as fin_plage,
      make_interval(mins => reglages.duree_minutes) as duree
    from plages
    cross join reglages
    cross join lateral generate_series(
      0,
      floor(extract(epoch from (plages.fin - plages.debut)) / 60 / reglages.duree_minutes)::int - 1
    ) as n
  )
  select distinct c.debut, c.debut + c.duree as fin
  from creneaux c
  cross join reglages
  where c.debut + c.duree <= c.fin_plage
    and c.debut >= now() + make_interval(hours => reglages.delai_minimum_heures)
    and c.debut < now() + make_interval(days => reglages.horizon_jours)
    and not exists (
      select 1
      from public.rendez_vous v
      where v.statut = 'confirme'
        and tstzrange(v.debut, v.fin) && tstzrange(c.debut, c.debut + c.duree)
    )
  order by c.debut;
$$;
--> statement-breakpoint
-- Réserve un créneau libre. Les erreurs remontent sous la forme « rdv_… » pour être traduites
-- sur le site.
create or replace function public.rdv_reserver(
  p_debut timestamptz,
  p_mode text,
  p_objet text,
  p_nom text,
  p_entreprise text default null,
  p_email text default null,
  p_telephone text default null,
  p_message text default null,
  p_fuseau text default null,
  p_langue text default 'fr',
  p_source text default null
)
returns json
language plpgsql
volatile
security definer
set search_path = public, pg_temp
as $$
declare
  v_nom text := nullif(btrim(coalesce(p_nom, '')), '');
  v_email text := nullif(lower(btrim(coalesce(p_email, ''))), '');
  v_telephone text := nullif(btrim(coalesce(p_telephone, '')), '');
  v_chiffres text;
  v_fin timestamptz;
  v_id uuid;
  v_lien text;
begin
  if v_nom is null then
    raise exception 'rdv_nom_manquant';
  end if;
  if p_mode is null or p_mode not in ('visio', 'telephone') then
    raise exception 'rdv_mode_invalide';
  end if;
  if p_mode = 'visio' and v_email is null then
    raise exception 'rdv_email_manquant';
  end if;
  if p_mode = 'telephone' and v_telephone is null then
    raise exception 'rdv_telephone_manquant';
  end if;
  if v_email is not null
    and (char_length(v_email) > 200 or v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$') then
    raise exception 'rdv_email_invalide';
  end if;
  v_chiffres := regexp_replace(coalesce(v_telephone, ''), '\D', '', 'g');
  if v_telephone is not null and (char_length(v_telephone) > 60 or length(v_chiffres) < 9) then
    raise exception 'rdv_telephone_invalide';
  end if;

  -- Contre les abus : deux rendez-vous à venir au plus par personne,
  -- et dix réservations par heure sur tout le site.
  if (
    select count(*)
    from public.rendez_vous r
    where r.statut = 'confirme'
      and r.debut > now()
      and (
        (v_email is not null and r.email = v_email)
        or (v_telephone is not null
          and regexp_replace(coalesce(r.telephone, ''), '\D', '', 'g') = v_chiffres)
      )
  ) >= 2 then
    raise exception 'rdv_limite_personne';
  end if;
  if (select count(*) from public.rendez_vous r where r.cree_le > now() - interval '1 hour') >= 10 then
    raise exception 'rdv_limite_globale';
  end if;

  select c.fin into v_fin from public.rdv_creneaux_libres() c where c.debut = p_debut;
  if v_fin is null then
    raise exception 'rdv_creneau_indisponible';
  end if;

  begin
    insert into public.rendez_vous (
      debut, fin, mode, objet, nom, entreprise, email, telephone, message, fuseau, langue, source
    )
    values (
      p_debut,
      v_fin,
      p_mode,
      left(coalesce(nullif(btrim(coalesce(p_objet, '')), ''), 'Autre'), 80),
      left(v_nom, 120),
      nullif(left(btrim(coalesce(p_entreprise, '')), 200), ''),
      v_email,
      v_telephone,
      nullif(left(btrim(coalesce(p_message, '')), 2000), ''),
      nullif(left(btrim(coalesce(p_fuseau, '')), 64), ''),
      case when p_langue = 'en' then 'en' else 'fr' end,
      nullif(left(btrim(coalesce(p_source, '')), 60), '')
    )
    returning id into v_id;
  exception
    when exclusion_violation then
      raise exception 'rdv_creneau_indisponible';
  end;

  select lien_visio into v_lien from public.rdv_reglages where id;

  return json_build_object(
    'id', v_id,
    'debut', p_debut,
    'fin', v_fin,
    'lien_visio', case when p_mode = 'visio' then v_lien end
  );
end;
$$;
--> statement-breakpoint
revoke all on function public.rdv_creneaux_libres() from public;
--> statement-breakpoint
revoke all on function public.rdv_reserver(
  timestamptz, text, text, text, text, text, text, text, text, text, text
) from public;
--> statement-breakpoint
grant execute on function public.rdv_creneaux_libres() to anon, authenticated, service_role;
--> statement-breakpoint
grant execute on function public.rdv_reserver(
  timestamptz, text, text, text, text, text, text, text, text, text, text
) to anon, authenticated, service_role;
