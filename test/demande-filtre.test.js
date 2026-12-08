import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { URL } from 'node:url';
import { JETABLES, aUnLien, jetable, suspecte } from '../src/demande-filtre.js';
import { messageDemande } from '../src/etablissement.js';
import { nouveauStore, repondre } from '../src/base-locale/serveur.js';
import { repondreComptes } from '../src/base-locale/comptes.js';

/* Les demandes sans compte (2026-12-08) : un robot remplissait « Demander
   une démo » pour faire livrer un lien d'hameçonnage par notre propre
   e-mail. La base tranche (`demande_suspecte`, sa dernière définition) : sa
   liste doit être celle d'ici, mot pour mot, sinon la démo et la vraie base
   ne refusent pas la même chose. */
const dossier = 'supabase/migrations/';
const sql = readdirSync(dossier).sort().map(f => readFileSync(dossier + f, 'utf8'))
  .filter(t => t.includes('function public.demande_suspecte(')).at(-1);

describe('la liste de la base et celle d’ici', () => {
  it('mot pour mot', () => {
    const m = sql.match(/unnest\(array\[([^\]]*)\]\) j/);
    expect(m[1].match(/'([^']*)'/g).map(x => x.slice(1, -1))).toEqual(JETABLES);
  });
  it('la même forme de lien', () => {
    expect(sql).toContain(String.raw`'(https?://|\mwww\.|\m[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}/)'`);
  });
});

describe('ce que le robot envoyait', () => {
  const robot = ['Dalidec & Associés', 'Sainte-Croix-du-Mont', 'Dalidec', 'Autre', '0623926179',
    'Quel tarif pour la version Ultra ? Voir la page : https://drshare.online/fr/sw/mirandola'];
  it('son adresse jetable d’abord, puis son lien', () => {
    expect(suspecte(robot, 'david.dalidec2693@lemail.my.id')).toBe('jetable');
    expect(suspecte(robot, 'alexis.felten5844@probox.my.id')).toBe('jetable');
    expect(suspecte(robot, 'david@exemple.fr')).toBe('lien');
  });
});

describe('aUnLien', () => {
  it('toute forme d’adresse web', () => {
    for (const t of ['https://x.fr', 'HTTP://X.FR', 'voir www.exemple.com', 'drshare.online/fr/sw/x', 'a.b.c.io/'])
      expect(aUnLien(t), t).toBe(true);
  });
  it('jamais une demande honnête', () => {
    for (const t of ['Lycée Victor Hugo', 'Pour nos 3e et 2nde, 1/2 journée ?', 'Écrivez à principal@hugo.fr. Merci.',
      'M. Dupont', 'Proviseur adjoint / CPE', '04 00 00 00 00', '3.5 heures', '', null, undefined])
      expect(aUnLien(t), String(t)).toBe(false);
  });
});

describe('jetable', () => {
  it('le domaine et ses sous-domaines, sans casse', () => {
    expect(jetable('a@MY.ID')).toBe(true);
    expect(jetable('a@x.y.my.id')).toBe(true);
    expect(jetable(' A@YopMail.com ')).toBe(true);
  });
  it('un domaine qui lui ressemble sans en être', () => {
    expect(jetable('a@notmy.id')).toBe(false);
    expect(jetable('a@gmail.com')).toBe(false);
    expect(jetable('a@ac-lyon.fr')).toBe(false);
    expect(jetable('')).toBe(false);
  });
});

describe('l’écran dit chaque refus en clair', () => {
  it('lien et jetable ont leur message', () => {
    expect(messageDemande('lien')).toMatchObject({ ton: 'ko', titre: expect.stringContaining('adresse web') });
    expect(messageDemande('jetable')).toMatchObject({ ton: 'ko', titre: expect.stringContaining('durable') });
    expect(messageDemande('lien', true).ton).toBe('ko');
  });
});

describe('la base locale refuse comme la vraie, sans rien ranger', () => {
  const appel = (store, nom, body) => {
    const req = { method: 'POST', url: new URL(`http://x/rest/v1/rpc/${nom}`), headers: {}, body };
    return (repondreComptes(store, req) || repondre(store, req))[1];
  };
  it('demander_demo', () => {
    const store = nouveauStore();
    const base = { etab: 'Lycée Hugo', ville: 'Lyon', contact_nom: 'Mme Durand', fonction: 'Direction', email: 'd@hugo.fr' };
    expect(appel(store, 'demander_demo', { ...base, email: 'd@lemail.my.id' })).toBe('jetable');
    expect(appel(store, 'demander_demo', { ...base, message: 'voir https://piege.online' })).toBe('lien');
    expect(appel(store, 'demander_demo', base)).toBe('ok');
  });
  it('demander_espace_prof', () => {
    const store = nouveauStore();
    expect(appel(store, 'demander_espace_prof', { nom: 'Marie Curie', email: 'm@yopmail.com' })).toBe('jetable');
    expect(appel(store, 'demander_espace_prof', { nom: 'Marie Curie', email: 'm@exemple.fr', message: 'www.piege.online' })).toBe('lien');
    expect(appel(store, 'demander_espace_prof', { nom: 'Marie Curie', email: 'm@exemple.fr' })).toBe('ok');
    expect(store.demandesProfs).toHaveLength(1);
  });
});
