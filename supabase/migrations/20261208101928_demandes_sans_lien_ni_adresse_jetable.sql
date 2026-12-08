-- Les demandes sans compte n'apportent plus de lien ni d'adresse jetable (2026-12-08).
--
-- Du 9 novembre au 8 décembre 2026, un robot a rempli quatre fois « Demander
-- une démo » (établissements inventés, adresses jetables en .my.id) pour
-- glisser au bout du message un lien vers un faux partage de documents,
-- chaque fois sur un domaine enregistré la veille. La fonction `prevenir`
-- recopiait ce message dans l'alerte envoyée à l'éditeur, sous le nom de
-- Mirandola : de l'hameçonnage livré par notre propre e-mail.
--
-- `demande_suspecte(textes, email)` (interne, aucun droit) rend 'jetable'
-- pour une adresse d'un service jetable (le domaine ou un sous-domaine
-- d'une entrée de la liste), 'lien' pour une adresse web dans un champ
-- tapé, null sinon. `demander_demo` et `demander_espace_prof` la consultent
-- après la forme de l'adresse et rendent ce statut sans rien ranger ; l'écran
-- le dit en clair (`messageDemande` de src/etablissement.js). La liste est
-- mot pour mot celle de src/demande-filtre.js (test/demande-filtre.test.js).
-- Signatures, droits (anon compris), frein et déclencheurs inchangés.

create or replace function public.demande_suspecte(textes text[], email text)
returns text language sql immutable set search_path = '' as $$
  select case
    when exists (
      select 1 from unnest(array['my.id', 'yopmail.com', 'yopmail.fr', 'yopmail.net', 'jetable.org', 'mailinator.com',
        'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', 'grr.la', '10minutemail.com', 'temp-mail.org',
        'temp-mail.io', 'tempmail.com', 'tempmail.net', 'tmpmail.org', 'trashmail.com', 'trashmail.fr', 'getnada.com',
        'maildrop.cc', 'dispostable.com', 'throwawaymail.com', 'mohmal.com', 'emailondeck.com', 'fakeinbox.com',
        'tempail.com', 'mailnesia.com', 'moakt.com', 'burnermail.io', 'mail.tm', 'spamgourmet.com', 'mintemail.com']) j
      where split_part(lower(trim(coalesce(email, ''))), '@', 2) = j
         or split_part(lower(trim(coalesce(email, ''))), '@', 2) like '%.' || j)
      then 'jetable'
    when exists (
      select 1 from unnest(textes) t
      where coalesce(t, '') ~* '(https?://|\mwww\.|\m[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}/)')
      then 'lien'
  end
$$;
revoke all on function public.demande_suspecte(text[], text) from public, anon, authenticated;

create or replace function public.demander_demo(etab text, ville text, contact_nom text, fonction text, email text,
  tel text default ''::text, eleves integer default null::integer, message text default ''::text)
returns text language plpgsql security definer set search_path = '' as $function$
declare o uuid; ml text := lower(trim(coalesce(email, ''))); suspect text;
begin
  if length(trim(coalesce(etab, ''))) not between 2 and 120
     or length(trim(coalesce(contact_nom, ''))) not between 2 and 80 then return 'champs'; end if;
  if ml !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' or length(ml) > 120 then return 'email'; end if;
  if eleves is not null and eleves not between 1 and 100000 then return 'champs'; end if;
  suspect := public.demande_suspecte(array[etab, ville, contact_nom, fonction, tel, message], ml);
  if suspect is not null then return suspect; end if;
  if (select count(*) from public.org_suivi s where s.source = 'demande' and s.cree > now() - interval '1 hour') >= 20 then
    return 'trop';
  end if;
  if exists (select 1 from public.org_suivi s where s.source = 'demande' and s.contact_email = ml
             and s.cree > now() - interval '1 day') then
    return 'deja';
  end if;
  insert into public.orgs (code, name, kind, ville, offre)
  values (public.org_prefixe(etab), trim(etab), 'lycee', left(trim(coalesce(ville, '')), 80), 'demo')
  returning id into o;
  insert into public.org_suivi (org_id, statut, source, contact_nom, contact_fonction, contact_email, contact_tel,
                                eleves_estimes, message)
  values (o, 'prospect', 'demande', left(trim(contact_nom), 80), left(trim(coalesce(fonction, '')), 80), ml,
          left(trim(coalesce(tel, '')), 30), eleves, left(trim(coalesce(message, '')), 2000));
  return 'ok';
end $function$;

create or replace function public.demander_espace_prof(nom text, email text, tel text default ''::text,
  eleves integer default null::integer, message text default ''::text)
returns text language plpgsql security definer set search_path = '' as $function$
declare ml text := lower(trim(coalesce(email, ''))); suspect text;
begin
  if length(trim(coalesce(nom, ''))) not between 2 and 80 then return 'champs'; end if;
  if ml !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' or length(ml) > 120 then return 'email'; end if;
  if eleves is not null and eleves not between 1 and 1000 then return 'champs'; end if;
  suspect := public.demande_suspecte(array[nom, tel, message], ml);
  if suspect is not null then return suspect; end if;
  if (select count(*) from public.demandes_profs d where d.cree > now() - interval '1 hour') >= 20 then return 'trop'; end if;
  if exists (select 1 from public.demandes_profs d where d.email = ml and d.cree > now() - interval '1 day') then
    return 'deja';
  end if;
  insert into public.demandes_profs (nom, email, tel, eleves, message)
  values (left(trim(nom), 80), ml, left(trim(coalesce(tel, '')), 30), eleves, left(trim(coalesce(message, '')), 2000));
  return 'ok';
end $function$;
