// Les e-mails d'une demande de démo (supabase/functions/_shared/courriels.js,
// fonction `prevenir`) : tout ce que la demande dit, rien d'injecté, un
// texte brut avec le HTML, et jamais deux fois la même demande.
import { describe, expect, it } from 'vitest';
import { accuseDemande, accuseDemandeProf, alerteDemande, alerteDemandeProf, aPrevenir, aPrevenirProf, desarme, envoiBrevo } from '../supabase/functions/_shared/courriels.js';

const d = { source: 'demande', etab: 'Lycée Victor Hugo', ville: 'Lyon', contact_nom: 'Claire Martin', contact_fonction: 'Proviseure adjointe',
  contact_email: 'claire@exemple.fr', contact_tel: '', eleves_estimes: 450, message: 'Pour la rentrée <b>2027</b>', cree: '2026-11-02T10:00:00Z', prevenu_le: null };

describe('l’alerte à l’éditeur', () => {
  it('dit tout ce que la demande dit, et mène à la console', () => {
    const c = alerteDemande(d);
    expect(c.sujet).toBe('Demande de démo : Lycée Victor Hugo (Lyon)');
    for (const t of ['Lycée Victor Hugo', 'Claire Martin', 'Proviseure adjointe', 'claire@exemple.fr', '450']) expect(c.html).toContain(t);
    expect(c.html).toContain('https://mirandola.fr/admin');
    expect(c.texte).toContain('Élèves : 450');
    expect(c.html).not.toContain('Téléphone');                       // un champ vide ne s'affiche pas
  });
  it('rien de ce qu’a tapé le visiteur n’entre dans le HTML tel quel', () => {
    const c = alerteDemande(d);
    expect(c.html).toContain('&lt;b&gt;2027&lt;/b&gt;');
    expect(c.html).not.toContain('<b>2027</b>');
  });
});

describe('l’accusé de réception', () => {
  it('salue par le prénom, nomme l’établissement, dit la suite', () => {
    const c = accuseDemande(d);
    expect(c.html).toContain('Bonjour Claire');
    expect(c.texte).toContain('Lycée Victor Hugo');
    expect(c.texte).toContain('30 jours, 60 élèves');
    expect(c.texte).not.toMatch(/—/);
  });
});

describe('l’envoi', () => {
  it('ce que reçoit Brevo : l’expéditeur, le destinataire, la réponse, les deux versions', () => {
    const e = envoiBrevo({ de: 'noreply@mirandola.fr', a: 'editeur@exemple.fr', repondreA: 'claire@exemple.fr', courriel: alerteDemande(d) });
    expect(e).toMatchObject({ sender: { email: 'noreply@mirandola.fr', name: 'Mirandola' }, to: [{ email: 'editeur@exemple.fr' }],
      replyTo: { email: 'claire@exemple.fr' } });
    expect(e.htmlContent).toContain('<!doctype html>');
    expect(e.textContent).toContain('Lycée Victor Hugo');
  });
  it('une demande se prévient une fois, et seulement fraîche', () => {
    const t = Date.parse('2026-11-02T10:30:00Z');
    expect(aPrevenir(d, t)).toBe(true);
    expect(aPrevenir({ ...d, prevenu_le: '2026-11-02T10:00:05Z' }, t)).toBe(false);
    expect(aPrevenir({ ...d, source: 'editeur' }, t)).toBe(false);
    expect(aPrevenir(d, Date.parse('2026-11-02T13:00:00Z'))).toBe(false);
    expect(aPrevenir(null, t)).toBe(false);
  });
});

/* La demande d'un professeur particulier (2026-11-13) : rien de Campus, ni
   d'établissement. */
describe('la demande d’un professeur particulier', () => {
  const d = { nom: 'Marie Curie', email: 'marie@exemple.fr', tel: '06 12 34 56 78', eleves: 12, message: 'Physique <b>', cree: '2026-11-13T10:00:00Z' };
  it('l’alerte : son nom, ses élèves, son message échappé, vers les comptes de la console', () => {
    const c = alerteDemandeProf(d);
    expect(c.sujet).toBe('Professeur particulier : Marie Curie');
    expect(c.html).toContain('12');
    expect(c.html).toContain('Physique &lt;b&gt;');
    expect(c.html).toContain('/admin/comptes');
    expect(c.texte).toContain('E-mail : marie@exemple.fr');
  });
  it('l’accusé : son prénom, son espace professeur, jamais Campus ni établissement', () => {
    const c = accuseDemandeProf(d);
    expect(c.html).toContain('Bonjour Marie');
    for (const t of [c.html, c.texte, c.sujet]) expect(t).not.toMatch(/Campus|établissement/);
  });
  it('prévenue une fois, et seulement fraîche', () => {
    const t = Date.parse('2026-11-13T10:05:00Z');
    expect(aPrevenirProf(d, t)).toBe(true);
    expect(aPrevenirProf({ ...d, prevenu_le: '2026-11-13T10:00:05Z' }, t)).toBe(false);
    expect(aPrevenirProf(d, Date.parse('2026-11-13T13:00:00Z'))).toBe(false);
    expect(aPrevenirProf(null, t)).toBe(false);
  });
});

/* Jamais un lien livré par nos e-mails (2026-12-08) : un robot remplissait
   « Demander une démo » pour faire arriver, sous le nom de Mirandola, un lien
   d'hameçonnage chez l'éditeur. La base refuse les liens ; ici, le second
   rempart : ni lien cliquable, ni domaine que Gmail transformerait en lien. */
describe('un lien tapé dans une demande est désarmé', () => {
  const piege = { ...d, etab: 'Dalidec http://piege.online', ville: 'www.piege.online', contact_nom: 'Bob piege.online',
    contact_email: 'bob@exemple.fr', message: 'Quel tarif ? Voir la page : https://drshare.online/fr/sw/mirandola' };
  it('l’alerte, son objet, son texte brut : plus aucun domaine piégé', () => {
    const c = alerteDemande(piege);
    for (const t of [c.html, c.texte, c.sujet]) expect(t).not.toMatch(/drshare\.online|piege\.online|\/fr\/sw\//);
    expect(c.html).not.toMatch(/href="[^"]*(drshare|piege)/);
    expect(c.html).toContain('[lien retiré : drshare[.]online]');
    expect(c.texte).toContain('E-mail : bob@exemple.fr');                    // l'adresse, on y répond : intacte
  });
  it('l’accusé de réception non plus', () => {
    const c = accuseDemande(piege);
    for (const t of [c.html, c.texte, c.sujet]) expect(t).not.toMatch(/piege\.online/);
  });
  it('le professeur particulier de même', () => {
    const c = alerteDemandeProf({ nom: 'Marie www.piege.online', email: 'marie@exemple.fr', message: 'https://drshare.online/x' });
    for (const t of [c.html, c.texte, c.sujet]) expect(t).not.toMatch(/drshare\.online|piege\.online/);
  });
  it('desarme : rien ne change dans une demande honnête', () => {
    for (const t of ['Lycée Victor Hugo', 'Pour nos 3e, 1/2 journée de 3.5 h ?', 'M. Dupont', ''])
      expect(desarme(t)).toBe(t);
    expect(desarme(null)).toBe('');
  });
});
