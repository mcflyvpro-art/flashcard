/* ══════════ ce qu'une demande sans compte n'apporte jamais (2026-12-08) ══════════
   Les formulaires « Demander une démo » et « Ouvrir mon espace » sont
   ouverts à tous, et leur contenu arrive dans la boîte de l'éditeur sous
   le nom de Mirandola (fonction `prevenir`). Du 9 novembre au 8 décembre
   2026, un robot s'en est servi pour l'hameçonner : quatre demandes
   inventées (« Secafi Expertise », « Dalidec & Associés »), une adresse
   jetable en .my.id, et au bout du message un lien vers un faux partage de
   documents, sur un domaine enregistré la veille et préparé pour lui
   (…/fr/sw/mirandola). Le lien était la charge ; notre propre e-mail, le
   moyen de passer les filtres.

   Deux refus, en clair pour un humain qui se serait trompé :
   - `lien` : une adresse web dans n'importe quel champ tapé (établissement,
     ville, nom, fonction, téléphone, message). Une vraie direction n'a pas
     besoin d'un lien pour demander une démo ; on lui répond par e-mail.
   - `jetable` : une adresse e-mail d'un service jetable — la réponse ne
     l'atteindrait pas, et c'est la signature des robots.

   **La base tranche** (`demande_suspecte`, migration 20261208101928) :
   le robot peut appeler l'API sans passer par le formulaire. Ses listes
   sont mot pour mot celles d'ici (test/demande-filtre.test.js les
   compare) ; ce module sert à la base locale (démo, parcours) et aux tests.
   Sans dépendance. */

// http://…, https://…, www.…, ou un domaine suivi d'un chemin (« site.online/fr/… »)
const LIEN = /(https?:\/\/|\bwww\.|\b[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}\/)/i;

/* Les services jetables les plus vus. Une entrée vaut le domaine et tous
   ses sous-domaines (« my.id » couvre lemail.my.id, probox.my.id…). */
export const JETABLES = ['my.id', 'yopmail.com', 'yopmail.fr', 'yopmail.net', 'jetable.org', 'mailinator.com',
  'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', 'grr.la', '10minutemail.com', 'temp-mail.org',
  'temp-mail.io', 'tempmail.com', 'tempmail.net', 'tmpmail.org', 'trashmail.com', 'trashmail.fr', 'getnada.com',
  'maildrop.cc', 'dispostable.com', 'throwawaymail.com', 'mohmal.com', 'emailondeck.com', 'fakeinbox.com',
  'tempail.com', 'mailnesia.com', 'moakt.com', 'burnermail.io', 'mail.tm', 'spamgourmet.com', 'mintemail.com'];

export const aUnLien = t => LIEN.test(String(t == null ? '' : t));

export function jetable(email) {
  const dom = String(email || '').trim().toLowerCase().split('@')[1] || '';
  return JETABLES.some(j => dom === j || dom.endsWith('.' + j));
}

/* `textes` : chaque champ tapé, sauf l'adresse e-mail. Rend 'jetable',
   'lien' ou null — dans cet ordre, comme la base. */
export function suspecte(textes, email) {
  if (jetable(email)) return 'jetable';
  if (textes.some(aUnLien)) return 'lien';
  return null;
}
