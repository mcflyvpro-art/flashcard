// « Demander une démo » sans lien ni robot (2026-12-08). Du 9 novembre au 8
// décembre 2026, un robot a rempli ce formulaire quatre fois — adresse
// jetable, lien d'hameçonnage au bout du message — pour que notre propre
// e-mail d'alerte le livre à l'éditeur. La base refuse un lien et une
// adresse jetable et l'écran le dit ; un champ invisible, qu'un robot
// remplit, fait dire merci sans rien envoyer.
import { test, expect } from '@playwright/test';
import { brancher, nouveauStore } from './faux-supabase.js';
import { etab } from './faux-etablissement.js';

const remplir = async (page, message, email = 'direction@lycee-hugo.fr') => {
  await page.getByLabel('Établissement').fill('Lycée Victor Hugo');
  await page.getByLabel('Ville').fill('Lyon');
  await page.getByLabel('Votre nom').fill('Claire Martin');
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Votre besoin').fill(message);
};
const demandes = store => etab(store).orgs.filter(o => o.suivi.source === 'demande');

test('un lien ou une adresse jetable sont refusés en clair ; corrigée, la demande part', async ({ page }) => {
  const store = nouveauStore();
  await brancher(page, store, { navigateur: true });
  await page.goto('./demande-demo');
  await remplir(page, 'Quel tarif ? Voir la page : https://drshare.online/fr/sw/mirandola');
  await page.getByRole('button', { name: 'Demander une démo' }).click();
  await expect(page.locator('.dd-rep')).toContainText('Retirez l’adresse web', { timeout: 10000 });
  expect(demandes(store)).toHaveLength(0);

  await page.getByLabel('Votre besoin').fill('Pour nos 3e et 2nde, à la rentrée.');
  await page.getByLabel('E-mail').fill('claire@lemail.my.id');
  await page.getByRole('button', { name: 'Demander une démo' }).click();
  await expect(page.locator('.dd-rep')).toContainText('adresse e-mail durable');
  expect(demandes(store)).toHaveLength(0);

  await page.getByLabel('E-mail').fill('claire@lycee-hugo.fr');
  await page.getByRole('button', { name: 'Demander une démo' }).click();
  await expect(page.locator('.dd-merci')).toContainText('Merci', { timeout: 10000 });
  expect(demandes(store).map(o => o.suivi.message)).toEqual(['Pour nos 3e et 2nde, à la rentrée.']);
});

test('un robot qui remplit le champ invisible : merci, et rien ne part', async ({ page }) => {
  const store = nouveauStore();
  await brancher(page, store, { navigateur: true });
  await page.goto('./demande-demo');
  await remplir(page, 'Une demande parfaitement normale.');
  // ce qu'un humain ne voit ni n'atteint : hors de l'écran, hors du clavier, caché aux lecteurs d'écran
  const piege = page.locator('#dd-site');
  await expect(piege).toHaveAttribute('tabindex', '-1');
  expect(await piege.evaluate(e => e.getBoundingClientRect().right < 0)).toBe(true);
  await piege.fill('https://drshare.online', { force: true });
  await page.getByRole('button', { name: 'Demander une démo' }).click();
  await expect(page.locator('.dd-merci')).toContainText('Merci', { timeout: 10000 });
  expect(demandes(store)).toHaveLength(0);
  expect(store.journal.filter(l => l.includes('demander_demo'))).toEqual([]);
});
