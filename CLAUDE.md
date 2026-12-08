# Mirandola — consignes pour Claude

Mirandola est une PWA de révision (flashcards + moteur FSRS d'Anki) vendue en
**B2C** (élèves, étudiants) et en **B2B** (licences établissement : élèves,
professeurs, référents, éditeurs — modèle « à la Pronote »). Tout ce qui est
écrit ici doit tenir quand un lycée entier se connecte le même matin.

Langue : **français** partout — code commenté, messages de commit, réponses.

## Le nom : Mirandola (depuis le 2026-10-28)

L'app s'appelait **Folio** ; elle s'appelle **Mirandola** (d'après Pic de la
Mirandole), ses offres **Mirandola gratuit**, **Mirandola+** et **Mirandola
Campus**, son domaine **`https://mirandola.fr/`**. Partout où un humain lit
— app, démo, site, consoles, factures, e-mails, messages de la base
(migration `20261028090000`) —, plus un « Folio ». **Mais les noms internes
restent**, exprès : clés de stockage (`folio.*`, `cartes.*`), identifiants
de code (`aFolioPlus`, `sansFolioPlus`, `history.state.folio`, le cache
`folio-` du service worker), format de sauvegarde (`folio-bibliotheque`),
valeurs rangées en base (`org_echanges.de = 'folio'`), e-mails techniques
(`@eleves.folio.invalid`), noms des migrations et des tests SQL d'avant. Les
renommer couperait un appareil de ses données ou un fichier de son import :
ne jamais le faire. « folio » reste un pseudo réservé, « mirandola » aussi.
L'adresse de l'écran Mirandola+ est `…/mirandola-plus` (`…/folio-plus` se lit
encore). Ce qui suit dit « Mirandola » pour le produit ; un nom de fichier ou
d'identifiant en `folio` est exact tel qu'il est écrit.

## Le vocabulaire : classique (depuis le 2026-11-07)

Demandé : « enlève tout le vocabulaire du livre, remets du plus
traditionnel ». Partout où un humain lit — app, site, démo, textes du
cadre, adresses —, Mirandola parle comme les autres apps de flashcards :
un **paquet** (jamais un « livre »), des **cartes** ou des **flashcards**
(jamais des « pages »), **réviser** et une **révision** (jamais « lire »,
« lecture »), **Mes paquets**, **Mes amis** (plus le « Cercle des
lecteurs »), **Ma classe**, **Statistiques** (plus le « Journal de
lecture »), **Messages** (plus le « Courrier » ni les « lettres »), un
**membre** ou un **ami** (plus un « lecteur »), partager ou envoyer un
paquet (plus le « prêter ») ; les âges d'une carte : **Nouvelle, En
cours, Récente, Acquise, Suspendue** (`STATE` de `ui/carte-media.js`).
Restent exprès : une vraie page (page de paiement, page d'accueil, pages
d'une copie photographiée, pied de page, la syntaxe d'un PDF), « lettre » au
sens de l'alphabet (pseudo, écriture lettre à lettre), « lire à voix haute »,
« relis avant d'envoyer », « À lire aussi » d'un article du site, le pseudo
d'office « lecteur » (le même que `pseudo_neuf` en base). **Les noms internes
ne changent pas** (comme pour Folio) : identifiants (`deck`, `livre`,
`creerLivre`, `semerLivre`, `paintMenuDeck`), clés (`folio.livre`,
`RAISONS.livres`, `data-volet="livres"`), classes CSS (`dn-livre`,
`jr-livre`), fichiers (`ui/livre-pdf.js`, `src/pdf-livre.js`,
`src/livre-code.js`) — seul le texte bouge. **Les adresses** suivent :
`/eleve/paquets/…`, `…/revision`, `/statistiques`, `/messages`, `/amis`,
`/amis/liste`, `/profils/…` ; celles d'avant (`livres`, `lecture`,
`journal`, `courrier`, `cercle`, `lecteurs`) se lisent encore, rangées
APRÈS les nouvelles dans `ROUTES` (`test/routes.test.js`). Le test de la page
d'accueil refuse « livre », « bibliothèque » et « lecteur » dans son texte
(`test/site.test.js`). Un mot nouveau du champ lexical du livre dans un texte
visible est une régression.

## Chantier en cours : la page d'accueil publique

**`docs/LANDING.md` est son fichier de reprise** (demande, décisions, cases
à cocher, pièges) : une session qui reprend ce chantier le lit en entier
et fait la première case non cochée, puis commit + push après chaque case.

## Où on en est : PROGRESS.md

`PROGRESS.md` est la mémoire du projet. Il tient l'état de 148 tâches
chiffrées, réparties en 26 missions et 3 phases.

**Protocole, à suivre à la lettre — il est fait pour coûter le moins de
lecture possible :**

```sh
sed -n '1,20p' PROGRESS.md            # où on en est (20 lignes suffisent)
grep -A20 '^## M03' PROGRESS.md       # le détail d'une mission
grep -n '^- \[ \].*\[P0\]' PROGRESS.md  # ce qui reste avant le lancement
```

Ne jamais relire le fichier entier. Mettre à jour = changer `[ ]` en `[x]`
sur la ligne concernée, puis réécrire le bloc ÉTAT (CURSEUR, FAIT, DERNIER).

Une tâche ne se coche que si **sa preuve tourne au vert**. La preuve est
écrite sur la ligne : une commande, un chiffre, un rapport. Pas « ça a
l'air de marcher ».

## Architecture réelle (à ne pas supposer autrement)

- **Build Vite, sans framework ni dépendance à l'exécution.**
  - **Le site et l'app** (build multi-pages, `vite.config.js`), depuis le 2026-10-26 ;
    **dix pages de site** depuis le 2026-11-05 (le référencement, plus bas) :
    `index.html` — la **page d'accueil du site**, servie à `/` (B2C et B2B,
    tarifs, SEO ; tout son texte en HTML statique), `src/site/` pour son
    style et son script ; elle ne charge jamais l'app ni n'enregistre le
    service worker. Son premier script, **l'aiguillage**, envoie aussitôt à
    `/app` qui a une session (`localStorage['cartes.auth']`), l'icône
    installée ou l'app native, et tout lien de l'app (`?rejoindre=
    ?defi= ?club= ?go=`, `#s= #i=`, retours d'e-mail) : les QR imprimés et
    les liens fabriqués sur `SITE` continuent d'ouvrir l'app. `?site` force
    l'accueil. Son empreinte sha256 est dans la CSP de `vercel.json` — **appliquée** depuis le 2026-11-05, plus en observation : 0 violation sur toute la suite de parcours servie sous la même politique (`tools/pw-csp.config.js`), donc un script en ligne, une police ou une image d'ailleurs sont bloqués ; mesurer avant d'en ajouter une
    (`test/site.test.js` le vérifie, avec l'absence de tiret cadratin dans le
    texte affiché et ses teintes : une page, un livre, une matière y prend
    sa teinte du nuancier de l'app par `data-teinte`, recopiée de
    `src/couleurs.js` dans `site.css` — les pages dessinées sont celles de
    l'app, papier de la couverture et signet, et ce qui se compte est en
    azur, depuis le 2026-10-27). Ses images dans `public/site/` (logo, image de partage
    `og.jpg`, affiches des emplacements vidéo, **hors du cache du service
    worker**) : le logo se calcule (`python3 tools/logo.py`, qui réécrit aussi
    son « sprite » dans `index.html`), les affiches, l'image de partage et
    les captures du manifeste (`public/shots/`) se photographient dans la
    démo sans compte, à 10 h du matin (`node tools/affiches.js`, sur un
    `vite preview` au port 4190 ; des noms d'affiches pour n'en refaire que
    quelques-unes ; il marque les tutos de la démo comme vus, la Mirandola
    Academy aussi ; il clique les repères `data-r` de la barre, jamais ses
    libellés : écrit sur « Livres » et « Mes classes », il ne tournait plus
    depuis le vocabulaire du 2026-11-07, et les affiches du site montraient
    encore « Mes livres » — refaites le 2026-11-14, avec les images de
    partage, dont celle des tarifs qui annonçait l'ancien prix). **Le
    positionnement** (2026-11-14, demandé : « mets-moi le plus en avant, la
    meilleure alternative du marché ») : « L'alternative à Anki et Quizlet »
    en troisième pastille du héros (un lien vers le comparatif), dans la
    description de l'accueil, le titre, la description et le chapeau de
    `/anki-quizlet` et la FAQ — toujours en faits vérifiables (le moteur
    FSRS qu'Anki utilise aussi, sans réglage ; sans publicité ; l'IA), jamais
    « n° 1 » ni « le meilleur » dit comme un fait : une publicité comparative
    doit être objective et vérifiable, et `test/site.test.js` refuse déjà
    « le meilleur moteur au monde ». Dans Mirandola Campus, l'ordinateur de chaque rôle a, pour
    l'élève et le professeur, le même espace au téléphone posé contre lui
    (`#tel-campus`, écrans `data-onglet`, rangé pour le référent :
    `onglets()` de site.js, depuis le 2026-10-27). **Le même logo est celui de l'app**
    (2026-10-26) : `LOGO` de `src/icones.js` (`<img>` de `/site/logo.svg`,
    que le service worker garde hors ligne) en tête de la barre latérale et
    de la barre du haut (un bouton, `data-vers` : la première page du compte
    — jamais `data-r`, que les parcours ciblent ; au téléphone le logo seul)
    et sur l'écran d'ouverture ; les onglets du téléphone gardent leur titre
    en haut, sans logo (demandé le 2026-10-27) ; les icônes installées (`public/icons/*.png`) se
    photographient depuis `public/site/icone.svg` (`node tools/icones.js`).
    **Référencement** (2026-10-28, mirandola.fr ; « à fond » le 2026-11-02,
    **tout est dans `docs/SEO.md`**, y compris ce que l'utilisateur fait
    lui-même : Search Console, Bing, profils, liens) : titre et description
    sur les mots qu'on cherche (flashcards, IA, répétition espacée), balise
    canonique et `hreflang`, données structurées (Organization et WebSite
    avec leur `alternateName` et le logo, SoftwareApplication avec ses
    offres — Mirandola+ au mois et à l'année, Campus par place —, ses
    fonctions et ses captures), `public/robots.txt`. **Le site a dix pages**
    (2026-11-02 : sans plusieurs pages, ni sous-liens sous le résultat, ni
    place sur « répétition espacée » ou « Anki ou Quizlet » ; la neuvième,
    `/moteur`, le 2026-11-04 ; la dixième, `/academie`, le 2026-11-05) :
    `flashcards-ia.html`, `repetition-espacee.html` (un article, la courbe de
    l'oubli dessinée au build), `etablissements.html`, `professeurs.html`,
    `tarifs.html`, `anki-quizlet.html` (comparatif daté, marques citées),
    `a-propos.html` (Pic de la Mirandole ; la ville, distinguée de l'app en
    données structurées), **`moteur.html`** (2026-11-04, demandé : « ultra
    nerd, les maths en détail, pour impressionner » : FSRS-6 formule par
    formule en MathML natif — la courbe, l'intervalle, le départ, le gain
    après un succès, l'oubli, la difficulté, le jour même, le flou,
    l'équilibreur, la perte de l'optimiseur —, la table des 21 paramètres,
    le banc d'essai public `srs-benchmark` relevé ce jour-là, et quatre
    laboratoires : la courbe selon S et t, l'intervalle selon la rétention,
    une page sur un an selon ses notes, la mesure du banc. **Rien n'y est
    recopié** : `src/site/moteur-calc.js` (pur, sans DOM) appelle
    `src/fsrs.js`, et le gabarit écrit au build ses graphiques et ses tables
    (`@moteur-famille`, `@moteur-courbe`, `@moteur-gain`, `@moteur-banc`,
    `@moteur-simulation`, `@moteur-lignes`, `@moteur-bilan`,
    `@moteur-parametres`) ; `src/site/moteur.js` les redessine quand on joue,
    `src/site/moteur.css` (préfixe `m-`) ; `test/moteur.test.js` recalcule
    chaque chiffre que la page avance. Le site reçoit sa **propre copie** de
    chaque module de l'app qu'il importe — `src/fsrs.js`, `src/classe.js`,
    `src/defi.js` et ce qu'ils importent (`copiesDuSite` de `vite.config.js`,
    le même fichier sous le nom « …?site », 2026-11-18 ; `moteurDuSite`, qui
    ne copiait que le moteur, avant) : partagé, un module sortait de
    `app.js` en un morceau à part que l'app chargeait en plus, et chaque page
    du site téléchargeait tout `src/classe.js` et tout `src/defi.js` pour
    quatre fonctions de « J'ai un code » — 5,4 Ko ; l'accueil est passé de 52
    à 46,7 Ko, les autres pages de 41,1 à 35,9, le moteur de 53,1 à 47,9), **`academie.html`** (2026-11-05,
    la **Mirandola Academy**, demandée : « des vidéos tuto de tout dans
    l'app, pour tous les types de compte et d'interface — mobile, PC,
    référent, prof, élève ; pour l'instant pas de vidéo » : un tuto par
    geste, 13 pour l'élève, 11 pour le professeur, 9 pour le référent, chacun
    avec ses écrans — le référent au téléphone : ses codes et sa licence,
    comme dans l'app —, en vignettes « Bientôt » tant que la vidéo manque,
    le titre seul, sans description (2026-11-05 : la `ligne` d'un tuto ne
    sert plus qu'à la description de sa vidéo en données structurées) ;
    les rôles en ancres, pas en onglets, pour que tout se lise sans script ;
    le choix de l'écran et le lecteur par `src/site/academie-page.js`. **La
    liste est `src/site/academie.js`** (pur, `test/academie.test.js` : les
    voix — « tu » pour l'élève, « vous » sinon —, les écrans, une vidéo
    déclarée en entier) : le gabarit en écrit le catalogue (`@academie`) et,
    pour chaque tuto qui a sa vidéo, un VideoObject (`@academie-ld`, rien
    aujourd'hui). **Ajouter une vidéo** : le fichier sous
    `public/site/academie/` (hors du cache du service worker, comme tout
    `public/site/`), puis `video`, `affiche`, `date` et `duree` du tuto ; la
    carte devient un bouton qui ouvre le lecteur. Les scénarios se tournent
    dans la démo, `tools/academie/`), servies à leur adresse sans extension (Vercel
    sert le fichier avant la réécriture vers l'app ; `/tarifs/` redirige
    vers `/tarifs`). **`src/site/pages.js` est la seule liste** (adresse,
    fichier, nom, titre ≤ 60 signes, description de 110 à 160, `maj`,
    image de partage) : `tools/site/gabarit.js` en tire les entrées du build,
    la tête de chaque page (`<!-- @meta -->` : canonique, Open Graph,
    WebPage et fil d'Ariane), le sitemap (`dist/sitemap.xml`, plus de
    fichier à la main) et `llms.txt` ; il pose aussi les morceaux communs de
    `src/site/partiels/` (`@icones`, `@tete`, `@pied` avec « J'ai un code »,
    `@tarifs h=h1|h2` — les offres, écrites une fois pour l'accueil et
    `/tarifs` —, `@calcul`, `@appel`, `@appel-campus`, `@ariane`, `@courbe`,
    `@visages` — les visages des trois rôles —, `@campus h=h2
    variante=accueil|page` — le bloc Mirandola Campus et ses rôles, sur
    l'accueil et sur `/etablissements`, où `page` le pose sans sa marque ni
    ses boutons, déjà dans le haut de page)
    et tire la FAQ en données structurées du texte affiché (`.questions
    details`, sur toute page qui en a). Les autres pages chargent `site.css`
    puis `src/site/pages.css` (le commun : le haut de page en deux colonnes
    `.p-heros.split` — le texte, et ce qu'il montre, `.p-visuel` —, la bande
    de nuit `.p-nuit`, les garanties, la frise, la citation, les cartes sur
    la nuit, le tableau), puis **leur propre feuille**,
    `src/site/pages/<page>.css`, liée depuis leur tête (refonte du
    2026-11-04, demandée : « le même niveau d'exigence que la page
    d'accueil, le visuel d'abord, juste ce qu'il faut de texte » ; chaque
    page ne charge que ce qu'elle dessine — tout dans `pages.css`, la plus
    lourde passait à 45 Ko ; **le moins de texte**, demandé le 2026-11-05
    pour toutes les pages sauf l'accueil, « mais garde l'essentiel » : une
    ligne courte sous une tuile, rien sous un lien « À lire aussi », pas de
    phrase de transition ; `/moteur` garde ses explications, la FAQ repliée
    reste entière), et `src/site/page.js` ; le gabarit écrit aussi
    `@paliers` (les révisions d'une page qui s'espacent, du même programme
    que `@courbe`) et `@qr-essai` (un vrai QR vers `/essayer`), et efface
    d'un morceau commun le lien de relance vers la page où l'on est
    (`ici()`) ; l'accueil et elles
    partagent `src/site/commun.js` (en-tête, menu, « J'ai un code », tarifs,
    calculateur, apparitions, calendrier, vidéos, onglets des rôles).
    **L'en-tête** (`src/site/partiels/tete.html`, refait le 2026-11-06 :
    sur les pages, « Mirandola » débordait sur les liens, et sur l'accueil
    son logo tombait à 7 px — l'en-tête portait plus que sa largeur et la
    marque se serrait) : la marque ne se serre jamais (`flex:none`), deux
    menus — « Apprendre » (Flashcards IA, la répétition espacée, le moteur,
    Anki ou Quizlet) et « Établissements » (Mirandola Campus, Professeurs,
    demander une démo), `.nav-groupe`/`.nav-panneau`, ouverts au survol
    (CSS, souris), au toucher et au clavier (`entete()` de `commun.js` :
    `aria-expanded`, Échap, clic ailleurs, focus qui s'en va) — puis
    Academy, Tarifs, Démo ; « Démo » et « J'ai un code » partent sous
    1 180 px, « Se connecter » sous 1 040, le menu du téléphone sous 900 :
    les mêmes groupes en tuiles à icônes, la page en cours entourée, puis
    « Créer un compte », « Se connecter », « Essayer sans compte » et
    « J'ai un code ». Le pied a quatre colonnes. **Au téléphone, un tableau
    `.p-table` se lit en cartes** (2026-11-07 : défilé de côté, il passait
    sous sa colonne collante, et sa ligne teintée laissait voir le texte) :
    `etiqueter` du gabarit pose sur chaque case le nom de sa colonne
    (`data-l`), `pages.css` fait une carte de chaque ligne ; le comparatif des
    tarifs tient ses quatre colonnes dans la largeur (Infini en vue), et les
    rubans des offres sont à cheval sur le bord du haut (en haut à droite,
    « L'IA sans compter » passait sur « Mirandola Infini »). **Le service
    worker ne sert ni ne range ces pages** (`PAGES` de `src/sw.js`, rempli au
    build) : rangées sous « app », elles en prenaient la place hors ligne.
    Le favicon est aussi à la racine (`favicon.ico`, `favicon-48.png`,
    `apple-touch-icon.png`, écrits par `node tools/icones.js`), chaque page a
    son image de partage (`public/site/og/`, `node tools/affiches.js
    pages`), une clé IndexNow vit à la racine (`public/<clé>.txt`,
    `node tools/indexnow.js`). Preuve : `test/seo.test.js` (page par page :
    titre, description, canonique, h1 unique, données structurées, FAQ
    identique au texte, liens, prix égaux à `FORMULES` et à la grille
    Campus, sitemap, robots, favicon, aucune adresse qui croise
    `src/routes.js`) et `e2e/pages.e2e.js`.
    Parcours : `e2e/site.e2e.js`. **Tout est dans `docs/LANDING.md`** (dont
    comment insérer les vidéos).
    `app.html` — l'app (`noindex`) : écran d'ouverture inline, charge
    `/src/app.css` puis `/src/app.js` ; **l'ouverture** (refaite le
    2026-11-18, demandé : « celle avec la barre est moche, je veux un truc
    incroyable ») : plus de barre — un halo bleu-rose qui dérive, la pile du
    logo qui se construit livre après livre (ils tombent et rebondissent,
    l'étiquette se pose, trois éclats s'allument, la pile flotte au-dessus de
    son ombre) et « Mirandola » lettre par lettre ; toute l'animation de la
    pile est dans **`public/ouverture.svg`**, écrit par `python3 tools/logo.py`
    (une image SVG anime son propre CSS sans script : rien à ajouter à la
    CSP), le halo et les lettres dans le `<style>` d'`app.html` ; `app.css`
    n'en garde que la sortie (`#boot.off`) ; mouvement réduit : tout est
    posé d'emblée ; le service worker la garde hors ligne, l'app native
    aussi (`GARDES` de `tools/natif/web.js`) ; et **l'écran de secours** (2026-11-07,
    son seul script en ligne, empreinte dans la CSP, `test/demarrage.test.js`) :
    rien dans `#app` au bout de 15 s — un morceau du build qui ne se charge
    pas, un démarrage qui bloque —, l'ouverture le dit et propose
    « Réessayer » ou « Réparer » (retire service worker et caches, jamais le
    stockage où sont les livres ; `e2e/demarrage.e2e.js`). Elle est servie à **toutes ses
    adresses** (voir « Adresses » plus bas : la réécriture de `vercel.json`
    vers `app.html`, et le relais `adressesDeLApp` de `vite.config.js` pour
    `npm run dev` et `vite preview`), et à **`/app`** — « l'app, sans plus de
    précision » : le routeur n'y reconnaît rien et la remplace par l'adresse
    de l'écran d'arrivée (`/connexion` sans session, l'espace du rôle
    sinon). Les boutons du site mènent aux adresses du routeur :
    `/inscription`, `/connexion`, `/essayer`, `/demo/prof`,
    `/demande-demo`, `/mentions/<texte>` ; « J'ai un code » à
    `/app?rejoindre=…` (`?defi=`, `?club=`). Le graphique du moteur de la
    page vient de `src/site/courbes.js` (pur et testé dans
    `test/site.test.js` : courbe d'oubli de FSRS, révision à 90 % ; Ultra en
    plein, Lite en pointillés — rappelé bien trop tard, `JUSTE_LITE`, il tourne
    autour de 65 à 70 % —, sans révision en dessous), la pile
    qu'on note dans le héros de `essai()` (`src/site/site.js`). La section
    « Sur tous tes écrans » (`#telecharger`) est **partie le 2026-10-27** ;
    depuis le 2026-10-28, un téléphone pose Mirandola sur son écran d'accueil
    depuis le navigateur (la porte d'installation, plus bas), sans magasin,
    un ordinateur l'ouvre dans son navigateur (la FAQ le dit, visible et
    JSON-LD ; `test/site.test.js` vérifie qu'elle ne parle plus de magasin
    et que la section ne revient pas). Le bouton « Passer à Mirandola+ » (`data-vente`) porte
    `data-vente-an`/`data-vente-mois` (`/app?plus=…`) tant que la vente est
    ouverte (sinon il mène à l'inscription) — site.js n'importe pas
    `src/abonnement.js` (partagé avec le démarrage de l'app, il ferait
    charger un morceau commun bien plus gros) et `test/site.test.js` garde
    les deux d'accord. **Sortir de
    l'app ramène au site, pas à la connexion** (demandé le 2026-10-26) :
    quitter la démo, se déconnecter (`logout()` attend la fin de `flush()`,
    2,5 s au plus, puis `/`), « Retour » d'un écran public sans écran de
    l'app derrière soi (`retourPublic()` de `ui/routeur.js` : l'entrée
    d'avant si l'app l'a posée, `rang > 0`, sinon `/`) ; l'app installée
    (`installee()` : icône d'écran d'accueil ou Capacitor) n'a pas de site
    et reste sur sa connexion. **Les écrans publics de l'app** (connexion,
    inscription, essai, demande de démo, mentions avant la
    connexion) sont habillés comme le site : enveloppe `.pub` et
    `pubTete()` de `ui/connexion.js` (le logo `/site/logo.svg`, qui ramène
    au site, et le retour), la lumière bleu-rose sur `#app:has(> .pub)::before`
    (posée sur `#app`, elle ne repart pas quand on passe de la connexion à
    l'inscription), cartes de verre, titres en serif ; à partir de 900 px,
    la connexion a sa vitrine à gauche. Sans session et hors app installée,
    l'écran d'ouverture ne dure que le temps d'un fondu (`dropBoot`,
    `ui/import-cartes.js`) : on arrive du site.
  - `src/app.js` — **point d'entrée seulement** (30 lignes) : importe
    d'abord **le rapporteur d'erreurs** `src/core/rapport-erreurs.js`
    (2026-11-07, sans autre dépendance que deux modules purs : évalué avant
    tous les autres, il écoute déjà quand l'un d'eux lève en se chargeant —
    une exception, une promesse rejetée, une violation de CSP, le temps
    jusqu'au premier écran, une ouverture bloquée ; tout part ANONYME, jamais
    la session, par la fonction `signaler`, sa propre petite file hors ligne
    dans `folio.erreurs` ; la démo n'envoie rien ; `docs/FIABILITE.md`), puis
    `src/core/coeur-sync.js` et les 17 modules de `src/ui/`, chacun pour
    ses effets de bord (les autres modules y arrivent par leurs imports :
    `ui/creation-porte.js`, `ui/eleve-classes.js`, `ui/prof-porte.js`,
    `ui/club-porte.js`, `ui/cercle-feuilles-porte.js`, `ui/defi-porte.js`,
    `ui/quiz-porte.js`, `ui/chargeur.js`, `ui/direct-porte.js`,
    `ui/jeton.js`, `ui/balayage.js`, `ui/mouvement.js`, `ui/reordonner.js` (le glisser-déposer des pages d'un livre, sorti de `connexion.js` qui touchait les 800 lignes), `ui/liens-entrants.js` (**la porte de
    tout lien entrant** : `lienAvantSession()` au démarrage — sans
    session, les codes `?rejoindre=`/`?defi=`/`?club=` — et, depuis le
    2026-11-05, le livre d'un lien `#s=` (`folio.livre`) ou `#i=`
    (`folio.import`), qui se perdait à la connexion ou à la porte
    d'installation — gardés une heure
    pour l'origine (`src/lien-garde.js`, `localStorage` `folio.rejoindre`,
    `folio.defi`, `folio.club` — depuis le 2026-10-29 : l'e-mail de
    confirmation d'une inscription s'ouvre souvent dans un autre onglet) —,
    `lienApresRole()` depuis `accueil()` — sauf pour un élève qui commence
    (accueil pas fait, ou tuto en cours : `commence()`) : le code d'une
    classe, l'accueil le prend lui-même et s'ouvre sur le nom et la classe ;
    une partie ou un club passent quand le tuto s'en va pour de bon
    (`premiers-pas-finis`, `arreter(true)` de `ui/tuto.js`) — et `?plus=` (l'écran Mirandola+ : un
    bouton du site, le retour de Stripe, `consumePlus`, rangé en
    `folio.plus` sans session) —, et `traiterLienEntrant(url)` pour un
    lien reçu app ouverte : c'est là que se branche `appUrlOpen` de Capacitor ;
    ne jamais ajouter un consommateur de lien ailleurs), `ui/passage.js` (la
    **carte de passage** de l'écran de connexion : dans un navigateur — pas
    l'app installée —, si un de ces trois codes attend, le code en gros, un
    bouton « Copier » et où le coller dans l'app ; c'est ce qu'a un iPhone, où
    une PWA n'intercepte jamais un lien et ne partage pas le stockage de
    Safari ; sur Android, `confierPassage`/`reprendrePassage` font passer le
    code à l'app installée par `localStorage['folio.passage']`, une heure au
    plus ; sur ordinateur, rien à recopier : le code et « Après la
    connexion », sur une ligne, `.passage.pc`), `ui/bridage.js`
    (ce que Mirandola gratuit n'ouvre pas, voir « Mirandola+ » plus bas),
    `ui/pwa-porte.js` (**la porte d'installation**, voir plus bas), et trois morceaux chargés à la demande, l'espace professeur,
    l'écran d'une partie en direct et le journal de lecture — voir plus bas).
  - `src/core/` — réseau et mutation d'état, **jamais de DOM ni de gabarit
    HTML** (M06.T4, preuve : `grep -rc "api(" src/ui/*.js` → 0 partout, sauf
    l'envoi des préférences dans `ui/import-cartes.js`, plus ancien, à sortir).
    `coeur-sync.js` (~775 lignes — `api()`, auth, sync, undo, palette) et quinze
    modules, un par domaine : `classement.js` (rôle, établissement, accueil
    selon le métier), `defis.js` (les défis « à son rythme »), `cercle.js`
    (clubs et salles en direct : lire, créer, rejoindre, inviter — tout par
    des fonctions de la base, jamais `groups`/`group_members` à la main ;
    refuse hors ligne), `direct.js` (la boucle d'une partie en direct :
    `salle_etat` relu chaque seconde, réponses, avancer — chargé avec l'écran
    de la partie), `visuels.js` (les jetons d'identité : cache local
    `folio.visuels.<uid>`, `visuels()` demandé une fois par session et par
    identifiant, regroupé par écran ; la réponse ne repeint que les jetons
    concernés, `surVisuels()` prévient qui en dépend),
    `ecran-groupe.js` (le journal de lecture : `statsPull` lit la fonction
    `journal()` de la base — jamais `reviews` ligne à ligne, PostgREST n'en
    rend que 1 000 —, `noterLocale`/`oublierLocale` gardent les révisions de
    l'appareil tant que la base ne les a pas confirmées (`connus`), le tout
    par compte dans `folio.journal.<uid>`), `matieres.js` (`matiereLocale` :
    la matière d'un livre venu d'ailleurs, retrouvée par son nom ou créée),
    `reglages-corbeille.js` (corbeille, amis,
    courrier, versions), `menus-c.js` (les quelques écritures posées
    à même le gestionnaire de clics), `carte-media.js` (upload média + rejeu
    FSRS depuis l'historique serveur), `espace-prof.js` (toutes les fonctions
    `prof_*` de l'espace professeur : lectures, `ecrire()` qui refuse hors
    ligne — une décision de gestion se prend contre l'état réel de la classe —,
    `repeindre()` qui ne repeint jamais sous les doigts de qui tape) et
    `eleve-classes.js` (« Mes classes » : `class_preview`/`class_join`,
    devoirs, `mon_compte`, `messageErreur`) et `referent.js` (la console du
    référent : toutes les fonctions `ref_*`, `refAgir()` qui refuse hors ligne
    et relit ce qui a bougé, `refProfsPull` à part de la recherche — chargé
    avec la console), `admin.js` (la console de l'éditeur : `admin_*` et
    `set_role`, `admAgir()` qui refuse hors ligne et relit le suivi — chargé
    avec elle), `demande.js` (`demanderDemo`, la seule écriture sans
    compte) et `memoire-ecrans.js` (la dernière copie de « Mes amis » et
    de « Classe » sur l'appareil, 2026-11-17 — sans autre dépendance que
    l'état). L'ancien `core/etablissement.js`
    (console prof d'avant le 2026-10-24) n'existe plus.
  - `src/ui/` — les 18 écrans (rendu, DOM, `$.innerHTML`, menus, événements),
    même noms de fichier que leur pendant `core/` quand les deux existent
    (`ui/classement.js` ↔ `core/classement.js`, etc.) : `bibliotheque.js`,
    `carte-media.js`, `import-cartes.js`, `connexion.js`,
    `defis.js`, `classement.js`, `etablissement.js`,
    `cercle.js`, `reglages-corbeille.js` (réglages, corbeille, et la **porte du courrier** : `mailView`/`lettreView` chargent à la demande `courrier.js` + `courrier.css`, préfixe `co-` — la boîte, et la page d'une lettre, vue `lettre` : l'expéditeur et son jeton, la date, le message mis en avant, le livre avec sa matière et ses pages, lisibles avant de l'ajouter ; une lettre sans pages est un **mot** — celui d'un professeur à sa classe, `prof_message_classe` — et se montre comme tel, le nom de la classe et le message, sans livre de « 0 page » ; rien d'autre ne doit importer `ui/courrier.js`), `ecran-groupe.js` (recherche, et la **porte du journal** :
    `statsView`/`exportStats` chargent à la demande `journal-ecran.js` +
    `journal.css`, préfixe `jr-` — rien d'autre ne doit importer
    `ui/journal-ecran.js`), `menus-a.js`, `menus-b.js`,
    `menus-c.js`, `revision.js`, `quiz.js` (la récitation, **chargée à la
    demande** depuis le 2026-11-18 par sa porte `ui/quiz-porte.js` :
    `startQuiz`, `quizView`, `chargerQuiz` et les gestes qu'appellent les
    raccourcis ; rien d'autre ne doit importer `ui/quiz.js`), `interactions.js`,
    `raccourcis.js` (raccourcis clavier pendant une révision, et les
    raccourcis d'ouverture `?go=…` — extrait d'`interactions.js` sur M06.T6,
    qui frôlait la limite de lignes une fois ses tables de dispatch posées),
    `onboarding.js`. `ui/etablissement.js` n'est plus que la **porte de la
    console du référent** (2026-10-26) : `refView` charge à la demande
    `ref-console.js` + `ref-console.css` (préfixe `rf-`) et `core/referent.js`
    — rien d'autre ne doit importer `ui/ref-console.js`. Faite pour l'ordinateur
    (≥ 900 px) : six onglets — Accueil (les codes élèves et professeurs :
    copier, afficher en grand avec le QR, changer en deux appuis ; la licence ;
    ce qui demande une décision, chaque ligne menant à la liste filtrée),
    Classes (liste à gauche, détail à droite : renommer, équipe et professeur
    principal, élèves et « changer de classe », supprimer une classe vide),
    Élèves et Professeurs (recherche, filtre classe ou « sans classe », fiche :
    nom — le référent seul le corrige —, classe, rôle, mot de passe oublié,
    « Retirer de l'établissement » en deux appuis, `ref_retirer`, qui libère
    la place ; « Ajouter un professeur » ouvre son compte, `ref_new_account`,
    avec un mot de passe provisoire montré une fois, `motDePasseProvisoire`),
    **Licence** (2026-10-26, `ui/ref-licence.js`, dans le morceau : les places
    — une par élève, par professeur ET par référent — et le prix convenu, les factures et
    avoirs, chacun à son adresse `/referent/licence/factures/<id>` et
    imprimable, les coordonnées de facturation pour Chorus Pro, le fil des
    échanges avec Mirandola — « Des places », « Renouveler » préremplissent le
    sujet —, et les documents du contrat : conditions générales de vente,
    contrat de sous-traitance (art. 28 RGPD) avec les sous-traitants, fiche
    pour le registre — `ui/documents-etab.js` + `documents-etab.css`, préfixe
    `dc-`, chargés à la demande), Historique ; et **« Ajouter des élèves »**
    (2026-10-29, onglet Élèves, adresse `/referent/eleves/comptes`, `ref.lot`) :
    une classe, une ligne par élève — son nom et son adresse, dans n'importe
    quel ordre (`lireComptes` de `src/classe.js`) —, un mot de passe
    provisoire chacun (`motDePasseProvisoire`), un appel `ref_new_account`
    par élève (`refOuvrirComptes`, une ligne refusée n'arrête pas les
    suivantes), puis la liste montrée une fois, à copier pour un tableur
    (`tableurComptes`) ou imprimer. Au téléphone :
    les deux codes et la licence seulement. Chaque ouverture repart de
    l'accueil (`refPull` remet `ref.charge` à faux). Ce qu'on tape survit
    aux repeints (`saisies`/`rendre` de `ui/ref-console.js`, 2026-10-29 :
    chaque réponse de la base redessine la console, et un nom de classe
    tapé pendant l'ouverture repartait à vide) ; un formulaire réussi se
    vide (`reset`). L'ancienne console en
    feuilles (`refwho`, `refcls`, `refnew`) n'existe plus. De même,
    `ui/classement.js` est la **porte de la console de l'éditeur**
    (2026-10-26) : `adminView` charge à la demande `admin-console.js` +
    `admin-console.css` (préfixe `ed-` — **jamais `ad-`** : les bloqueurs de
    publicité masquent ces classes) et `core/admin.js` ; rien d'autre ne doit
    importer `ui/admin-console.js`. Trois onglets : **Établissements** — le
    suivi, du prospect au client (puces d'étape, recherche, la liste triée
    par ce qui presse : demande neuve, relance due, licence qui finit), et
    la fiche d'un établissement : l'étape (changée sur place), le **prochain
    pas** (`prochainPas` : lancer la démo en un geste, transmettre le code
    référent — un lien `mailto:` au contact avec le message tout écrit, ou
    copier —, passer en licence avec son prix), la licence et son usage, les
    codes élèves/professeurs, la fiche complète (contact, besoins, budget,
    relance, notes, message reçu), effacer un établissement sans comptes ni
    factures, et la **facturation** (2026-10-26, `ui/admin-facturation.js`,
    dans le morceau : ses pièces, « Émettre une facture » avec la ligne de
    licence proposée et l'aperçu des totaux, « Déposée sur Chorus Pro »,
    « Payée », « Annuler par un avoir » ; une pièce a son adresse
    `/admin/factures/<id>` ; ses coordonnées de facturation ; le fil des
    échanges et « Répondre » ; « message » dans la liste tant qu'un
    établissement attend ; et **l'IA par mois** d'un établissement, par
    professeur et par élève, `tuileIa`, avec son coût) —, **Comptes**
    (**tous les comptes de l'app**, 2026-11-05 : triés — plus récents, plus
    anciens, dernière connexion, dernière révision, révisions, livres, nom —
    et filtrés — rôle, offre, actifs sur 30 j, jamais connectés, adresse à
    confirmer, suspendus —, recherche sans accent jusque dans
    l'établissement ; les règles dans `src/comptes.js` ; la fiche dit ce
    qu'on sait du compte — dernière connexion, adresse, offre,
    établissement, livres, pages, révisions, Google, deux étapes, mot de
    passe provisoire —, jamais le contenu d'un livre ; **« Accès »** :
    confirmer l'adresse, suspendre 1, 7, 30 jours ou sans fin, rétablir,
    **supprimer le compte** en deux appuis ; **« Choisir »** coche plusieurs
    lignes et les supprime d'un coup, un refus n'arrêtant pas les suivants
    — `admSupprimer`, `admSuspendre`, `admConfirmer` de `core/admin.js` ; un
    compte suspendu lit « Ce compte est suspendu » à la connexion,
    `user_banned` de `src/connexion-erreurs.js` ; parcours dans
    `e2e/editeur.e2e.js` ; rôle de chacun ; **« Compte »**, 2026-10-29,
    `ui/admin-comptes.js`, dans le morceau : ouvrir un compte — professeur
    particulier, éditeur, élève — avec un mot de passe provisoire montré une
    fois et le message tout écrit, `courrielCompte` de `src/etablissement.js`,
    « Écrire à … » en `mailto:` ou « Copier le message » ; pour un professeur
    particulier, sa **licence** dans le même formulaire et dans sa fiche —
    places d'élèves, IA du professeur et par élève par mois, fin —, la
    demande de places en cours, et le coût de l'IA calculé pendant la saisie
    par `src/cout-ia.js` ; « Nouveau mot de passe provisoire » pour
    n'importe quel compte ; « places demandées » parmi les chiffres du haut)
    et **Entreprise** (`/admin/entreprise` : l'identité du vendeur
    que chaque facture photographie — raison sociale et forme, adresse,
    SIRET, immatriculation, TVA, IBAN, régime de TVA, délai de paiement).
    **Santé** (2026-11-07, `/admin/sante`, `ui/admin-sante.js`, `admSantePull`
    de `core/admin.js`) : ce que les appareils ont remonté — sur 24 h les
    ouvertures, les erreurs, le taux, les ouvertures bloquées et le temps
    jusqu'au premier écran (p75), puis chaque erreur des 7 derniers jours, la
    plus fréquente d'abord : son texte, sa pile, ses écrans, ses navigateurs,
    ses builds ; c'est là qu'on lit le détail d'un ticket « vigie » de GitHub,
    qui ne porte que l'empreinte (`admin_vigie`, `admin_erreurs`).
    Une facture ou un avoir se dessine par `ui/facture-vue.js` +
    `facture.css` (préfixe `fa-`), la même feuille dans les deux consoles. Les chiffres du
    haut : demandes, relances, démos, clients, élèves, revenu annuel, IA,
    signalements. PC d'abord, utilisable au téléphone (la liste, puis la
    fiche). L'ancien tableau et la feuille `account` n'existent plus. Les
    règles (tri, filtres, bilan, prochain pas, courriel) sont dans
    `src/etablissement.js`. **La barre d'un compte de gestion** (2026-10-26,
    `gestion()` de `bibliotheque.js` : l'éditeur, ou un référent dans son
    établissement) ne porte que ses pages — pour le référent les onglets de
    sa console (Accueil, Classes, Élèves, Professeurs, Licence, Historique ; au
    téléphone, Accueil seulement : `button.pc`), pour l'éditeur
    Établissements, Comptes et Entreprise, puis Signalements (modérateur) et Réglages —,
    jamais Livres, Courrier ni Cercle ; les onglets internes des deux consoles
    sont partis (`refAller`/`admAller` depuis `data-r="ref:…"`/`"adm:…"`).
    L'éditeur arrive sur sa console (`accueil()`), « Retour » ramène un
    compte de gestion à la sienne (`tapHome`), et ses Réglages se réduisent
    à son compte (nom de l'établissement, e-mail, mot de passe), la taille du
    texte, les textes du cadre et « Quitter » (`settingsGestionHtml`).
    `iAmMod` ne vaut vrai que si `is_mod()` rend `true`. **Navigation au téléphone** (2026-10-25) : `balayage.js` fait
    glisser d'un onglet à l'autre (Livres ↔ Classe ↔ Cercle des lecteurs,
    l'ordre de `ordreOnglets()` dans `bibliotheque.js`, le même que la barre)
    comme une app native — la voisine est rendue par sa vraie fonction d'écran
    (`vueOnglet(k)`, dont on intercepte le `$.innerHTML = …` : la page en cours
    ne quitte jamais le document) dans une couche fixe `.balai`, à sa position
    de défilement (`defilementDe`), puis `allerOnglet(k)` l'ouvre sans fondu.
    Souris ou fenêtre ≥ 900 px : rien ne glisse. **Refait le 2026-11-17**
    (demandé : « quand je swipe très vite, la barre bugue ; ce n'est pas
    vraiment deux écrans, c'est rafistolé, latent ; les pages s'empilent ») :
    `ui/balayage.js` n'est plus qu'une **porte** (`bindPager`), le geste vit
    dans **`ui/balayage-geste.js`**, un morceau chargé à la première page à
    onglets, au téléphone seulement (plafond `balayage-…` de `tools/budget.js`
    ; rien d'autre ne doit l'importer). **Rien ne se dessine sous le doigt** :
    les deux voisines sont prêtes d'avance, au calme, en nœuds détachés du
    document (`preparer`, refaites seulement si leur rendu a changé, ou si des
    données sont arrivées — l'événement `folio:donnees` de
    `core/memoire-ecrans.js`) ; **la page qu'on quitte devient la voisine de
    la nouvelle**, telle quelle (`recycler`). **Un geste fait pendant que la
    page finit sa course la rattrape** où elle est (`rattraper` ; presque
    arrivée, elle arrive et le geste part de la nouvelle page) : avant, un
    balayage rapide sur deux tombait dans le vide. **Aucune couche ne survit
    à son geste** : sur iPhone, un rendu pendant le geste ôtait le nœud
    touché, Safari lui adressait la fin du toucher, et la voisine restait
    figée par-dessus tous les écrans suivants — le geste écoute donc aussi ce
    nœud (`ecoute`), une couche orpheline est effacée au rendu et au toucher
    suivants (`sansCouche`), un rendu pendant le geste reprend la place des
    anciens nœuds (`redessinee`), et l'app qui passe derrière finit le geste
    (`quitter`). La pastille de la barre est au geste pendant qu'il dure
    (`prendreGlissiere` : la pose de `ui/barre.js` s'arrête, jamais la
    matière des abonnés, une `CSSAnimation`). Le fond des pages à onglets
    laisse le glissé de côté au balayage (`touch-action: pan-y` sur `#app`) :
    un doigt posé hors de la page pendant sa course était repris par le
    navigateur (`pointercancel`). **`.page` n'est plus un calque permanent**
    (`will-change` et sa transition retirés) : sur iPhone, un calque aussi
    haut qu'une longue page se peignait par morceaux pendant un défilement
    rapide — des bandes vides en haut des Réglages ; le balayage le pose le
    temps d'un geste. **Un onglet touché s'ouvre net** (`tapHome`,
    `tapCommu`, `tapClasses` en `calme`, « moins virevoltant ») ; un écran
    ouvert d'ailleurs garde son entrée. Mesuré dans Chromium, processeur
    ralenti ×4 : huit balayages enchaînés finissent sur le bon onglet (avant :
    le mauvais), aucune tâche longue pendant un geste lent (avant : quatre de
    50 à 100 ms), une image sur 240 à 33 ms en mouvement. Parcours
    `e2e/navigation.e2e.js` (« balayer très vite », la couche orpheline).
    **Revenir au doigt** (2026-11-18, demandé : « dans un paquet, les
    réglages ou une page annexe — création, quiz, club —, si je glisse le
    doigt de gauche à droite, ça ferme et me ramène sur la page d'où je
    viens ») : dans le même morceau, chargé désormais sur tous les écrans
    (`prechauffer()` appelle `bindPager`). Sur un écran annexe (`RETOURS` :
    paquet, réglages, corbeille, messages, statistiques, recherche, paquet
    partagé, amis, profil, club, nouveau défi, page d'une classe, création —
    jamais avec un brouillon, `brouillon` —, quiz, Mirandola+ hors onglet),
    sans feuille ni tuto, un glissé vers la droite tire la page (une ombre
    douce sur son bord) et découvre dessous, en retrait de 30 % et voilé,
    l'onglet où mène son bouton « Retour » (`destRetour` : `home`, `commu`,
    `deckback` → `retourLivre()`, la page d'une classe → `classes`, un profil
    → `cercle.profilRetour`), sa barre du bas comprise (`.avec-barre`) ;
    lâché assez loin ou vif, **c'est ce bouton qui agit** (ses règles, son
    historique), puis `entreeEcran('calme')` : l'onglet, déjà vu dessous,
    ne rejoue pas son entrée ; un écran dont le retour ne mène pas à un
    onglet glisse sans aperçu. **L'onglet quitté est sa couche prête** : un
    observateur de `#app` recycle les nœuds d'un onglet que le rendu ôte
    (`recycler`), la page exacte à sa position de défilement — le geste ne
    dessine rien. Il part aussi d'une carte (un champ qu'on n'est pas en
    train d'écrire : `pourRetour`), et la poignée de rangement d'une carte,
    au même bord, attend que le doigt parte en hauteur pour la prendre
    (`prendre` de `ui/reordonner.js`). Les styles des couches, de l'ombre, du
    voile et le `touch-action: pan-y` de ces écrans vivent dans
    **`ui/balayage.css`**, chargée avec le morceau. Parcours
    `e2e/navigation.e2e.js` (« revenir au doigt », « la poignée d'une carte
    la range encore »). **La barre ne garde jamais un mauvais onglet allumé**
    (2026-11-18, « la navbar bugue sur les couleurs si on bidouille ») : un
    geste abandonné en route rend l'onglet allumé à la page (`nettoyer`), une
    pose de la barre arrêtée par le balayage n'y laisse plus d'icône allumée
    (`.vise` retirée par `prendreGlissiere`, `oncancel` de `poser` dans
    `ui/barre.js`) ; une couche voisine garde sa barre, cachée hors d'un
    retour au doigt, et le recyclage ne retire que la marque d'une entrée
    (`[data-k].neuf`) — la tuile « Créer un club » portait `neuf` (elle
    s'appelle `cc-creer` désormais) et changeait de couleur sous les yeux.
    Parcours « un geste abandonné rend la barre à son onglet ».
    **La barre du bas est vivante** (2026-11-16, demandé, captures d'Instagram à l'appui : « quand tu restes appuyé elle grossit un peu, devient fluide et glissable ») : `ui/barre.js` + `barre.css` (chargés au calme par `prechauffer()`, plafond `barre-…` de `tools/budget.js` ; avant, un appui reste un simple appui) — à l'appui la barre gonfle à peine et la pastille grossit (plus haute que la barre, comme une loupe), vient sous le doigt et le suit, s'étire selon sa vitesse, allume et agrandit l'icône qu'elle couvre (`.vise`) ; au lâcher elle se pose en ressort sur l'onglet du dessous, qui s'ouvre ; glisser puis revenir sur l'onglet allumé ne change rien. **Fluide comme une app native** (refait le même jour, « saccadé, lent, on dirait buggé ») : **une seule barre, qui ne quitte jamais la page** — le rendu en dessine une neuve à chaque écran, un `MutationObserver` sur `#app` remet aussitôt celle qu'on voyait à sa place (`fondre`, en microtâche, avant la peinture ; `takeRecords` : l'échange lui-même n'est pas un rendu) et n'en recopie que ce qui change, l'onglet allumé, une pastille de nombre (mêmes onglets : les mêmes nœuds, celui sous le doigt reste dans la page) ; la glissière, ses animations et le geste ne sont plus jamais coupés ni raccordés (la `.relache` d'avant est partie) ; **collée au doigt** (la position presque sans lissage, seule la loupe a un ressort) ; **une seule propriété bouge**, `transform` (position, loupe, étirement), sur un calque à part (`will-change`) ; **la pose est une animation du compositeur** (`sl.animate`, `POSE`, un ressort qui dépasse à peine — moins depuis le 2026-11-17 ; une pose annulée par le balayage n'est plus « en route », `enRoute` ; la barre chargée pose `html.barre-vive`, et `glisserOnglet` de `ui/mouvement.js` ne touche plus la glissière d'un rendu, que la barre remplace aussitôt) : elle file même pendant que l'app redessine l'écran, et l'onglet s'ouvre à l'image suivante, une fois la pose lancée (le clic natif du bouton touché est avalé, le nôtre le remplace ; le clavier, `detail` 0, jamais) ; un onglet changé d'ailleurs (le balayage, un lien) glisse par la même voie (`GLISSE`) ; le halo flou d'Infini n'est plus posé sous l'onglet (il débordait de la barre et se refaisait à chaque image). Mesuré dans Chromium par les images que le navigateur affiche : 60 images par seconde pendant l'appui, le glisser, le lâcher et la navigation, aucun écart de plus de 25 ms. **La vérité est l'onglet ouvert** : la pose finie, la pastille rejoint l'onglet réellement allumé (un appui refusé, un onglet déjà ouvert). **Jamais coincée** (« quand je harcèle le bouton, ça part en vrille ») : sur iPhone, Safari adresse toute la suite d'un appui au nœud touché, même s'il a quitté la page — la fin de l'appui s'écoute donc sur la fenêtre ET sur ce nœud (`ecouter`), un nouvel appui principal clôt l'ancien (un seul doigt principal à la fois), la fenêtre qui perd la main (`blur`, onglet caché) ou six secondes sans signe du doigt l'abandonnent (`finir(j, false)`), une barre n'est « appuyée » que sous un doigt vraiment posé, et rien n'est avalé d'un geste à l'autre (`avale` remis à zéro par chaque appui). Ni pendant le tuto (la barre redessinée n'y est pas reprise, et un onglet qu'il ne montre pas ne s'ouvre pas en glissant), ni sans mouvement. Parcours `e2e/barre.e2e.js` (le glisser ; un appui juste après un glisser puis une rafale de neuf, la pastille posée — sans animation en cours — sous l'onglet ouvert, une seule barre dans la page ; le lâcher adressé au bouton disparu, comme Safari ; quarante appuis au doigt avec des rendus en plein appui). **La fiche se note au doigt, sur quatre notes** (2026-11-16, demandé : « à la Quizlet, plus tu swipes à gauche ou à droite plus ça choisit parmi les quatre options, selon où elles sont ; le contour change de couleur en correspondant ; avec le temps en micro pop-up de quand la carte reviendra ») : `ui/geste.js` + `geste.css` (préfixe `gz-`, chargés au calme par `prechauffer()` ou à la première fiche par `lierGeste` de `ui/revision.js` — une panne : la fiche se retourne d'un appui et l'on note aux boutons ; plafond `geste-…` de `tools/budget.js` ; tout le geste d'avant, `bindDrag`, est sorti de `revision.js`). Les notes sont rangées comme leurs boutons : un peu à gauche **Difficile**, loin à gauche **Encore**, un peu à droite **Correct**, loin à droite **Facile** — rien sous 40 px (`SEUIL` : un appui un peu glissé ne note rien), la note du bord au-delà d'un bouton et quart (`loin`, 110 à 180 px), et une limite ne se repasse qu'en la dépassant de 8 px (`ECART` : la note ne clignote pas sous un doigt qui hésite, `viser`). **Ce qu'on voit est ce qu'on obtient** : le contour (`.swr`, `--swc` enregistrée en couleur, qui passe d'une note à l'autre en fondu) prend la couleur du bouton de la note (`TEINTES` : `--ko`, `--am`, `--ok`, `--az5`), le bouton s'allume (`.gr.vise`), la bulle au-dessus de la fiche (`.gz-bulle`, qui ne tourne pas avec elle) dit la note et son délai — « Facile · dans 19 j », `preview` de `ui/carte-media.js`, le délai même des boutons —, et le lâcher donne exactement cette note ; revenir au centre n'en donne aucune ; un lancer court et sec sans atteindre la limite prend la note du centre de son côté. Au bouton ou au clavier, la fiche part du même côté que son bouton (Difficile à gauche : `tapDsG`, `keyStudyFlip`) et la bulle dit aussi la note (`partir`, appelé par `fling`), puis s'envole quand la page suivante arrive. Les pastilles oui/non d'avant (`.ov`) sont parties. **L'en-tête de l'accueil** (refait le 2026-11-17, demandé : « tout sur la même ligne que Mes paquets, l'engrenage toujours le plus à droite, jamais masqué ; range ailleurs le reste ») : une seule ligne — « Mes paquets », l'anneau du jour (abrégé au-delà de 999, « 1,2k », « 12k », `court` de `bibliotheque.js`, le nombre exact dans son `title`), les messages, les réglages au bout ; chercher, l'œil des paquets masqués et la pastille d'envoi en attente vont dans **la rangée d'outils de la collection** (`barreOutils` : le tri à gauche, puis `qchip`, l'œil, la recherche, l'affichage ; `setOnline` de `core/coeur-sync.js` y retrouve la pastille). Sur 360 px, le titre reste entier. **La matière des abonnés ne déplace plus un bouton collé** (2026-11-16) : `lumiere-abonne.css` posait `position:relative` sur tout `.cta` d'abonné, et le décalage du bas d'un bouton collé (« Ouvrir la salle » de « Nouveau défi », « Créer ») le remontait de 48 px sur la dernière rangée, qu'on ne voyait plus — c'est `:where(…)` désormais, et un bouton remis dans le flux sur ordinateur est `relative` (son calque garde un repère). Le carré du QR d'un club est réservé d'avance (`.cf-qr`, `aspect-ratio`) et l'encodeur gardé (`encodeur` de `ui/cercle-feuilles.js`) : la feuille d'invitation sautait de sa hauteur quand le QR arrivait. Parcours `e2e/geste.e2e.js` (chaque note au doigt — bulle, délai, bouton, couleur du contour, la note en base —, l'aller-retour, la limite qui ne clignote pas, l'appui glissé qui ne note rien, le bouton et le clavier). **L'app ne sort plus de l'écran** (2026-11-16, demandé : « une vraie app : on ne peut pas scroller hors de l'écran ; en haut, sortir un peu peut faire un refresh qui recharge les données, sans le lazy ») : `overscroll-behavior:none` sur `body` et sur tout ce qui défile (feuilles, liste d'un livre, rangées de puces) — `contain` n'empêchait que l'enchaînement, pas le rebond d'iOS —, et le balayage entre onglets ne tire plus la page au-delà du premier ni du dernier onglet. **Tirer pour rafraîchir** : `ui/tirer.js` + `tirer.css` (chargés au calme par `prechauffer()`, plafond `tirer-…` de `tools/budget.js`) — tout en haut d'un écran calme, au doigt, sans feuille ni tuto, un petit rond descend avec le doigt, s'arme à 64 px, et le lâcher relit les données de l'écran (`relire` : la bibliothèque par `syncBibliotheque`, l'offre, et selon l'écran les amis, le club, les messages, les statistiques, la classe), puis repeint si rien n'est sous les doigts (`peutRepeindre` de `ui/synchro-ecran.js`) ; jamais l'app entière ni un morceau. **Un club a la même couleur pour tous** : sa bannière prend la couleur de son jeton (`jetonGroupe(id, { teinte })`, la même que son écusson) et la page d'un club relit les clubs (`clubsPull`) — un compte voyait la couleur par défaut, un autre celle choisie. Le « Retour » d'un livre
    ramène là d'où on l'a ouvert (`retourLivre()`, posé par `go('deck', …)`
    depuis l'accueil, la classe, le cercle, le journal, le courrier ou la
    recherche). Plus, depuis le 2026-10-24 : `creation.js` (l'**écran unique de
    création** d'un livre, sorti de `quiz.js` — **chargé à la demande** depuis
    le 2026-11-18 avec `creation.css` (préfixe `cr-`) par sa porte
    `ui/creation-porte.js` (`chargerCreation`, `importView`, `resetComp`,
    `poserMatiere` ; rien d'autre ne doit importer `ui/creation.js`) : titre et matière, puis les
    méthodes en onglets — Écrire, Coller, Fichier, Photo, `comp.mode` —
    dont seule la choisie s'affiche, et une liste de pages commune à toutes ;
    un collage ou un fichier texte (CSV, Anki, Quizlet, lus sur place) passe
    par une zone de vérification avant l'ajout, « Créer » prend aussi les
    pages en attente, un doublon se cherche dans le livre et dans la liste en
    cours ; « Coller » d'un livre ouvre l'onglet Coller : `resetComp({ mode:
    'coller' })`. **L'IA n'est plus une méthode** (2026-11-07, demandé :
    « elle aide le user en toute circonstance, pour n'importe quoi » ;
    l'onglet « Prompt » est parti, un ancien `comp.mode` retombe sur Écrire,
    `modeDe`) : **la barre de l'IA**, « Demande à l'IA », sous chaque façon
    de créer, chargée à la demande (`ui/prompt-ia.js` + `prompt-ia.css`,
    préfixe `pi-` ; seuls `creation.js` — par `monterPrompt`, qui lui
    passe `joindre`/`repeindre` — et `ui/retouche.js` l'importent ; sa place
    gardée d'avance, `#pi:empty` ; la rangée de puces ne donne jamais sa
    largeur à ce qui la porte, `width:0;min-width:100%`).
    On y écrit ce qu'on veut, et l'IA le fait avec ce qu'on lui donne :
    **des photos** (huit au plus, `#aishot` de l'onglet Photo) **ou un PDF**
    (`#aipdf` de l'onglet Fichier) attendent dans la barre, en vignettes,
    avec la consigne facultative (« seulement les dates », « le chapitre
    2 » — la feuille « Quelles pages ? » du PDF est partie), puis « Créer
    les cartes » ; **un texte collé** (Coller, ou un fichier texte) de même
    (op `prompt`, le texte après la consigne, la liste vide) ; **rien du
    tout** : elle travaille sur la liste — la crée (« 10 cartes sur… »), la
    complète, la retouche, cartes écrites à la main comprises (op `prompt`,
    qui reçoit la liste, les messages d'avant et le contexte — titre,
    matière, classe de l'élève, `contexte()` — et la rend entière avec une
    phrase, `note`). Ce qu'elle rend va **droit dans la liste** (sans doublon
    du paquet ni de la liste, sans carte trop longue : `trierIA`), et
    « Annuler » sur sa dernière réponse remet la liste d'avant
    (`comp.prompt.avant`). Des puces selon ce qu'on a sous la main (débuts
    de consigne, ou retouches qui partent d'un appui), Ctrl+Entrée envoie ;
    une erreur rend la consigne à la zone, les photos attendent encore.
    L'état vit dans `comp.prompt` (il survit à un rendu, et `comp.champ =
    'pimsg'` y ramène le focus). Les photos partent **toutes en un appel**
    (`aiPhotos` de `ui/import-cartes.js` : `images`, `consigne`, `contexte`,
    et `hint` pour la fonction d'avant) ; une fonction d'avant n'en lit
    qu'une (`lues` absent) : les suivantes partent alors une à une, avec la
    même consigne ; le PDF par `aiPdf`. **L'IA du mois** en tête de la
    barre : une pastille, le reste du mois et sa part en anneau d'azur
    (`.cr-reste`, rouge une fois tout pris, « ∞ » pour Infini), pour tout
    compte qui a l'IA (`etatIA` de `src/ia-mois.js`, sur `ia` — `mon_ia()`
    lu par `iaPull`, puis le `mois` de chaque réponse de `ai` par
    `aiCall`) ; Mirandola gratuit et la démo voient la barre, Photo et
    Fichier grisés avec le « + » (`envie('ia')`), un compte Campus à qui sa
    licence n'accorde rien les voit grisés sans « + » (`.ferme`), la raison
    au survol (« Ton établissement / Ton professeur n'a pas ouvert l'IA à
    ton compte ») et en message au toucher. Onglets et barre se repeignent
    sur place (`peindreOnglets`, `majIA` : la barre ne se redessine que si
    ce qu'elle propose change), jamais tout l'écran ; parcours
    `e2e/prompt.e2e.js`),
    `eleve-classes.js` (l'écran élève
    « Mes classes », téléphone d'abord ; `consumeRejoindre()` pour les liens et
    QR `?rejoindre=CODE`, repris par `accueil()` une fois le rôle connu ; et la
    **porte de la page d'une classe** : toucher sa classe — `ouvrirClasse(id)`,
    vue `classe` — charge à la demande `classe-eleve.js` + `classe-eleve.css`,
    préfixe `ec-` : nom, établissement, effectif, matières, date d'entrée, les
    devoirs et défis de cette classe, ses professeurs, ses élèves (un camarade
    ouvre son profil), « Quitter la classe » ; rien d'autre ne doit importer
    `ui/classe-eleve.js` — l'ancienne feuille `el` n'existe plus) et
    l'**espace professeur**, PC et téléphone : `prof-accueil.js` (tableau de
    bord, agenda, barre latérale ≥ 1100 px), `prof-classe.js` (une classe, 5
    onglets), `prof-feuilles.js` (toutes ses feuilles, une seule entrée `pf`
    dans la table de `menus-a.js`, laquelle dans `prof.feuille`),
    `prof-actions.js` (un seul écouteur `[data-pf]` sur le document ; chaque
    action reçoit `(data-id, data-v, bouton)`) et leur feuille de style
    `prof-espace.css`. Ces cinq-là forment un **morceau chargé à la demande**
    (`import()` dans `ui/prof-porte.js`, point d'entrée `ui/prof-espace.js`) :
    un élève ne les télécharge jamais, le service worker les met en cache
    avec le reste. **Rien d'autre ne doit importer `ui/prof-*.js`
    directement** — passer par `prof-porte.js` (`allerAccueil`, `donnerLivre`,
    `rejoindreCollegue`, les trois vues, `paintMenuProf`), sinon le morceau
    retombe dans le démarrage. **Au modèle « un seul code »** (2026-10-26,
    `ui/prof-etab.js`, dans le morceau) : le code que le professeur donne est
    en bandeau en tête de l'accueil (`codeBande` : celui de l'établissement
    par `prof_code_etab`, ou le sien par `prof_mon_code`, changé en deux
    appuis) ; « Ajouter des élèves » montre ce code, son QR et ce que fait
    l'élève ; le mode tableau projette ce code et la liste
    des élèves qui arrivent (relue toutes les 6 s). Dans un établissement :
    « Mes classes » (`choisir`, `prof_enseigner`) et « Nouveau groupe »
    (`groupe`, chercher et cocher des élèves de l'établissement,
    `prof_groupe`, recomposé par « Élèves du groupe ») remplacent « Nouvelle
    classe » ; « Ne plus enseigner dans cette classe » dans ses réglages.
    Professeur particulier : « Nouvelle classe », et ranger un élève d'une
    autre de ses classes (`ajouter`, `prof_ajouter_eleve`) ; **sa licence**
    (2026-10-29, `prof.licence`, `licencePull` de `core/espace-prof.js`) au
    bout du bandeau du code (`licenceBande` : inscrits/places, en attente,
    libres), qui ouvre « Mes places » (feuille `places` : l'IA du mois, la
    fin, la demande en cours, « Commander des places », `prof_commander`) ;
    ses élèves passent par la **salle d'attente** (onglet Demandes d'une
    classe : « Accepter », « Refuser » — la place revient —, « Bloquer »),
    qu'il **voit se remplir sans recharger** (2026-10-29 : `attentePull` de
    `core/espace-prof.js`, toutes les 6 s sur son espace — sa licence dit
    combien attendent, rien ne se repeint si rien n'a bougé —, et « Un élève
    attend votre validation ») ; côté élève, « Mes classes » relit une
    demande en attente toutes les 6 s (validée ou refusée, il le voit). Plus de code
    par classe à l'écran, ni d'interrupteurs d'inscription (seules restent
    les places d'une classe de professeur particulier). Ces feuilles se
    lisent dans `FEUILLES_ETAB`, consulté **dans** `paintMenuProf`, jamais
    au niveau du module (`prof-etab.js` importe `prof-feuilles.js`) ; une
    liste qui arrive pendant la frappe se pose sur place (`surPlace`), car
    l'espace ne repeint jamais une feuille sous les doigts. Une lecture qui
    remplit une feuille déjà ouverte (la fiche d'un élève `fichePull`, « Ce
    qui bloque » d'un devoir `cartesBloquePull`) appelle `repeindre(true)` :
    sans ce drapeau, la feuille ouverte n'est jamais redessinée et ses points
    de chargement restaient pour toujours (corrigé le 2026-10-26).

    **Le cercle** (refait le 2026-10-24) : des amis, des clubs, des défis —
    rien d'autre. `cercle.js` (l’écran « Cercle des lecteurs » : moi et mon jeton, « Lancer
    un défi », « Entrer un code », ce qui se joue en direct, les défis, mes
    clubs ; à côté le classement des amis et les amis ; et la page « Amis »),
    `club.js` (la page d'un club : bannière à son emblème et sa couleur,
    défis, classement de la semaine, membres ; trois onglets sur téléphone,
    tout d'un coup sur PC ; **chargée à la demande** avec `club.css`, préfixe
    `cl-`, par sa porte `ui/club-porte.js` — `clubView`, `chargerClub`, et
    `clubOuvert`/`clubPull`, dont la feuille d'un club et « J'ai un code » se
    servent sans la page), `cercle-feuilles.js` (toutes ses feuilles —
    créer/personnaliser/inviter un club, un membre, « Mon jeton » — une seule
    entrée `cc` dans la table des menus, laquelle dans `cercle.feuille` ;
    **chargé à la demande** avec `cercle-feuilles.css` par sa porte
    `ui/cercle-feuilles-porte.js` : la porte garde les gestes `[data-cc]` qui
    mènent ailleurs — un club, un défi, une partie, un code, un profil, les
    onglets d'un club —, et pour les autres charge les feuilles puis rejoue le
    geste (`agir`) ; une fois là, elles écoutent elles-mêmes ; le code et le
    QR d'une invitation, `.cf-invit`, restent dans `app.css`, la feuille de
    partage d'un paquet s'en sert aussi ; `?club=CODE` se lit dans
    `consumeClub` de `ui/liens-entrants.js`), `defi-nouveau.js` (« Nouveau défi » : avec qui — un club,
    une classe pour un prof, les amis, une salle ouverte —, quel livre,
    comment : en direct ou à son rythme ; **chargé à la demande** avec
    `defi-nouveau.css`, préfixe `dn-`, par sa porte `ui/defi-porte.js` —
    `ouvrirDefi`, `defiView` ; il écoute lui-même ses gestes `dn-…`).
    **Le chargeur** (2026-11-18, demandé : « le lazy charge est moche et
    archaïque, rends-le fun, magnifique, animé ») : un seul, partout où un
    écran attend son morceau ou ses données — `chargeur(mini)` de
    **`ui/chargeur.js`** (sans aucune dépendance), trois flashcards qu'on bat
    comme un jeu, chacune vient devant, se retourne en l'air dans un éclat
    de deux étoiles, repart derrière ; deux lignes de texte sur chaque carte ;
    dans la matière de l'offre (la lave d'Infini, l'or de Mirandola+) ;
    `role="status"`, il n'apparaît qu'au bout de 200 ms ; mouvement réduit :
    l'éventail immobile. Les points, les ronds qui tournent et les blocs gris
    qui respirent d'avant (`.cc-load`, `.pf-load`, `.el-load`, `.dx-porte`,
    `.jr-attente`, `.eb-spin`, l'attente des écrans publics) sont partis ;
    restent les petits signes d'un geste en cours (un bouton occupé, « L'IA
    écrit »). **Préchauffés** : `prechauffer()` charge au calme, après les
    données, la création, la récitation, les feuilles du cercle, un club et
    un défi ; le premier toucher les trouve là. Parcours `e2e/chargeur.e2e.js`
    (un morceau retenu : le chargeur paraît, puis l'écran ; un geste fait
    avant l'arrivée des feuilles est rejoué). « Mes classes » n'est plus dans le
    cercle : onglet **Classe** à part, **seulement pour qui en a une**
    (`aUneClasse()` de `bibliotheque.js` — élève entré avec un code dans un
    établissement ou chez un professeur particulier — en salle d'attente
    compris —, professeur) : un particulier n'en a pas (docs/PARCOURS.md). **« J'ai un
    code »** (`ui/code-entree.js`, feuille `code` de la table des menus, un
    seul écouteur `[data-ce]`, `ouvrirCode(code)` ; chargée à la demande
    depuis le 2026-11-05 par sa porte `ui/code-porte.js` — `ouvrirCode`,
    `paintMenuCode`, et un écouteur `[data-ce="ouvrir"]` tant qu'elle n'est
    pas là : rien d'autre ne doit importer `ui/code-entree.js`) est la seule porte
    d'entrée : le code (établissement — élève, professeur, référent — ou
    professeur particulier), puis le prénom, le nom et la classe à choisir,
    et l'on est dedans ; ouverte depuis les Réglages (« J'ai un code »),
    « Ma classe » et les liens `?rejoindre=` (`consumeRejoindre`) ; un ancien
    code de classe continue dans « Ma classe » (`versClasse`), un code
    d'équipe chez `rejoindreCollegue`. **Universelle depuis le 2026-11-16**
    (demandé : « un code de club m'envoyait sur Classe, code incorrect ») :
    `quelCode` de **`src/codes.js`** (pur, `test/codes.test.js`) reconnaît ce
    qu'on tape, un lien ou un message collé entier — six chiffres une partie
    (`rejoindreSalle`), dix signes un paquet (vue `shared`), `@pseudo` un ami
    (`askFriend`), huit signes un établissement, un professeur, une classe
    ou un club : `code_apercu` d'abord, puis le club (`rejoindreClub(k,
    true)`, muet) si la base ne connaît pas le code. « Entrer un code » et
    « Rejoindre un club » de Mes amis l'ouvrent (les feuilles du code d'une
    partie et du code d'un club sont parties) ; un lien `?club=` ou `?ami=`
    aussi (`consumeClub`, `consumeAmi` de `ui/liens-entrants.js`, `folio.ami`
    gardé une heure). Un ami se partage par son pseudo (« Partager @… » de la
    page Amis, lien `?ami=`). **Un lien de code ouvert dans un navigateur**
    (`?rejoindre= ?defi= ?club= ?ami= #s=`, sans session ni app installée)
    mène, par l'aiguillage d'`index.html`, à **la page du code**
    (`code.html`, `/code`, `noindex`, hors de `src/site/pages.js` donc du
    sitemap ; `src/site/code.js` + `code.css`, sans rien de l'app) : le code
    en grand, « Copier le code », puis où l'entrer (Ouvrir Mirandola, Mes
    amis › « Entrer un code », coller) ; sur ordinateur « Ouvrir dans
    Mirandola » mène à `/app` avec le lien, au téléphone « L'installer » —
    une PWA posée sur l'écran d'accueil ne s'ouvre jamais d'un lien ; l'app
    native le fera par ses liens universels, une fois publiée (docs/MAGASINS.md
    § 5). Dans l'app installée, la page repart aussitôt à `/app`. Dans les parcours, un compte sans rôle
    déclaré n'est pas « eleve » (le faux `my_role` répond vide) :
    `faireEleve(store, email)` de `e2e/faux-classes.js` le déclare, et un
    `prefs` `{ tuto: 1 }` écarte le tuto (`sansTuto(store, email)` de
    `e2e/aide.js` ; `passerTuto(page)` le passe quand un parcours le croise) ; un établissement se sème
    avec `semerEtablissement(store, { nom, classes })` de
    `e2e/faux-etablissement.js` (codes, licence, classes ; il rejoue aussi
    `code_apercu`, `rejoindre`, `my_school`, `prof_mon_code` et toutes les
    `ref_*` de la console, services dans `store.et.services`, journal dans la
    table `ref_audit` ; une exception d'une fausse fonction revient en 400 avec
    son message, comme la vraie base) — parcours dans `e2e/referent.e2e.js` ;
    les `admin_*`, `set_role` et `demander_demo` (sans compte, comme la
    vraie) aussi, parcours dans `e2e/editeur.e2e.js` ; et les fonctions de
    l'espace professeur au modèle « un seul code » (`prof_code_etab`,
    `prof_classes_etab`, `prof_enseigner`, `prof_eleves_etab`, `prof_groupe`,
    `prof_ajouter_eleve`), parcours dans `e2e/prof-code.e2e.js` et
    `e2e/espace-prof.e2e.js`.
    **Le profil d'un lecteur** (2026-10-25) : toucher un ami, une ligne de
    classement (`rangLigne`, `data-lecteur`), une demande d'ami ou un membre
    de club ouvre son profil (vue `profil`, `ouvrirProfil(id, { club })` de
    `cercle.js`, qui charge à la demande `profil.js` + `profil.css`, préfixe
    `lp-` — rien d'autre ne doit importer `ui/profil.js`) : son jeton, son
    nom, son pseudo, depuis quand il lit, ami ou non, les clubs en commun ;
    et, pour soi, un ami ou un membre d'un même club, ses chiffres (série et
    record, pages sur 7 et 30 jours, justes, cinq semaines en calendrier, ses
    trois matières, son heure, ses livres) ; les gestes d'ami (défier, prêter,
    retirer), « Retirer du club » pour le chef, signaler, bloquer.
    **Une partie en direct** (façon Kahoot) : `direct-porte.js` (au
    démarrage : `ouvrirDirect`, `consumeDefi()` pour `?defi=PIN`) charge à la
    demande `direct-ecran.js` + `direct.css` (hôte projeté : code, QR,
    joueurs, énoncé, répartition, podium ; joueur au téléphone : quatre gros
    boutons couleur + forme). **Rien d'autre ne doit importer
    `ui/direct-ecran.js`** — passer par `direct-porte.js`.
    **Les jetons d'identité** : `jeton.js` dessine le visage de chacun, le
    même sur tous les écrans — `avatar(id, ident, taille)` (un rond : les
    initiales ou l'avatar dessiné, `.jt.vis` + `svg.visage` — jamais `.av`,
    classe plus ancienne des pastilles d'initiales ; `ident` = le pseudo s'il
    y en a un, sinon le nom, pour qu'une personne ait les mêmes initiales
    partout), `blason(classeId)` (un carré arrondi et un emblème) et
    `blasonClub(club)` (un **écusson** et un emblème, `.jt.club` : le masque
    `--ecu` de `app.css` — depuis le 2026-10-27, classe et club ne se
    confondent plus ; jamais un sigle tiré du nom), `medailleHtml(place)` (une
    médaille dessinée pour les trois premiers d'un classement), plus les
    grilles de choix (`grilleTrait` : chaque valeur d'un trait dessinée sur
    l'avatar en cours). **Plus un seul émoji dans l'app** (2026-10-25) : un
    émoji change d'un téléphone à l'autre et ne se personnalise pas ; les
    icônes viennent de `src/icones.js` (dont les 20 emblèmes, tracés de
    Lucide, licence ISC), les visages de `src/avatar.js`. L'éditeur
    (« Mon jeton », `cercle-feuilles.js`) : au hasard (`auHasard`, parmi tous
    les choix), initiales, puis un onglet par trait et le fond (la couleur du
    jeton) — les onglets et les grilles sont ceux de l'accueil
    (`ongletsAvatar`, `grilleTrait` de `ui/jeton.js` : chaque choix dessiné sur
    le visage en cours, agrandi sur le visage pour ce qui ne se voit que de
    près, `DE_PRES` ; une couleur sur sa pastille, `TEINTES_TRAIT`).

    Aucun fichier, `core/` ou `ui/`, ne dépasse 800 lignes (les plus gros :
    `core/coeur-sync.js` 784, `bibliotheque.js` 744, `revision.js` 638).
    **L'accueil d'un nouveau compte** (2026-10-26, refait le 2026-10-27 et le 2026-10-29) : vue
    `bienvenue` (sans barre latérale), chargée à la demande par
    `ui/bienvenue-porte.js` (`bienvenueView`, `ouvrirBienvenue(mode, apres)`)
    — `ui/bienvenue.js` + `bienvenue.css`, préfixe `bv-` ; rien d'autre ne
    doit importer `ui/bienvenue.js`. Habillé comme les écrans publics
    (enveloppe `.pub` : la lumière de la marque, le logo, titres en serif,
    cartes de verre ; un fil d'avancement qui glisse, `avancer`). Un
    particulier : « Je révise pour moi » / « J'ai un code », prénom et
    pseudo, **son visage composé trait par trait** (rien au hasard : le sien
    s'il en a un, sinon `NEUTRE` ; les quatorze onglets de `ONGLETS` et le
    fond, un choix ne repeint que le visage et la grille), **son niveau puis
    son année** (`ANNEES` : 6e à 3e, Seconde à Terminale, ou la filière du
    supérieur — `anneeRequise`), **ses matières, celles de son année cochées
    d'office** (`proposees(niveau, annee)` : `cochees` et `autres` ; la
    philosophie n'est qu'en Terminale) et les siennes écrites à la main
    (`ajouterMatiere`, `nomMatiere` : une proposée se coche, une nouvelle
    s'ajoute ; une puce se coche sur place, sans redessiner l'écran),
    `matieresApres` (les cochées remplacent les matières d'exemple, jamais
    une qu'un livre emploie ; `prefs.niveau`, `prefs.annee`), objectif de
    pages par jour. **Un titre par écran, rien dessous** (2026-10-29 : « Mes
    livres, mon rythme », « Mon établissement, mon prof », « Tu révises pour
    toi… », « Tu le changes quand tu veux… » sont partis) ; un élève de classe
    (`isPupil`) : son lycée et sa classe en tête (`.bv-ecole`, `school.org`,
    `school.classe`), son pseudo (son nom de classe affiché à côté, fixe) puis
    son visage. « J'ai un code » ouvre la feuille du code **par-dessus
    l'accueil** (refermée, on y est encore) ; entré, **l'accueil continue
    sur place** (`ouvrirCode(code, { entre })` : la feuille rend la main à
    `entreParCode`, après avoir relu l'offre, l'établissement et ses
    classes) en élève de sa classe — il ne repart plus au choix « Je révise
    pour moi / J'ai un code » (2026-10-29). Chez un professeur particulier,
    l'élève **attend sur son accueil** (étape `attente` : « En attente de
    Lucie MIRA », une horloge, « Annuler ma demande » ; ses classes relues
    toutes les 4 s) : validé, l'accueil continue (pseudo, visage) puis le
    tuto de la classe ; refusé, il revient au choix. Le prénom donné avec le
    code devient `prefs.name` (le tuto le salue). Un code de classe tapé
    sur le site avant d'avoir un compte (`src/lien-garde.js`) ouvre la
    feuille dès l'arrivée, sur le nom et la classe (`reprendreCode`). À la fin — « Passer » compris —, **le tuto
    prend le relais** (`apres`, pour l'un comme pour l'autre). Le pseudo suit
    la règle de `src/pseudo.js` pendant la frappe, la base dit s'il est libre
    (`pseudo_libre`), « Continuer » le vérifie avant d'avancer, et il part à
    la fin par `changerPseudo` (« Passer » garde celui donné d'office). Tout
    part à la fin, les préférences par `envoyerPrefs()`
    (`core/reglages-corbeille.js`, sans le délai de `savePrefs`). Marqué fait
    par `prefs.bienvenue`. Les règles dans `src/bienvenue.js`, pur et testé
    (`test/bienvenue.test.js`) ; parcours `e2e/bienvenue.e2e.js`.
    **Le tuto de première connexion** (2026-10-27, refait le jour même : v2)
    : un guide qui **fait faire**, sur le vrai écran et le vrai compte — le
    livre qu'on y crée est le sien, le devoir qu'un professeur y donne aussi.
    Les scénarios dans `src/tuto.js` (pur et testé, `test/tuto.test.js` :
    l'ordre des étapes de chaque rôle, ce qui les retire selon le compte —
    des livres, des classes, l'ordinateur —, `CONNU` : tout ce qu'un scénario
    écrit, le moteur doit savoir le lire ; une reprise mène toujours à une
    étape d'avant ; cartes du début et de la fin ; pages d'exemple tirées de
    la matière ; textes courts vérifiés) ; le moteur dans `ui/tuto.js` +
    `tuto.css` (préfixe `tu-`), chargés à la demande par sa porte
    `ui/tuto-porte.js` (`lancerTuto`, `arreterTuto`, `maybeTuto`,
    `apresEntree`) — rien d'autre ne doit importer `ui/tuto.js` ; l'état en
    cours dans `tuto` (`src/data/etat.js`). Un voile, un trou sur ce qui
    reste éclairé (`trou` : toute une feuille, un formulaire ; plusieurs
    sélecteurs s'unissent), un anneau qui pulse sur la cible, une bulle
    d'une phrase. **Le voile est un SVG plein écran percé du trou** (refait
    le 2026-10-29 : c'était l'ombre de 200vmax d'un élément tirée par des
    transitions — des saccades au téléphone, un rectangle clair qui restait
    sur l'écran d'après, un retard de 0,45 s au défilement), redessiné par
    une seule boucle `requestAnimationFrame` (`image`) : le trou suit sa
    cible sans retard, épouse ses coins (lus une fois, `coinsDe`), sans
    marge ni liseré blanc ; d'une étape à l'autre sur le même écran il
    glisse (`viser`, 340 ms), vers un autre écran il se ferme aussitôt
    (`fermer`, `cleEcran`) et s'ouvre depuis son centre sur la nouvelle cible
    (`resserre`). La géométrie, pure, dans `src/tuto-trou.js` (`forme`,
    `chemin`, `mix`, `placeTel`, `placePc` ; `test/tuto-trou.test.js`). La
    bulle se pose cachée à sa place puis paraît (elle ne traverse plus
    l'écran), mesurée une fois par étape ; au téléphone toute la largeur,
    sous ou sur le trou, et elle garde son côté tant qu'elle ne couvre pas
    plus de 32 px de l'anneau ; sur ordinateur à côté. **Un appui à côté
    n'anime plus la bulle** (elle tremblait à chaque appui) : l'anneau
    s'éclaire une fois, pendant un geste seulement, au plus toutes les
    1,5 s (`rappel`). Un champ qui prend le focus sans être à remplir le
    rend aussitôt, même pendant qu'une étape se prépare (`gardeFocus`), et
    l'écran de création ne donne plus le focus à son titre pendant le tuto :
    plus de clavier qui s'ouvre et se referme ; « Touche » au
    doigt, « Clique sur » à la souris, l'icône qui s'allume au téléphone
    (`aideSelon(aide, souris, pc)`, `aide: { pc, tel }`). **Rien ne le
    contourne, sauf la croix, « Passer » et Échap** : une garde posée sur la
    fenêtre, en capture (`GARDES` : clic, appui, touche, frappe, focus),
    ne laisse passer que ce que l'étape permet (`permis`, par défaut la cible
    montrée et elle seule ; `sauf` : la case à cocher d'une ligne d'élève) ;
    aucun écouteur `pointerdown` de l'app ne voit un appui (ni le balayage
    entre onglets, ni la feuille qu'on tire, ni l'appui long), sauf ce qui se
    glisse à cette étape (`glisse` : la page d'une lecture) ; le clavier ne
    garde que les raccourcis d'une lecture (`clavier`), jamais « annuler ».
    « Créer un nouveau livre » pendant qu'on choisit le livre d'un devoir, la
    croix d'une feuille, un appui à côté : retenus, l'anneau le rappelle. Le
    retour du navigateur ne fait sauter aucune étape : le tuto ramène à
    l'écran de l'étape (`ALLER`), ou revient à l'étape d'où l'on y entre
    (`reprise` : une lecture ne se rouvre pas d'une adresse, on revient à
    « Lis-le ») ; une feuille refermée autrement aussi. Une étape ne passe
    d'elle-même que si elle ne peut pas se jouer (`tant` faux : rien à lire,
    pas de classe, pas d'élève ; une cible qui ne vient pas), jamais parce
    qu'on a attendu. Une bulle qui vient de se poser ignore un double appui
    (300 ms). Sur un vrai compte, « Plus tard » (`passable`) dispense de
    créer une vraie classe ou de donner un vrai devoir ; pas dans la démo.
    Scénarios : **l'élève** (particulier et de classe) — ses livres (un
    livre qui a des pages à lire, ou le premier qu'il crée : **ses pages, le
    tuto les écrit sous ses yeux**, étape `ecrit` — au téléphone le clavier
    cachait tout, demandé le 2026-10-29 —, lettre à lettre et sans jamais
    donner le focus à un champ, l'anneau sur le champ qu'il écrit : la
    matière, le titre, « 1789 » au recto, « Prise de la Bastille » au verso,
    « Ajouter la page », puis deux pages de plus (`ecrireSeul` de
    `ui/tuto.js`, `pageAuto` de `src/tuto.js` : l'histoire d'abord parmi ses
    matières, sinon une qui a ses exemples, sinon sans matière ;
    `poserMatiere`/`poserPage` de `ui/creation.js` les posent sans redessiner
    l'écran) ; puis « Crée-le »), une flashcard lue, retournée,
    notée (voile léger : la réponse se lit), « Mirandola s'en souvient » (un mot
    au centre), comment créer (« Nouveau livre », les quatre façons et la barre de l'IA — dans la
    démo d'un élève, bibliothèque pleine : un mot seulement), son journal,
    sa classe et ses devoirs (s'il en a une), ses amis ou camarades, son
    courrier, puis **Mirandola+** (la page des tarifs, `?site#tarifs`, dans un
    autre onglet ; une fois la vente ouverte, `VENTE_OUVERTE`, l'écran
    Mirandola+ de l'app, `ouvrirPlus`) ; **le professeur**, pas à pas — son code, ses classes
    choisies (établissement : sa matière, « Ajouter », « Terminé ») ou sa
    classe créée (particulier) et la feuille du code, le tableau de bord,
    « À traiter », une classe, son suivi, un élève et sa fiche, l'onglet
    Devoirs, un devoir donné (le livre, puis « Donner » ; sans livre, on
    montre seulement où), le bilan, le défi en direct, l'agenda, ses livres,
    son courrier ; « Tout est prêt » ; **le référent** — ses deux codes, sa
    licence, puis sur ordinateur les onglets Classes, Élèves, Professeurs,
    Licence, Historique (au téléphone, les codes et la licence) ; « Tout est
    prêt » ; **l'éditeur** — rien. La fin de la démo d'un professeur ou d'un
    référent : **Mirandola Campus**, la marque du site (le logo sur son carré de
    papier, l'école en écusson dégradé, « Campus » en italique dégradée, la
    carte sombre au liseré qui tourne, comme Mirandola+). Les cartes n'ont
    plus de phrase sous leur titre (« Deux minutes pour faire le tour… »,
    « Pour aller plus loin », « Revois ce tuto… » : partis le 2026-10-29). **La
    fin se lit sur l'écran d'arrivée** (`versArrivee`) : un élève sur « Mes
    livres », un professeur sur son tableau de bord, un référent sur
    l'accueil de sa console — elle finissait dans le Courrier. Il s'en va en
    fondu. Il part une fois : à
    la fin de l'accueil d'un élève, à la première connexion d'un professeur
    ou d'un référent (`maybeTuto(pret)` après `accueil()`, seulement sur
    l'écran d'arrivée et sans feuille ouverte), après une entrée par code
    (`apresEntree`) ; un élève de classe au sens des premiers pas
    (`eleveDeClasse()` de `ui/classement.js` : un élève d'établissement, ou
    l'élève inscrit d'un professeur particulier sous licence — Campus) a
    l'accueil et le scénario de la classe (`#tu[data-role="classe"]`), qui
    finit sur « Tout est prêt » et sa classe, jamais sur Mirandola+ ; vu dès qu'il commence (`prefs.tuto`), « Passer » dit où
    le retrouver ; **« Revoir le tuto »** dans les Réglages (`data-act="tuto"`,
    ceux du référent compris, pas l'éditeur). Parcours `e2e/tuto.e2e.js`
    (dont la démo : « Créer un nouveau livre », la croix, le retour du
    navigateur, Ctrl+Z ne contournent rien).
    **Le pseudo** (2026-10-27) : tout compte en a un et le change de
    partout — la ligne « Pseudo » des Réglages (les deux, gestion comprise),
    « Mon jeton » du cercle (`data-cc="pseudo"`), l'accueil —, élève de
    classe compris (son nom de classe reste). Une seule feuille, entrée
    `handle` de la table des menus, chargée à la demande par
    `ui/pseudo-porte.js` (`ouvrirPseudo`, `paintMenuPseudo`) :
    `ui/pseudo-feuille.js` + `pseudo.css` (préfixe `ps-`) — rien d'autre ne
    doit importer `ui/pseudo-feuille.js`. La règle pendant la frappe, la
    base pour la place (`pseudoLibre`, 300 ms après la dernière touche, avec
    une variante cliquable si c'est pris), `changerPseudo` pour enregistrer
    (`core/reglages-corbeille.js`, hors de la file : un pseudo se tranche
    contre ceux des autres, au moment même — hors ligne, l'écran le dit).
    L'ancien `saveHandle` (un POST de `profiles` avec `handle`) n'existe
    plus : la base le refuse. Parcours `e2e/pseudo.e2e.js`.
    **Mirandola+** (2026-10-27, tous les parcours et le pas à pas dans
    **`docs/VENTE.md`**) : **les comptes d'avant le 2026-10-27 ont Mirandola+
    offert** (migration `20261027210000`, sans fin : certains ont plus de 5
    livres) ; un compte neuf est en **Mirandola gratuit, bridé pour de vrai**
    (`ui/bridage.js`, au démarrage : les règles de `src/offres.js` —
    `offreActive()`, `bride(f)`, `plein()`, `moteurLite()`, `aFolioPlus()` —
    appliquées par trois marques de la racine, `html.offre-gratuit`,
    `html.livres-plein`, `html.offre-plus`, et un écouteur en capture : un
    geste bridé ouvre l'écran Mirandola+ avec sa raison, `RAISONS`, ou la
    fenêtre de la démo). **L'offre se relit sans redémarrer** (2026-11-07 : un Mirandola+ offert
    depuis la console laissait les onglets d'IA fermés « Ton établissement
    n'a pas ouvert l'IA » jusqu'au redémarrage) : `offrePull` relit `mon_ia`
    quand la signature de l'offre change (`signatureOffre`), le retour sur
    l'app relit l'offre et repeint (`relireOffre` de `ui/synchro-ecran.js`,
    écran de création compris), la création relit l'IA à chaque arrivée, et
    `etatIA` ne ferme que Campus — une IA lue pour une autre offre attend sa
    relecture ; parcours « sans redémarrer » de `e2e/mirandola-plus.e2e.js`.
    **Une offre inconnue ne bride rien** (pas encore lue,
    base sans la fonction, hors ligne sans copie) : `offrePull` ne retombe
    jamais sur « gratuit », `offreLocale()` lit au démarrage la copie
    `folio.offre.<uid>`, `accueil()` la redemande avec le rôle et repeint si
    elle a changé. **L'onglet Mirandola+** (`ongletPlus()` de `ui/plus-porte.js` :
    élève ou professeur en Mirandola gratuit, la base l'ayant dit) ferme la
    barre du bas au téléphone (`tabs()`, `.t-plus`, hors du balayage) ;
    Mirandola+ pris, il s'en va, et l'écran s'ouvre des Réglages. **Sur
    ordinateur, l'entrée de la barre latérale reste** (2026-10-28,
    `entreePlus()`, `railPlus`, `.r-plus` : en bas, au-dessus des Réglages,
    pour tout élève ou professeur — « Campus » pour un compte
    d'établissement, jamais chez un professeur particulier, 2026-11-13). **Mirandola+ se voit** (`html.offre-plus`, `app.css`) : le « + »
    après « Mirandola » dans la barre, la lumière de la marque (`--plus`) sur
    l'onglet allumé, le bouton principal, les barres de progression et le
    bouton rond, et le **liseré du jeton** (2026-11-08, demandé : « ceux +
    en arc-en-ciel, Infini en or, les autres rien » : `.jt-plus` l'or
    depuis le 2026-11-15 (l'arc-en-ciel avant), `.jt-infini` l'arc-en-ciel (l'or avant) — leur propre `--lis`,
    jamais `--plus`, que `html.offre-infini` passe à l'or : un abonné Infini
    voyait en or tous ses amis Mirandola+ ; `lisere()` de `ui/jeton.js` : le
    mien selon mon offre, celui d'un autre selon `visuels()`, qui rend `plus`
    et `infini`) — pas pour Campus, qui ne s'achète pas. L'écran Mirandola+ (vue `plus`, adresse
    `…/mirandola-plus` pour l'élève et le professeur, jamais le référent,
    l'éditeur ni la démo — `sansFolioPlus`), chargé à la demande par
    `ui/plus-porte.js` (`plusView`, `ouvrirPlus({ etape, formule, raison })`,
    `consumePlus` pour `?plus=annuel|mensuel|merci|annule|retour`) :
    `ui/plus.js` + `plus.css` (préfixe `fp-`) — rien d'autre ne doit
    importer `ui/plus.js`. Pour un compte gratuit c'est un onglet (pas de
    retour, la barre du bas) ; sur ordinateur, une page de premier niveau
    (pas de retour non plus). Refait le 2026-10-28 : à gauche, pour un
    compte gratuit, les deux formules ; pour Mirandola+ ou Campus, **« Ma
    licence »** (`licence()` de `src/abonnement.js`, pur et testé : une
    pastille d'état — Actif, Résilié, Paiement refusé, Essai, Offert —, la
    formule, le **prix payé** — `montant` de la ligne d'abonnement, celui de
    Stripe ou du magasin, sinon celui de la formule —, la prochaine échéance
    ou la fin, le moyen de paiement, **l'IA du mois** — `iaMoisPull()` de
    `core/abonnement.js`, la table `ai_usage` que chacun lit pour lui seul,
    `iaDuMois()` : « 12 sur 30 », sans compter pour un professeur — et
    **l'engagement** en une phrase : annuel payé d'avance, mensuel sans
    engagement, résilié sans nouveau prélèvement) et ses gestes là où
    l'abonnement a été pris (`gestion()` : Stripe, « Carte et factures » et
    **« Résilier l'abonnement »**, qui ouvre le portail droit sur la
    résiliation — action `resilier` de la fonction `paiement`, `flow_data`
    de Stripe ; résilié, « Reprendre l'abonnement » ; les réglages de
    l'iPhone, Google Play ; depuis l'app des magasins, jamais de lien vers
    Stripe ; offert ou Campus, rien). À droite, **les avantages en détail**
    (`AVANTAGES_DETAIL` : une icône, un titre, une ligne, et la ligne d'un
    professeur), puis, **sur un ordinateur où Mirandola n'est pas installé
    seulement**, « Installer Mirandola » et le QR du téléphone (au
    téléphone, rien à installer : la porte d'installation y a déjà mené).
    « Passer à Mirandola+ » reste éteint tant que **l'accord** n'est pas
    coché (2026-11-05, `accord()` de `ui/plus.js`, `plus.accord` : les
    conditions de vente, et la demande expresse que Mirandola+ commence tout
    de suite — article L221-25) ; la version acceptée (`CGV_VERSION` de
    `src/abonnement.js`) part avec la commande, la fonction `paiement` refuse
    sans elle (`accord`, 400) et la range dans les métadonnées Stripe de
    l'abonnement (`cgv`, `demarrage_immediat`) ; la page de Stripe dit de
    l'annuel « payé pour un an, renouvelé sauf résiliation ». Le paiement :
    **par Stripe dans un navigateur**
    (`versStripe`, la fonction `paiement`, puis `location.assign`), **par
    l'achat intégré dans l'app des magasins** (`vente(p)` de
    `src/plateformes.js` ; `versMagasin`/`restaurerAchats`/`prixMagasin` de
    **`core/vente.js`** — sorti de `core/abonnement.js` le 2026-11-16 : le
    démarrage n'en avait plus la place ; chargé avec l'écran — : le greffon
    RevenueCat sous `Capacitor.Plugins.Purchases`, les clés publiques dans
    `REVENUECAT`, le paquet de la formule par `paquetDe` de
    **`src/magasin.js`** (pur et testé : le mot « infini » fait Infini, un
    achat Infini n'achète plus Mirandola+), puis la fonction `magasins` relit
    l'abonné ; « Restaurer mes achats »). **Dans l'app des magasins**
    (2026-11-16, règle 3.1.2 d'Apple) l'écran montre les prix et l'essai que
    dit le magasin (`prixDuMagasin`, jamais ceux du site), ni Stripe, ni le
    code `LANCEMENT`, et le renouvellement automatique en toutes lettres sous
    le bouton, avec les conditions et la confidentialité (`renouvellement`,
    `accord` de `ui/plus.js`).
    Au
    retour d'un paiement (`?plus=merci`, ou la feuille du magasin refermée),
    l'écran relit la base toutes les 2 s, 30 s au plus. La vente est ouverte
    (`VENTE_OUVERTE`, `src/abonnement.js`) : la ligne « Mirandola+ » des Réglages
    pour tous (« Gratuit », « Actif », « Résilié », « Offert », « Campus »,
    lus sur `resume().cle`, jamais sur un titre). Supprimer son
    compte avec un abonnement Stripe qui court : la base refuse et dit de le
    résilier d'abord (`delete_me`) ; un abonnement des magasins : la feuille
    prévient qu'il continue là-bas (`magasinCourt`, `ui/menus-c.js`).
    L'éditeur offre Mirandola+ **ou Mirandola Infini**, ou reprend, depuis
    la fiche d'un compte (`admin_offrir_plus` et son `niveau`,
    `admOffrirPlus(cible, retirer, niveau)` ; boutons « Mirandola+ »,
    « Mirandola Infini », « Reprendre » sous « Offrir » ; la licence dit
    « Mirandola Infini, offert par Mirandola »). Parcours `e2e/mirandola-plus.e2e.js` (9 : un
    compte gratuit qui paie, voit l'onglet partir, lit sa licence puis la
    résilie ; l'entrée de la barre latérale qui reste, sur ordinateur ; le
    bridage et ses raisons, un compte d'avant, Campus, l'app des magasins,
    hors ligne, webhook en retard, lien du site sans session).
    **Les prix** (refaits le 2026-11-05, tout dans **`docs/VENTE.md`**) :
    Mirandola+ **5,99 € par mois, 44,99 € par an** (3,75 €/mois, −37 %) et
    **Mirandola Infini 9,99 € / 79,99 €** (un niveau au-dessus, la même
    offre `plus` en base : `niveau` de `mon_offre`, `niveau_de`, migration
    `20261105174551_infini_et_essai` ; ses avantages : l'IA sans compter, l'objectif
    examen, l'examen blanc — montré depuis le 2026-11-06 : l'écran
    Mirandola+ choisit le niveau avant la période, `plus.niveau`,
    `niveaux()` et `commande()` = `formuleDe(niveau, période)` de
    `ui/plus.js`, ce qu'il ajoute dans `AVANTAGES_INFINI` de
    `src/licence.js`, son nom dans la licence et l'engagement, « Bienvenue
    dans Mirandola Infini » ; `?plus=infini_annuel` l'ouvre ; un abonné
    Infini a `html.offre-infini` — la lumière de la marque plus profonde,
    « ∞ » après le nom ; sur le site (refait le 2026-11-07, demandé :
    « Campus en bas, monte celui du milieu ») : trois offres côte à côte —
    gratuit, **Mirandola+ au milieu, plus haut et plus grand, « Le plus
    choisi »** (premier au téléphone), Infini à droite en papier ivoire et or
    (`.offre-infini`, `.bt-or`, `.ruban-or`) —, Mirandola Campus en bandeau
    dessous (`.bandeau-campus`, « Demander mon devis »), le tableau
    comparatif en quatre colonnes (`.col-infini`, et « Pour tes examens » :
    examen blanc, objectif examen, gros PDF), deux offres de plus en données
    structurées ; les
    conditions de vente § 2 bis, ses prix et le changement de formule au
    prorata, `CGV_VERSION` 2026-11-06 ; **son identité, l'or sur la nuit**
    (2026-11-07, demandé : « vraiment différencier visuellement Infini et
    + » — Mirandola+ garde le bleu-rose de la marque) : le choix du niveau,
    ses prix, son bouton `.fp-payer-infini`, ses avantages, et chez un
    abonné `html.offre-infini` qui pose l'or dans `--plus` ; **inversées le 2026-11-15** (demandé : « inverse l'identité visuelle partout : l'or devient Mirandola+, l'arc-en-ciel devient Infini, les deux ultra premium, brillants, pas pâles ; sur le site garde l'arc-en-ciel des polices ») : **Mirandola+ l'or**, **Infini l'arc-en-ciel**, et depuis le 2026-11-16 **en matière fondue** (demandé, après un arc-en-ciel qui s'écoulait en bandes sous un reflet : « très moche, des traits qui délimitent l'animation, le faisceau blanc est horrible ; plus organique, une lampe à lave arc-en-ciel, chaotique, lent, chaleureux, sans faisceau blanc, supprime-le de partout ») : **des taches de couleur aux bords fondus** (des dégradés radiaux qui s'éteignent dans le transparent — interpolés en alpha prémultiplié, sans frange grise — : aucune ligne nulle part) qui **dérivent chacune à son rythme** (`--l1x`…`--l4y`, des `@property` animées par `lave1`…`lave4`, 15 à 26 s en aller-retour) sur un fond qui tourne lentement (`--la`, `lave5`, 41 s) : les périodes ne tombent jamais ensemble, la forme ne se répète pas. **Infini, la lave dans le bleu-rose de la marque** (le même jour, après une lave arc-en-ciel : « un peu trop flashy ; retourne sur du bleu-rose, comme l'identité du début, plus lisible, plus doux, pro ») : des taches pervenche `#6E88DE`, rose `#D06A92`, lilas `#9A78CF` et bleu profond `#33479E`, à demi transparentes, sur un fond `#4F69C6` → `#8A6CC6` → `#C65B88` (le dégradé de la marque, un ton plus profond sous le texte blanc), son texte blanc sous une ombre légère ; les liserés qui tournent (jetons, carte Infini du site, carte de montée), le texte « Infini » et ses violets suivent (`#6A55B5` sur fond clair) — plus une teinte d'arc-en-ciel nulle part ; sur les éléments principaux — bouton principal, onglet allumé, bouton rond, choix du niveau, bouton de paiement, « Passer à Infini », bouton du site — deux calques sous le texte (l'élément transparent isole sa pile, les pseudo-éléments à z-index -1 : l'élément garde ses propres animations d'entrée) : la matière et son **halo**, la même lave floue qui déborde un peu et respire, discrète (`lueur`, 0,3 à 0,55) ; les icônes, pastilles et barres d'avancement ont la lave sans halo. **Mirandola+, l'or fondu** : les mêmes taches en or clair et en or brun sur un or (`--plus-c` #3A2300 dessus). **Jamais un reflet, jamais un filet blanc** (partis partout le 2026-11-16 : les boutons d'or, les pastilles, `.bt-encre` du site). `--plus` et `--holo` de `app.css` en sont la matière **figée** (les mêmes taches, sans `var()`), pour ce qui ne bouge pas et le démarrage ; **validé par l'utilisateur le 2026-11-15 : « j'adore que l'arc-en-ciel soit animé, garde ce principe » ; ne jamais le rendre fixe**. **La matière ne saute jamais** (demandé le 2026-11-16 : « d'une page à l'autre l'animation recommence sa saccade ; en appuyant en boucle sur la même page elle ne doit pas se réinitialiser ») : l'app redessine en `innerHTML`, et un bouton redessiné repartait au début de son animation ; **`ui/lumiere.js`** cale chaque animation de la matière (`lave…`, `lueur`, `lisere`, `fp-tour`) sur l'horloge murale (`startTime = −performance.timeOrigin` : sa phase est celle de `Date.now()`), par un `MutationObserver` qui passe en microtâche avant la peinture — un nœud neuf reprend où en était l'ancien, le décalage propre d'un élément (`animation-delay`) reste le sien. Partout : ce qu'on touche chez un abonné (bouton principal, onglet allumé, bouton rond, barres d'avancement, le « + » ou le « ∞ » du nom, l'icône allumée de la barre), dans **`ui/lumiere-abonne.css`** (les `@property` et les `@keyframes` de la matière), chargée avec `ui/lumiere.js` par `marquer()` de `ui/bridage.js` pour tout abonné (`aFolioPlus()`) et par l'écran Mirandola+ (`ui/plus.js`, qui montre la lave à tous) — plafond de `tools/budget.js` avec l'examen d'Infini, fichiers `lumiere-…`; le liseré des jetons (or poli pour Mirandola+, arc-en-ciel vif pour Infini, un filet sombre dessous) dans `app.css` et tournant chez un abonné ; l'écran Mirandola+ (`ui/plus.css` : le choix du niveau, les prix, les boutons de paiement, les avantages, la carte de montée — la nuit, deux lueurs et un liseré d'arc-en-ciel qui tourne ; sans mouvement, la matière s'arrête aussi, `::before` et `::after` compris) ; la pastille « + » des fonctions réservées, la fenêtre « Avec Mirandola+ » de la démo, la carte Mirandola+ de fin du tuto, la barre de l'IA, l'examen blanc, la console de l'éditeur ; « Campus » garde la lumière de la marque. Sur le site : Mirandola+ au milieu sur un papier doré au liseré d'or qui tourne, son bouton et sa pastille d'essai en or ; Infini à droite sur la nuit au liseré d'arc-en-ciel, ses lueurs, `bt-holo` et `ruban-holo` en lave (anciens `bt-or`, `ruban-or`), le bouton et le ruban de Mirandola+ et `bt-or-vif` en or fondu — **toute la matière dans `src/site/lave.css`**, que seules les pages qui s'en servent chargent (l'accueil par sa `<link>`, `/tarifs` et `/flashcards-ia` par un `@import` de leur feuille) : dans `site.css`, chaque page du site en payait le poids ; l'arc-en-ciel du 2026-11-15 y avait redéfini l'animation `flux`, qui figeait la courbe en pointillés de l'accueil (`.arc path`) — rendue le 2026-11-16, « Infini » du bandeau en `lancement-infini` ; le comparatif (`col-plus` doré, `col-infini` violet) ; la carte Mirandola+ de `/flashcards-ia` en or (`p-offre or`, `bt-or-vif`) ; le « + » de Mirandola+ passe à l'or partout sur le site (`.plus`, clair sur la nuit : bandeau, carte Infini, carte du moteur, offres de `/professeurs`) ; **la montée**
    (« quand on a + on peut upgrade ») : sous la licence d'un abonné
    Mirandola+, la carte `.fp-montee` (ce qu'Infini ajoute, l'écart de prix,
    « Passer à Infini » — `peutMonter`, jamais pendant une résiliation ni un
    impayé), qui ouvre le choix de la formule Infini à la période qu'il paie
    déjà (`plus.monter`, `periodeMontee` de `ui/plus-porte.js`) ; par Stripe,
    la fonction `paiement` l'envoie au portail au prorata, offert il achète
    Infini par-dessus (essai compris) — la base locale le joue ; dans le menu
    d'un livre, « Objectif examen » porte la pastille d'or `Infini` pour qui
    peut le prendre (`infiniAPrendre`) et ouvre l'écran sur Infini, raison
    `examen`) — `FORMULES` de
    `src/abonnement.js` (quatre formules, `niveauDe`, `formuleDe`), les
    prix Stripe (`PRIX` de `_shared/abonnement.js`, deux produits,
    `mirandola_plus` et `mirandola_infini`) et la page d'accueil disent la
    même chose (`test/site.test.js`, `test/paiement.test.js`). **L'essai de
    7 jours** (`ESSAI_JOURS`) pour un premier abonnement Stripe **à
    Mirandola+ seulement** (2026-11-08, demandé : « pas d'essai gratuit pour
    Infini » ; la fonction `paiement` en décide : aucune ligne `stripe`
    connue et pas une formule Infini — déployée le jour même), carte
    demandée, IA limitée à 10 (`mon_ia`) ; **mis en avant** : sur le site, la
    pastille « 7 jours gratuits » et le bouton « Essayer 7 jours gratuits » de
    l'offre Mirandola+ (`.essai-plus`, `.essai-note`), dans l'app la pastille
    sur le choix du niveau (`.fp-essai`) et le bouton (`essaiPossible` =
    `premier()` et pas Infini ; le code de lancement suit `premier()`, Infini
    compris) ; les conditions de vente § 3 bis le disent. **Le code de lancement**
    (`PROMO` : `LANCEMENT`, −20 % trois mois — la première année en annuel
    —, premier abonnement ; coupon et code créés par « Brancher Stripe ») :
    `?promo=` sur le site suit jusqu'à `/app` (`relierVente` de
    `src/site/commun.js`), l'app le garde 14 jours (`folio.promo`,
    `consumePlus`), le montre (`.fp-promo`) et le pose sur la page de
    paiement (`discounts` au lieu du champ de Stripe) ; un code fini s'oublie
    (`promo`, 404). **Il est mis en avant depuis le 2026-11-07** (demandé : « je
    veux qu'il soit visible au début », `PROMO.enCours`) : un bandeau en tête
    de chaque page du site (`.lancement` de `partiels/tete.html`,
    `data-promo`, « Copier » par `copierCode` de `commun.js` ; « Infini » en
    or, `.lancement-or`) et une ligne au-dessus des offres (`.promo-tarifs`,
    dite sans détour le 2026-11-08 : « Au mois : tes 3 premiers mois. À
    l'année : toute ta première année. ») ; les boutons d'achat l'emportent
    d'office ; l'écran Mirandola+ le pose d'office sur un premier abonnement
    Stripe (`promoActive` de `ui/plus.js`) et dit ce qu'il donne pour la
    formule choisie (`lignePromo`, `prixPromo` de `src/abonnement.js` :
    4,79 € par mois les 3 premiers mois, 35,99 € la première année…),
    jamais pour une montée par le portail ; refusé par Stripe, il ne revient
    plus (`folio.promo.fini`). Finir le lancement : `PROMO.enCours = false`
    et retirer le bandeau (`test/site.test.js` garde les deux d'accord).
    **Mirandola Campus est sur devis** : plus aucun prix
    d'établissement sur le site (`test/site.test.js`, `test/seo.test.js`),
    le calculateur est parti ; la grille ci-dessous ne sert plus qu'aux
    devis de la console de l'éditeur ; l'IA **30 cours
    par mois** pour un élève (Mirandola+ ou Campus), **400** pour un
    professeur — un garde-fou, pas une limite (`IA_PAR_MOIS`,
    `IA_PROF_PAR_MOIS`, `iaParMois` de `src/offres.js` ; la fonction `ai` lit
    le rôle dans `user_roles` : `AI_MONTHLY_PLUS`, `AI_MONTHLY_PROF`,
    `AI_DAILY_PROF`, `AI_DAILY_FILES_PROF`) ; **Campus dégressif par
    tranches** (`src/tarifs.js`, pur et testé, `test/tarifs.test.js` : une
    place par élève et par professeur, 5 € HT jusqu'à 100 places, 3,50 €
    jusqu'à 500, 2,50 € jusqu'à 1 500, 2 € au-delà, chaque place au prix de
    sa tranche, 100 € HT minimum — un professeur particulier et ses élèves) :
    le prix proposé par la console de l'éditeur en
    passant en licence (`grille`, `ui/admin-console.js`) et la licence de la
    démo (1 200 € HT pour 300 places) s'en servent. Un professeur
    particulier : son espace gratuit (sur demande), Mirandola+ pour lui au
    prix d'un élève avec l'IA sans compter, Mirandola+ pour lui et ses
    élèves sur devis (le bloc `.particulier` des tarifs, la FAQ). **Il est
    à part de l'établissement** (2026-11-13, demandé : « sépare vraiment
    l'espace prof particulier, ça renvoie vers Mirandola Campus ») : « Ouvrir
    mon espace » (tarifs, `/professeurs`) mène à `/professeur-particulier`
    (vue `demandeprof`, le même `ui/demande-demo.js` : `chezProf()`,
    `formulaireProf` — nom, adresse, téléphone, élèves, ce qu'il enseigne —,
    `demanderEspaceProf` de `core/demande.js`, `messageDemande(statut,
    true)`), sa demande arrive en tête des Comptes de l'éditeur
    (`demandesProfs()` de `ui/admin-comptes.js` : « Ouvrir son compte »
    préremplit « Compte » en professeur avec sa licence, puis la marque
    traitée) ; dans l'app, ni lui ni ses élèves ne lisent « Campus » ni
    « établissement » (`resumeCampus` de `src/abonnement.js` : « Mirandola+,
    offert par Lucie MIRA » ; `licenceCampus` de `src/licence.js`, « Ma
    licence » de l'écran Mirandola+ ; « Offert » dans les Réglages ;
    « Pas encore de places », « Cours particuliers » sur son espace).
    `RAISONS` (ce que dit l'écran Mirandola+ ouvert par un geste bridé) est
    passé de `src/abonnement.js` à `src/licence.js`, chargé avec l'écran :
    le démarrage n'avait plus la place (127,9 Ko).
    Parcours `e2e/prof-particulier.e2e.js`.
    **La porte d'installation** (2026-10-28, demandé : « bloquer la suite
    si le mobile n'est pas en PWA » ; remplace « mobile jamais web » et
    `ui/magasin.js`, supprimé) : sur un téléphone ou une tablette, dans le
    navigateur (ni l'icône d'écran d'accueil, ni Capacitor), l'app ne
    s'ouvre pas. `aInstaller()` de `ui/pwa-porte.js` (au démarrage, sur la
    règle `porte` de `src/plateformes.js`) fait rendre à `render()` ce seul
    écran (`porteView`, `#app[data-view="porte"]`, sans barre latérale ni
    feuille, rien qui s'anime en changeant dessous), quel que soit l'écran
    derrière ; seules la démo (`demoEtab`, `/essayer`, `/demo/…`), les
    textes du cadre (`legal`, `/mentions/…`) et la demande de démo
    (`demande`, `/demande-demo`) restent ouvertes. L'écran (`ui/pwa.js` +
    `pwa.css`, préfixe `pw-`, chargés à la demande, plafond à part dans
    `tools/budget.js` ; rien d'autre ne doit importer `ui/pwa.js`) montre le
    geste de CE navigateur (`guide` de `src/installation.js` : Safari
    jusqu'à 18 — Partager en bas —, Safari 26 — ≡ à gauche de l'adresse en bas puis Partager (refait le 2026-11-15 d'après l'iPhone de l'utilisateur : la flèche visait ••• en bas à droite, qui n'y est pas ; `bas-gauche`), lu dans
    `Version/26`, la signature gardant « iPhone OS 18_6 » —, iPad, Chrome et
    Firefox d'iOS, Chrome, Samsung Internet, Edge, Firefox d'Android, et le
    navigateur enfermé dans une autre app — Instagram, TikTok, une vue web
    d'ENT ; l'app Google, `GSA/`, a Partager à côté de l'adresse puis « Ouvrir dans Safari » plus bas dans la feuille, `app: 'google'`, flèche `haut-partage`, 2026-11-15 —, d'où l'on sort : « Copier le lien » vers Safari, « Ouvrir dans
    Chrome » par un lien `intent:`) : un téléphone dessiné rejoue le geste,
    **une scène par étape** (refait le 2026-11-02, d'après l'iPhone de
    l'utilisateur : `barre` le navigateur et son bouton — Partager en haut à
    droite pour Chrome d'iOS —, `feuille` la feuille de partage d'iOS 26 et
    son rond « En voir plus », `liste` ses actions et « Sur l'écran
    d'accueil », `ajout` l'écran qui confirme, « Ajouter » en haut à droite
    et « Ouvrir comme app web », `accueil` ; Android : `menu`, la boîte
    « Installer ») — l'horloge de `ui/pwa.js` allume la scène et l'étape du
    moment, toucher une étape montre la sienne ; **les mots de l'écran sont
    ceux de la langue du téléphone** (`MOTS`, `langueEcran` : un iPhone en
    anglais lit « Share », « View More », « Add to Home Screen »), et
    **iOS 26** se devine pour Chrome et les autres navigateurs d'iOS (leur
    signature dit 18_6) à ce que sait leur moteur (`IOS26` : l'ancre CSS,
    les animations liées au défilement) ; les mots du téléphone dessiné ne
    débordent jamais (`.pw-t`, `e2e/installation.e2e.js` le vérifie) ; une
    flèche se pose au bord de l'écran vers le vrai bouton ; sur Android,
    l'invite du navigateur (`beforeinstallprompt`, rangée dans `bip` par
    `ui/onboarding.js`, attendue 2 s) donne un seul bouton « Installer
    Mirandola », puis « C'est installé » (`appinstalled`) ; « Mirandola est déjà
    là » si `getInstalledRelatedApps` le dit (`related_applications` du
    manifeste) ; « Tu ne trouves pas ? » propose Safari ou Chrome. Le code
    d'un lien (`rangerLiens` de `ui/liens-entrants.js`) y est montré à
    recopier et confié à l'app (Android) ; une session ouverte dans le
    navigateur continue d'envoyer ses écritures (`boot()` suit son cours,
    seul l'écran change ; ni `lienApresRole`, ni tuto, ni accueil). Puis on
    ouvre Mirandola par son icône et l'on s'y connecte : à sa première
    ouverture sans session, l'écran de connexion dit « Bienvenue. » et non
    « Bon retour. » (`premiereOuverture`, jusqu'à la première connexion,
    `noterConnexion`, `folio.install.connecte`) — et rien dessous : « C'est
    installé. Plus qu'à te connecter » et « Tes cours, reliés en livres »
    sont partis le 2026-10-29 (`enTete` de `ui/connexion.js`). Si un jour une
    fiche de magasin est renseignée (`MAGASINS`), la porte mène à elle.
    L'invite d'installation de `ui/onboarding.js` (`installSheet`) ne sert
    plus qu'à l'ordinateur. Parcours `e2e/installation.e2e.js` ; les
    autres parcours jouent l'app installée (`brancher` d'`e2e/faux-supabase.js`
    émule `display-mode: standalone`, `appInstallee`), sauf ceux qui jouent
    le navigateur (`{ navigateur: true }` : le site, la démo).
    **Les textes du cadre** (réécrits le 2026-11-05, demandé : « le légal,
    en entier, parfait ») : cinq textes chargés à la demande par
    `legalView()` (`ui/connexion.js`, qui ne garde que leurs titres,
    `LEGAL_TITRES` ; sous la connexion et la porte d'installation, les trois
    de `LEGAL_PIED`) depuis `ui/legal-textes.js` — **conditions
    d'utilisation** (les offres, l'âge — 15 ans, avant un parent —, l'IA dite
    comme telle, ce qui est interdit, le signalement et la modération motivée
    du règlement sur les services numériques, son point de contact), **conditions
    de vente** de Mirandola+ (`cgv` : les prix lus dans `FORMULES` et les
    quotas dans `src/offres.js` — le texte ne peut pas dire autre chose que
    l'app —, la commande, le paiement, le renouvellement et son rappel,
    la résiliation, la rétractation de 14 jours avec démarrage immédiat
    — L221-25 — et son modèle de lettre, la garantie de conformité, la
    médiation), **confidentialité** (chaque donnée, sa raison, sa durée ;
    le stockage de l'appareil, sans cookie ni traceur ; qui voit quoi ; les
    prestataires — Supabase, Vercel, Anthropic, Stripe, Brevo, Google, les
    magasins, RevenueCat (depuis le 2026-11-16 : seulement pour qui s'abonne
    dans l'app native) —, les droits ; les conditions de vente disent aussi
    le prix et le remboursement d'un abonnement pris chez Apple ou Google,
    `CGV_VERSION` 2026-11-16), **mentions légales** (LCEN : éditeur,
    directeur de la publication, hébergeur `HEBERGEUR`, signalement, médiateur)
    et **logiciels libres** (`logiciels` : les notices de fsrs — BSD-3 —,
    py-fsrs — MIT —, Lucide — ISC — et Feather — MIT —, et
    `public/licences.txt`, servi à `mirandola.fr/licences.txt`, avec les
    28 bibliothèques Rust compilées dans `fsrs.wasm`, dont `priority-queue`
    sous MPL-2.0 ; la relecture à chaque binaire dans `tools/BUILD-FSRS.md` ;
    `test/licences.test.js`). L'éditeur (`EDITEUR`) et son contact
    (`CONTACT`, contact@mirandola.fr) vivent dans `src/editeur.js` (sans
    dépendance, vérifiés dès le démarrage) ; le reste de l'identité
    (`ENTREPRISE` : forme, siège, immatriculation, TVA, directeur de la
    publication, médiateur ; `HEBERGEUR`) dans `src/entreprise.js`, que seuls
    les textes chargés à la demande lisent (au démarrage, 0,4 Ko de trop). Les
    ⟦crochets⟧ s'y remplissent le jour de l'immatriculation : **tant qu'il en
    reste un, la vente ne doit pas ouvrir**. « Sauvegarde » (exporter,
    restaurer) est revenue dans les Réglages, « Mes données » (2026-11-05 :
    plus aucun bouton n'y menait, et la portabilité est un droit). **Le site
    ne dit plus que FSRS est « l'algorithme d'Anki »** (un algorithme libre
    d'Open Spaced Repetition qu'Anki a adopté), ni « le meilleur moteur au
    monde » (le banc public en classe d'autres devant FSRS-6, ce que la page
    du moteur dit désormais), ni de prix barré (`test/site.test.js`). **« Demander une démo »**
    (lien discret de l'écran de connexion, vue `demande`, sans compte) :
    `demandeView()` de `ui/connexion.js` charge `ui/demande-demo.js` +
    `demande-demo.css` (préfixe `dd-`) ; la demande arrive chez l'éditeur,
    étape Prospect (`messageDemande` dit la réponse de la base en clair).
    **Jamais un lien ni un robot** (2026-12-08 : du 9 novembre au 8 décembre,
    un robot l'a rempli quatre fois — « Secafi Expertise », « Dalidec &
    Associés », adresses jetables en `.my.id` — pour qu'au bout du message un
    lien vers un faux partage de documents, sur un domaine enregistré la
    veille, arrive chez l'éditeur dans notre propre e-mail d'alerte :
    de l'hameçonnage ; les quatre faux établissements ont été effacés) : la
    base refuse un lien et une adresse jetable (`demande_suspecte`, statuts
    `lien` et `jetable`, dits en clair à l'écran), le formulaire a un champ
    piège hors de l'écran (`#dd-site`, `tabindex=-1`, `aria-hidden`) qui,
    rempli, dit merci sans rien envoyer, et `prevenir` désarme tout ce qu'un
    inconnu a tapé (`desarme`). Le professeur particulier
    (`demander_espace_prof`) de même. Parcours `e2e/demande.e2e.js`.
    **« Essayer sans compte »** (2026-10-26, lien de l'écran de connexion et
    du formulaire de démo, vue `decouvrir`, adresse `/essayer`) : `decouvrirView()` de
    `ui/connexion.js` charge `ui/demo.js` + `demo.css` (préfixe `dm-`) par
    sa porte, `ui/demo-porte.js` (`chargerDemo`, `ouvrirDemo` pour une
    adresse `/demo/<rôle>/…` rechargée : la démo reprend sur cet écran —
    rien d'autre ne doit importer `ui/demo.js`) ; on
    choisit élève (Léa, 2nde B), professeur (Marc) ou référent (Claire) du
    **Lycée Démo Mirandola** (l'écran de choix n'a que son titre et les trois
    rôles, chacun son nom : ni pastille du lycée, ni sous-titre, 2026-10-29) — chacun avec son visage, le même dans la démo et
    sur les trois rôles de la page d'accueil (`visageDemo`, `teinteDemo` de
    `monde.js`) — et la **vraie app** tourne : seul le réseau est
    remplacé. `setDemoEtab(servir)` branche dans `api()`/`apiPage()`
    (`envoyer` de `core/coeur-sync.js`) un `fetch` servi dans l'onglet par la
    **base locale** (`src/base-locale/`, le même Supabase en mémoire que les
    parcours e2e), semée par `src/base-locale/monde.js` (établissement en
    licence — 300 places, 900 € par an, deux factures dont une à régler, un
    échange avec Mirandola, ses coordonnées de facturation, un vendeur d'exemple
    qui se dit tel —, 4 classes et un groupe, 3 professeurs et leurs services, 20
    élèves qui ont travaillé — devoirs rendus, commencés, en retard —, la
    bibliothèque et dix semaines de journal de Léa, ses amis et une demande,
    son courrier, un historique de référent ; déterministe, identifiants en
    `dece0000-…`). Tout s'écrit donc pour de vrai, dans cette base : ce que
    Marc donne, Léa le reçoit ; ce qu'elle lit, il le voit ; une classe
    créée par Claire existe. Changer de rôle (bandeau `.dm-bandeau`, sous le
    voile des feuilles et caché pendant une révision) est une reconnexion
    sur un autre compte du même lycée (`resetSession`, `pull`, `accueil`).
    Le lycée est rangé en `sessionStorage` (`folio.demo`, aussi à
    `pagehide`) : rafraîchir le retrouve, fermer l'onglet l'efface ; chaque
    visiteur a le sien, rien ne part, mille personnes peuvent essayer en
    même temps. La session ne touche jamais le stockage (`saveAuth`, `save`,
    `saveBases` s'abstiennent en démo — un vrai compte ouvert sur
    l'appareil reste intact) ; « Quitter », « Se déconnecter » et `logout()`
    ramènent au site (`/`), et `effacerDemo()` (`ui/demo-porte.js`, appelé
    par `boot()` hors `/demo/`) efface `folio.demo` et toute clé
    `dece0000-`. **Le geste d'après** (2026-10-27) : le bandeau porte, dans
    la lumière de la marque, ce qui suit la démo selon le rôle (`suite` des
    `ROLES` de `ui/demo.js` : « Créer mon compte » vers `/inscription` pour
    l'élève, « Essayer dans mon établissement » vers `/demande-demo` pour le
    professeur et le référent ; libellé court et « Quitter » en icône au
    téléphone) ; partir par un tel lien (`data-dm="partir"`) efface la démo
    comme « Quitter ». **Le tuto** (2026-10-27) : celui de chaque rôle la
    première fois qu'on le prend — entrer en élève puis passer en professeur
    donne l'un puis l'autre, revenir à l'élève ne le rejoue pas
    (`premiereEntree(role)` de `ui/demo.js`, les rôles vus dans
    `folio.demo.tuto` en `sessionStorage`, oubliés avec la démo et par
    `effacerDemo` ; « Recommencer » ne le relance pas) ; « Tuto » dans le bandeau
    le rejoue pour le rôle du moment (`data-dm="tuto"` ; sous 430 px il prend
    la place de « Recommencer ») ; sa fin mène au compte (l'élève : Mirandola+,
    « Créer mon compte ») ou à l'établissement (Mirandola Campus, « Essayer dans
    mon établissement »), en partant comme `data-dm="partir"`.
    **Ce qui coûte** — l'IA (onglets Fichier, Photo, Prompt de
    la création), les images et les sons — est grisé en démo (`.payant`,
    pastille `data-astuce` « Avec Mirandola+ » au survol et un « + » tracé,
    `data-offre="plus"` : toute l'IA est dans Mirandola+) ; le toucher ouvre
    une fenêtre qui dit ce que ferait la fonction et mène au compte ou à
    Mirandola+ (`envie()` de `ui/demo.js`, par `ouvrirEnvie` de
    `ui/demo-porte.js`), et `aiCall`/`upload` refusent d'eux-mêmes (`demo`).
    **La démo d'un élève est Mirandola gratuit** (`html.en-demo-libre`, posé par
    le bandeau ; `offreActive()` de `ui/bridage.js` y rend « gratuit », le
    professeur et le référent de la démo « campus ») : le même bridage qu'un
    vrai compte gratuit — QCM et associations d'un livre, images et sons
    d'une page portent le « + », se grisent et ouvrent la fenêtre de la
    démo, et la bibliothèque s'arrête à 5 livres à soi : au-delà,
    « Nouveau livre » se grise partout (`html.livres-plein`) et ouvre « Ta
    bibliothèque est pleine » ; le journal garde
    série, régularité et rythme, ses autres volets (`data-volet` de
    `ui/journal-ecran.js` : mémoire, pause, heures, matières, livres, pages
    qui résistent) se floutent sous leur titre (`.plus-floute`) et ouvrent
    « Ton journal complet » — **seulement quand il y a des statistiques**
    (2026-11-08 : sans aucune révision, ni volet ni flou, « Aucune carte
    révisée » seul ; `vu` de `ui/journal-ecran.js`). **Ce que chaque offre ouvre est écrit une fois,
    dans `src/offres.js`** (pur et testé, `test/offres.test.js` : `MOTEUR`,
    `LIVRES_GRATUITS`, `IA_PAR_MOIS`, `PLUS_SEUL`, `JOURNAL_PLUS`, `permis`,
    `livresPermis`, `voletPermis`) : la démo et la vraie app s'en servent
    (`ui/bridage.js`, depuis le 2026-10-27).
    Preuve : `e2e/demo.e2e.js` (un devoir lu par Léa rendu chez Marc, un mot
    de Marc dans le courrier de Léa, une classe de Claire après un
    rafraîchissement, les onglets payants et leur fenêtre, le bandeau qui
    mène au compte sans rien laisser, aucune requête, rien qui reste après
    « Quitter »), `test/monde-demo.test.js`.

    Historique de la découpe (M06.T3 puis M06.T4) : la coupe en 18 modules
    a d'abord suivi les anciennes sections `/* ---------- nom ---------- */`
    (qui existent toujours dans chaque fichier — `grep -n -- "---------- " src/ui/*.js`
    avant d'éditer), sauf `paintMenu` (menu contextuel), qui à elle seule
    faisait 957 lignes : décomposée en 46 fonctions (`paintMenuSubject`,
    `paintMenuCard`...) réparties sur `menus-a/b/c.js`. La séparation
    core/ui qui a suivi était surtout une **relocalisation**, pas une
    réécriture : dans presque tous les écrans mixtes, les fonctions réseau
    (`xPull`, `xMake`...) étaient déjà des déclarations distinctes des
    fonctions de rendu (`xView`, `xSheet`) — il a suffi de les déplacer et
    de réécrire les imports, fichier par fichier, en revérifiant `npm run
    check` à chaque étape.
  - Chaque module (`core/` ou `ui/`) importe explicitement ce dont il a
    besoin des autres et de `src/data/etat.js` — aucune variable globale
    implicite entre modules, et rien n'empêche `core/` d'importer `ui/`
    (ex. `core/classement.js` appelle `render()` depuis `ui/bibliotheque.js`)
    ni l'inverse : la règle stricte est à sens unique, dans `src/ui/` on
    n'appelle jamais `api()`/`apiPage()`/`apiAll()` directement.
  - `src/icones.js`, `src/racine.js` — deux constantes sans la moindre
    dépendance (`I`/`svg`/`SWIPE`, `$`), sorties à part exprès, hors de
    `core/` et `ui/` : le graphe d'imports entre les modules ci-dessus a des
    cycles (deux écrans qui s'invoquent l'un l'autre, ou un écran `ui/` et
    son pendant `core/`), inévitables vu combien de choses se répondent
    dans cette app — mais une valeur utilisée par un module au niveau
    module (pas dans une fonction) doit venir d'un fichier qui ne peut
    jamais faire partie d'un cycle, sinon ES la trouve pas encore
    initialisée (`Cannot access '…' before initialization`, ou pire, une
    exception silencieusement avalée par un `try/catch` qui l'entoure —
    vu trois fois entre M06.T3 et M06.T4, la troisième ayant fait
    échouer `loadAuth()` à chaque démarrage sans jamais planter). Le même
    raisonnement vaut pour tout nouvel « utilitaire sans dépendance » :
    il va dans un fichier à lui, jamais dans un module qui a lui-même des
    imports — et toute constante lue par une fonction doit être déclarée
    avant le premier appel à cette fonction dans le fichier, pas seulement
    avant son usage syntaxique.
  - `src/data/etat.js` — tout l'état mutable de l'app (`db`,
    `view`, `study`, `animate`, `mediaCache`..., `tuto`, le tuto en cours, `offre` et `plus` (ce que le compte ouvre selon `mon_offre`, l'écran Mirandola+), et `demoEtab`, le lycée fictif qui répond à `api()` pendant « Essayer sans compte »), une liaison vive ES
    (`export let`) par variable et un « setter » générique par variable pour
    la réaffectation (`setDb`, `setView`...) — lire ses champs reste direct (`db.decks.push`),
    seule une réaffectation complète passe par le setter (M06.T3/M06.T4)
  - `src/fsrs.js` — le moteur, pur et testé (`test/fsrs.test.js`). **Réglé comme Anki, sans aucun curseur** (2026-10-25) : rétention visée figée à 90 % (`RETENTION`, `ui/carte-media.js` — `prefs.dr` n'est plus lu), intervalle plafond 36 500 j, paliers 1 min/10 min (rechute 10 min), les jours écoulés entre deux lectures comptés comme Anki — jours de calendrier, bascule à 4 h (`dayNo`, `BASCULE`, partagés avec `src/file.js`), le même compte pour noter, rejouer et optimiser (avant le 2026-10-27 : 24 h glissantes en notant, minuit en rejouant) —, flou d'Anki, et **l'équilibreur de charge d'Anki** (24.11+, actif par défaut : `equilibrer()`, jusqu'à 90 j, poids (1/n)^2,15 × (1/j)^3, 1 pour un jour vide, nourri par `chargeDes()` de `ui/carte-media.js`) ; les paramètres `w` se réoptimisent seuls (`fsrsAuto`). La page d'accueil annonce deux moteurs (2026-10-27, docs/LANDING.md) : **Memory Engine Lite** pour Mirandola gratuit (paramètres par défaut, sans équilibreur) et **Memory Engine Ultra** pour Mirandola+ et Campus (`fsrsAuto` + `equilibrer`) ; l'app les distingue depuis le 2026-10-27 : en Mirandola gratuit (`moteurLite()`, `ui/bridage.js`), `fsrsW()` rend les paramètres par défaut, `fsrsCfg` n'a pas de charge (pas d'équilibreur) et `fsrsAuto` ne réoptimise pas — les paramètres appris restent rangés. Le mode simple n'est plus proposé : un compte qui l'avait gardé retrouve le moteur au démarrage (`rallumerMoteur`, `ui/menus-c.js`, arriéré étalé) — le code du mode reste, sans plus personne pour s'en servir (la visite guidée qui l'employait est partie le 2026-10-27) ; **l'objectif examen** (Mirandola Infini, 2026-11-05) : `fsrsCfg(now, d)`, `grade(c, r, d)` et `preview(c, r, d)` reçoivent le livre de la page, et sa date d'examen (`deck.meta.examen`) passe par `reglageExamen` de `src/examen.js` — rien d'autre ne bouge dans les formules
  - `src/fusion.js` — fusion à trois versions d'un paquet (M03.T4), pur et testé (`test/fusion.test.js`, `test/concurrence.test.js`). **Branchée dans la synchro depuis le 2026-10-16** (`reconcile()` dans `src/core/coeur-sync.js`, appelée par `flush()` quand le contrôle de `rev` échoue et par `pull()` pour un paquet en attente) : la base commune est la dernière version serveur connue de chaque paquet (`bases` dans `src/data/etat.js`, clé `cartes.bases.<uid>` du stockage local). Serveur inchangé → envoi ; changé avec base → fusion sans rien demander ; changé sans base fiable → la boîte de choix (`raiseConflict`), jamais d'écrasement muet. Ne jamais redonner à un paquet en attente le `rev` du serveur sans passer par `reconcile()` : c'était l'écrasement silencieux corrigé ce jour-là (preuve : `e2e/deux-appareils.e2e.js` échoue sur l'ancien code)
  - **La synchro entre appareils, sans recharger** (2026-10-28) : avant, la
    bibliothèque ne se relisait qu'à l'ouverture — l'ordinateur restait sur
    l'ancienne version de ce que le téléphone venait d'écrire, et écrivait
    ensuite par-dessus (la boîte de conflit). `ui/synchro-ecran.js` lance un
    coup d'œil (`syncBibliotheque` de `core/synchro.js`) au retour sur l'app
    (focus, onglet visible, réseau revenu ; pas deux fois en 5 s) et une fois
    par minute tant qu'on s'en sert (un geste dans les 5 dernières minutes) :
    ce qui attend part d'abord (`flush`), puis le `rev` de chaque livre, les
    matières, le courrier non lu et les pages du jour ; seuls les livres qui
    ont bougé ailleurs sont relus (`ecarts` de `src/synchro.js`, pur et
    testé, `test/synchro.test.js` ; deux requêtes par paquet de 40), un livre
    supprimé ailleurs part, les matières se posent comme à l'ouverture
    (`fusionnerMatieres`). **Jamais la relecture complète `pull()`** : elle
    relit tout le compte et repasse par `cerclePull()`, qui repeint l'écran
    quel qu'il soit. **L'écran de création** garde le recto et le verso en
    cours (`comp.f`, `comp.b`) et le champ où l'on était (`comp.champ`) : un
    rendu de fond n'efface plus rien, et son focus d'ouverture (60 ms après
    l'affichage) ne prend jamais un champ où l'on tape déjà (`enSaisie`) —
    il envoyait la touche Entrée du verso au recto, et la page ne s'ajoutait
    pas (l'échec intermittent de « creerLivre » dans les parcours, trouvé par
    une sonde des rendus le 2026-10-28). Rien ne se relit tant qu'un
    envoi attend (la fusion à trois tranchera), ni dans la démo, ni pendant
    une lecture, un quiz, une création, une partie ou le tuto, et rien ne se
    pose ni ne se repeint sous les doigts (`peutRepeindre` : feuille ouverte,
    sélection, page en modification, champ actif). Preuve :
    `e2e/deux-appareils.e2e.js` (un livre créé et une page corrigée sur A
    paraissent sur B au retour, sans recharger).
  - **Des écrans prêts avant qu'on les touche** (2026-10-28) : `accueil()`
    (`core/classement.js`) finit par `prechauffer()` (`ui/synchro-ecran.js`)
    — au calme, les morceaux du courrier et du journal se chargent
    (`prechargerCourrier`, `prechargerJournal`) et les données des onglets
    voisins se lisent (courrier, journal, cercle, et la classe d'un élève) ;
    la démo aussi, chaque rôle repassant par `accueil()`. Ouvrir le Courrier
    ne vide plus sa liste (`mailbox.list = null` est parti des cinq portes
    qui le faisaient) : ce qui est là s'affiche, la relecture arrive
    par-dessus. **Ouvrir « Mes amis » relit les amis, le classement, les
    clubs et les défis**, même déjà préchargés (`commuPull(true)` depuis
    l'onglet, la barre latérale, le balayage, l'adresse et `?go=` ; la page
    Amis relit ses amis ; `friendsPull`, `boardPull`, `clubsPull`,
    `duelsPull` prennent `bg` et ne repeignent que si leur liste a bougé) :
    avant le 2026-11-07, un ami accepté ou un club rejoint app ouverte
    n'apparaissait qu'au redémarrage (`e2e/profil.e2e.js`, « pendant que
    l'app est ouverte » ; `e2e/cercle.e2e.js`, « un ami et un club arrivés
    pendant que l'app est ouverte »). `resetSession()` remet la synchro à zéro (`oublierSynchro`).
    **Rien ne se charge sous les yeux** (2026-11-17, demandé : « dans Mes
    amis, deux secondes de blocs gris qui se remplissent ; le user ne doit
    jamais rien voir arriver ») : **`core/memoire-ecrans.js`** garde la
    dernière copie de « Mes amis » et de « Classe » par compte
    (`folio.ecrans.<uid>` : profil, amis, défis, classement de la semaine,
    clubs, classes et devoirs, camarades — `retenir` après chaque lecture,
    une écriture pour plusieurs), reprise avec la bibliothèque (`reprendre`,
    dans `load()`) : l'écran s'ouvre plein, hors ligne compris, et la
    relecture de fond (`commuPull(true)` au préchauffage, le profil compris)
    ne repeint que si quelque chose a bougé. Jamais dans la démo, effacée à la
    déconnexion (`oublier`, `logout()`). Parcours `e2e/cercle.e2e.js`
    (« s'ouvre plein au redémarrage, même sans réseau »).
  - `src/examen.js` — **l'objectif examen** (Mirandola Infini, 2026-11-05), sans dépendance : un livre peut porter la date d'un examen (`deck.meta.examen`, « AAAA-MM-JJ », synchronisée et mise à la corbeille avec lui) ; `reglageExamen(examen, now, base, actif)` ne change que deux réglages qu'Anki laisse à chacun — la rétention visée passe à 95 % dans les 30 derniers jours (`FENETRE`, `RETENTION_EXAMEN`), l'intervalle plafond devient la veille de l'examen —, puis tout revient au réglage d'Anki le jour J ; `joursAvant` (au calendrier local), `compte` (« J-12 », « Demain »), `dateValable` (demain à deux ans), `prevision` (le rappel moyen prévu par FSRS le jour J, une page jamais lue comptant 0) — pur et testé (`test/examen.test.js`). L'écran : « Objectif examen » dans le menu « … » d'un livre et la pastille `.exa` en tête du livre (`aInfini()` de `ui/bridage.js` : essai compris, jamais la démo), qui ouvrent la feuille `examen` de **`ui/examen-porte.js`** (`ouvrirExamen`), laquelle charge à la demande `ui/examen.js` + `examen.css` (préfixe `ex-` : le compte à rebours, la prévision en azur, les deux faits du moteur, changer, retirer) — rien d'autre ne doit importer `ui/examen.js`. Parcours `e2e/examen.e2e.js`
  - `src/examen-blanc.js` — **l'examen blanc** (Mirandola Infini, 2026-11-06, demandé : « l'IA ne corrige pas quand c'est bien, corrige quand c'est pas bien, de vrais conseils ; une copie rédigée à la main en photos, plusieurs pages »), sans dépendance : `questionsPossibles` (5 pages au moins ; 10 ou 20 questions), `pagesPourSujet` (les pages qui résistent d'abord — ratées, oubliées vite, jamais lues —, 300 au plus, numérotées), `lireSujet` et `lireCorrection` (ce que rend l'IA, jamais cru tel quel : renvois hors liste écartés, points bornés au barème, une réponse juste n'emporte ni correction ni conseil, une question oubliée compte faux sans conseil inventé ; la note au demi-point, `surVingt`, et les pages à revoir), `ligneExamen` (ce qu'on garde : jamais la photo), `tendance` (dernière note, écart, meilleure, courbe) — pur et testé (`test/examen-blanc.test.js`). Le transport dans `core/examen.js` (chargé avec l'écran : `composer`, `corriger` — les photos réduites par `shrink` de `ui/import-cartes.js` —, `garder` par la file d'écriture avec `enqueue(…, true)` — « ignore-duplicates » : la table n'a pas de droit de mise à jour, un upsert resterait bloqué en tête de file —, `examensPull`), l'écran dans `ui/examen-blanc.js` + `examen-blanc.css` (préfixe `eb-`, vue `examen`, adresse `/eleve/paquets/<id>/examen-blanc`, de passage : rechargée, elle rouvre le livre) : choisir (10 ou 20 questions, « Au clavier » ou « Sur papier », l'historique du livre et sa courbe), l'IA compose, la copie (une réponse par question sur le papier de la couverture du livre ; ou les questions à recopier, puis « Photographier ma copie », huit pages au plus, chacune retirable), l'IA corrige, le résultat (la note en serif, « 4/6 justes », le bilan, une ligne cochée pour ce qui est juste, la réponse barrée, la correction et le conseil pour ce qui ne l'est pas, « Revoir N pages » qui lance la lecture des pages en cause). Ouvert par « Examen blanc » dans la feuille de l'objectif examen, et, depuis le 2026-11-08, par « Examen blanc » du menu « … » d'un paquet pour tout élève ou professeur (`examenBlancMi` de `ui/examen-porte.js` : « 1 offert », « 2 offerts » — `examensOfferts`, sur `ia.examens` que `mon_ia` rend et que `prechauffer` lit au calme après l'accueil —, ou la pastille d'or `Infini` une fois tout pris ; `ouvrirEntreeBlanc` mène alors à Infini, raison `examen`) ; l'écran dit « Il te reste N examens blancs offerts », ou, tout pris, « Tes examens blancs offerts sont faits » et « Passer à Infini » ; chargé par `ouvrirExamenBlanc`/`examenView` de `ui/examen-porte.js` — rien d'autre ne doit importer `ui/examen-blanc.js`. Un examen en cours reste là si l'on revient au même livre. Parcours `e2e/examen.e2e.js` (la fausse IA de `src/base-locale/ia.js` compose avec les premières pages et corrige en comparant ; `store.copieLue` joue une copie photographiée)
  - `src/erreurs.js` — ce qui part d'une erreur rencontrée (2026-11-07), sans dépendance : `nettoyer` (une adresse, un jeton, un identifiant, un nombre long, la requête d'une adresse web remplacés, borné à 300 signes ; la base refait le même nettoyage, `texte_propre`), `pileCourte` (douze lignes « fonction fichier:ligne:colonne », sans chemin ni extension du navigateur), `empreinte` (la même erreur d'un build et d'un appareil à l'autre, une seule ligne en base ; **figée** : des empreintes de référence sont dans le test, les changer referait de toutes les erreurs connues des « nouvelles »), `aIgnorer` (extension, « Script error. », requête coupée — jamais un morceau du build qui ne se charge plus), `navigateurDe` (le nom et la version majeure, rien de plus), `rapport`, `caseMs`/`p75` (le temps jusqu'au premier écran en six cases), `tauxErreur` — pur et testé (`test/erreurs.test.js`, `test/proprietes.test.js`)
  - `src/ia-mois.js` — l'IA du mois sur la barre de l'IA de la création (2026-10-29 ; sur les onglets jusqu'au 2026-11-07), sans dépendance : `etatIA(ia, offre)` (`plus` pour Mirandola gratuit, `inconnu` tant que la base n'a rien dit — rien de posé ni de fermé : la fonction `ai` tranchera —, `ferme` pour un quota de 0 avec `messageFerme`, `ouvert` ou `epuise` avec le reste, sa part et la phrase du survol), `compter` (le `mois` d'une réponse de `ai`) — pur et testé (`test/ia-mois.test.js`)
  - `src/retouche.js` — **modifier un paquet entier avec l'IA** (2026-11-07, demandé : « éditer un paquet directement par prompt, pour Mirandola+ et Infini, pareil limité »), sans autre dépendance que `normaliser.js` : l'IA (op `prompt`, une génération du mois) reçoit le recto et le verso de chaque carte (`pourIA`) et rend la liste entière ; `appliquer(anciennes, rendues, nouvelId)` la remet dans le paquet sans rien perdre de ce que l'IA ne voit pas — appariées du plus sûr au moins sûr (même recto et même verso à la casse et aux accents près, même recto, même verso, puis une reformulation proche, `ressemblance` ≥ `PROCHE`, Dice sur les paires de lettres), une carte gardée ou corrigée reste la même carte (identifiant, état FSRS, images, sons, suspension) et prend toujours le texte rendu ; le reste rendu est neuf, le reste d'avant retiré, l'ordre est celui de l'IA ; `bilanTexte` (« 1 modifiée, 2 ajoutées ») ; `retouchable` (jamais un devoir — cartes `a:` —, au plus `MAX_RETOUCHE` : 120, 300 pour Infini, les bornes de la fonction `ai`, que le test lit dans son code) — pur et testé (`test/retouche.test.js`). L'écran : le bouton « IA » en tête de la liste d'un paquet (`iaButton` de `ui/connexion.js`, `data-act="retouche"`) et « Modifier avec l'IA » de son menu « … » ouvrent la feuille `retouche` par sa porte `ui/retouche-porte.js` (`ouvrirRetouche`, `paintMenuRetouche`), qui charge à la demande `ui/retouche.js` + `retouche.css` (la classe de la feuille est `retouche` — jamais `rt`, déjà prise par les racines des formules) — rien d'autre ne doit importer `ui/retouche.js`. La feuille porte la barre de l'IA de la création (`ui/prompt-ia.js`) avec son propre contexte : son état par paquet (`etatPrompt`), ses puces (« Corrige les fautes », « Plus courtes », « Ajoute 10 cartes »…), son « Annuler » (`annuler` : le paquet d'avant, état compris ; et `pushUndo` pour le menu), l'IA du mois relue à l'ouverture ; une liste vide rendue n'efface jamais le paquet. Mirandola gratuit et la démo d'un élève : le « + » et Mirandola+ (`SEUL.ia` de `ui/bridage.js`) ; un compte Campus sans IA, un devoir, un paquet trop long : la barre grisée, et pourquoi. Parcours `e2e/retouche.e2e.js` (une faute corrigée garde l'état de la carte en base, une carte retirée puis rendue par « Annuler », une ajoutée, trois générations comptées ; Mirandola gratuit mène à Mirandola+ sans appeler l'IA)
  - `src/livre-code.js` — **prêter un livre par son code** (2026-11-05, demandé : « les liens partager ne fonctionnent pas, pourquoi pas juste un code »), sans dépendance : le code EST le jeton de `shares.token` (10 signes de l'alphabet des codes de classe), écrit « ABCD-EFGH-JK » (`codeLivre`), ramené au jeton depuis un code tapé n'importe comment, un lien `#s=`/`?livre=` ou un message collé (`tokDepuisTexte`), `tokComplet`, `estCodeLivre` (plus de huit signes : rien d'autre n'en a), `lienLivre` (le jeton dans le fragment, jamais envoyé au serveur) — pur et testé (`test/livre-code.test.js`). « Partager » d'un livre (`ui/partage-porte.js`, au démarrage, minuscule ; la feuille `ui/livre-partage.js` chargée à la demande — rien d'autre ne doit l'importer) : « Prêter à un lecteur », puis le code, son QR, « Copier le code », « Envoyer le code » (le texte, le code et le lien), « Révoquer le code » ; « Lien hors ligne (tout le livre) » est parti (un lien `#i=` reçu s'ouvre encore). On le reçoit par **« J'ai un code »** (`ui/code-entree.js` : un code de livre ou un lien collé ouvre la vue `shared`, « Ajouter à ma bibliothèque » ; depuis l'accueil d'un nouveau compte, il attend la fin des premiers pas), ouverte depuis « Nouveau livre » (`cr-code`, en tête de l'écran de création) et les Réglages (élève et professeur, d'établissement compris). Le lien attend la connexion (`rangerLivre`/`consumeLivre` de `ui/liens-entrants.js`) et la carte de passage montre son code (`ui/passage.js`). Parcours `e2e/partage.e2e.js` (le code entre deux comptes et sa révocation, le lien sans session sur ordinateur, avec une session, dans Safari sur iPhone, un message collé)
  - `src/demande-filtre.js` — ce qu'une demande sans compte n'apporte jamais (2026-12-08), sans dépendance : `aUnLien` (http://, www., un domaine suivi d'un chemin), `jetable` (le domaine d'un service jetable ou un sous-domaine : `JETABLES`, dont `my.id`), `suspecte(textes, email)` → `'jetable'`, `'lien'` ou null. **La liste et la forme du lien sont mot pour mot celles de `demande_suspecte` en base** (`test/demande-filtre.test.js` les compare). Lu par la base locale des parcours seulement (`src/base-locale/comptes.js`, que la démo ne charge pas : 300 octets de trop) — pur et testé
  - `src/lien-garde.js` — les codes qui attendent la connexion (2026-10-29), sans dépendance : `garder`, `lire`, `oublier`, `prendre` ; `localStorage` (l'origine, pas l'onglet : l'e-mail de confirmation s'ouvre souvent ailleurs), une heure au plus, repris une fois ; un code rangé par une version d'avant (`sessionStorage`, le texte seul) se lit encore
  - `src/comptes.js` — tous les comptes vus par l'éditeur (2026-11-05), sans dépendance : `TRIS`, `FILTRES`, `trierComptes` (à égalité, le plus récent d'abord ; un compte d'une app ancienne, sans `vu` ni révisions, se trie quand même), `filtrerComptes` (rôle, filtre, recherche sans casse ni accent — nom, pseudo, adresse, établissement), `compterFiltres`, `SUSPENSIONS`, `finSuspension`, `sansFin`, `bilanSuppression` — pur et testé (`test/comptes.test.js`)
  - `src/cout-ia.js` — ce que coûte l'IA d'une licence (2026-10-29), sans dépendance : `coutIA({ profs, eleves, iaProf, iaEleve, moyenne })` (toutes les générations accordées pour un mois, fois le coût moyen d'une génération — `admin_cout_ia`, sinon `PAR_GENERATION_DEFAUT` —, au mois et à l'an ; et, depuis le 2026-11-08, `pire`/`pireAn` : chaque génération au plafond que la base tient, `PAR_GENERATION_PLAFOND` = `PAR_GENERATION_CAMPUS`, affiché « au pire … » par la console : un devis qui le couvre reste rentable), `eurosDe` — pur et testé (`test/cout-ia.test.js`), lu par la console de l'éditeur pendant la saisie d'un quota
  - `src/tarifs.js` — le prix d'une licence d'établissement (2026-10-28),
    sans dépendance : `TRANCHES`, `MINIMUM`, `detailCampus`, `prixCampus`,
    `parPlace`, `eurosHT` — pur et testé (`test/tarifs.test.js` : une place
    de plus ne fait jamais baisser la facture)
  - `src/file.js` — construction de la file de révision : sélection, cartes neuves, ordre (M01.T3). **La reprise** (`reprise`, 2026-11-02) : « Reprendre » ne garde que les pages encore dans un livre vivant — un livre supprimé (à la corbeille, ici ou ailleurs) n'y apparaît plus (`loadResume` de `ui/revision.js`, `e2e/livre-pdf.e2e.js`). **Comme Anki** (2026-10-25) : la journée bascule à 4 h (`debutJour`/`finJour`) ; une carte en révision (st 2) est due dès le début de son jour ; une carte neuve est une carte **jamais lue** (`estNeuve` : ni `n`, ni `lr`, ni `S` — une page ratée d'emblée n'est plus « neuve ») ; **plus de quota de cartes neuves** (2026-11-15, décidé : « le statut Nouvelle toujours proposé pour les lancer dans le moteur, et après n'afficher que celles qui reviennent avec le temps ») : toute carte jamais révisée est proposée — paquet neuf, cartes ajoutées à un paquet commencé, devoir —, sa première note la fait entrer dans le moteur, qui seul décide ensuite quand elle revient ; avant, 20 neuves par jour et par paquet comme Anki, puis le premier passage (2026-11-13), et des cartes ajoutées attendaient derrière les neuves plus anciennes (un paquet réel : 58 cartes, douze jours) ; `neuvesPermises`, `premierPassage`, `garderNeuves` et « Réviser +20 » (`studyplus`) sont partis, `fl` (l'heure de la première révision, posée par `grade()`, rangée dans `cards.meta`) reste ; « Tout réviser » et les exercices ; le bouton « Réviser » compte `aLire()` — tout ce qui est dû, neuves comprises ; ordre `ordreAnki` (paliers, puis révisions par jour d'échéance au hasard dans un jour, neuves dans l'ordre du livre réparties parmi elles, `entrelacer`) ; **ce qui revient pendant la séance** (2026-11-16, demandé : « tant que ce n'est pas su la carte revient, mais on reste bloqué à l'infini ») : avant, toute carte encore sur un palier (1 min, 10 min ; rechute 10 min) repartait en fin de file — « Correct » deux fois ou « Facile » sur chaque carte neuve pour sortir, « Difficile » tournait en rond. Désormais (`aRevoir`, `ramener`) une carte en apprentissage revient à son heure pendant qu'on révise encore, la plus proche d'abord (le plus long délai en dernier, comme la file d'apprentissage d'Anki) ; la file vue, seules les ratées (« Encore ») reviennent sans attendre ; une carte sue ne retient plus la séance — le bilan dit « N cartes en cours reviennent dans 10 min » et « Revoir maintenant » les ramène (`suite(true)` de `ui/revision.js`, la limite d'avance d'Anki au choix) ; le moteur ne change pas (elles sont dues à leur heure). `study.attente` remplace `study.again` (une reprise d'avant se lit encore, `reprise`). **« Rejouer »** du bilan reprend les cartes de la séance (`tapRejouer`, les clés de `study.dirs`), notées pour de vrai : relancé sur le filtre « dues », il répondait « Rien à revoir ici » dès que tout venait d'être noté ; une séance sur des cartes choisies (erreurs, rejouée) les garde quand on la mélange (`opt.cartes`). **Le compteur de la séance** (2026-11-20, demandé : « 12/83, 13/84, 14/86 pour un paquet de 77, il crée des cartes ») : `compteSeance(file, i, attente)` — le rang de la carte parmi les cartes différentes de la séance, sur leur nombre ; une carte qui revient (une ratée, un palier) garde son rang et ne grossit plus le total, la flèche `I.redo` et `data-revue` le disent (`numHtml` de `ui/revision.js`). Une ratée revient à l'heure de son palier, comme dans Anki — 1 min pour une carte neuve, 10 min pour une carte sue, ce qu'affiche « Encore » —, donc 2 à 4 cartes plus tard au rythme d'une révision ordinaire : ce n'est pas un bug (vérifié dans le journal des révisions le 2026-11-20). **Un mot plus large que la carte rétrécit** (même jour, « Contrôle de conventionnalité » sortait du cadre) : `.fbody` a `min-width:0` (sans lui, la grille de `.face` élargissait la boîte au plus long mot), puis `ajusterTextes` de `ui/revision.js` mesure chaque `.face .tx` posé — par `paintStack`, l'aperçu des Réglages, un changement de taille de fenêtre — et réduit sa taille juste assez, **en largeur comme en hauteur** (2026-11-22 : une longue définition, avec le texte agrandi à 150 % dans les Réglages, se coupait en bas de la carte et défilait sans le dire ; la hauteur suit à peu près le carré de la taille, d'où la racine) ; au plancher de 15 px seulement, le mot se coupe (`.coupe`) et le texte trop long défile, un fondu en bas disant qu'il y a une suite (`.defile`). Parcours `e2e/seance.e2e.js` ; pur et testé (`test/file.test.js`)
  - `src/parseur.js` — parseur de cartes : collage, Quizlet, Anki texte brut, CSV/TSV, JSON (M01.T4), pur et testé (`test/parseur.test.js`)
  - `src/invariants.js` — les 12 invariants qu'une carte doit toujours respecter (S>0, 1≤D≤10, cohérence de l'état FSRS...), pour l'entretien automatique de la bibliothèque (M04.T2) et la contrainte CHECK en base (M04.T3 : 7 contraintes `cards_*` sur `public.cards`, seulement celles que le moteur garantit par construction — une ligne refusée bloquerait la synchro de tout le paquet) — pur et testé (`test/invariants.test.js`). Attention : `n` compte les **réussites**, pas les passages (`grade()`, `fsrsReplayCard()`), donc une carte ratée d'emblée a une mémoire avec n = 0, et l > n est sain
  - `src/reparation.js` — réparation des cartes qui violent ces invariants, regroupées en 8 familles (`scanLibrary`/`repairLibrary`), branchée sur **l'entretien automatique** : `entretienAuto()` (`src/core/reglages-corbeille.js`), une fois par ouverture au calme après `pull()`, sans rien demander ni afficher — plus de bouton « Vérifier ma bibliothèque » depuis le 2026-10-25 ; chargée à la demande, comme `doublons.js` et `sauvegarde.js` (le démarrage n'a pas de marge) — pur et testé (`test/reparation.test.js`). Le pont SM-2 → FSRS (`sm2State`) vit désormais dans `src/fsrs.js`, partagé avec `fsrsSeed()`
  - `src/doublons.js` — déduplication (M04.T4) : même recto ET même verso dans un même paquet, on garde la carte la plus avancée et on additionne les rechutes ; passée par l'entretien automatique, **jamais sur un devoir** (chaque page y compte pour l'avancement) — pur et testé (`test/doublons.test.js`)
  - `src/sauvegarde.js` — export/import intégral de la bibliothèque (M04.T6) : format `folio-bibliotheque` v1, état d'apprentissage compris, sans `rev` ni marques d'écran ; restauré sous les mêmes identifiants sur le même compte (seulement si le fichier le dit : sans compte écrit, il est d'ailleurs, `dAilleurs`), de nouveaux sur un autre (RLS) — pur et testé (`test/export.test.js`). **Lu comme s'il venait de n'importe qui** (2026-11-18, demandé : « évite les douilles d'abonnement en exportant les données et en les réintégrant gratuitement ; si on importe plus de paquets que la limite, un message ») : borné (`BORNES` : 2 000 paquets, 100 000 cartes, 20 000 signes par face), recto et verso ramenés à du texte, une image ou un son gardé seulement s'il est un chemin du seau que ce compte lit — son dossier ou `cours/` (`mediaGarde` : une image en `data:` donnait des images à Mirandola gratuit) —, et **jamais plus de paquets que l'offre n'en garde** : `planRestauration(db, data, owner, place)` dit avant d'écrire ce qui tient (un paquet qui remplace le sien ne prend pas de place, un devoir en prend une) et ce qui reste dehors, `restoreLibrary(…, place)` ne restaure que lui et, la place comptée, rend à un faux devoir (cartes « a:… » écrites à la main, que la limite ne compte pas) des identifiants ordinaires. **La feuille Sauvegarde est chargée à la demande** (2026-11-18) : `ui/sauvegarde-porte.js` (`ouvrirSauvegarde`, `paintMenuSauvegarde`, entrée `backup` de la table des menus) charge `ui/sauvegarde.js` + `sauvegarde.css` (préfixe `sv-`, un écouteur `[data-sv]` ; rien d'autre ne doit l'importer) et le noyau `core/sauvegarde.js` (`exporter`, `lire`, `plan`, `restaurer` : `saveDeck`, `pushUndo`, `pushSubject`) : « Exporter tous mes paquets » (jamais bridé : la portabilité est un droit), « Restaurer depuis un fichier » (40 Mo au plus) ; quand la sauvegarde dépasse la place de Mirandola gratuit, la feuille le montre — « Ta sauvegarde a 9 paquets », les cinq places dessinées (prises, celles qui se rempliront en azur, ce qui reste dehors) — et propose « Tout garder avec Mirandola+ » ou « Restaurer les N premiers ». **Le lien « Partager un lien (recto et verso seulement) » est parti** (le code d'un paquet fait mieux ; un ancien lien `#i=` reçu s'ouvre encore). **Tout ce qui fait entrer un paquet passe par `tiennent(n)` de `ui/bridage.js`** (`place()` = `placeLivres(offre, n)` de `src/offres.js`) : dupliquer, scinder, ajouter un paquet partagé ou reçu par message, un lien `#i=`, une création ouverte d'ailleurs que « Nouveau paquet » — au-delà, l'écran Mirandola+ et sa raison `livres`. Et `importPayload(p, fresh, devoir)` ne garde identifiants et images que pour un devoir (`ui/eleve-classes.js`) : un paquet reçu arrive en recto, verso, type et étiquettes. Parcours `e2e/sauvegarde.e2e.js`
  - **Le menu d'une carte, la taille du texte, les fonctions marquées** (2026-11-18, demandé : « l'affichage mémoire n'est pas beau, fouillis, pas clair » ; « l'aperçu : une vraie carte où l'on écrit ce qu'on veut, qu'on retourne, pour tester la taille » ; « les features + en or, celles d'Infini à la couleur d'Infini, peu importe le profil ; pas dispo : la feature grisée, le badge comme avant ») : **la mémoire d'une carte** (`memoire(c)` de `ui/carte-media.js`, dans `paintMenuCard`) en trois tuiles — le souvenir d'aujourd'hui en anneau d'azur, « Revient » (`nextIn`), la difficulté sur 10 en jauge — puis son âge en pastille (`STATE`) et son histoire en une phrase (« Réussie 3 fois, oubliée une fois ») ; une carte jamais révisée le dit seule (« Pas encore révisée »). **L'aperçu de la taille du texte** des Réglages (`carteEssai`/`lierCarteEssai` de `ui/reglages-corbeille.js`) est une vraie fiche de révision — `.face`, `.tx`, le palier selon la longueur (`faceSize`, exporté de `ui/revision.js`), le papier de la première matière — qu'on écrit (`contenteditable="plaintext-only"`, le crayon sélectionne le texte) et qu'on retourne (la flèche, ou un appui ailleurs sur elle) ; ce qu'on y écrit reste le temps de la session (`essai`), et un repeint de fond attend qu'on ait fini d'écrire (`peutRepeindre` compte un champ `contenteditable`). **Le verso suit le réglage** (`--fs`, comme le recto : il l'ignorait). **Une fonction des offres se voit, pour tous, quel que soit le profil** (`app.css`, au démarrage) : celles de Mirandola+ dans l'or (`#A06200`) — QCM et Association du paquet et de son menu, « Modifier avec l'IA », le bouton « IA », les images et sons d'une carte, les onglets Photo et Fichier, « Demande à l'IA », les volets du journal complet (`journal.css`) —, chez un abonné Infini comme chez un abonné Mirandola+ ou Campus ; celles d'Infini (Objectif examen, Examen blanc) dans le bleu-rose d'Infini (`#6A55B5`). Fermée, seul son nom se grise (`html.offre-gratuit` ; `.mi.ferme`, posée sur « Objectif examen » à prendre et sur « Examen blanc » une fois les offerts faits) et sa pastille garde sa couleur : le « + » d'or, « Infini » dans sa lave figée (`.mi-infini`). **Le halo d'Infini a son propre calque** (`will-change` sur le `::before` du bouton principal et du bouton rond) : une page qu'on tire au doigt, ou qui entre, passe sur un calque le temps du mouvement, et Safari y redessinait le flou — il manquait au premier instant du geste.
  - `src/normaliser.js` — `norm()` (casse, espaces, apostrophes, ponctuation finale), sans aucune dépendance : lue par le noyau (`doublons.js`) et par les écrans (`ui/quiz.js` la réexporte)
  - `src/classe.js` — les règles d'une classe (2026-10-24 ; **le suivi d'une classe** — liste collée, comptes ouverts d'un coup, inscriptions, état d'un élève, tris et filtres, synthèses, « à traiter », calendrier des devoirs — est dans **`src/classe-suivi.js`** depuis le 2026-11-18, qui ne part qu'avec l'espace professeur et la console du référent : au démarrage de chaque élève il pesait 2,5 Ko pour rien ; le même test, `test/classe.test.js`) : forme d'un code (8 caractères, alphabet sans 0/O/1/I/L), lien `?rejoindre=`, texte de chaque statut d'inscription renvoyé par la base, état d'un élève, tris/recherche (sans accents), synthèses de classe et d'accueil, « à traiter », échéances sans décalage de fuseau, lecture d'une liste d'élèves collée (`lireListeEleves`, « NOM Prénom » ou « Prénom NOM »), nom propre (`nomPropre`), les comptes ouverts d'un coup par le référent (`lireComptes` : nom et adresse dans n'importe quel ordre, une adresse une fois ; `tableurComptes`) — la carte de connexion (`emailCarte`, `lienCarte`, `lireCarte`) est partie le 2026-10-28 — pur et testé (`test/classe.test.js`, 46 tests dont 4 fuseaux ; un taux de réussite ne se colore plus selon un seuil, `tonReussite` est parti le 2026-10-27 ; un filtre de la liste d'une classe, `correspond`, retient tout élève qui a ce qu'il dit — un élève jamais connecté qui a un devoir échu est aussi « en retard », comme au tableau de bord : « 2 élèves en retard » ouvrait un filtre vide, corrigé le 2026-10-26), employé par l'espace prof et « Mes classes ». Le sigle de classe et les teintes de classe d'avant sont partis le 2026-10-25 au profit des jetons (`src/jeton.js`)
  - `src/couleurs.js` — **les couleurs de l'app** (2026-10-27), sans dépendance : une couleur fait UN travail. L'**encre** habille ; l'**azur** (`AZUR`, six pas du plus clair au plus foncé, l'azur de la page d'accueil, jetons `--az1` à `--az6`) dit tout ce qui se compte — pages lues, régularité, rythme, mémoire (`MEMOIRE` : à lire sans couleur, puis `--az3`, `--az4`, `--az6`), objectif du jour, bilan d'une séance, classement, avancement d'un devoir, réussite d'une classe ; les **états** (`ETATS`, `--ok` `--ko` `--am`, assez sombres pour un petit texte sur leur propre teinte à 13 %) disent juste ou faux, à jour, en retard, attention, toujours avec une icône ou un mot ; le **nuancier** (`NUANCIER`, 14 teintes de reliure : Rouge, Orange, Moutarde, Olive, Vert, Canard, Ciel, Bleu, Marine, Violet, Prune, Rose, Cuir, Ardoise — `NOMS`) relie une matière, chaque teinte en cinq tons : `d` la reliure (dos, pastille, trait d'un graphique), `c` la couverture (fond d'un livre, papier d'une fiche), `b` son filet, `ci` l'encre sur la couverture (≥ 7:1), `f` la reliure foncée sous un chiffre blanc (≥ 4,5:1) — `sty()` de `core/coeur-sync.js` les pose en `--d --c --b --ci --f`. Les seize clés de la base (`subjects.color`) restent valables : `coral` et `amber`, qui doublaient une voisine, la rejoignent (`ALIAS`, `cleTeinte`) et ne se proposent plus ; `PALETTE` (de coeur-sync) répond à toutes ; `COLORS` donne les quatorze dans l'ordre où une matière nouvelle les reçoit (`SUCCESSION` : bleu, rouge, moutarde, vert, rose, ciel… ; `couleurLibre` de `src/matieres.js` prend la moins employée — dans l'ordre du nuancier, cinq matières créées de suite prenaient cinq voisines), le nuancier s'affiche dans l'ordre des teintes (`TEINTES`, `ui/menus-a.js`). Avant : ambre et jaune, indigo et violet, canard et cyan se confondaient (écart OKLab 2,8 à 4,5) et le vert voulait dire à la fois « juste », « relue », « jours lus », SVT et une classe. Pur et testé (`test/couleurs.test.js` : deux teintes à 10 au moins d'écart OKLab × 100, 5,5 pour un œil daltonien — Machado 2009 —, aucune reliure à moins de 8,5 de l'azur, contrastes, rampe d'azur à pas visibles, et les jetons de `app.css` identiques au module)
  - `src/jeton.js` — les jetons d'identité (2026-10-25) : 12 couleurs (chacune ≥ 4,5:1 avec du blanc, vérifié), 20 emblèmes (classes, clubs), le hachage stable qui tire un jeton par défaut de l'identifiant, les initiales (première lettre du premier et du dernier mot, jamais un chiffre en tête) — pur et testé (`test/jeton.test.js`). Rien n'est inventé à partir du nom : « CPGE ECP1 » donnait « CE1 » avec l'ancien sigle. Les 38 figures en émojis sont parties le 2026-10-25 : une personne a un avatar (`jetonPersonne` rend `avatar`, via `avatarDeCle`)
  - `src/pseudo.js` — les pseudos (2026-10-27) : la règle (`motif` : 3 à 20 caractères, minuscules, chiffres, point, tiret bas, une lettre en tête, une lettre ou un chiffre à la fin, jamais deux signes à la suite ; ni mot réservé — `RESERVES`, `PREFIXES` : « admin », « prof », « folio »… — ni grossier — `MOTS` comptés seuls, `RACINES` partout, chiffres lus comme des lettres), `saisie` (ce que le champ garde : sans accent, l'espace devient un point), `cle` (l'unicité au point et au tiret bas près), `proposer` (le prénom, sinon « lecteur »), `MESSAGES`. **Les listes sont mot pour mot celles de `pseudo_motif` en base** : `test/pseudo.test.js` les compare à la migration — en changer une, c'est changer les deux. Chargé seulement à la demande (la feuille du pseudo, l'accueil, la base locale). Pur et testé
  - `src/avatar.js` — les avatars (2026-10-25, élargis le 2026-10-29 : « que tout le monde se sente concerné ») : un visage en SVG composé de **quatorze traits** sur la couleur du jeton — peau 14, coiffure 22 (dont sans cheveux, locks, nattes collées, macarons, crépue courte, hijab, turban), cheveux 18 (sous un hijab ou un turban, c'est la couleur du tissu, `couvert`, `nomOnglet`), yeux 10, bouche 10, chapeau 12 (`accessoire`), couleur du haut 16, puis sourcils 6, barbe 7, détails 7 (taches de rousseur, grain de beauté, vitiligo, fossettes), tenue 9, couleur des yeux 6, lunettes 7, bijoux 7 (dont l'appareil auditif) ; rien n'est réservé à un genre. **Aucune migration** : il s'écrit dans `profiles.figure` déjà là, « av » + une lettre par trait (`ecrireAvatar`/`lireAvatar`, `^av[a-z]{7,14}$` — la contrainte `^[a-z]{2,16}$` de la base, que `mon_jeton` et `visuels` acceptent tels quels, n'en laisse pas un de plus) ; les lettres de fin par défaut ne s'écrivent pas, et un choix nouveau s'ajoute toujours en FIN de sa liste (`AFFICHE` dit l'ordre où on les présente) : **un avatar d'avant garde sa clé et son dessin au pixel près** (vérifié sur 3 032 visages le 2026-10-29). Les lunettes (accessoire 1, 2) et les boucles (5) d'avant passent à leur trait (`normaliser`, même dessin) : on porte un bonnet ET des lunettes. Une ancienne figure (« renard ») donne l'avatar tiré de son nom, le même partout (`avatarDe` ne tire que parmi les choix d'avant). Listes fermées, ni photo ni texte libre (des mineurs). Pur et testé (`test/avatar.test.js`)
  - `src/defi.js` — les règles d'un défi en direct : jeux (QCM, vrai ou faux, réponse écrite), durées, nombre de questions, fabrication des questions depuis un livre, code à 6 chiffres et lien `?defi=`, statuts de la base, phase et chrono (décalage d'horloge compensé), places et podium ; **et d'un défi à son rythme** (2026-11-07, demandé : « c'est toujours QCM 10, on ne peut pas choisir ») : le jeu et le nombre de questions se choisissent comme en direct (`questionsRythme`, `rythmePossible` — 4 réponses différentes pour un QCM, 2 pour un vrai ou faux, une page pour l'écrit), les questions figées à la création dans `duels.cards` sous une forme qu'une app d'avant lit encore — [recto, verso], et la réponse proposée d'un vrai ou faux en troisième case —, jugées par `proposeeJuste` et `ecriteJuste` ; le jeu dans `duels.jeu`. L'écran de jeu, **chargé à la demande** : `ui/duel-jeu.js` + `duel-jeu.css` (le QCM, le vrai ou faux — la réponse proposée, « Vrai », « Faux » —, l'écrit — un champ et « Valider », la bonne réponse dite quand c'est faux), par sa porte `ui/defis.js` (`duelStart`, `duelView`, `duelPick`, et `myScore`/`rankOf` que lisent le cercle et sa feuille) — rien d'autre ne doit importer `ui/duel-jeu.js` ; au démarrage, il n'y avait plus la place (128,1 Ko) ; un score qui part reste à l'écran tant que la base ne l'a pas rendu (`enAttente` de `core/defis.js` : une relecture des défis passée avant l'envoi effaçait le score et rouvrait « Jouer », trouvé le même jour) — pur et testé (`test/defi.test.js`) ; parcours `e2e/cercle.e2e.js` (« un défi à son rythme se règle »)
  - `src/journal.js` — le journal de lecture (2026-10-25), deux questions jamais mélangées : **ce que tu as fait** se lit dans le journal des révisions, où chaque ligne garde son contexte du moment (matière, livre, écart) — supprimer, fusionner, scinder, renommer un livre ou changer sa matière ne réécrit jamais le passé ; **ce que tu sais** se lit sur les cartes d'aujourd'hui (`savoir` : âges, maîtrise, rappel estimé FSRS, échéances). Une matière se reconnaît à son NOM (`cleNom`, sans casse ni accents) : un identifiant disparu garde le nom qu'il avait, deux matières du même nom n'en font qu'une. `PALIERS` (écarts 1/3/14/90 j) est passé à la base, qui ne fait que compter ; `rassembler` réunit la réponse de `journal()` et les révisions locales sans double compte (`connus`) ; jours en chaînes « AAAA-MM-JJ » dans le fuseau de l'appareil. `etatCarte` (l'âge d'une carte) y vit ; `cstate` de `ui/carte-media.js` en est l'équivalent historique. Pur et testé (`test/journal.test.js`, dont le scénario « 3 h de droit → changement de matière → fusion → suppression → recréation depuis un partage en anglais »)
  - `src/matieres.js` — une matière qui arrive d'un autre compte (devoir, lien, envoi à un ami) : retrouvée par son nom, créée sinon (identifiant libre, couleur la moins employée) ; sans nom, un identifiant n'est gardé que s'il existe ici (lien de sauvegarde du même compte). Pur et testé (`test/matieres.test.js`)
  - `src/base-locale/` — **un Supabase en mémoire** (le rapporteur d'erreurs y répond aussi, comme la vraie base, à anon : `signaler` range une erreur dans `store.erreursClient` et une ouverture dans `store.ouvertures`, que les parcours lisent ; `admin_vigie` et `admin_erreurs` les regroupent pour l'onglet Santé, dans `comptes.js`) (2026-10-26, sorti de `e2e/`), servi aux parcours e2e (`e2e/faux-*.js` le réexportent, `brancher` le pose sur `page.route`) et à la démo sans compte (dans le navigateur) : `serveur.js` (`nouveauStore`, `repondre(store, { method, url, headers, body })` → `[statut, corps, en-têtes]` : auth, filtres PostgREST, `order`, `Range`, cloisonnement par `user_id` des tables personnelles et par `to_user` du courrier, `rev` des paquets, `sync_deck_cards`), `classes.js` (classes, devoirs et leur avancement comme le déclencheur `avancement_devoir` — dernière réponse par page, `pct`, rendu, retard —, `prof_eleve`, `prof_cartes`, `prof_message_classe` qui écrit dans le courrier, l'équipe par les services), `etablissement.js` (un seul code, consoles du référent et de l'éditeur, espace prof, une place par élève, par professeur et par référent : `placesPrises`/`placesLibres`), `facturation.js` (`licence_tableau`, factures et avoirs numérotés, échanges, `ref_retirer`, `ref_new_account`), `cercle.js`, `journal.js`, `pseudos.js` (2026-10-27 : `pseudo_libre`, `changer_pseudo`, `find_user`, un pseudo d'office à chaque ligne de profil neuve, et un POST ou PATCH de `profiles` qui porte `handle` refusé en 403 `42501` comme en vrai), `licences.js` (2026-10-29 : la licence d'un professeur particulier — `semerLicenceProf(store, email, { places })` pour un parcours —, sa salle d'attente qui tient une place, `prof_licence`, `prof_commander`, `admin_creer_compte`, `admin_mdp`, `admin_prof_licence`, `admin_profs`, `admin_cout_ia`, `admin_ia`, `admin_orgs_ia`, le mot de passe provisoire — `store.lp.provisoires`, retiré par un `PUT /auth/v1/user` qui change le mot de passe, comme le déclencheur `mdp_choisi`), `ia.js` (2026-10-29 : `mon_ia`, et une fausse fonction `ai` qui compte comme la vraie — `ai_usage`, le quota de la licence, « plus », « mquota » — et répond de façon prévisible : « a = b » fait une page, « inverse… » retourne les pages, « enlève X » retire celles qui en parlent, « corrige X en Y » remplace X par Y ; `store.iaPanne` joue une panne, « credit » ou « surcharge », sans rien compter ; la démo ne l'appelle jamais), `abonnements.js` (2026-10-27 : `mon_offre` — Campus aussi chez un professeur particulier, `professeur` —, `offreDe` (lu aussi par `visuels`), `admin_offrir_plus`, une ligne par source, et les fonctions `paiement` et `magasins` jouées sans Stripe ni RevenueCat — « payer » écrit l'abonnement comme le webhook et renvoie à `/app?plus=merci` ; `store.paiement` : `absent` = fonction pas déployée, un code = cette erreur, `lent` = webhook en retard ; `store.magasin` : ce que RevenueCat dirait d'un compte ; `store.parDefaut` : l'offre d'un compte sans ligne — « gratuit » ici, « plus » dans les parcours e2e (`nouveauStore` de `e2e/faux-supabase.js` : leurs comptes sont ceux d'avant, Mirandola+ offert ; un parcours qui essaie Mirandola gratuit pose `parDefaut: 'gratuit'`) ; `serveur.js` route `/functions/v1/`), `monde.js` (le Lycée Démo Mirandola, chacun avec son pseudo) et `uuid.js` (sans `crypto.randomUUID` hors contexte sûr). Un `store` est un objet sans Set ni Map : il se range en JSON. On émule ce que l'app appelle et lit, jamais la sécurité (elle se prouve en base). Une fonction SQL nouvelle dont un écran a besoin s'y ajoute — sinon, en démo et dans les parcours, l'écran reste vide. ESLint y coupe la seule règle de complexité (on y rejoue des fonctions SQL au plus près de leur texte)
  - `src/facture.js` — la licence d'un établissement, ses factures et ses échanges (2026-10-26) : montants en euros (`euros`, centimes partout), saisie (`enCentimes`), les totaux d'une facture avec la même règle que la base (`totaux` : arrondi par ligne, TVA sur le total HT, franchise de l'art. 293 B sinon), prix d'une place (`prixPlace`), ligne de licence proposée (`lignesLicence`), état d'une pièce (`etatFacture` : à payer, échue, payée, annulée par avoir, avoir ; `resteDu`), ce qu'une facture imprime (`enteteVendeur` — la forme accolée au nom, « EI » obligatoire —, `enteteClient` — SIRET, UAI, code service et bon de commande pour Chorus Pro —, `mentionsLegales` — TVA, échéance, virement, escompte, intérêts moratoires d'un acheteur public, pénalités, indemnité de 40 €), `SUJETS` et `nonLus` des échanges, `siretValide` (Luhn, et la règle de La Poste) — pur et testé (`test/facture.test.js`)
  - `src/devis.js` — **le devis d'une licence Campus** (2026-11-14, demandé : « devis, factures, tous les documents pour faire tourner Mirandola »), pur et testé (`test/devis.test.js`) : `periodeScolaire` (d'aujourd'hui au 31 août qui suit ; à moins de trois mois, l'année suivante de septembre à août), `ligneLicence` (au prix convenu si on reconduit les places de la licence, sinon à la grille de `src/tarifs.js`), `etatDevis` (les mêmes pastilles qu'une facture : valable, expiré, accepté, accepté · facture F-…, refusé), `perime`, `peutRepondre`, `gestesEditeur`, `mentionsDevis` (TVA, validité, règlement à N jours et Chorus Pro, une place par compte, CGV et contrat de sous-traitance, pénalités), `porteeDevis`, `courrielDevis` (le message tout écrit au contact). L'écran : **`ui/devis.js` + `devis.css`** (préfixe `dv-`) et le transport `core/devis.js` (`lireDevis`, `agirDevis`, qui refuse hors ligne), **un morceau à part chargé par les deux consoles** (`admin-facturation.js`, `ref-licence.js` — rien d'autre ne doit l'importer ; plafond `devis-…`/`tarifs-…` de `tools/budget.js`), avec ses propres écouteurs `[data-dv]`. L'éditeur, dans la fiche d'un établissement, au-dessus de la facturation : ses devis, « Faire un devis » (objet, places, période, validité, trois lignes, l'aperçu des totaux ; la ligne de licence se refait quand les places changent, tant qu'on ne l'a pas écrite à la main) ; un devis ouvert : « Accepté » / « Refusé » (signataire, bon de commande), « Rouvrir », **« Ouvrir la licence et facturer »** en deux appuis (« Facturer » seul sans places ni fin), « Écrire au contact » (`mailto:`), « Imprimer ou PDF ». Le référent, onglet Licence : la tuile « Devis », la pièce, et **« Accepter le devis »** (son nom et sa fonction, son bon de commande) ou « Refuser » en deux appuis. La feuille est celle d'une facture (classes `fa-`), avec le cadre « Bon pour accord » — à signer, ou rempli par l'accord en ligne. **Un devis a l'adresse d'une pièce, son identifiant précédé de « d- »** (`/admin/factures/d-<id>`, `/referent/licence/factures/d-<id>` : `adm.fid`, `ref.open` ; aucune route de plus, le démarrage n'a pas la place), la pièce dans `adm.devis` / `ref.devis`. La base locale les rejoue dans `src/base-locale/devis.js`, branché par `e2e/faux-supabase.js` seulement (la démo n'a pas de devis, son poids est compté). Parcours `e2e/devis.e2e.js` (deux personnes : émis, accepté en ligne, licence ouverte et facture émise ; l'accord noté par l'éditeur, un devis sans places). Tout le circuit de vente et les modèles : **`docs/DOCUMENTS.md`**
  - `src/offres.js` — ce que chaque offre ouvre (2026-10-27), sans dépendance : Mirandola gratuit (`gratuit`), Mirandola+ (`plus`), un compte d'établissement (`campus`) ; le moteur (Lite ou Ultra), 5 livres en gratuit, l'IA par mois, ce qui n'est que dans Mirandola+, les volets du journal réservés — la seule source de la règle, pour la démo aujourd'hui et le paiement demain — pur et testé (`test/offres.test.js`)
  - `src/abonnement.js` — Mirandola+ dans l'app (2026-10-27), sans dépendance : `VENTE_OUVERTE` (vrai depuis le 2026-10-27), `REVENUECAT` (les clés publiques de l'achat intégré, vides tant que l'app des magasins n'existe pas), `FORMULES` (les prix, en centimes TTC : ceux de la page d'accueil, de Stripe et des magasins), `AVANTAGES`, `euros`, `dateLisible` (rien pour une date nulle : un Mirandola+ offert sans fin disait « 1 janvier 1970 »), `lireOffre` (la réponse de `mon_offre`, quelle qu'elle soit, en forme sûre ; `professeur` : le professeur particulier qui ouvre Campus à un élève), `resume` (ce que l'écran en dit : titre, ligne, alerte, payer, gérer), `gestion` (où se gère un abonnement, vu de cet appareil ; `GERER`), `erreurDe` (les erreurs de `paiement` et du magasin en clair), `lireRetour` (`?plus=`) — pur et testé (`test/abonnement.test.js`)
  - `src/plateformes.js` — l'appareil (2026-10-27, 2026-10-28), sans dépendance : `plateforme` (iOS — l'iPad qui se dit Mac compris —, Android, Mac, Windows, ChromeOS, Linux ; natif sous Capacitor), `vente` (« stripe » dans un navigateur, « magasin » dans l'app des magasins), `porte` (un téléphone ou une tablette dans son navigateur n'entre pas dans l'app ; `SANS_PORTE` : la démo, les textes du cadre, la demande de démo), `MAGASINS` (les fiches des magasins, vides : Mirandola n'y est pas), `installer` (le magasin s'il y en avait un ; l'écran d'accueil au téléphone ; le navigateur sur ordinateur) — lu par la porte d'installation et l'écran Mirandola+, pur et testé (`test/abonnement.test.js`)
  - `src/installation.js` — poser Mirandola sur l'écran d'accueil (2026-10-28), sans dépendance, chargé avec la porte seulement : `navigateur` (Safari et sa vraie version, Chrome, Firefox, Edge, Samsung Internet, le navigateur enfermé dans une autre app, la tablette), `guide` (titre, étapes dans les mots du navigateur — `ic` ce qu'on touche, `texte` avec ses mots d'écran entre `**`, `s` la scène de l'animation —, `fleche`, bouton, secours, ligne du menu), `lienChrome` (sortir d'une app vers Chrome, `intent:`), `enGras` — pur et testé (`test/installation.test.js`)
  - `src/club.js` — un club : nom (2–40), devise (≤ 90), code d'invitation lisible et lien `?club=`, classements (places partagées, barre relative, ma ligne), médailles — pur et testé (`test/club.test.js`)
  - `src/pdf.js`, `src/pdf-livre.js` — **le PDF d'un livre** (2026-11-02, demandé : « un PDF du paquet, recto et verso bien présentés, en tableau, modifiable et imprimable, dans les … du paquet »), écrit sans bibliothèque, purs et testés (`test/pdf.test.js`). `pdf.js` : les chasses d'Helvetica et d'Helvetica-Bold (Adobe), l'encodage WinAnsi et **Symbol** pour le grec et les signes des sciences (`versAnsi` : 0xE000 + le code Symbol ; null pour ce qu'aucune n'écrit), `couper`, `ecrire` (la police change au fil des signes), le fichier (`documentPdf` : objets, xref au caractère près), `rectRond`. `pdf-livre.js` : A4, en tête la matière (sa reliure), le titre, « N pages · date » ; le tableau — numéro, recto en gras, verso —, l'en-tête dans la couverture de la matière, une ligne sur deux teintée, coins arrondis, repris page après page sous un rappel du titre, « Mirandola · mirandola.fr » et « 2 / 5 » en pied ; **chaque case est un champ de formulaire** (valeur en UTF-16, apparence dessinée ici : la même à l'écran et à l'impression) — on corrige ou complète dans Aperçu, Acrobat Reader, Chrome, Fichiers ; « Verso à compléter » (`versoVide`) laisse les versos vides ; une case plus haute qu'une page se répartit ; une image de page (JPEG) se pose telle quelle ; un texte hors des trois polices (japonais, russe…) arrive en image (`rendu`), lisible, non modifiable. L'écran : « PDF du livre » dans le menu « … » d'un livre (`paintMenuDeck`), la feuille `pdf` de **`ui/pdf-porte.js`** (Recto et verso / Verso à compléter ; au démarrage, minuscule), qui charge à la demande **`ui/livre-pdf.js`** (le texte d'une face comme à l'écran, `texteFace` ; les images par `mediaSrc` de `ui/carte-media.js`, redessinées en JPEG ; le texte hors police dessiné au canvas ; puis `livrer` : le partage du téléphone — Imprimer, Enregistrer dans Fichiers —, un onglet sur ordinateur, le téléchargement sinon ; un geste trop ancien pour le partage : « Ouvrir le PDF ») — rien d'autre ne doit importer `ui/livre-pdf.js`. Parcours `e2e/livre-pdf.e2e.js`.
  - `src/qr.js` — encodeur QR sans bibliothèque (octets, niveau M, versions 1–10, `qrSvg()` : une bande par suite de modules noirs depuis le 2026-11-04, le même dessin au pixel près qu'un carré par module, un chemin deux fois plus court), pour projeter le code d'une classe — pur et testé (`test/qr.test.js` ; relu 10/10 par le décodeur d'OpenCV le 2026-10-24). Le SVG porte ses couleurs : `svg.qr{stroke:none}` (sinon le trait que l'app donne à tout SVG grossit les modules)
  - `src/app.css` — ~2 400 lignes ; l'espace professeur a la sienne, `src/ui/prof-espace.css` (~620 lignes, préfixe `pf-`, chargée avec son morceau), la partie en direct aussi (`src/ui/direct.css`, préfixe `dx-`) ; le journal de lecture aussi (`src/ui/journal.css`, préfixe `jr-` : tout en azur — l'activité, la régularité, la mémoire du plus clair « à lire » au plus foncé « sue » —, chaque matière à sa reliure, le rouge pour les pages qui résistent) ; l'écran élève « Mes classes » est dans `app.css` (préfixe `el-`), le cercle aussi (`cc-`, `cl-` pour un club, `dn-` pour « Nouveau défi », `jt` pour les jetons). **Le moins de texte possible** (demandé le 2026-10-25) : des icônes et des chiffres plutôt que des phrases, aucun sous-titre explicatif sous un titre ou une carte, onglets du bas en icônes seules ; une explication vraiment nécessaire va dans une pastille « ? » (`hlp(clé)` et la table `HELP` de `ui/connexion.js`) ou un `title`, jamais en paragraphe sous l'élément. **Sous un titre, une seule information, dite en mots** (2026-11-18, demandé : « ces micro-infos ne sont pas claires et chargent l'écran ; ces micro-textes un peu partout en sous-titre séparés par des points, je veux plus pro ») : jamais une ligne d'icônes et de chiffres sans nom (« 📖 1671 🏆 1er / 4 » est devenu « 1er de tes amis cette semaine »), jamais plusieurs informations enfilées par des points (« lancé par Sam · 20 questions · QCM · 16 h » est devenu « Lancé par Sam il y a 16 h ») — une phrase, au plus une virgule ou un « dont » ; le reste se dit dans la fiche, en **tuiles nommées** (`tuiles([[valeur, nom], …])` de **`ui/tuiles.js`** et `.tuiles` d'`app.css` : la valeur en gros, son nom dessous — la feuille d'un défi, un membre de club ; la bannière d'un club et le profil ont les leurs), ou nulle part. `infos()` et `.cc-infos` sont partis ; `nombre()` de `ui/tuiles.js` écrit « 1 671 », `ilYa()` de `ui/reglages-corbeille.js` « il y a 16 h ». Une feuille n'a pas de phrase explicative sous son titre (« Signaler tom », plus « le contenu est joint au signalement… »). Restent permis : les infobulles (`title`), le texte envoyé à l'IA, les consoles de l'éditeur. **Charte visuelle (refaite le 2026-10-24)**, sobre et la même partout : jetons dans `:root` (`--bg` #F6F5F1, `--bg2`, `--ink` #1D1C19, `--ink2`, `--soft` — #6D6963 depuis le 2026-11-07 : l'ancien #8A867E n'avait que 3,1 à 3,6 de contraste sur nos fonds, sous les 4,5 d'un texte courant —, `--card` blanc, `--hair`/`--line` pour les filets, `--edge` = filet intérieur de 1 px, `--ring` = halo gris du focus) ; titres de page dans la serif de la page d'accueil (`.hero`, `.bar h1`, le titre d'un livre, l'accueil du professeur : `--serif`, Charter avant Palatino — décidé le 2026-10-26, une seule voix du site à l'app), tout le reste en sans-serif, surfaces blanches cernées d'un filet, ombres à peine visibles. **Une couleur, un travail** (2026-10-27, `src/couleurs.js`) : l'azur compte, les états jugent, le nuancier relie une matière, l'encre habille — un chiffre reste à l'encre, la couleur va à la marque à côté (barre, pastille, icône). **Un livre a une reliure et une couverture** : sur l'étagère, en liste et en tête de sa page, le dos plein de sa matière (11 px, le léger dégradé d'une toile tendue), la couverture teintée (`--c`) cernée de son filet (`--b`), le nom de la matière en petites capitales quand plusieurs se côtoient (`.mixte`), le nombre à lire en chiffre blanc sur la reliure foncée (`--f`) ; chaque page de la liste garde un liseré de 4 px de sa reliure ; la fiche qu'on lit est une page de ce livre : le papier de la couverture, le nom de la matière en tête (`.sbj`, sur chaque face, marathon compris) et le grand signet de la reliure (le petit d'avant, sur une fiche blanche, ne se reconnaissait pas) — le QCM aussi. La pastille d'une matière choisie (filtre, création) prend sa couverture. **La forme dit ce que c'est** : un rond et un visage pour une personne, un carré arrondi pour une classe (ses repères dans les listes aussi : jamais un rond, réservé à la pastille d'une matière), un écusson pour un club. Les interrupteurs et les choix cochés sont à l'encre, jamais au vert. **Aucun contour noir** : `:focus` n'a pas d'outline, `:focus-visible` un trait gris clair (clavier seulement), les champs n'en ont pas du tout — c'est leur cadre qui s'éclaire (`:focus-within` + `--ring`). Sur ordinateur (≥ 900 px) : barre latérale de 236 px (entrées groupées en haut, Réglages et compte en bas), contenu centré à 1 120 px (1 240 ≥ 1 500 px) ; **gabarit unique** (2026-10-25) : toutes les pages de premier niveau (Livres, Journal, Ma classe, Cercle des lecteurs, Courrier, Réglages) ont la même largeur et leur titre au même endroit (`.top`, 52 px de haut) — plus de colonne étroite centrée, c'est le contenu qui se range en colonnes (Réglages en deux colonnes de sections `.rg`, Ma classe « à faire » | « mes classes » `.el-grille`, Courrier et Corbeille en grille, Journal en tableau de bord) ; **les feuilles ne sont plus des tiroirs de téléphone** : `placerSurPC()` (`ui/menus-a.js`) accroche une feuille légère — une bulle « ? », une liste d'actions comme le menu d'un livre — sous le bouton qui l'a ouverte (`.menu.pop`, elle défile si elle est longue, jamais sous la barre latérale), et fait d'un formulaire une boîte de dialogue (`.menu.dlg`, sans poignée ni geste de glisser) — jamais une fiche en tiroir (`.pf-tiroir`), un tableau, une grande feuille (`.large`) ni un calendrier (`.pf-cal`), qui s'accrochait en petit menu coupé sous sa ligne ; mises en page à deux colonnes (livre, création, bilan) ; **le livre sur PC tient dans l'écran** (2026-10-25) : seule la liste des pages défile (`.rows` défile seule, `minmax(0,1fr)` en dernière rangée de la grille — sans ce plancher la page entière défilait de nouveau), sa position est gardée quand le livre se repeint (`retenirListe`/`rendreListe`, `ui/connexion.js`) et « Plus… » s'y observe (`root` de l'IntersectionObserver) ; **la recherche dans un livre ne repeint que la liste** (`repeindrePages`, jamais `render()` pendant la frappe : le clavier d'iPhone sautait) et son champ est `flex:none` (dans la colonne flex de la page, `.fld` s'étirait sur tout l'écran) ; une barre qui ne porte qu'un retour à l'accueil est masquée, la barre latérale y mène déjà. Plus de mode zen (retiré le 2026-10-25). **Le mouvement (2026-10-25) : ne s'anime que ce qui ARRIVE, une seule fois** — l'app redessine en `innerHTML`, et un nœud neuf rejouait son entrée : un jour choisi dans le calendrier d'un devoir, une case cochée, dix appuis sur le même onglet relançaient la page, la feuille, la barre du bas. `src/ui/mouvement.js` (sans autre import que la racine) : `entreeEcran()`, appelée par `render()`, ne pose `.fade` qu'à un vrai changement d'écran (`view.name:id`) et l'ôte après 560 ms ; un redessin pendant l'entrée la prolonge au même point (`--retard`, délai négatif), redemander l'écran où l'on est ne rejoue rien. Un élément qui apparaît au milieu d'un écran porte une clé `data-k` (barre du bas, bouton flottant, barre de sélection `.selb`/`.pf-bulk`, onglet d'une classe `.pf-corps`, onglet de création `.cr-panel`, page ajoutée `.dc`, question d'un quiz `.qz`, bilan `.rev`, joueur d'une partie `.dx-chip`, étape d'une partie `.dx`) : un observateur lui donne `.neuf` — et donc son animation — seulement si aucun élément de même clé n'était à l'écran. **Toute nouvelle animation d'entrée s'écrit sous `.fade` ou `.neuf`, jamais nue.** La glissière des onglets glisse depuis là où on la voyait, une barre de progression (`avancer()`) depuis sa largeur d'avant (elle repartait de 0 à chaque réponse), le chrono d'un quiz ne repart plus à zéro sur un redessin, l'entrée allumée de la barre latérale change sur place. **Une feuille se tire vers le bas comme sous iOS** (refait le 2026-11-18, demandé : « les feuilles se ferment mal au swipe vers le bas, pas pro, pas fluide ») : `bindSheetDrag` de `ui/menus-a.js`, au toucher (`touchmove` non passif : seul moyen d'empêcher le navigateur de prendre le glissé — il la reprenait en route et elle revenait d'un coup), d'où que parte le doigt — poignée, grille de visages, liste de boutons — dès que ce qui défile sous lui est en haut ; elle suit le doigt, résiste vers le haut, part assez loin (le tiers d'une petite feuille, 150 px d'une grande) ou d'un geste vif avec l'élan du doigt (`partir` : une animation du compositeur depuis où elle est, puis `closeMenu` comme la croix — la fermeture n'est plus coupée en route ni suivie d'un `render()`), sinon revient en douceur ; un glissé n'est jamais un appui (`avalerClic`). Le menu d'un paquet porte son nom en tête (`.mhd`) : la croix chevauchait la matière choisie, et elle passe toujours au-dessus du contenu (`.mx` en `z-index`). Parcours `e2e/navigation.e2e.js` (« une feuille se tire vers le bas »). Les feuilles (`menus-a.js`, `poser`) : redessinées, elles gardent leur point d'entrée, leur défilement et le champ actif ; leur hauteur glisse, une autre étape (`data-etape`) fond le contenu ; à la fermeture (`sortirFeuilles`) elles repartent par où elles sont venues (animations web, depuis leur position du moment) en `.sort` — `inert`, `aria-hidden`, sans identifiants, sans gestes —, et une feuille qui s'ouvre retire aussitôt les sortantes ; le voile ignore un tap dans les 350 ms qui suivent l'ouverture (`vientDOuvrir`, un double appui refermait la feuille). Un toast identique déjà affiché reste en place, un autre change de texte sans rejouer son entrée. Durées : 0,2 à 0,4 s, six pixels, courbe `--e` (entrées), `--ios` (feuilles), `--out` (sorties), échelonnement plafonné à 11 éléments ; mouvement réduit : ni entrée ni boucle. Preuve : `e2e/animations.e2e.js` (aucune animation d'entrée en cours après chaque geste, défilement de la feuille gardé ; échoue sur l'ancien code)
  - `src/sw.js` — modèle du service worker ; `vite.config.js` le fabrique au build. Il met en cache `/app` (la coquille de l'app, sous l'adresse qu'on navigue) et `/`, jamais les `.map` ni `public/site/` (sauf `site/logo.svg`, le logo de l'app elle-même : barre, onglets, ouverture, écrans publics) ; hors ligne, une navigation sans copie retombe sur `/app`. Hors ligne, il cherche dans le cache avec `ignoreVary` : le serveur répond `Vary: Origin` et un morceau chargé à la demande, demandé comme module avec un en-tête `Origin`, ne retrouvait pas sa copie d'installation (il ne s'ouvrait jamais hors ligne avant le 2026-10-25)
  - `public/` — fsrs.wasm, manifeste, icônes
  - **L'accessibilité** (2026-11-07, M09.T3) : `e2e/accessibilite.e2e.js` passe axe-core (le moteur d'audit de référence) sur le site, la connexion et la vraie app dans la démo — l'élève (sa classe, ses paquets, un paquet, ses amis), le professeur, le référent — et exige zéro violation grave ou critique. **Tout bouton à icône seule porte un `aria-label`**, qui contient aussi ce que dit sa pastille (« Boîte de réception, 3 non lues » : on prononce ce qu'on voit) ; un bouton qui bascule dit son état (`aria-pressed`) ; une zone qui défile au doigt se rejoint au clavier (`tabindex="0"`) ; un graphique `role="img"` a son nom. **Jamais un flou d'arrière-plan (`backdrop-filter`) sur un élément répété** : sur les 33 cartes de l'Academy, il faisait monter la mémoire de WebKit sans fin — plus de 2 Go en quelques secondes, de quoi faire tomber Safari sur un iPhone ; `test/flou-repete.test.js` le garde (8 éléments au plus par page).
  - `e2e/` — parcours de bout en bout Playwright (M07), nommés `*.e2e.js` pour que vitest ne les ramasse pas ; `playwright.config.js` construit puis sert le build de production (`vite preview`, port 4173), téléphone 390 px ; les parcours ouvrent l'app par `goto('./app')` (la racine est la page d'accueil du site ; le routeur remplace `/app` par l'adresse de l'écran). Première fois sur une machine : `npx playwright install chromium` (session Claude dans le cloud : rien à installer, le Chromium est déjà là — `tools/pw-local.config.js`, voir « Commandes utiles »). Les parcours parlent à un **faux Supabase en mémoire** (la base locale de `src/base-locale/`, que `e2e/faux-supabase.js` branche par `page.route` ; `e2e/faux-*.js` en réexportent les modules) : jamais à la vraie base, faute de préproduction (M13.T4) — il émule seulement ce que l'app emploie (auth, filtres PostgREST, `Range`, `rev` des paquets, `sync_deck_cards`, un cloisonnement par `user_id` des tables personnelles pour que deux comptes ne voient pas les livres l'un de l'autre) ; les fonctions des classes sont rejouées dans `e2e/faux-classes.js` (créer une classe, salle d’attente, devoirs ; `faireProfesseur(store, email, nom)` pose le rôle), le journal (déclencheur `contexte_revision` et fonction `journal()`) dans `e2e/faux-journal.js`, celles du cercle dans `e2e/faux-cercle.js` (amis, classement, clubs, salles en direct avec le même calcul des points, jetons ; `store.lectureMs` raccourcit les 3 s de lecture ; `semerCompte`, `semerPseudo`, `semerAmis`, `semerLectures`, `semerClub`, `semerJeton`) ; la RLS et le SQL se testent en base. `e2e/animations.e2e.js` compte les animations d'entrée en cours (`document.getAnimations()`) après chaque geste. Un compte sans rôle déclaré reçoit de `my_role` une réponse vide (la vraie dit « eleve ») : le tuto ne s'invite pas dans les parcours (il ne part que pour un élève, un professeur ou un référent déclarés) ; un compte à qui l'on donne un rôle sans jouer le tuto a `sansTuto` de `e2e/aide.js`, un parcours qui le croise `passerTuto`. `store.online = false` simule une coupure ; deux pages sur le même store = deux appareils du même compte, deux **contextes** (`browser.newContext`) = deux personnes. Gestes communs dans `e2e/aide.js`. Les captures de référence de `captures.e2e.js` (comparées seulement sur Mac) ont été retirées avec la refonte visuelle du 2026-10-24 : le premier `npx playwright test captures` lancé sur un Mac les réécrit (il échoue une fois en signalant les images manquantes) ; les regarder, puis les committer
  - `fsrs.wasm` — crate Rust `fsrs` 6.6.2 compilé (recette : `tools/BUILD-FSRS.md`). Ne jamais réécrire les formules à la main.
- **Vérification de types, en douceur** (`tsconfig.json`, M06.T8) : `tsc`
  relit le JS existant (`allowJs` + `checkJs`) sans qu'on ait besoin de
  migrer quoi que ce soit vers `.ts`, en mode permissif (`strict: false`) —
  seuls `src/core/`, `src/data/etat.js`, `src/icones.js` et `src/racine.js`
  sont dans `include`. Chaque écran de `src/ui/` porte en première ligne
  un `// @ts-nocheck` : sans lui, `tsc` les suivrait quand même (un
  fichier importé par un fichier vérifié entre dans le programme même
  hors `include`) et noierait le vrai signal (accès DOM non typés,
  `.dataset`, `.value`...) sous des centaines d'erreurs qui n'intéressent
  pas cette passe. Annoter un type qui ne se déduit pas de lui-même se
  fait en JSDoc (`/** @type {...} */`), jamais en réécrivant le fichier
  en `.ts`. Preuve : `npm run typecheck`. **Le cliquet des types stricts**
  (2026-11-07, `tools/types-cliquet.js`, lancé par `npm run typecheck`) :
  `tsc --strict` voit 289 erreurs ce jour-là (valeur peut-être nulle lue sans
  vérifier, paramètre sans type) ; leur nombre par fichier est rangé dans
  `tools/types-cliquet.json` et ne peut que baisser — un fichier neuf part
  à zéro. Après en avoir corrigé : `node tools/types-cliquet.js --ecrire`
  (jamais pour en accepter de nouvelles).
- **Adresses** (2026-10-26) : chaque écran a son chemin, rangé dans l'espace de son métier — `/connexion`, `/inscription`, `/essayer`, `/demande-demo`, `/professeur-particulier` (la demande d'espace d'un professeur particulier, 2026-11-13), `/mentions/<texte>` avant la connexion (`cgu`, `cgv`, `confidentialite` — le texte `vie` de l'app, `TEXTES` de `src/routes.js` ; c'est l'adresse donnée à l'écran de consentement de Google —, `mentions`, `logiciels` ; passer d'un texte à l'autre remplace l'adresse : « Retour » ramène d'où l'on venait) ; `/eleve/…`, `/prof/…`, `/referent/…`, `/admin/…` ensuite ; `/demo/<rôle>/…` pour la démo sans compte. `src/routes.js` (pur et testé, `test/routes.test.js`) traduit un écran `{ name, id, sous }` en chemin et l'inverse (`ROUTES`, `chemin`, `lireChemin`, `aRouvrir` : une révision, un quiz, une partie ne se reprennent pas depuis une adresse, on rouvre leur livre ou le cercle). `src/ui/routeur.js` s'en sert : `synchroniser()`, appelé à la fin de `render()`, donne à l'adresse le chemin de l'écran (une entrée d'historique par changement d'écran — sauf d'un onglet à l'autre, Paquets, Classe, Mes amis, qui se remplacent comme dans une app native (`unOnglet`), et **dans l'app de l'écran d'accueil d'un iPhone (`navigator.standalone`), une seule entrée en tout** (`uneSeule`, 2026-11-18) : iOS 26 y a ses glissés de retour et d'avance, qui suivaient l'historique et emportaient la page dans son animation, parfois en plein balayage ; l'app y mène partout par ses boutons et ses gestes ; un écran « de passage » — création, révision, quiz, accueil, partie — est remplacé par le suivant ; revenir à l'écran d'avant recule dans l'historique au lieu d'empiler une copie, `pile`/`rang` dans `history.state`) ; `popstate` rouvre l'écran de l'adresse (`OUVRIR`, une fonction par écran) ; au démarrage, `cibleDepart()` lit l'adresse avant tout, `accueil()` ne mène pas à l'arrivée du rôle si elle désigne autre chose (`cibleEnAttente()`), et `armer()` l'ouvre une fois le rôle connu — **le routeur ne touche à rien tant qu'il n'est pas armé** (le cache affiché au démarrage ne doit pas écraser l'adresse qu'on suit), et il n'arme qu'une fois l'écran demandé ouvert (un morceau à la demande, l'espace professeur, se fait attendre). Sans session, une adresse d'espace attend la connexion en `sessionStorage` (`folio.cible`). Une adresse d'un autre espace ne garde qu'un écran précis (un livre, un profil) ; sinon l'arrivée du compte. Les onglets d'une classe de professeur (`prof.tab`), de la console du référent (`ref.tab`, `ref.open` — une classe, ou une facture sous Licence —, posés à la première ouverture par `ref.cible`) et de l'éditeur (`adm.tab`, `adm.open`, `adm.fid` pour une pièce) font partie du chemin (`refAller`, `admAller`, `allerClasse`, `allerAgenda` par leurs portes). **Tout nouvel écran s'ajoute à `ROUTES` et à `OUVRIR`**, sinon il n'a pas d'adresse (l'adresse ne bouge pas). Les ressources se demandent par un chemin absolu (`/icons/…`, `BASE_URL + 'fsrs.wasm'`) : un chemin relatif casserait sous `/prof/classes/…`. Vercel sert `app.html` à toute adresse qui n'est pas un fichier (`rewrites` de `vercel.json`, sauf `/assets/`, `/icons/` et `/site/`) — la racine `/` reste la page d'accueil du site, le fichier `index.html` passant avant la réécriture ; `npm run dev` et `vite preview` font de même (relais `adressesDeLApp`, `vite.config.js`) ; le service worker range toute navigation de l'app sous « app », la page d'accueil sous « / ». Preuve : `e2e/adresses.e2e.js`.
- **Rendu** : état global dans `src/data/etat.js` (voir plus haut), `render()` (dans `src/ui/bibliotheque.js`) reconstruit l'écran depuis `view`. **C'est `<body>` qui défile, pas la fenêtre** (`html{overflow:hidden}`, contre le rebond iOS) : `window.scrollTo` n'y fait rien. `render()` replace lui-même le défilement à chaque changement d'écran (`placerDefilement()` : en haut, sauf le retour sur l'accueil ou le cercle, qui retrouvent leur position) — ne pas rajouter de `scrollTo` ailleurs, lire et écrire `document.body.scrollTop`. Le démarrage (`boot()`, dans `src/ui/onboarding.js`) est différé d'un micro-tick (`queueMicrotask`) exprès : appelé au fil de l'évaluation des modules, il pouvait tomber sur un module pas encore lié à cause des cycles ci-dessus.
- **Backend : Supabase** (projet `qqbzefpdeinlynjtarqr`, eu-west-1), appelé en `fetch` brut via `api(path, method, body)` — pas de SDK `supabase-js`.
  - Auth : `signIn` / `signUp` / `refreshToken` (un seul rafraîchissement à la fois — ne pas casser ce verrou). L'écran de connexion a deux portes : e-mail et création de compte (**la carte élève est partie le 2026-10-28** : plus d'onglet « Carte élève », ni de `?carte=`, ni de `/carte-eleve` — une vieille adresse retombe sur la connexion). **Un compte ouvert par quelqu'un d'autre** (l'éditeur, le référent) a un mot de passe provisoire (`mon_compte().provisoire`) : tant qu'il ne l'a pas remplacé, `render()` ne peint que « Choisis ton mot de passe » (`ui/mdp-porte.js`, `mdpAChoisir`, `mdpView` — l'écran lui-même, `ui/mdp.js`, chargé à la demande : deux champs, `changePassword` — `PUT /auth/v1/user` —, puis le tuto, qui attendait ; jamais dans la démo ; **ce qu'on y tape survit à un `render()` de fond** — `repeindreEnGardant` de `ui/garde-saisie.js`, sans dépendance, aussi pour les codes de `ui/verif.js` : le repeint vidait les champs, « Enregistrer » répondait « 10 caractères au moins », 1 fois sur 12 dans les parcours, corrigé le 2026-11-05, `e2e/connexion-externe.e2e.js` « un repeint pendant la frappe »), comme la porte d'installation (`ecranSeul()` de `bibliotheque.js`). **L'inscription par e-mail demande un SMTP à soi** (en attendant Brevo, la confirmation de l'adresse est **coupée** dans le projet depuis le 2026-10-29 — décidé : un compte s'ouvre dès l'inscription, et les 3 comptes restés sans confirmation ne se confirment pas ; `docs/CONNEXION.md` § 1 : le service intégré de Supabase n'envoie que 2 e-mails par heure, aux membres de l'équipe seulement — d'où des inscriptions en 429 et des comptes qui attendaient leur confirmation) ; un refus de Supabase Auth se dit avec son vrai motif (`direRefus` de `ui/connexion-refus.js`, chargé à la demande au premier refus — le démarrage n'a pas de marge —, sur les règles de `src/connexion-erreurs.js`, pur et testé : `messageConnexion` lit le `error_code` que `signUp`/`signIn` posent sur l'erreur, puis le message), une adresse pas encore confirmée gagne « Saisir mon code ». **La sécurité du compte** (2026-11-02/04, demandé : « que tous les e-mails servent ») : **les codes à 8 chiffres** (réglage « Email OTP length ») — sur iPhone, l'app de l'écran d'accueil n'intercepte jamais le lien d'un e-mail, qui s'ouvrait dans Safari sans la session — : l'inscription mène à « Vérifie ta boîte mail. » (le compte ne s'ouvre qu'avec le code : une adresse qui n'existe pas ne reçoit rien ; une adresse sans doute mal tapée, « gmial.com », se voit proposer la bonne avant, `adresseDouteuse` de `ui/connexion-refus.js`, `suggestion` de `src/securite.js`), « Mot de passe oublié » et « Recevoir un code » (connexion sans mot de passe, `create_user: false`, une adresse inconnue ne se trahit pas) ouvrent le même écran — `ui/verif.js` + `verif.css` (préfixe `vf-`), chargés par leur porte, `ui/mdp-porte.js` (`etatVerif`, `ouvrirVerif`, `verifView` ; rien d'autre ne doit importer `ui/verif.js`) ; le transport dans `core/compte-auth.js` (`verifierCode` — `POST /auth/v1/verify`, types `signup`, `recovery`, `email`, `email_change` —, `codeConnexion` — `/otp` —, `codeOubli` — `/recover` —, `renvoyerCode`, `changerMdp`, `codeReauth` — `/reauthenticate` —, `changerAdresse`, `facteurs`, `commencerTotp`, `validerTotp`, `retirerTotp`), les messages et règles dans `src/securite.js` (pur et testé, `test/securite.test.js`) ; un code complet part seul (`one-time-code` : iOS et Android le proposent depuis l'e-mail), « Renvoyer » une fois par minute. **La vérification en deux étapes** (TOTP) : `keepSession` pose `auth.mfa` quand le compte a un facteur validé et que le jeton est de premier niveau (`aal` lu dans le JWT, `aalDe`) ; alors `render()` ne peint que « Code de vérification. » (`ecranSeul`, comme le mot de passe provisoire), `boot()` ne lit rien, et `envoyer` (`core/coeur-sync.js`) refuse toute requête hors `/auth/v1/` comme une panne réseau (la file attend) ; le code validé, `apresConnexion()` (exportée de `ui/connexion.js`). Une fois par connexion, jamais à chaque ouverture : la session reste, son renouvellement garde le second niveau. **« Sécurité du compte »** (la ligne des Réglages, élèves, professeurs, référent, éditeur — `data-act="secu"`, l'ancienne feuille `pwd` est partie) : `ui/securite-porte.js` (`ouvrirSecurite(etape)`, entrée `secu` de la table des menus) charge `ui/securite.js` + `securite.css` (préfixe `sc-` ; rien d'autre ne doit l'importer) : l'adresse (deux codes, un à chaque adresse — « Secure email change » ; pas pour un élève d'établissement, son adresse est au référent), le mot de passe (`new-password`, et, si la session a plus de 24 h — « Secure password change » —, `reauthentication_needed` → le code de réauthentification envoyé par e-mail → `nonce` ; « Choisis ton mot de passe », `ui/mdp.js`, fait de même), la vérification en deux étapes (QR code de `src/qr.js`, le lien `otpauth://` pour le Trousseau, 1Password, Bitwarden… au téléphone, la clé par groupes de quatre, le premier code ; « Désactiver » en deux appuis). **Les gestionnaires de mots de passe** : formulaires `autocomplete` (`username`, `current-password`, `new-password` avec `passwordrules`, `one-time-code`), `navigator.credentials.store` (`PasswordCredential`) à la connexion et au changement, `/.well-known/change-password` → `/app?go=mdp` (`vercel.json`, `GOTO.mdp` de `ui/raccourcis.js`). La déconnexion révoque la session chez Supabase (`/auth/v1/logout?scope=local`). Le retour d'un lien de changement d'adresse à moitié confirmé (`#message=`) se dit en un toast. Parcours `e2e/securite.e2e.js` (la base locale joue codes, réauthentification, changement d'adresse et facteurs dans `src/base-locale/securite.js`, branché par `e2e/faux-supabase.js` avant `serveur.js` — la démo ne le charge pas ; les codes partis sont dans `store.courriels`, `store.reauth` joue une session de plus de 24 h, `store.totp` le code valable, « 123456 » d'office). **Google** (2026-10-29, marche à suivre dans `docs/CONNEXION.md` ; Apple écarté le même jour : `ui/fournisseurs.js` ne nomme que Google, même un Apple allumé n'a pas de bouton) : « Continuer avec Google » ne paraît que pour Google allumé dans le projet (`fournisseurs()` de `core/connexion-externe.js`, `GET /auth/v1/settings`, demandé une fois l'adresse lue et jamais sous `/essayer` ni `/demo/…` : au démarrage la connexion se peint avant l'écran de l'adresse, et la démo ne parle jamais à la base), ses boutons et leurs marques chargés à part (`ui/fournisseurs.js`) ; le bouton mène à `/auth/v1/authorize` avec pour retour l'origine de l'app (`location.origin + '/app'`, jamais `SITE` : une app installée sur une autre adresse n'y retrouverait pas sa session) ; **le retour** — d'un fournisseur ou d'un e-mail, la session dans l'adresse en flux implicite — est ouvert au tout début du démarrage (`consumeRetour` de `ui/liens-entrants.js`, `lireRetour`/`sessionDepuisRetour` : `GET /auth/v1/user`, puis `keepSession`), les jetons retirés aussitôt de l'adresse ; un lien « mot de passe oublié » (`type=recovery`) mène à « Choisis un nouveau mot de passe » (`demanderNouveauMdp`, le même écran que le mot de passe provisoire) — avant, il ramenait à la connexion sans rien ouvrir. Parcours `e2e/connexion-externe.e2e.js` (dont l'inscription quand le projet demande de confirmer l'adresse : la base locale le joue avec `store.confirmation`, `store.courriels` et `store.limiteCourriels`, `/resend` compris). Un élève de classe (`isPupil()`) arrive sur ses devoirs : son accueil (pseudo, visage) puis son tuto partent de là.
  - Données : PostgREST (`/rest/v1/...`), RLS stricte `user_id = auth.uid()` + rôles établissement.
  - Cache local `localStorage`, écritures en file (`dirty`, `gone`) rejouées par `flush()`.
  - Edge Functions : `supabase/functions/ai/index.ts` (Anthropic, quotas dans `ai_usage` ; ops `cards`, `ocr`, `pdf` et, depuis le 2026-10-29, `prompt` ; depuis le 2026-11-07, `consigne` (la demande de l'élève, 2 000 signes, qui passe avant les règles de forme de `SYSTEM`) et `contexte` (titre, matière, classe) à leur place — `hint` reste lu comme une consigne pour une app d'avant —, et `ocr` lit jusqu'à 8 photos d'un même cours en un appel (`images`, `MAX_IMAGES` ; la réponse dit `lues`) ; banc : `node tools/ia/essai.js` ; le Prompt de la création : le message, les pages en cours, les messages d'avant et le contexte, il rend toute la liste et une `note` ; toute réponse, `mquota` compris, porte `mois` : `{ fait, quota }`, ce que l'écran pose sur ses onglets ; **toujours disponible autant que possible** (2026-10-29) : les modèles de l'opération, le suivant quand le précédent répond 404, 408, 409, 429, 5xx ou 529, ou que le réseau coupe, 75 s au plus —, un crédit Anthropic épuisé — 402 `billing_error` — répond `credit`, une surcharge partout `surcharge`, rien n'est compté ; l'app dit chaque panne en clair (`AIERR` de `ui/import-cartes.js` : `credit-admin` dit à l'éditeur de recharger le crédit, `net` une requête qui ne part pas). **Ses en-têtes CORS autorisent `apikey`** : sans lui, le navigateur n'envoyait jamais la demande après le contrôle préalable — OPTIONS 200, aucun POST, « IA indisponible » pour tous jusqu'au 2026-10-29 ; `test/fonctions-cors.test.js` garde `ai`, `paiement` et `magasins` d'accord avec ce qu'envoie l'app) ; `paiement` (Mirandola+ : une page Stripe Checkout ou le portail client, refuse un second abonnement — Mirandola+ offert ou d'un magasin compris — et Campus), `stripe-webhook` (verify_jwt coupé, signature Stripe vérifiée, l'abonnement relu chez Stripe puis sa ligne `stripe` écrite ; idempotent, l'ordre d'arrivée sans importance) et `magasins` (verify_jwt coupé : le webhook de RevenueCat, secret partagé `RC_WEBHOOK_AUTH`, et le retour d'achat de l'app, jeton vérifié auprès de Supabase Auth ; l'abonné relu chez RevenueCat, sa ligne `apple` ou `google` écrite), leurs règles pures dans `supabase/functions/_shared/abonnement.js` (testées : `test/paiement.test.js`), le tout lancé sous Deno face à un faux Stripe et un faux RevenueCat par `tools/paiement/essai.js` (52 vérifications : l'essai, le code promo, le passage à Infini par le portail compris). **Le code de `paiement` et `stripe-webhook` du 2026-11-05 (quatre prix, essai, promo, Infini) est déployé depuis le 2026-11-07** (`paiement` v9, `stripe-webhook` v9, `magasins` v8) : rappuyer sur « Brancher Stripe » crée le produit Infini et ses deux prix, et remet ceux de Mirandola+ au bon montant (`docs/VENTE.md`). **La version de l'interface de Stripe** : la fonction n'en impose aucune (pas d'en-tête `Stripe-Version`), c'est celle du compte qui joue ; depuis « clover » (septembre 2025), un code promo se rattache par `promotion[coupon]` et non plus `coupon` — le compte de Mirandola, récent, refusait l'ancienne forme et « Brancher Stripe » s'arrêtait au code de lancement sans ranger les prix (2026-11-07, `demandeCodePromo` : la forme récente, puis l'ancienne en repli ; le faux Stripe de `tools/paiement/essai.js` joue les deux versions). **« Brancher Stripe »** (2026-11-02) : une seule clé à poser, `STRIPE_SECRET_KEY` ; le bouton de la console de l'éditeur (onglet Entreprise, `ui/admin-stripe.js`, `admStripe` de `core/admin.js`) appelle `paiement` (actions `etat` et `preparer`, éditeur seul, `is_admin`), qui crée chez Stripe les produits `mirandola_plus` et `mirandola_infini`, leurs quatre prix (clés de recherche `mirandola_plus_annuel`/`_mensuel`, `mirandola_infini_annuel`/`_mensuel`, TVA comprise, `PRIX` = `FORMULES` de `src/abonnement.js`), le coupon et le code de lancement, le point d'arrivée vers `stripe-webhook` (refait s'il n'a plus son secret) et le portail client, et range identifiants et secret dans `stripe_reglages` par mode (`test:…`, `live:…`) ; `paiement` y lit ses prix et son portail, `stripe-webhook` ses secrets (les secrets posés à la main passent avant). **`prevenir`** (2026-11-02, verify_jwt coupé) : appelée par la base (pg_net, déclencheur `prevenir_demande`) à chaque demande de démo — et, depuis le 2026-11-13 (v6), par `prevenir_demande_prof` à chaque demande d'espace d'un professeur particulier (`{ prof }` : sa table `demandes_profs`, ses e-mails à lui, `alerteDemandeProf` mène à `/admin/comptes`, `accuseDemandeProf` ne dit jamais Campus ni établissement) —, elle relit la demande et envoie par Brevo l'alerte à l'éditeur (`ALERTE_EMAIL`) et l'accusé au demandeur, une fois (`prevenu_le`), tout ce qu'un inconnu a tapé désarmé d'abord (`desarmee`, v7 du 2026-12-08 : plus jamais un lien cliquable) ; sans `BREVO_API_KEY`, rien ; ses e-mails dans `_shared/courriels.js` (testés, `test/courriels.test.js`). Les e-mails de Supabase Auth en français, aux couleurs de Mirandola, dans `supabase/courriels/` : les treize modèles de Supabase — six d'authentification (confirmation, invitation, lien magique, changement d'adresse, mot de passe oublié, code de vérification) et sept alertes de sécurité —, écrits par `node tools/courriels-auth.js` avec la mise en page de `_shared/courriels.js` (`gabarit`, `bouton`, `encadre`, `code`, `liste` : tableaux, styles en ligne, aucune police à télécharger) ; tout le pas à pas des e-mails (Brevo, DNS chez OVH, SMTP, réception par les redirections d'OVH) : **`docs/COURRIELS.md`**. La fonction `ai` est réservée à Mirandola+ et Campus (`offre_de`, rôle service : `plus` en 402 pour un compte gratuit, `mquota` au-delà de `AI_MONTHLY_PLUS`, 30 cours par mois pour un élève, `AI_MONTHLY_PROF`, 400, pour un professeur — rôle lu dans `user_roles` ; une base sans la fonction laisse passer). **Un compte Campus a le quota de sa licence** (2026-10-29, `ia_quota(u)` : par professeur et par élève, fixé par l'éditeur pour un établissement ou un professeur particulier ; un quota de 0 répond `mquota` avec `quota: 0`) ; les secrets ne valent plus que pour Mirandola+. **L'examen blanc** (2026-11-06, ops `examen` et `corriger` ; une génération chacune, effort « high » ; **offert depuis le 2026-11-08**, demandé : « Mirandola gratuit peut tester un examen IA gratuit, et avec + il en débloque 1 de plus » — `EXAMENS_OFFERTS` de `_shared/rentabilite.js` et de `src/offres.js`, le même tableau : 1 à vie en Mirandola gratuit, 2 en Mirandola+ et Campus, sans limite pour Infini ; composer demande un examen de reste, corriger un sujet qui attend sa correction — `examenPermis`, sur `examens` et `corrections` de `ia_droits` —, sinon 402 `infini` sans appeler Anthropic ; un examen offert compose sur 120 cartes au plus, `EXAMEN_PAGES_OFFERT` ; un compte gratuit n'a que ce plafond-là, `GRATUIT_CENTS` 60 : de quoi composer et corriger un examen au pire, et rien d'autre de l'IA, toujours 402 `plus` ; déployée le 2026-11-13, v19 — celle annoncée le 2026-11-08 n'avait pas pris : la CLI refusait son jeton sans le dire, et la v18 en ligne refusait l'examen offert d'un compte gratuit) : `examen` reçoit les pages (300 au plus) et le nombre de questions, rend `sujet` (`questions` : `q`, `attendu`, `pages`) ; `corriger` reçoit le sujet et la copie — réponses tapées ou jusqu'à 8 photos —, rend `correction` (`questions` : `lu`, `sur`, `points`, `ok`, `correction` et `conseil` vides quand c'est juste, puis `bilan`) ; l'app relit tout par `src/examen-blanc.js`. **Mirandola Infini** (2026-11-05, `ia_droits(u)`, rôle service : offre, niveau, essai, professeur, quota de licence — lu une fois par appel) : 150 générations du meilleur modèle par mois (`INFINI.premium`), puis sans compter sur `claude-haiku-5-5` seul (jamais de `mquota`), 60 par jour, 20 fichiers par jour, 300 pages par génération, 40 messages d'historique, PDF jusqu'à 20 Mo, 32 000 jetons de réponse ; l'essai de 7 jours, même d'Infini, a 10 générations (`ESSAI`) ; `mois` porte `sans_compter` pour Infini, et l'onglet montre « ∞ » (`etatIA` → `infini`). **Ce code de `ai` est déployé depuis le 2026-11-07** (v17 : Infini, l'examen blanc, la consigne et les photos lues ensemble) ; l'app garde son repli pour une fonction d'avant (la consigne par `hint`, 200 signes, et les photos une à une). **La rentabilité, quel que soit l'usage** (2026-11-08, demandé : « calcule toujours la rentabilité, pour que peu importe l'utilisation ce soit rentable » ; tout dans **`docs/RENTABILITE.md`**) : chaque compte a un **plafond de coût d'IA par mois** — la moitié de ce qu'il rapporte au pire (code de lancement, formule à l'année, TVA 20 %, cotisations 25,6 %, Stripe 1,5 % + 0,25 €) : **89 cents** pour Mirandola+ (professeur compris), **160** pour Infini, **25** pour l'essai, le quota de la licence fois **3 cents** pour Campus — calculé, jamais recopié, par `supabase/functions/_shared/rentabilite.js` (pur et testé, `test/rentabilite.test.js` : `TARIFS` en $ par million de jetons — Sonnet 5 et 5.5 2/10, Haiku 5.5 0,10/0,50 puis 0,50/2,50 au-delà de 100 000 jetons d'entrée —, `coutCents`, `CHARGES`, `netMensuel`, `pireNet`, `plafondCents`, `econome`, `borneJetons`, `pireCents` ; chaque formule garde au moins 0,80 € de marge par mois au pire). La fonction choisit le modèle avant de réserver : **celui de l'opération** (2026-11-13, demandé : « choisis à chaque fois le modèle le moins cher qui fait la tâche parfaitement » ; `modelesPour` de `_shared/rentabilite.js`, testé) — Claude Haiku 5.5, vingt fois moins cher, pour ce qui transforme ce qu'on lui donne (un texte collé, un PDF, une retouche, un cours collé dans l'atelier), Sonnet pour ce qui demande un œil ou un jugement (des photos de cahier, composer un examen, corriger une copie) et pour des cartes écrites de mémoire (`deMemoire` : un message court sur une liste vide, « ajoute… », « 10 cartes… ») ; une réponse inutilisable de Haiku (rien de lisible, une liste vide pour une génération, un refus) repart sur Sonnet (`escalade`, `sortie` et `demander` de la fonction), les deux soldés ensemble, et la réservation couvre les deux (`pireReserve`) ; un gros PDF que Sonnet ne pourrait pas payer dans ce qui reste est lu par Haiku seul plutôt que refusé ; Mirandola Infini, pendant ses 150 générations « sur le modèle le plus avancé » que promettent les conditions de vente (§ 2 bis), a Sonnet d'abord pour tout (`premium`) ; ce partage tient à la nature des tâches, pas encore à une mesure sur de vraies demandes (`docs/RENTABILITE.md` dit comment la faire) —, tant que la dépense du mois, lue dans `ia_droits`, n'a pas pris les trois quarts du plafond — `PART_PREMIUM` — et, pour Infini, ses 150 ; Claude Haiku 5.5 seul ensuite : « sans compter » reste vrai, estime le **pire coût** de la génération (`jetonsEntree` : l'API compte — `count_tokens`, gratuit — un PDF ou un texte de plus de 20 000 jetons, une borne sinon, 5 000 par photo ; la sortie au maximum permis), le réserve sous le plafond (`ia_reserver`), et le solde au tarif du modèle qui a répondu (`coutCents` ; `MODELES` ne porte plus de prix). Deux refus qui ne coûtent rien : `plafond` (le mois est pris : « Ton IA a atteint son usage raisonnable du mois : la suite le 1er ») et `lourd` (cette génération ne tient pas dans ce qui reste : un document trop lourd est compté, jamais lu) — `AIERR` de `ui/import-cartes.js`. **Déployée le 2026-11-08** (avec `_shared/rentabilite.js` et `_shared/abonnement.js`). Les CGV le disent (article 2, « usage raisonnable » et, depuis le 2026-11-13, le modèle de chaque génération — un modèle rapide pour mettre en cartes un texte ou un document et retoucher un paquet, le plus avancé pour l'écriture à la main, les cartes sur un sujet, l'examen et la reprise —, `CGV_VERSION` 2026-11-13). Du `fetch` brut, aucun SDK. Secrets : `supabase/REGLAGES.md`, pas à pas : `docs/VENTE.md`.
- **Schéma** : uniquement par migrations dans `supabase/migrations/` (horodatage `YYYYMMDDHHMMSS_nom_en_francais.sql`). Jamais de changement de schéma à la main dans le tableau de bord.
  - **Les demandes sans lien ni adresse jetable** (`20261208101928_demandes_sans_lien_ni_adresse_jetable.sql`, appliquée le 2026-12-08 ; essai à blanc 18/18, puis 8/8 contre la production, advisors : rien de neuf) : `demande_suspecte(textes, email)` (interne, aucun droit : 'jetable' pour une adresse d'un service jetable, 'lien' pour http://, www. ou un domaine suivi d'un chemin dans un champ tapé), consultée par `demander_demo` et `demander_espace_prof` après la forme de l'adresse — le statut rendu, rien de rangé ; signatures, droits (anon compris), frein et déclencheurs inchangés. Le second rempart est dans `prevenir` (v7, `desarme`/`desarmee` de `_shared/courriels.js` : une adresse web devient « [lien retiré : site[.]online] », tout domaine perd ses points cliquables, sauf l'adresse e-mail du demandeur). Tests : `demandes_sans_lien.sql`.
  - **Les devis** (`20261114090000_devis.sql` ; **PAS ENCORE APPLIQUÉE en production le 2026-11-14** : `apply_migration` demande la confirmation de l'utilisateur, absent — l'appliquer telle quelle, puis lancer les advisors ; prouvée sur une base vierge par la CI « Base neuve » déclenchée sur la branche, `devis.sql` 46/46 et toute la suite verte ; tant qu'elle manque, l'app dit « Les devis attendent leur migration », rien d'autre ne casse) : Campus se vend sur devis et rien n'en faisait un. `devis` (numéro `D-AAAA-NNNN` de la même suite sans trou que les factures — `facture_compteurs` accepte la série `D` —, totaux calculés en base comme une facture par `piece_lignes` (interne), photographie du vendeur et du client — sans coordonnées de facturation, le nom et la ville de l'établissement —, `valable_jusqua`, `places`, période, `statut` envoye/accepte/refuse, `repondu_le`, `repondu_par`, `engagement` — le bon de commande —, `facture_id` ; RLS : le référent de l'établissement et l'éditeur lisent, aucune écriture directe ; **figé** par le déclencheur `devis_fige` : seuls la réponse et la facture bougent ; il part avec un prospect qu'on efface) ; `admin_devis(org, lignes, valable, debut, fin, objet, places)` ; `devis(did)` (la pièce entière, `genre: 'devis'`) ; `licence_tableau` rend aussi `devis` (sans lignes ni photographies ; une app d'avant l'ignore) ; `ref_devis_repondre(did, accepte, nom, engagement)` (le « bon pour accord » en ligne du référent : son nom et sa fonction exigés, jamais un devis périmé ni déjà répondu ; un mot part dans `org_echanges` — c'est lui qui prévient l'éditeur, pastille « message ») ; `admin_devis_statut(did, statut, nom, engagement)` (l'accord reçu par courrier, ou une réponse notée à tort, tant qu'il n'est pas facturé) ; `admin_devis_facturer(did, licence)` (d'un seul tenant : le bon de commande rejoint les coordonnées de facturation, `admin_facturer` reprend lignes, période et objet « … (devis D-…) », et, si le devis dit ses places et sa fin, `admin_licence` ouvre la licence et le prix convenu devient son total HT ; une facture refusée ne change rien). Tests : `devis.sql` (46 cas).
  - **Les demandes des professeurs particuliers** (`20261113171304_demandes_professeurs_particuliers.sql`, appliquée le 2026-11-13 ; essai à blanc 16/16, `fonctions_inconnu.sql` 18/18 sur la production, advisors : rien de neuf — la table sans politique, voulu) : un professeur particulier ne passe plus par la demande de démo d'un établissement. `demandes_profs` (nom, adresse, téléphone, nombre d'élèves, message, `traitee_le`, `prevenu_le` ; RLS sans aucune politique, aucun droit pour `anon` ni `authenticated`) ; `demander_espace_prof(nom, email, tel, eleves, message)` (ouverte à `anon`, rend un statut : `champs`, `email`, `trop` — 20 demandes par heure en tout —, `deja` — une par adresse et par jour —, `ok`) ; `admin_demandes_profs()` et `admin_demande_prof_traitee(did, traitee)` pour l'éditeur seul ; le déclencheur `prevenir_demande_prof` (pg_net vers `prevenir`, `{ prof }`, la moindre erreur avalée). La base locale les rejoue (`src/base-locale/comptes.js`, `store.demandesProfs`). Tests : `demandes_profs.sql`.
  - **L'examen blanc offert** (`20261108134716_examens_offerts.sql`, appliquée le 2026-11-08 ; essai à blanc 6/6) : `ia_droits` (rôle service seul) rend aussi `examens` et `corrections` — les sujets composés et les copies corrigées de `ai_usage`, à vie (une génération annulée en sort) —, `mon_ia` rend `examens` ; rien d'autre ne bouge. La règle (1 offert en gratuit, 2 en Mirandola+ et Campus) vit dans la fonction `ai`. Tests : `examens_offerts.sql`.
  - **Le liseré de chacun** (`20261108133515_visuels_chacun_son_niveau.sql`, appliquée le 2026-11-08 ; essai à blanc 8/8, advisors : rien de neuf ; une base sans la colonne laisse `infini` faux, un ami Infini y garde l'arc-en-ciel) : `visuels()` recréée avec une colonne `infini` en fin (`niveau_de` de chacun ; `plus` reste vrai pour Mirandola+ ET Infini, pour une app d'avant), mêmes bornes, même contrôle de qui voit qui, mêmes droits. Tests : `visuels_niveau.sql`.
  - **L'IA rentable quel que soit l'usage** (`20261108111044_ia_rentable_quel_que_soit_l_usage.sql`, appliquée le 2026-11-08 ; essai à blanc 17/17 avec l'ancien test de la réservation, advisors : rien de neuf ; tout le calcul dans **`docs/RENTABILITE.md`**) : `ai_usage.estime` (le pire coût réservé d'une génération en vol, remis à zéro par `ia_solder`) ; `ia_depense(u, mois)` (interne : le soldé, plus l'en vol de moins de dix minutes) ; `ia_reserver(…, p_plafond_cents, p_estime_cents)` — refuse en `plafond` (avec `reste`) si le soldé, l'en vol et le pire de cet appel passent le plafond du compte, d'un seul tenant sous le verrou consultatif ; les deux arguments ont leur valeur par défaut (une fonction d'avant est servie pareil) ; l'ancienne signature à huit arguments est retirée ; `ia_droits` rend aussi `fait` et `depense` du mois. Tests : `ia_rentable.sql` (et `ia_reservee.sql` à la nouvelle signature).
  - **Les défis à son rythme se règlent** (`20261107232536_defis_a_son_rythme_reglables.sql`, appliquée le 2026-11-07 ; essai à blanc 6/6) : `duels.jeu` (`qcm` par défaut — une ligne ou une app d'avant —, `vf`, `ecrit` ; contrainte `duels_jeu`) ; le nombre tient déjà dans `total` et `cards`. Droits et politiques inchangés. Tests : `defis_rythme.sql`.
  - **Offrir Mirandola Infini** (`20261107231943_offrir_infini.sql`, appliquée le 2026-11-07 ; essai à blanc 11/11, advisors : rien de neuf) : `admin_offrir_plus(cible, jusqua, retirer, niveau)` — `niveau` « plus » (d'office : une app d'avant qui n'envoie que les trois premiers est servie pareil) ou « infini » ; la ligne `offert` reste une, Infini s'y lit à sa formule `infini_annuel` (ce que regardent `abonnement_courant` et `niveau_de` : le quota d'IA d'Infini suit seul) ; offrir Mirandola+ à qui avait Infini offert le ramène à Mirandola+, « Reprendre » finit la ligne ; rend `offre` et `niveau`. L'ancienne signature à trois arguments est retirée (gardée, PostgREST n'aurait su laquelle appeler). Tests : `offrir_infini.sql`.
  - **Le nom corrigé partout** (`20261107213201_le_nom_corrige_partout.sql`, appliquée le 2026-11-07 ; trouvé par la base neuve de la CI, prouvé sur la production en transaction annulée, essai à blanc avant l'application, advisors : rien de neuf) : `ref_update_account` (le référent corrige le nom d'un élève) ne changeait que `profiles.name` — la liste du professeur (`prof_roster`, qui lit `class_members.who`), la salle d'attente et les devoirs gardaient l'ancien nom. Le nouveau nom suit désormais dans `class_members.who`, `class_requests.who` et `assignment_progress.who` des classes de **son** établissement ; jamais chez un professeur particulier, qui nomme lui-même (`prof_nommer_eleve`). Tests : `identite_eleve.sql`.
  - **Les erreurs du client et la vigie** (`20261107143227_erreurs_du_client.sql`, appliquée le 2026-11-07 ; essai à blanc puis `supabase/tests/erreurs_client.sql` 13/13 sur la production, et la chaîne réelle éprouvée — un rapport posté à l'API avec la seule clé anon, 204, rangé nettoyé, la table illisible sans droits, 401 ; advisors : `signaler` ouverte à anon et deux tables sans politique, voulus) : `erreurs_client` (une ligne par erreur différente et par jour, `(empreinte, jour)`, qui compte — `n`, et les écrans, navigateurs et builds dans des compteurs bornés à douze clés, `compteur` ; message ≤ 300, pile ≤ 1 500, nettoyés en base par `texte_propre`), `vigie_heures` (par heure : ouvertures, installées, erreurs, bloquées, et le temps jusqu'au premier écran en six cases) ; RLS sans politique, aucun droit : on les lit par `admin_erreurs(jours)` et `admin_vigie()` (l'éditeur, `is_admin`) ou `vigie()` (SECURITY INVOKER, aucun droit pour anon ni authenticated : la vigie de GitHub, connectée à la base ; elle ne rend AUCUN texte d'erreur, le dépôt est public). `signaler(p)` (anon et authenticated) : mal formé, il ne fait rien et ne lève jamais ; au-delà de 200 erreurs différentes par jour, le reste s'additionne dans « autres » ; au-delà de 5 000 par heure, plus rien ne se compte. `vigie()` alerte (`raisons`) : plus de 1 % d'erreurs sur l'heure dès 20 ouvertures, plus de 1 % sur 24 h dès 10 erreurs, deux ouvertures bloquées, une erreur nouvelle. Purge `purge-erreurs-client` (03:47 UTC) : 30 jours d'erreurs, 90 jours d'heures — quelques mégaoctets au pire.
  - **L'examen blanc** (`20261106054530_examens_blancs.sql`, appliquée le 2026-11-06 ; essai à blanc 13/13, advisors : rien de neuf) : `examens` (`user_id`, `deck_id` — en cascade avec le livre supprimé pour de bon et avec le compte ; un livre à la corbeille garde les siens —, `note` de 0 à 20, `questions`, `justes` ≤ `questions`, `copie` clavier ou photo, `detail` jsonb de 64 Ko au plus : le texte seul, jamais une photo) ; RLS : chacun lit, écrit — sur un livre à lui — et efface les siens, **personne ne modifie un examen** (pas de droit `update`), `deux_etapes` restrictive comme le reste, rien pour `anon`. Tests : `supabase/tests/examens.sql` (13 cas). La base locale la cloisonne (`PROPRES` de `serveur.js`) et joue « ignore-duplicates ».
  - **Mirandola Infini et l'essai** (`20261105174551_infini_et_essai.sql`, appliquée le 2026-11-05 ; essai à blanc 10/10 — un tri `desc` mettait les formules nulles d'un Mirandola+ offert devant un Infini acheté, corrigé par `coalesce` —, advisors : rien de neuf) : `abonnements.formule` accepte `infini_annuel` et `infini_mensuel` ; `abonnement_courant(u)` et `niveau_de(u)` (internes : Infini d'abord), `mon_offre()` rend `niveau`, `ia_droits(u)` (rôle service seul : offre, niveau, essai, professeur, quota de licence — pour la fonction `ai`), `mon_ia()` rend le quota du niveau (essai 10, Infini 150 puis `sans_compter`, professeur 400, élève 30). Tests : `supabase/tests/infini.sql` (10 cas). La base locale suit (`niveauDuCompte`, `enEssai` de `src/base-locale/abonnements.js` ; un premier paiement y est un essai, sauf `store.sansEssai`).
  - **Amis, courrier et adresses verrouillés** (`20261105183720_amis_courrier_et_adresses_verrouilles.sql`, appliquée le 2026-11-05, session de débogage ; chaque trou d'abord prouvé sur la vraie base en transaction annulée ; essai à blanc 23/23 ; advisors : rien de neuf) : **une amitié ne se force plus** — `friends_ask` exige `status = 'pending'` (on écrivait (moi, un élève, 'ok') sans qu'il accepte, et l'on lisait ses chiffres par `profil_lecteur`), `friends_accept` ne passe qu'à `'ok'` et l'API n'écrit plus que la colonne `status` (celui qui recevait une demande en réécrivait les deux bouts) ; **le courrier** ne part qu'à un ami accepté (`is_friend`) ou, pour un professeur, à un élève de ses classes (`class_staff`) — avant, à n'importe qui —, sous le nom de son profil et daté par la base (déclencheur `courrier_signe`, SECURITY INVOKER : seulement pour une écriture de l'API, `current_user = 'authenticated'` ; les fonctions qui écrivent un mot gardent le leur), longueurs bornées (`mail_message_len` 2 000, `mail_deck_name_len` 200, `mail_from_name_len` 120, `mail_cards_taille` 5 000 pages et 4 Mo), le destinataire ne change que `read_at` et `added_at` ; **l'adresse e-mail des autres ne se lit plus** — `profiles_read` ne rend que sa propre ligne (une demande d'amitié qu'on venait d'envoyer, ou un club où l'on entrait, donnait l'adresse de l'autre ; l'app ne lit jamais la ligne d'un autre : `my_friends`, `club_membres`, `visuels`… sont des fonctions ; retirer la seule colonne `email` casse l'upsert de profil de l'app, essayé : 42501) ; **un code de partage ne se fait que sur ses propres livres** (`shares_own`). Tests : `supabase/tests/amis_courrier.sql` (23 cas).
  - **Une demande ne dévoile rien** (`20261105193314_une_demande_ne_devoile_rien.sql`, appliquée le 2026-11-05, essai à blanc 15/15) : le nom d'un élève d'établissement est son vrai « Prénom NOM » ; `find_user` le rendait à quiconque tapait son pseudo, et une simple demande d'amitié envoyée ouvrait son nom (`my_friends`), son profil réduit (`profil_lecteur`, « prive ») et son visage (`visuels`) — tous par `voit_personne`, qui comptait toute ligne d'amitié. Désormais `voit_personne` compte une demande **reçue** (on voit qui la fait, pour décider) mais pas une demande **envoyée** tant qu'elle n'est pas acceptée ; `find_user` ne rend le nom qu'à qui voit déjà la personne (sinon le pseudo) ; `my_friends` donne le pseudo seul pour une demande envoyée. L'app n'affiche jamais une demande envoyée : rien ne change à l'écran. Tests : `profil.sql` et `jetons.sql` mis à jour.
  - **L'IA réservée avant l'appel** (`20261105185359_ia_reservee_avant_l_appel.sql`, appliquée le 2026-11-05, essai à blanc 10/10 ; la fonction `ai` redéployée le même jour, version 16, démarrage vérifié depuis la base par `pg_net`) : la fonction comptait le jour et le mois, appelait Anthropic, puis seulement écrivait sa ligne — cinquante appels lancés ensemble par un même compte passaient tous, et un seul compte payant pouvait vider le budget du mois de tout le monde. `ia_reserver(u, op, jour, mois, mensuel, par_jour, fichiers_par_jour, budget_cents)` (rôle service seul) contrôle les quatre plafonds et pose la ligne à zéro d'un seul tenant, un compte à la fois (`pg_advisory_xact_lock`), et rend `ok` (avec `id`, `fait`, `jour`, `fichiers`), `mquota`, `budget`, `quota` ou `fquota` ; `ia_solder(rid, in, out, cents)` y écrit le coût après l'appel, `ia_annuler(rid)` la retire si l'appel échoue (rien n'est compté, comme avant ; une ligne soldée ne s'annule plus). Tests : `supabase/tests/ia_reservee.sql` (10 cas) et `node tools/ia/essai.js` (la vraie fonction sous Deno, une fausse base et un faux Anthropic — `ANTHROPIC_URL`, qui ne sert qu'à cet essai : gratuit refusé sans rien dépenser, une génération réservée puis soldée, une panne qui rend sa réservation, un quota atteint qui n'appelle pas Anthropic, vingt appels ensemble au quota de cinq : cinq passent).
  - **À l'échelle** (`20261105184040_politiques_et_index_a_l_echelle.sql`, appliquée le 2026-11-05) : cinq politiques passent à `(select auth.uid())` (auth_rls_initplan) et onze clés étrangères ont leur index (une suppression de compte ou de livre parcourait ces tables en entier) ; plus aucun avertissement de performance sauf deux politiques permissives doublées (`reports`, `teachings`).
  - **Le partage d'un livre par code** (`20261105174123_partage_par_code.sql`, appliquée le 2026-11-05 ; essai à blanc sur les livres prêtés : mêmes pages, seulement `f` et `b`) : `shared_deck(tok)`, toujours ouverte à `anon`, ne rend plus que le recto et le verso de chaque page — elle rendait la colonne `cards` entière, l'état d'apprentissage de qui prête (stabilité, dates, oublis) compris, à quiconque avait le lien ; et lit `cards` si `decks.cards` est vide. La base locale la rejoue (`sharedDeckFaux`, `src/base-locale/serveur.js`).
  - **L'éditeur sur tous les comptes** (`20261105122753_editeur_tous_les_comptes.sql`, appliquée le 2026-11-05 ; essai à blanc 22/22, advisors : rien de neuf — chaque `admin_*` est ouverte à `authenticated` et vérifie `is_admin()`) : `admin_comptes()` (chaque compte et de quoi le trier : `vu` — dernière connexion —, `confirme`, `suspendu` — `banned_until` à venir —, `provisoire`, `google`, `deux_etapes`, `livres`, `cartes`, `revisions`, `revise` — dernière révision —, `offre` par `offre_de`, `etablissement` ; jamais un contenu ; l'app retombe sur `admin_accounts`, gardée pour les apps installées, si la fonction manque), `admin_supprimer_compte(cible)` (le compte et tout ce qui est à lui, en cascade comme `delete_me` — aucune table ne retient un compte, vérifié ce jour-là ; refusé pour soi-même, et tant qu'un abonnement Stripe court sans résiliation : Stripe prélèverait encore), `admin_suspendre(cible, jusqua)` (`banned_until` : Supabase Auth refuse connexion et renouvellement, ses sessions sont fermées, il sort à l'expiration de son jeton du moment ; nul : rétabli ; jamais soi-même ; « sans fin » = le 31 décembre 2999, `finSuspension` de `src/comptes.js`), `admin_confirmer(cible)` (l'adresse confirmée à la main). Les médias d'un compte supprimé restent dans le seau `media` (comme après `delete_me`). Tests : `supabase/tests/editeur_comptes.sql` (22 cas). La base locale les rejoue dans `src/base-locale/comptes.js`, branché par `e2e/faux-supabase.js` seulement (la démo n'a pas d'éditeur) ; `serveur.js` refuse un compte `suspendu` à la connexion (`user_banned`) et note `vu`.
  - **La sécurité du compte** (`20261105115806_securite_du_compte.sql`, appliquée le 2026-11-05 ; essai à blanc 17/17 puis application, advisors : seul `mfa_ok` exécutable par `authenticated`, voulu — les politiques en ont besoin, et elle ne dit qu'à soi s'il a fait sa vérification) : la vérification en deux étapes **tenue par la base** — `mfa_ok()` (vrai pour un jeton `aal2`, ou un compte sans facteur validé) et une politique RESTRICTIVE `deux_etapes` sur treize tables de ce qui est à soi (`decks`, `cards`, `reviews`, `subjects`, `prefs`, `sessions`, `library`, `deck_versions`, `shares`, `mail`, `friends`, `blocks`, `profiles`) : le mot de passe seul n'ouvre plus rien par l'API brute (les fonctions `security definer` passent outre, comme toute RLS) ; `adresse_suivie` (déclencheur sur `auth.users`) : `profiles.email` suit un changement d'adresse, refusé (42501) pour un élève d'établissement hors référent ; `purger_comptes_non_confirmes()` (pg_cron `purge-comptes-non-confirmes`, 03:41 UTC) : un compte jamais confirmé ni connecté, au bout de 7 jours, hors Google — **et seulement s'il est né à partir du 2026-11-06** (`20261105120254_purge_jamais_les_comptes_existants`, décidé le 2026-11-05 : « tu ne supprimes rien d'existant », de vrais utilisateurs ont des adresses fictives ; aucun compte d'avant ne se supprime jamais, confirmé ou non). Tests : `supabase/tests/securite_compte.sql`.
  - **Fonctions `security definer`** : Postgres accorde `execute` à PUBLIC (donc à `anon`) à toute fonction créée — retirer `anon` seul ne sert à rien. Depuis `20261024122609`, les privilèges par défaut ne le font plus, mais chaque nouvelle fonction écrit quand même `revoke all ... from public, anon; grant execute ... to authenticated;` (rien pour les fonctions internes, ni pour une fonction de déclencheur : un déclencheur s'exécute sans ce droit — `20261024213744` l'a retiré aux deux qui l'avaient encore). Seules `shared_deck`, `demander_demo` (le formulaire « Demander une démo », freiné en base), `demander_espace_prof` (celui d'un professeur particulier, 2026-11-13, freiné de même) et `signaler` (le rapporteur d'erreurs, 2026-11-07, borné en base) sont ouvertes à `anon`.
  - **Rejoindre une classe** (`20261024113815`, matrice des droits en tête du fichier) : uniquement par `class_preview(code)` / `class_join(code)` (l'ancienne `join_class` y renvoie). Elles **renvoient un statut au lieu de lever** quand l'essai doit être compté (une exception annulerait la ligne de `class_join_attempts`, et la limite de 10 codes faux/h ne verrait rien). Frontière d'établissement, salle d'attente (`class_requests`), exclusion (`class_bans`), places, durée, code changeable : tout est vérifié en base. L'élève ne lit plus la ligne `classes` (donc jamais le code).
  - **Avancement des devoirs** : calculé par le déclencheur `avancement_devoir` sur `reviews` (cartes `a:<devoir>:<rang>`), jamais écrit par l'app (plus aucune politique d'écriture sur `assignment_progress`).
  - **Comptes à carte** (`20261024125435`, **retirés le 2026-10-28** par `20261029090000` : `prof_creer_eleves`, `prof_nouvelles_cartes`, `prof_supprimer_eleve`, `creer_compte_eleve`, `identifiant_libre` n'existent plus ; la table `comptes_geres` reste, vide et sans écrivain — des fonctions plus anciennes la lisent encore). Le nom « Prénom NOM » d'un élève d'établissement est **verrouillé en base** (déclencheur `lock_identite_scolaire`) : seul le référent le corrige ; chez un professeur particulier, lui (`prof_nommer_eleve`). Un compte personnel qui rejoint une classe donne son vrai prénom et son nom (`class_join(code, prénom, nom)`, statut `nom` sinon). `mon_compte()` rend `gere` (toujours faux), `nom`, `identifiant` (vide) et `provisoire`.
  - **Le professeur particulier en licence, la salle d'attente, les comptes ouverts par l'éditeur** (`20261029090000`, correctifs `20261029091000` — `mon_offre` garde le `montant` de Mirandola, plus un « Folio » —, `20261029093000` — 400 générations par professeur, 30 par élève d'office —, `20261029094000` — `ref_codes` rend `refs` ; le parcours en clair dans **`docs/PARCOURS.md` § 4.5**) : `prof_licences` (une ligne par professeur particulier : `places` d'élèves, `ia_prof`, `ia_eleve`, `fin` ; RLS : il lit la sienne, aucune écriture directe ; `admin_prof_licence(prof, places, ia_prof, ia_eleve, fin)` pour l'éditeur, qui traite les demandes en cours) ; `demandes_places` (`prof_commander(places, mot)`, 5 par jour ; RLS : chacun lit les siennes) ; `prof_licence()` pour le professeur (places, `prises` — inscrits ET en attente —, `inscrits`, `attente`, fin, IA du mois, la demande en cours) ; `admin_profs()` pour l'éditeur. **`rejoindre` chez un professeur particulier ne fait plus entrer : il pose une demande dans `class_requests`** (statut `attente`) — la demande tient une place (`prof_places_prises`) —, après `prof_verdict` (`deja`, `attente`, `licence` — pas de licence ou finie —, `demandes` — 3 en attente au plus —, `plein`, `role`, `soi`) et l'exclusion (`refuse`) ; `prof_admettre` vérifie la licence et que les inscrits ne la dépassent pas ; `prof_refuser` rend la place et écrit un mot dans le courrier de l'élève (« vérifie ton prénom et ton nom… »). **Campus chez un professeur particulier** : `campus_prof(u)` (interne) — le professeur dont la licence court, et ses élèves inscrits ou en attente — ; `offre_de` le compte comme `campus`, `mon_offre` rend `professeur` (son nom, pour l'élève) et la fin de sa licence. **Les comptes ouverts par quelqu'un d'autre** : `compte_ouvrir(adresse, nom, pw)` (interne : `auth.users`, son identité, sa ligne de profil, le pseudo d'office), `admin_creer_compte(adresse, nom, qrole, pw)` (professeur, éditeur, élève), `admin_mdp(cible, pw)`, et `ref_new_account`/`ref_set_password` y passent ; **le mot de passe provisoire** : `mdp_provisoires` (RLS : chacun lit la sienne), posé par `mdp_provisoire(cible)` (interne) après l'écriture du mot de passe, retiré par le déclencheur `mdp_choisi` sur `auth.users` dès que le mot de passe change (dans l'app ou par « mot de passe oublié »). **Une place par compte d'établissement, référent compris** (`etab_places_prises`, `etab_verdict` pour les trois codes). **L'IA d'une licence** : `orgs.ia_prof`/`ia_eleve` (`admin_ia`, `admin_orgs_ia`), `ia_quota(u)` (rôle service seul : la fonction `ai` prend ce quota mensuel pour un compte Campus, nul sinon), `admin_cout_ia()` (le coût moyen d'une génération sur 90 jours). Tests : `supabase/tests/prof_particulier.sql` (53 cas).
  - **L'IA du mois** (`20261029130000`) : `mon_ia()` (jsonb : `fait` — les générations du mois, `ai_usage` —, `quota` — celui de la licence, `ia_quota`, sinon 0 pour Mirandola gratuit, 400 pour un professeur, 30 pour un élève —, `licence`, `offre`), la seule lecture de l'app pour la pastille des onglets d'IA ; ouverte à `authenticated`, jamais à `anon`.
  - **Clubs et parties en direct** (`20261024232855`, `20261024233015`) : un club se crée, se rejoint (code, 10 faux/h, 100 membres) et se gère par fonctions (`club_creer`, `join_group`, `club_membres`, `club_nouveau_code`, `mes_clubs`) ; un élève de classe n'en crée ni n'en rejoint. Une partie : `salle_ouvrir`, `salle_rejoindre` (statuts : ok, format, inconnu, trop, classe, club, exclu…), `salle_etat` (jsonb : ce que chacun a le droit de voir — jamais la bonne réponse avant la correction), `salle_repondre` (points calculés en base : 500 à 1 000 selon la vitesse depuis que CE joueur a vu les choix, + 50 par bonne réponse d'affilée), `salle_avancer` (idempotent, double clic sans effet), `salle_exclure`, `salle_fermer`, `salles_ouvertes`, `salles_terminees` ; purge quotidienne (`purge-salles-quotidienne`). Nom d'un joueur : « Prénom NOM » dans une salle de sa classe — son nom de classe, `class_members.who`, pour tout élève inscrit, celui d'un professeur particulier compris (`20261029120000` : il y retombait sur son pseudo, `nom_joueur` ne reconnaissant qu'un élève d'établissement) —, « Prénom N. » pour un élève d'établissement ailleurs, le pseudo sinon.
  - **Pseudos** (`20261027090000`) : **tout compte a un pseudo** (`profiles.handle` non nul), donné d'office à la création de sa ligne de profil par le déclencheur `profiles_pseudo` (`pseudo_neuf` : le prénom, sinon « lecteur », et des chiffres s'il est pris ; un pseudo hors de la règle ou pris à l'insertion est remplacé, jamais refusé — `compte_ouvrir`, `ref_new_account`, `rejoindre` passent sans y penser). La règle `pseudo_motif` (contrainte `profiles_pseudo_regle`), l'unicité sur `cle_pseudo(handle)` (index `profiles_pseudo_unique` : « lea.martin » = « lea_martin »). **L'API brute n'écrit plus le pseudo** (droits par colonne : `insert (id, email, name, figure, teinte)`, `update (… , updated_at)`) : il ne se change que par `changer_pseudo(p)` (jsonb : `ok`, un verdict de la règle, `meme`, `pris`, `trop` avec `jusqua` — deux changements par semaine), `pseudo_libre(p)` dit ce qu'il en est pendant la frappe (avec `suggestion` si c'est pris) ; un pseudo quitté reste 30 jours à son ancien titulaire (`pseudo_journal`, RLS : chacun lit le sien, aucune écriture ; purgé à 60 jours par `purge-pseudos-quotidienne`). `lock_identite_scolaire` ne verrouille plus que le nom et l'adresse d'un élève d'établissement : son pseudo a sa porte. `find_user` cherche au point et au tiret bas près. `pseudo_pris`, `pseudo_neuf`, `profiles_pseudo` sont internes.
  - **Mirandola+ : les abonnements** (`20261027190000`) : `abonnements` (une ligne par compte : `statut` actif/essai/impaye/incomplet/fini, `source` stripe/apple/google/offert, `formule`, `client_stripe`, `abonnement_stripe`, `fin_periode`, `fin_prevue` ; RLS : chacun lit la sienne, **aucune écriture** sauf le webhook au rôle service) et `stripe_evenements` (service seul, purgée à 30 jours par `purge-stripe-evenements`). `mon_offre()` (jsonb : `offre` gratuit/plus/campus — un établissement dont la licence court passe avant —, `etablissement`, `licence_fin`, `abonnement`) est la seule lecture de l'app ; `abonnement_ouvre` est interne. `delete_me()` refuse tant qu'un abonnement Stripe court sans résiliation (sinon Stripe continuerait de prélever).
  - **« Brancher Stripe » et l'alerte d'une demande de démo** (`20261102191503`, `20261102191527`) : `stripe_reglages` (clé `test:…`/`live:…`, valeur ; RLS sans aucune politique, aucun droit pour `anon` ni `authenticated` : les fonctions `paiement` et `stripe-webhook`, au rôle service, seules) ; l'extension `pg_net`, `org_suivi.prevenu_le` et le déclencheur `prevenir_demande` (après insertion d'une demande, `net.http_post` vers la fonction `prevenir` avec le seul identifiant de l'établissement ; la moindre erreur est avalée : rien n'empêche une demande d'arriver).
  - **Mirandola+ pour de vrai** (`20261027210000`) : **une ligne par source** (clé primaire `(user_id, source)` : chaque écrivain a la sienne — `stripe-webhook`, `magasins`, l'éditeur —, aucune n'écrase une autre) ; `offre_de(u)` (interne, `service_role` seul : la fonction `ai`) ; `mon_offre()` en dérive et rend l'abonnement qui court d'abord ; **les médias** : politiques RESTRICTIVES `media_folio_plus`/`media_folio_plus_maj` sur `storage.objects` (écrire dans le seau `media` demande Mirandola+ ou Campus ; lire et effacer restent permis) ; **Mirandola+ offert, sans fin, à tous les comptes qui existaient** quand la migration a été appliquée (sauf référent et éditeur) ; `admin_offrir_plus(cible, jusqua, retirer)` (l'éditeur : la ligne `offert` seule) ; `visuels()` recréée avec une colonne `plus` (Mirandola+, pas Campus). Les livres, les QCM et le journal ne sont pas tenus en base, exprès : refuser un livre bloquerait la synchro de tout un appareil.
  - **Mirandola** (`20261028090000`) : `abonnements.montant` (centimes TTC d'une période, écrit par `stripe-webhook` — `montantDe`, le prix Stripe de l'abonnement — et `magasins` — le prix que dit RevenueCat, en euros seulement ; nul si offert), rendu par `mon_offre()` ; les fonctions dont le texte disait « Folio » réécrites depuis leur propre définition (`pg_get_functiondef`, le mot seul remplacé : rien d'autre ne bouge) ; `pseudo_motif` réserve aussi « mirandola » (mot et début). **À appliquer avant de redéployer `stripe-webhook` et `magasins`**, qui écrivent `montant`.
  - **Jetons d'identité** (`20261025111500`, correctif `20261025113100`) : `profiles.figure`/`teinte` et `classes.embleme`/`teinte` (clés `^[a-z]{2,16}$`, rang 0–11, contraintes CHECK). Une seule porte de lecture, `visuels(personnes, classes)` (200 et 100 au plus), qui ne rend un choix qu'à qui partage quelque chose (amis, ou une demande reçue — pas une demande envoyée, depuis `20261105193314` —, club, classe — camarades, professeurs, salle d'attente —, partie en direct, référent de l'établissement) ; `mon_jeton(cle, rang)` pour soi (un élève d'établissement aussi : son nom reste verrouillé) ; `prof_jeton_classe(cid, cle, rang)` pour qui gère la classe. `voit_personne`/`voit_classe` sont internes : **révoquer aussi `authenticated`** (les privilèges par défaut de Supabase le lui donnent, révoquer PUBLIC et anon n'y touche pas).
  - **Journal des révisions** (`20261025170855`) : chaque ligne de `reviews` porte sa photographie — `subject`, `subject_name`, `deck_name`, `ecart` (jours depuis la lecture précédente de la page, -1 la première fois) — et son `created_at` est l'heure de la lecture, envoyée par l'app (hors ligne compris), pas celle de l'envoi. Le déclencheur `contexte_revision` complète ce qu'une app ancienne n'envoie pas (depuis le paquet et le journal), sans jamais remplacer ce que l'app a dit, et ramène une date future à maintenant. **Ne jamais réécrire ces colonnes après coup.** Les statistiques passent par `journal(p_depuis, p_tz, p_bornes, p_locaux)` (security invoker, jsonb : `jours` regroupés par jour/matière/livre/palier, `heures`, `matieres` et `livres` = noms du moment, `toujours`, `connus`). `shared_deck` rend aussi `subject_name`, `mail.subject_name` voyage avec un livre envoyé : c'est le nom qui voyage, jamais l'identifiant.
  - **Profil d'un lecteur** (`20261025200000`) : `profil_lecteur(u, p_tz)` (jsonb) — statut `ok` (soi, ami accepté, membre d'un même club : décomptes et noms de matières, jamais un livre ni une carte), `prive` (quelqu'un qu'on voit déjà par `voit_personne` — camarade, professeur, joueur, demande reçue (pas envoyée) : nom, pseudo, ancienneté, clubs en commun, pas de chiffres), `inconnu` (personne d'autre, ou un blocage dans un sens ou l'autre).
  - **Page d'une classe, côté élève** (`20261025210000`) : `eleve_classe(cid)` (jsonb) — `inscrit` (un élève de la classe : nom, niveau, établissement, date d'entrée, `peut_quitter`, `profs` avec leur matière et le principal, `eleves` sous leur nom de classe avec le lien d'amitié de chacun, jamais un compte bloqué, jamais le code), `attente` (salle d'attente : nom de la classe seulement), `inconnue` (personne d'autre, ou classe archivée).
  - **Établissements : un seul code** (`20261025233000` puis `20261026001000` ; les parcours en clair dans **`docs/PARCOURS.md`**, à lire avant d'y toucher) : un élève entre avec UN code — celui de son établissement (`org_codes.eleve`) ou de son professeur particulier (`codes_profs`) — et `rejoindre(code, prénom, nom, classe)` le fait entrer **aussitôt**, sans validation (la sécurité est dans le code : 8 caractères, 10 faux/h tous codes confondus dans `class_join_attempts`, changeable à tout moment) ; `code_apercu(code)` dit d'abord ce que c'est et rend la liste des classes à choisir (statut `choisir` si l'élève n'en a pas pris une alors qu'il y en a). Plus de code par classe pour un élève (les anciens codes de classe marchent encore, `class_preview`, mais l'app ne les montre plus). Dans un établissement, un élève a **une** classe (`classes.genre = 'classe'`, la même pour tous ses camarades) et des **groupes** (`'groupe'`) que forment les professeurs en sélectionnant des élèves (`prof_groupe`, `prof_eleves_etab`) ; un professeur choisit ses classes (`prof_classes_etab`, `prof_enseigner`) ; `ref_move_student` ne touche que la classe, jamais les groupes. Le code professeur fait entrer un professeur, le code référent (usage unique, 30 j) un référent — et pose les **classes d'exemple** d'une démo (`orgs.exemples`, `poser_exemples`). Un professeur particulier (rôle prof sans établissement) a son code (`prof_mon_code`) ; son premier élève lui crée « Mes élèves » ; `prof_ajouter_eleve` range un élève dans une autre de ses classes ; un élève d'un lycée peut aussi suivre un professeur particulier. Le nom « Prénom NOM » est figé à l'entrée : seul le référent le corrige (`ref_update_account`). Licence : `orgs.offre` (`demo` | `etablissement`), `places`, `licence_fin` (`etab_verdict` : `licence`, `plein`…). Les codes vivent dans `org_codes` et `codes_profs`, **tables sans aucune politique** (tout membre lit sa ligne `orgs`). Côté vente, pour l'éditeur seul : `org_suivi` (étape prospect/démo/client/pause/perdu, contact, besoins, budget, prix, notes, relance ; **sans aucune politique**, lu par `admin_orgs`), `admin_etab_enregistrer(org, fiche jsonb)` (le formulaire), `admin_lancer_demo(org, places, jours, exemples)`, `admin_licence`, `admin_code_ref`, `admin_supprimer_etab` (seulement sans comptes : le contact part avec), et **`demander_demo(...)`, ouverte à `anon`** — la seule avec `shared_deck` —, freinée en base (20 demandes/h en tout, une par adresse et par jour).
  - **Espace professeur, un seul code** (`20261026030000`) : `prof_classes` rend aussi `genre` ; dans un établissement, `prof_creer_classe` crée un **groupe** (une app ancienne ne glisse plus une classe de plus dans la liste que voient les élèves) ; `prof_code_etab()` donne au professeur le code élèves de son établissement, pour le projeter (le code professeurs et le code référent restent au référent).
  - **Codes renouvelés seuls** (`20261026110000`) : un code élèves ou professeurs fait entrer sans validation, il ne doit pas traîner. `org_codes.rythme` (`semaine` par défaut — décidé le 2026-10-26 —, `mois`, `trimestre` ; jamais « jamais »), `eleve_au`/`prof_au` (date du code) ; la tâche pg_cron `renouveler-codes-quotidien` (02:53 UTC) appelle `renouveler_codes()` (interne, aucun droit pour `authenticated`), qui tire un code neuf pour chaque code échu et l'écrit au journal du référent (`ref_audit`, « code renouvelé », sans auteur) ; ceux qui sont entrés restent. `ref_codes()` rend aussi `rythme`, `eleve_jusqua`, `prof_jusqua` ; `ref_nouveau_code` repart d'une période pleine ; `ref_rythme(p)` pour le référent seul. La console montre « Nouveau code le … » sous chaque code et le rythme en dessous (`RYTHMES`, `renouvellement`, `changeLe` de `src/etablissement.js`). Le code référent n'est pas concerné (usage unique, 30 j).
  - **Licence, factures, échanges** (`20261026130000`, décidé le 2026-10-26 : « même licence peu importe ») : **une place par élève ET par professeur** — et, depuis `20261029090000`, par référent — (`etab_places_prises`/`etab_libres`, internes), le même plafond pour les codes (`etab_verdict`) et le compte qu'ouvre le référent (`ref_new_account`, plus d'adresse au journal) ; `ref_retirer(cible)` sort quelqu'un de l'établissement (ses classes et groupes d'ici, ses services ; les groupes qu'un professeur avait formés sont archivés ; le compte et ses livres restent) et libère sa place. **Factures** : `vendeur` (une ligne, l'éditeur : `admin_vendeur`, `admin_vendeur_enregistrer`), `org_facturation` (les coordonnées du client : `facturation_enregistrer(fiche, org)`, le référent pour le sien, l'éditeur pour n'importe lequel), `factures` (facture ou avoir, totaux en centimes calculés par `admin_facturer(org, lignes, debut, fin, objet)`, TVA selon le régime du vendeur, photographie du vendeur et du client à l'émission ; **inaltérables** — déclencheur `factures_inalterables` : ni modification ni suppression, seules `deposee_le` et `payee_le` bougent par `admin_facture_dates` ; une erreur se corrige par `admin_avoir`, un seul par facture), numérotée sans trou par série et par année (`facture_compteurs`, `numero_suivant` interne : F-AAAA-0001, A-AAAA-0001) ; un établissement facturé ne s'efface plus (`admin_supprimer_etab`, conservation dix ans). `licence_tableau(org)` rend tout au référent (places, prix convenu de `org_suivi` — le seul chiffre du suivi qu'il voit —, coordonnées, pièces sans leurs lignes, échanges, vendeur sans IBAN), `facture(fid)` une pièce entière ; `licence_org` (interne) dit de quel établissement on parle. **Échanges** : `org_echanges` (de `etab` ou `folio`, sujet `places`/`renouvellement`/`facture`/`question`), `ref_ecrire` (20 par jour), `admin_repondre` (répondre, c'est avoir lu), `echanges_lus`, `admin_echanges_attente`. Tables à RLS, lecture par le référent de l'établissement et l'éditeur, aucune écriture directe. À l'appliquer, le seul établissement réel n'avait aucun compte : personne ne s'est retrouvé « plein ».
  - **Console du référent** (`20261026020000`) : `ref_personnes(q, qrole, qclass, sans_classe, lim, off)` rend **une ligne par personne** (sa classe de rattachement, jamais un groupe ; filtre sur une classe ou un groupe ; les élèves sans classe ; recherche sans casse ni accent ; `total` pour la pagination) — `ref_people` reste pour les anciennes apps installées.
  - **Tests SQL** : `supabase/tests/*.sql`, à lancer tels quels (MCP `execute_sql`) — tout se passe dans une transaction annulée, avec des comptes jetables et le vrai rôle `authenticated` (RLS et droits réels). `execute_sql` ne rend que le résultat de la **dernière** instruction (le `rollback`, donc rien) : pour lire le bilan, remplacer le `select … from zz_res` final et le `rollback` par un `do $$ begin raise exception 'RESULTATS %', (select … from public.zz_res); end $$;` — l'erreur porte le bilan et annule tout. `classes_securisees.sql` (57 cas ; son décor rejoue une classe d'avant « un seul code » — un groupe neuf, lui, reste fermé aux codes), `identite_eleve.sql` (16 cas, réécrit le 2026-11-07 sans les comptes à carte : le nom donné à l'entrée, le verrou, qui le corrige — le référent partout dans son établissement, le professeur particulier dans sa classe —, la carte élève partie), `defis_direct.sql` (44 cas), `jetons.sql` (23 cas), `examens_offerts.sql` (6 cas : un compte neuf à zéro, le compte à vie et non au mois, ceux d'un autre jamais comptés, `mon_ia` qui les dit et garde le reste, les droits), `visuels_niveau.sql` (8 cas : un ami Mirandola+, Infini ou gratuit vu tel qu'il est, jamais au niveau de qui regarde, un inconnu ne voit rien, un abonnement fini retire le liseré, les droits), `journal.sql` (18 cas), `profil.sql` (19 cas), `classe_eleve.sql` (12 cas), `etablissement.sql` (73 cas : du prospect au client, les quatre codes et leur renouvellement, classes et groupes, la liste du référent, l'espace professeur, licence, anon) `licence.sql` (51 cas : une place par professeur, retirer, coordonnées, factures — totaux, numérotation, photographie, inaltérables, avoirs —, échanges, qui lit quoi) `abonnements.sql` (17 cas : ce que chacun ouvre, personne ne s'offre Mirandola+ par l'API brute, la suppression d'un compte abonné, les droits), `folio_plus_pour_tous.sql` (15 cas : les comptes d'avant ont Mirandola+ offert, une ligne par source, `offre_de` interne, les médias refusés à Mirandola gratuit, `admin_offrir_plus`, `visuels` qui dit Mirandola+, les droits) `prof_particulier.sql` (53 cas : le compte ouvert par l'éditeur et son mot de passe provisoire, la licence, la salle d'attente qui tient une place, refuser qui la rend et écrit un mot, accepter, la licence pleine puis agrandie, la commande de places, le quota IA et l'IA du mois — `mon_ia` —, la licence finie, la place du référent, le nom de classe dans un défi en direct, ce que personne ne fait à la main, les droits, la carte élève partie) `mirandola.sql` (9 cas : le montant rendu par `mon_offre`, refusé négatif, plus une fonction qui dise « Folio », les droits gardés, « mirandola » réservé) et `pseudos.sql` (27 cas : un pseudo pour tous, la règle et l'unicité même en base, l'API brute refusée, `pseudo_libre` dans l'ordre de la règle, deux changements par semaine, la réserve de 30 jours, l'élève d'établissement, `find_user`, le journal, le référent, les droits), `editeur_comptes.sql` (22 cas : la liste de tous les comptes et ce qu'elle dit, personne d'autre ne la lit ni ne supprime, suspend ou confirme, suspendre ferme les sessions, rétablir, ni soi-même ni un abonné Stripe qui court, la suppression emporte profil et livres, les droits), `ia_reservee.sql` (10 cas : chaque plafond tenu par la réservation, un refus ne réserve rien, le solde et l'annulation, le rôle service seul), `amis_courrier.sql` (23 cas : une amitié ne se force ni ne se détourne, le courrier à un ami ou à un élève de ses classes seulement, sous son vrai nom, borné, la ligne de profil d'un autre illisible même ami, l'upsert de profil de l'app intact, un code de partage sur ses livres seulement), `examens.sql` (13 cas : écrire sur son livre seulement et à son nom, la note bornée, personne ne lit ni n'efface ceux d'un autre, aucune note réécrite, la corbeille les garde, la suppression du livre ou du compte les emporte, les droits), `infini.sql` (10 cas : le niveau de chacun, un Infini acheté par-dessus un Mirandola+ offert, le quota d'IA de l'essai et d'Infini, une formule inconnue refusée, les droits), `erreurs_client.sql` (13 cas : une erreur arrive sans compte et nettoyée, se compte au lieu de se recopier, rien de mal formé n'entre ni ne lève, les ouvertures et leur temps, le plafond de 200 par jour, personne ne lit par l'API brute, l'éditeur lit, la vigie sans texte, l'alerte de l'heure et du jour, les droits), `ia_rentable.sql` (10 cas : deux appels en vol réservés au pire, le troisième refusé avec ce qui reste, un refus ne réserve rien, le solde remplace le pire, une réservation abandonnée cesse de compter, le soldé seul tient le plafond, sans plafond rien ne change, `ia_droits`, les droits et l'ancienne signature partie), `defis_rythme.sql` (6 cas : sans jeu un QCM, vrai ou faux et écrit acceptés, un jeu inconnu refusé, au nom d'un autre refusé comme avant), `offrir_infini.sql` (11 cas : l'éditeur seul, Infini offert et lu par `mon_offre` et `mon_ia`, le retour à Mirandola+ sur la même ligne, reprendre, un niveau inconnu ou une date passée refusés sans rien écrire, les droits et l'ancienne signature partie), `demandes_sans_lien.sql` (18 cas : la demande du robot refusée — adresse jetable, puis son lien —, chaque forme de lien et chaque champ, un sous-domaine jetable, un domaine qui ressemble sans en être, une vraie demande avec une adresse et une fraction qui passe, le professeur particulier de même, rien de rangé pour un refus, `demande_suspecte` interne et les deux formulaires toujours ouverts à anon), `demandes_profs.sql` (16 cas : une demande sans compte et ce qu'elle refuse — champs, adresse, une par jour, 20 par heure —, personne ne la lit par l'API brute, l'éditeur seul la liste et la traite, le déclencheur vers `prevenir`, les droits), `fonctions_inconnu.sql` (2026-11-06, M10.T3 : **l'attaque d'un inconnu** — un petit monde semé, établissement, classes, élèves, devoir, partie, club, livre, facture —, puis un compte neuf sans rôle appelle chacune des fonctions `security definer` ouvertes à `authenticated` (156) avec chacun de ces identifiants ; rien d'un autre ne revient, seulement ce qui est à lui ou un statut qui ne dit rien — une fonction nouvelle qui rend quelque chose à un inconnu fait échouer le test tant qu'on ne l'a pas jugée et ajoutée aux attendus), `devis.sql` (46 cas : émettre — totaux, numéro, photographie, validité —, figé et rien à la main, qui lit quoi, l'accord en ligne et ce qu'il refuse, la réponse notée par l'éditeur, du devis à la facture et à la licence d'un seul tenant, un prospect effacé, les droits), `securite_compte.sql` (19 cas, à dates fixes depuis le 2026-11-14 — « il y a 8 jours » tombait après la date pivot et le cas échouait, trouvé par la base neuve — : le mot de passe seul n'ouvre rien d'un compte à deux étapes, `aal2` l'ouvre, un facteur jamais validé ne change rien, l'adresse suivie et refusée à l'élève d'établissement, la purge — jamais un compte d'avant le 2026-11-06 — et ce qu'elle garde, les droits).
- Réglages non-SQL (auth, storage, secrets, pg_cron) : `supabase/REGLAGES.md`, à tenir à jour.
- **L'entreprise qui vend Mirandola** : `docs/ENTREPRISE.md` (2026-11-06) — la forme conseillée (micro-entreprise, activité 58.29C, franchise de TVA, puis SASU), ce qu'elle coûte ligne par ligne, l'ordre des démarches jusqu'aux ⟦crochets⟧ de `src/editeur.js` et `src/entreprise.js`, ce qu'il faut surveiller (franchise de TVA, OSS, facture électronique, rappel de renouvellement), sources datées.
- **Hébergement : une seule cible, Vercel, un domaine :
  `https://mirandola.fr/`** (depuis le 2026-10-28 ; projet Vercel
  `flashcard`, équipe `massam-17-s-projects` ; `www.mirandola.fr` redirige
  vers l'apex). **L'ancien domaine `www.folioflashcard.online` (et son
  apex), comme l'alias de production `flashcard-roan-chi.vercel.app`,
  renvoient tout vers mirandola.fr** (décidé le 2026-10-29 : « je veux plus
  jamais voir cette adresse » — on accepte que qui y avait installé l'app
  se reconnecte et la réinstalle) : redirections 308 par hôte dans
  `vercel.json`, le chemin et la requête gardés, **sauf `/sw.js`**, que
  l'app installée là-bas redemande encore — et qui, sur ces hôtes, ne garde
  rien : il vide les caches, se désinscrit et mène chaque fenêtre ouverte à
  la même adresse sur mirandola.fr (`ANCIEN` de `src/sw.js` ; les deux
  listes d'hôtes gardées d'accord par `test/ancien-domaine.test.js`). Les
  préversions Vercel (`*-git-*.vercel.app`) ne sont pas touchées. Plus
  aucun lien de l'app ni du site ne nomme l'ancien domaine. Vercel déploie
  `main`. **Tout lien qui sort de l'app** (partage, QR, invitation, carte de
  connexion) se fabrique sur `SITE` (`src/adresse.js`, sans dépendance),
  jamais sur `location.origin` : une préversion ou Capacitor
  (`capacitor://localhost`) propageraient sinon leur adresse, et une PWA
  installée n'intercepte que les liens de son origine. Le manifeste déclare
  `id`/`scope` à `/` et `start_url` à `/app` (depuis le 2026-10-26 : la racine
  est la page d'accueil du site), `launch_handler` (`navigate-existing`) et
  `handle_links: preferred`. L'app est servie à la racine (`base: '/'` dans
  `vite.config.js`, propagé au service worker par le marqueur `__BASE__` de
  `src/sw.js` et à son enregistrement par `import.meta.env.BASE_URL` dans
  `src/ui/onboarding.js` — ne jamais y coder un chemin en dur).
  **GitHub Pages ne publie plus l'app** (depuis le 2026-10-25) :
  `.github/workflows/pages.yml` (sans build) y dépose `tools/pages-redirection/`
  — `index.html` et `404.html` (identiques) qui renvoient vers `SITE` en
  gardant `?…` et `#…`, et un `sw.js` qui vide les caches et désinscrit
  l'ancien service worker des téléphones qui l'avaient. **Sauf ouverts
  depuis une icône d'écran d'accueil installée sur l'ancienne adresse**
  (`navigator.standalone` ou `display-mode: standalone`) : une app installée
  ne change pas d'origine — sur iPhone la redirection l'ouvrait dans Safari,
  sans session (« le PWA est cassé », 2026-10-25) — ; la page montre alors
  la nouvelle adresse, « Ouvrir Mirandola » et comment réinstaller l'app depuis
  elle (Safari : Partager → Sur l'écran d'accueil ; Chrome : Installer
  l'application), puis supprimer l'ancienne icône. Les journaux le
  confirment : l'origine `mcflyvpro-art.github.io` parlait encore à la base
  jusqu'à la redirection (domaine du `referer` dans `edge_logs`, jamais
  autre chose). On pourra désactiver Pages (Settings →
  Pages) une fois les anciens liens oubliés. **La fiabilité : tout est dans
  `docs/FIABILITE.md`** (2026-11-07, demandé : « le max du debug possible ») —
  ce qui tourne et quand, les secrets que l'utilisateur seul peut poser, que
  faire quand la vigie sonne, comment restaurer. Les workflows, toutes leurs
  actions épinglées à leur commit (Dependabot les tient à jour) et leurs
  permissions au plus juste : `ci.yml` (`check` : lint, types, tests,
  build, budget, `npm audit --audit-level=high` ; `secrets` : gitleaks sur
  tout l'historique, `.gitleaks.toml` n'autorise que la clé anon ; `e2e` :
  les parcours sous Chromium), `codeql.yml` (CodeQL `security-extended`),
  `base.yml` (une pile Supabase locale, toutes les migrations depuis la
  première, puis toute la suite SQL : `tools/sql/pile-locale.sh`,
  `tools/sql/tests.sh`), `nuit.yml` (Safari — WebKit, iPhone 13 —, le
  singe à graine changeante, `npm audit`, et le dimanche les tests de
  mutation), `sauvegarde.yml` (la base vidée, chiffrée AES-256 — le dépôt
  est PUBLIC —, gardée 30 jours, puis restaurée dans une base vierge et
  vérifiée table par table et par toute la suite SQL : `tools/sauvegarde/` ;
  secrets `SUPABASE_DB_URL`, `SAUVEGARDE_CLE`), `vigie.yml` (toutes les 3 h :
  site, app, en-têtes de sécurité, ancien domaine, Supabase, et `vigie()` ;
  un ticket « vigie » au moindre problème : `tools/vigie/verifier.sh`),
  `natif.yml` (l'app native : Android et iOS compilés à chaque poussée qui les touche, TestFlight sur demande ; `docs/MAGASINS.md` pour ses secrets), `revue-securite.yml` (chaque pull request relue par Claude, avec
  `ANTHROPIC_API_KEY` ; `.github/revue-securite.md`), `.github/dependabot.yml`.
  Ils lisent `vars.VITE_SUPABASE_URL` / `vars.VITE_SUPABASE_ANON_KEY`
  (Settings → Secrets and variables → Actions → onglet **Variables**, pas
  Secrets : la clé anon est publique par nature), mêmes valeurs que
  `.env.local`.
- **L'app native iPhone, iPad et Android (Capacitor 8, installée le
  2026-11-16 ; pas encore publiée — la porte d'installation reste le chemin
  du téléphone tant qu'elle ne l'est pas)** : `docs/CAPACITOR.md` dit
  comment elle est faite, **`docs/MAGASINS.md` tout ce qui reste à faire à
  la main** (comptes, produits, RevenueCat, secrets, fiches, questionnaires).
  C'est le build de l'app web dans un WebView : `npm run natif` (build, puis
  `tools/natif/web.js` écrit `dist-natif/` — `app.html` devenu `index.html`,
  seulement les fichiers que l'app atteint, ni le site ni les `.map` —, puis
  `cap sync`) ; projets `ios/` (Swift Package Manager, `Info.plist` en
  français, `PrivacyInfo.xcprivacy`, liens universels) et `android/`
  (App Links sur `CHEMINS_APP`, sauvegarde coupée, signature lue dans
  l'environnement) ; `fr.mirandola.app`. **Rien de natif n'entre dans l'app
  web** : `src/app.js` ne charge `src/ui/natif.js` que sous le vrai pont
  (`window.androidBridge` ou `webkit.messageHandlers.bridge`), et ce morceau
  et les greffons vivent dans des fichiers `natif-…` (`nomDuMorceau` de
  `vite.config.js`, plafond à part dans `tools/budget.js`) que le web ne
  télécharge jamais. `ui/natif.js` : écran de lancement, barres claires,
  liens entrants (`appUrlOpen`, `getLaunchUrl`, filtrés par `lienDeLApp` de
  **`src/natif.js`**, pur et testé, puis `traiterLienEntrant`), bouton
  retour d'Android, `save`/`flush` en arrière-plan, et ce que le WebView n'a
  pas (partage de fichiers, téléchargement, presse-papiers, vibreur, choix
  photo ou galerie) ; la connexion Google y est cachée (règle 4.8). Le
  service worker ne s'enregistre pas sous Capacitor, et `installed` de
  `ui/onboarding.js` est `installee()` du routeur (plus d'« Installer
  Mirandola » dans l'app native). Preuves : `test/natif.test.js`,
  `e2e/natif.e2e.js` (le vrai `native-bridge.js` de Capacitor sur un faux
  pont Android), `.github/workflows/natif.yml` (compile Android — APK de test
  et `.aab` en artefacts — et iOS — simulateur et appareil sans signature —,
  refuse un projet natif pas synchronisé ; envoie sur TestFlight sur
  demande, « publier »).

## Règles non négociables

0. **Ces deux fichiers se mettent à jour dans le même commit que le
   changement, jamais « plus tard ».** Un dépôt qui se décrit faux est pire
   qu'un dépôt qui ne se décrit pas : on agit sur ce qu'il raconte.
   - `CLAUDE.md` dès que bouge l'architecture, l'infrastructure, une
     commande, le schéma, un service externe, une clé ou une règle de
     travail. C'est le fichier qui coûte le plus cher à laisser périmer :
     c'est lui qu'on lit en premier, à chaque session.
   - `PROGRESS.md` dès qu'une tâche avance : la case, puis le bloc ÉTAT.
   Un commit qui change l'infra sans toucher CLAUDE.md est un commit
   incomplet — le relire avant de valider.

1. **Ne jamais écrire de règle métier hors du noyau.** Le calcul vit dans un module pur et testé ; l'interface affiche, la couche données transporte.
2. **Toute table nouvelle a la RLS activée et des politiques** dans la même migration. Après une migration, lancer les advisors Supabase (sécurité + performance) via MCP.
3. **Aucun secret dans le dépôt.** Seule la clé `anon` vit dans `src/core/coeur-sync.js`. Clés privées → secrets Edge Functions.
4. **Données d'élèves mineurs (RGPD)** : minimisation, pas de donnée perso dans les logs, purge programmée respectée (`20260917090000_purge_corbeille_programmee.sql`).
5. **Hors ligne d'abord** : toute écriture doit survivre à une coupure réseau (passer par la file, pas un `fetch` direct qui se perd).
6. Ne pas « corriger » en silence : un `catch (e) {}` vide doit être justifié par un commentaire, sinon remonter l'erreur (toast ou journal).
7. **Tout travail validé part aussi sur `main`** (décidé le 2026-10-24) :
   Vercel déploie `main` en production et c'est là que l'utilisateur teste.
   Une fois `npm run check` et les parcours e2e verts, pousser sur la branche
   de travail **et** sur `main`, à chaque fois — jamais seulement sur la branche.

## Style de code

- Suivre le style existant : fonctions courtes, noms français, commentaires qui expliquent **pourquoi** (pas quoi), en prose.
- Pas d'ajout de bibliothèque externe sans accord explicite (l'app doit démarrer hors ligne).
- Messages de commit : titre court en français, puis un corps en prose qui explique le problème, la cause et la preuve de la correction.

## Déboguer un bug — méthode attendue

1. **Reproduire d'abord** (navigateur via `/run` ou Chrome, écran étroit ~390 px). Pas de correctif sans reproduction ou sans preuve lue dans les logs.
2. Côté serveur, lire avant de toucher : MCP Supabase `query_logs` (requêtes ci-dessous) et `get_advisors`.
   Le journal unifié se lit en SQL ClickHouse, fenêtre de 24 h au plus
   (passer `iso_timestamp_start`/`iso_timestamp_end` pour une autre). Sources :
   `edge_logs` (toutes les requêtes HTTP), `postgres_logs`, `postgrest_logs`,
   `auth_logs`, `function_edge_logs` (fonction `ai`) — `select distinct source
   from logs` pour la liste du moment. **Ne jamais sélectionner** d'IP, de
   ville, de navigateur ni de `request.sb.jwt.authorization.payload.subject`
   (identifiant de compte) : des élèves mineurs, et rien de tout ça n'aide à
   trouver un bug (règle 4). M05.T3 :
   ```sql
   -- erreurs HTTP par route
   select log_attributes['response.status_code'] as statut, log_attributes['request.method'] as methode,
          log_attributes['request.path'] as route, count(*) as n, max(timestamp) as dernier
   from logs where source = 'edge_logs' and toInt32OrZero(log_attributes['response.status_code']) >= 400
   group by statut, methode, route order by n desc limit 20
   -- erreurs Postgres par code SQLSTATE (42501 = RLS, 23514 = CHECK de M04.T3...)
   select log_attributes['parsed.error_severity'] as gravite, log_attributes['parsed.sql_state_code'] as sqlstate,
          substring(event_message, 1, 120) as message, count(*) as n, max(timestamp) as dernier
   from logs where source = 'postgres_logs' and log_attributes['parsed.error_severity'] in ('ERROR','FATAL','PANIC')
   group by gravite, sqlstate, message order by n desc limit 20
   ```
3. Distinguer **limite d'offre gratuite** vs **bug de code** :
   - Supabase Free : pause après 7 j d'inactivité, 500 Mo de base, 50 000 MAU, pas de sauvegarde, pool de connexions réduit, Edge Functions 150 s max. Erreurs typiques d'offre : `503`, `timeout`, `too many connections`, projet en pause.
   - Tout le reste (`401` en boucle, `42501` RLS, `PGRST…`, données écrasées entre appareils, écran blanc) = **bug de code** jusqu'à preuve du contraire.
4. Trouver la cause racine, corriger, puis vérifier dans le navigateur et relancer les advisors.

## Commandes utiles

```sh
npm run dev                          # serveur local (http://localhost:5173)
npm test                             # tests du noyau
npx vitest run --coverage            # couverture du noyau (fsrs/fusion/file/parseur), cible ≥ 90 % lignes
npm run check                        # lint + tests + build + budget de poids, comme la CI
npm run budget                       # au démarrage JS ≤ 120 Ko, CSS ≤ 24 Ko (abaissés le 2026-11-18 de 128 et 25 : 112,2 et 22,5 une fois sortis la création, la récitation, un club, un défi, les feuilles du cercle et le suivi d'une classe ; avant, 127,5 le 2026-11-04 avec la porte de la vérification en deux étapes) ; les écrans à la demande à part (fichiers `creation-…`, `quiz-…`, `club-…`, `defi-nouveau-…`, `cercle-feuilles-…`, 2026-11-18) JS ≤ 20, CSS ≤ 6 ; la sécurité du compte à part (fichiers `verif-…`, `securite-…`, `compte-auth-…`) JS ≤ 12, CSS ≤ 4 ; « J'ai un code » à part (fichiers `code-entree-…`, `etablissement-…` ; sorti du démarrage le 2026-11-05, qui repasse à 123,6) JS ≤ 8, CSS ≤ 1 ; l'accueil et le tuto à part (fichiers `bienvenue-…`, `tuto-…`) JS ≤ 22, CSS ≤ 6 ; chargés à la demande (prof, direct, journal, courrier, profil, classe, consoles du référent et de l'éditeur, demande de démo, sauvegarde, entretien… cumulés) JS ≤ 75 (le suivi d'une classe sorti du démarrage, 2026-11-18 ; les textes du cadre disent l’examen blanc, 2026-11-06 ; la barre de l'IA de la création, 2026-11-07 ; une marge rendue le 2026-11-14 : plein à l'octet près, il basculait sur le bruit de la compression), CSS ≤ 27 ; les devis à part (fichiers `devis-…`, `tarifs-…`, 2026-11-14) JS ≤ 6, CSS ≤ 1 ; la démo sans compte à part (fichiers `demo-…`, base locale comprise) JS ≤ 33 (le niveau Infini rejoué, 2026-11-06), CSS ≤ 3 ; les consoles du référent et de l'éditeur à part (fichiers `ref-…`, `admin-…`, `facture-…`, `documents-…`) JS ≤ 34,5 (une marge rendue le 2026-11-16, pleines à 2 octets près ; tous les comptes de l'éditeur, 2026-11-05 ; l'onglet Santé, 2026-11-07), CSS ≤ 8 ; Mirandola Infini à part (fichiers `examen-…` : l'objectif examen et l'examen blanc) JS ≤ 14, CSS ≤ 4 ; au démarrage, l'examen blanc offert du menu d'un paquet laisse 33 octets de marge (2026-11-08) (2026-11-08 ; le budget dit la marge du démarrage en octets depuis le 2026-11-15) ; jouer un défi à son rythme à part (fichiers `duel-jeu-…`, 2026-11-07) JS ≤ 4, CSS ≤ 1 ; « Modifier avec l'IA » à part (fichiers `retouche-…`, 2026-11-07) JS ≤ 5, CSS ≤ 1 ; la porte d'installation à part (fichiers `pwa-…`) JS ≤ 10, CSS ≤ 5 ; l'app native à part (fichiers `natif-…` : `ui/natif.js` et les greffons de Capacitor et de RevenueCat, que le web ne charge jamais, 2026-11-16) JS ≤ 20, CSS ≤ 1 ; l'écran Mirandola+ à part (fichiers `plus-…`) JS ≤ 10, CSS ≤ 4 ; la barre du bas vivante à part (fichiers `barre-…`, 2026-11-16 ; une seule barre et la pose sur le compositeur, 2,2 Ko) JS ≤ 3, CSS ≤ 1 ; le geste de la fiche à part (fichiers `geste-…`, 2026-11-16 : les quatre notes au doigt, sorties du démarrage, qui gagne 400 octets) JS ≤ 3, CSS ≤ 1 ; « tirer pour rafraîchir » à part (fichiers `tirer-…`, 2026-11-16) JS ≤ 2, CSS ≤ 1 ; le balayage entre onglets à part (fichiers `balayage-…`, 2026-11-17 : sorti du démarrage, qui gagne 0,8 Ko) JS ≤ 5, CSS ≤ 1 ; la sauvegarde à part (fichiers `sauvegarde-…`, 2026-11-18 : la feuille et la restauration, sorties du démarrage, qui gagne 0,5 Ko) JS ≤ 4, CSS ≤ 1 ; la page d'accueil du site (HTML + CSS + JS) ≤ 52 (les liens vers les autres pages, 2026-11-02 ; l'en-tête à deux menus, 2026-11-06 ; les abonnements inversés en or et en arc-en-ciel, 2026-11-15 ; leur matière fondue, `src/site/lave.css`, 2026-11-16), la plus lourde des autres pages du site ≤ 41,5, la page du moteur à part ≤ 56 (ses formules et ses graphiques écrits au build, 2026-11-04) (gzip, tools/budget.js, M08.T2) — sur dist/, après un build
npm run typecheck                    # tsc --noEmit, vérification douce sur src/core/ (M06.T8), puis le cliquet des types stricts (tools/types-cliquet.js : aucune erreur stricte de plus par fichier)
npm run mutation                     # les tests de mutation (Stryker) sur le noyau pur : reports/mutation/index.html ; seuil 75 % (78,4 % le 2026-11-07), le dimanche en CI (nuit.yml)
PGURL=postgresql://… bash tools/sql/tests.sh   # toute la suite SQL contre une base (la pile locale de la CI) ; lit zz_res de chaque test, quelle que soit sa façon d'écrire son bilan
bash tools/vigie/verifier.sh         # la vigie, à la main (SITE, SUPABASE_URL, SUPABASE_ANON_KEY, et SUPABASE_DB_URL pour vigie()) : vigie.json
SINGE=150 GRAINE=7 SHOTS=dossier npx playwright test e2e/singe.e2e.js   # le singe : des gestes au hasard dans la démo, trois rôles, deux écrans ; échoue à la moindre erreur JavaScript ; chaque geste a son délai (800 ms) et une cible partie entre la liste et le geste se saute — sans lui, `evaluate` l'attendait jusqu'au bout du test et la nuit échouait sans erreur (2026-11-14)
npm run e2e                          # parcours de bout en bout (Playwright, e2e/*.e2e.js) sur le build servi par vite preview (M07)
grep -n -- "---------- " src/ui/*.js # table des matières des écrans
python3 tools/logo.py                # le logo (public/site/, public/favicon.svg, sprite de index.html) et l'ouverture de l'app (public/ouverture.svg)
node tools/affiches.js               # affiches du site, image de partage, captures du manifeste, depuis la démo (vite preview --port 4190 d'abord) ; `node tools/affiches.js prof-mobile` : celles-là seules
node tools/icones.js                 # icônes de l'app installée (public/icons/), depuis public/site/icone.svg, et le favicon de la racine (favicon.ico, favicon-48.png, apple-touch-icon.png)
node tools/affiches.js pages         # l'image de partage de chaque page du site (public/site/og/), sans serveur
node tools/reseaux.js                # le kit des réseaux sociaux (marque/reseaux/ : avatars, bannières YouTube et LinkedIn, couvertures « À la une », filigrane, et TEXTES.md dont chaque longueur est vérifiée) ; notice : marque/reseaux/LISEZMOI.md
npm run natif                        # l'app native : build, dist-natif/ (tools/natif/web.js), cap sync ; puis npx cap open ios|android (docs/CAPACITOR.md)
node tools/natif/ressources.js       # les sources des icônes de l'app native (marque/natif/) et les images des fiches des magasins (marque/magasins/)
node tools/natif/captures.js         # les captures des fiches des magasins depuis la démo (iPhone 6,9 pouces, iPad 13 pouces, Android), sur le build
node tools/natif/liens.js --equipe … --empreinte …   # les fichiers des liens universels et des App Links, le jour où l'on a les identifiants (docs/MAGASINS.md § 5)
node tools/indexnow.js               # après une mise en ligne qui change le texte d'une page : prévient Bing (IndexNow) ; `node tools/indexnow.js /tarifs` : celle-là seule
node tools/ia/essai.js               # la fonction ai sous Deno (avec ce qu'elle importe de _shared/), face à une fausse base et un faux Anthropic : la réservation avant l'appel, le solde, l'annulation, une rafale de 20 appels au quota de 5 ; et la rentabilité — le plafond, un PDF « lourd » compté jamais lu, Haiku aux trois quarts et après les 150 d'Infini, trois appels pour la place d'un ; l'examen blanc offert — un en gratuit, deux en Mirandola+, sans limite pour Infini, 120 cartes au plus ; le modèle de chaque opération — Haiku pour un texte, un PDF, une retouche, Sonnet pour des photos, un examen, une copie, des cartes de mémoire, une réponse vide ou refusée de Haiku qui repart sur Sonnet, un gros PDF lu par Haiku seul (34 vérifications ; DENO=chemin, sinon npx deno@2)
CSP_STRICTE=/tmp/csp.ndjson CI=1 npx playwright test -c tools/pw-csp.config.js   # toute la suite sous la CSP de vercel.json APPLIQUÉE (`cspStricte` de vite.config.js, port 4176) : chaque violation, n'importe quelle page, arrive par report-uri dans ce fichier, qui doit rester vide (M10.T5)
node tools/paiement/essai.js         # les fonctions paiement (dont « Brancher Stripe »), stripe-webhook et magasins sous Deno, face à un faux Stripe et un faux RevenueCat (DENO=chemin, sinon npx deno@2)
node tools/courriels-auth.js         # les modèles d'e-mail de Supabase Auth, en français (supabase/courriels/, à coller dans le tableau de bord : docs/COURRIELS.md)
node tools/supabase-auth.js          # les réglages d'Authentication d'un coup par l'API de gestion (modèles et objets, alertes, mot de passe, codes, 2FA, SMTP de Brevo) : montre d'abord, --appliquer pose, --confirmation rallume « Confirm email », --reauthentification allume « Secure password change » (à part : un compte à adresse fictive ne recevrait pas le code) ; lit SUPABASE_ACCESS_TOKEN, BREVO_SMTP_KEY, BREVO_SMTP_LOGIN dans l'environnement, jamais d'écho d'un secret
bash tools/academie/installer.sh     # la Mirandola Academy, une fois : Python à part (.academie/), voix de repli Kokoro sans clé
node tools/academie/tourner.js tout  # les trois vidéos de formation, filmées dans la démo (.academie/sortie/) ; --rep pour répéter
supabase db diff / supabase migration new <nom>   # si la CLI est installée
npx supabase functions deploy ai --project-ref qqbzefpdeinlynjtarqr --use-api --yes   # déployer une fonction, sans Docker (SUPABASE_ACCESS_TOKEN dans l'environnement ; --no-verify-jwt pour stripe-webhook, magasins et prevenir ; une fonction qui importe ../_shared/ l'emporte d'elle-même). La CLI 3 demande --remote=<ref> et, jeton périmé, ne déploie rien sans toujours le dire (2026-11-13) : passer alors par le MCP Supabase, deploy_edge_function — point d'entrée « ai/index.ts », les modules partagés nommés « _shared/… » —, puis comparer get_edge_function au dépôt, à l'octet près
CI=1 npx playwright test -c tools/pw-local.config.js   # e2e dans une session cloud (Chromium préinstallé, /opt/pw-browsers/chromium)
CI=1 npx playwright test -c tools/pw-webkit.config.js  # e2e sous Safari (WebKit, iPhone 13 ; les parcours d'ordinateur règlent leur fenêtre) — installation en tête du fichier ; les quelques gestes que WebKit n'a pas (CDP, presse-papiers, molette tactile, redirection simulée, service worker) se sautent sous WebKit avec leur raison
```

**Environnement d'une session Claude dans le cloud.** Le hook
`.claude/hooks/session-start.sh` (déclaré dans `.claude/settings.json`, ne
tourne que si `CLAUDE_CODE_REMOTE=true`) fait `npm ci` si `node_modules`
manque et pose `.env.local` s'il manque (adresse du projet et clé anon,
publiques par nature) : lint, tests, build et e2e tournent d'emblée. La
version de Playwright du projet ne trouve pas seule le Chromium de la
machine : `tools/pw-local.config.js` le lui donne (`PW_CHROMIUM` pour un
autre chemin) et lance le serveur depuis la racine. **Safari (WebKit)** se
teste sans toucher au Chromium : `export PLAYWRIGHT_BROWSERS_PATH=<scratchpad>/pw`,
`npx playwright install webkit && npx playwright install-deps webkit`, puis
`tools/pw-webkit.config.js`, qui bloque le service worker
(`serviceWorkers: 'block'` : sous WebKit il capte les requêtes avant
`page.route`, le faux Supabase ne verrait rien) — le 2026-10-25, la
politique réseau de la session refusait l'hôte de téléchargement
(`playwright.download.prss.microsoft.com`) : à autoriser dans les réglages
réseau de l'environnement pour s'en servir. Les scripts de revue visuelle
`e2e/zz-*.e2e.js` (captures dans `SHOTS=dossier`) ne sont jamais versionnés
(`.gitignore`) ; sans `SHOTS`, ils écrivent dans `undefined/` ou `zz-…/`.

**La Mirandola Academy** (2026-10-27, `tools/academie/README.md`) : trois vidéos de
formation courtes (élève, professeur, référent : l'essentiel, le reste en
« À découvrir »), filmées dans la démo sans compte — un scénario par vidéo dans
`tools/academie/formations/`, à reprendre quand un écran change (`--rep` dit
où il casse). La voix : Gemini TTS si `GEMINI_API_KEY` (clé gratuite
Google AI Studio, à ranger dans les variables de l'environnement, jamais
dans le dépôt ; `generativelanguage.googleapis.com` est joignable),
Google Cloud Chirp 3 HD si `GOOGLE_TTS_API_KEY`, Kokoro hors ligne sinon.
Tout ce qui est lourd (Python, modèles, images, vidéos) vit dans `.academie/`,
ignoré par git. `fetch` de Node refuse le port 4190 (« port interdit » de la
norme Fetch) : `tourner.js` passe par `node:http`.

Comptes de test : `supabase/comptes_test.sql` (admin, prof, élève, et le référent du « Lycée d'essai Mirandola », créé par le vrai chemin : fiche et démo par l'éditeur, puis le code référent).
