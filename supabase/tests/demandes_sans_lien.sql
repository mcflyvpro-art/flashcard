-- Tests de la migration 20261208101928_demandes_sans_lien_ni_adresse_jetable :
-- les demandes sans compte refusent un lien et une adresse jetable, sans
-- rien ranger ; une vraie demande passe toujours. Même mode que les autres :
-- transaction ANNULÉE, vrai rôle `anon`. (Une demande acceptée pose son appel
-- à prevenir dans la file de pg_net, annulée avec le reste : rien ne part.)

begin;

create table public.zz_res (n serial primary key, nom text, ok boolean, vu text);
grant all on public.zz_res to anon, authenticated;
grant all on sequence public.zz_res_n_seq to anon, authenticated;
create function public.zz_anon() returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('role', 'anon')::text, true);
  perform set_config('role', 'anon', true);
end $$;
create function public.zz_root() returns void language plpgsql as $$
begin perform set_config('role', 'postgres', true); end $$;
grant execute on function public.zz_anon(), public.zz_root() to anon, authenticated;

do $$
declare r text; n integer; orgs0 integer; profs0 integer;
begin
  select count(*) into orgs0 from public.orgs;
  select count(*) into profs0 from public.demandes_profs;
  perform public.zz_anon();

  -- ══════════ ce que le robot envoyait ══════════
  r := public.demander_demo('ZZ Dalidec & Associés', 'Sainte-Croix-du-Mont', 'Dalidec', 'Autre',
    'david.dalidec2693@lemail.my.id', '0600000000', null, 'Quel tarif ? Voir la page : https://dropshare.online/fr/sw/mirandola');
  insert into public.zz_res (nom, ok, vu) values ('la demande du robot : adresse jetable, refusée', r = 'jetable', r);
  r := public.demander_demo('ZZ Dalidec & Associés', 'Sainte-Croix-du-Mont', 'Dalidec', 'Autre',
    'david.dalidec@exemple.fr', '0600000000', null, 'Quel tarif ? Voir la page : https://dropshare.online/fr/sw/mirandola');
  insert into public.zz_res (nom, ok, vu) values ('… avec une vraie adresse, le lien la refuse', r = 'lien', r);

  -- ══════════ chaque forme de lien, chaque champ ══════════
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', '', 'm@exemple.fr', '', null, 'voir www.exemple.com');
  insert into public.zz_res (nom, ok, vu) values ('www. sans http : refusé', r = 'lien', r);
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', '', 'm@exemple.fr', '', null, 'voir drshare.online/fr/sw/x');
  insert into public.zz_res (nom, ok, vu) values ('un domaine suivi d''un chemin : refusé', r = 'lien', r);
  r := public.demander_demo('http://piege.online/x', 'Lyon', 'M. Martin', '', 'm@exemple.fr');
  insert into public.zz_res (nom, ok, vu) values ('un lien dans le nom de l''établissement : refusé', r = 'lien', r);
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', 'HTTPS://x.fr', 'm@exemple.fr');
  insert into public.zz_res (nom, ok, vu) values ('… dans la fonction, en capitales : refusé', r = 'lien', r);
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', '', 'm@sous.domaine.my.id');
  insert into public.zz_res (nom, ok, vu) values ('un sous-domaine d''un service jetable : refusé', r = 'jetable', r);
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', '', 'm@yopmail.com');
  insert into public.zz_res (nom, ok, vu) values ('yopmail : refusé', r = 'jetable', r);
  r := public.demander_demo('ZZ Lycée', 'Lyon', 'M. Martin', '', 'm@notmy.id');
  insert into public.zz_res (nom, ok, vu) values ('un domaine qui finit par « my.id » sans en être : accepté', r = 'ok', r);

  -- ══════════ une vraie demande passe ══════════
  r := public.demander_demo('ZZ Collège Hugo', 'Lyon', 'Mme Durand', 'Direction', 'principal@hugo-zz.fr', '04 00 00 00 00', 450,
    'Pour nos 3e et 2nde, 1/2 journée de formation ? Écrivez à principal@hugo-zz.fr. Merci.');
  insert into public.zz_res (nom, ok, vu) values ('une vraie demande (adresse, fraction, points) : acceptée', r = 'ok', r);

  -- ══════════ le professeur particulier, de même ══════════
  r := public.demander_espace_prof('Marie Curie', 'marie@mailinator.com');
  insert into public.zz_res (nom, ok, vu) values ('professeur : adresse jetable refusée', r = 'jetable', r);
  r := public.demander_espace_prof('Marie Curie', 'marie@exemple.fr', '', 3, 'mon site : https://piege.online');
  insert into public.zz_res (nom, ok, vu) values ('professeur : lien refusé', r = 'lien', r);
  r := public.demander_espace_prof('Marie Curie', 'marie@exemple.fr', '', 3, 'Physique-chimie, lycée');
  insert into public.zz_res (nom, ok, vu) values ('professeur : une vraie demande acceptée', r = 'ok', r);

  -- ══════════ rien de rangé pour un refus ══════════
  perform public.zz_root();
  select count(*) - orgs0 into n from public.orgs;
  insert into public.zz_res (nom, ok, vu) values ('seules les deux demandes acceptées ont créé un établissement', n = 2, n::text);
  select count(*) - profs0 into n from public.demandes_profs;
  insert into public.zz_res (nom, ok, vu) values ('… et une seule demande de professeur', n = 1, n::text);
  insert into public.zz_res (nom, ok, vu) values ('aucun lien rangé', not exists (select 1 from public.org_suivi
    where message ~* 'https?://|piege|dropshare') and not exists (select 1 from public.orgs where name ~* 'piege'), '');

  -- ══════════ les droits ══════════
  insert into public.zz_res (nom, ok, vu) values ('demande_suspecte : interne, ni anon ni authenticated',
    not has_function_privilege('anon', 'public.demande_suspecte(text[], text)', 'execute')
    and not has_function_privilege('authenticated', 'public.demande_suspecte(text[], text)', 'execute'), '');
  insert into public.zz_res (nom, ok, vu) values ('les deux formulaires restent ouverts à anon',
    has_function_privilege('anon', 'public.demander_demo(text, text, text, text, text, text, integer, text)', 'execute')
    and has_function_privilege('anon', 'public.demander_espace_prof(text, text, text, integer, text)', 'execute'), '');
end $$;

select count(*) filter (where ok) || '/' || count(*) as bilan,
       string_agg(case when not ok then nom || ' [' || coalesce(vu, '') || ']' end, ' ; ') as echecs
from public.zz_res;

rollback;
