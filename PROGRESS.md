# PROGRESS — Mirandola (Folio jusqu'au 2026-10-28)

<!-- PROTOCOLE (Claude, lis ceci avant tout) :
     · état courant      : sed -n '1,24p' PROGRESS.md
     · une mission       : grep -A20 '^## M07' PROGRESS.md
     · ce qui reste en P0: grep -n '^- \[ \].*\[P0\]' PROGRESS.md
     Mise à jour = changer [ ] en [x] sur la ligne + réécrire le bloc ÉTAT.
     Ne JAMAIS relire le fichier entier : il est fait pour être grepé.

     Décidé le 2026-09-18 : quand l'utilisateur tape /goal sans rien
     préciser, c'est le signal « reprends ». Aller voir CURSEUR ci-dessous,
     faire UNE seule tâche (celle-là, pas la suite de la mission), la
     cocher avec sa preuve une fois vraiment verte, mettre à jour ÉTAT,
     puis s'arrêter et attendre — jamais enchaîner sur la tâche suivante
     sans un nouveau /goal. -->

## ÉTAT
```
CURSEUR   M08.T3 (hors ligne complet) — M05.T4 se lit dans l'onglet Santé ; M22.T5 attend tes secrets GitHub (docs/FIABILITE.md)
PHASE     P0 — lancement B2C
FAIT      54 / 148
DERNIER   2026-12-08 · « Demander une démo » servait à hameçonner
          l'éditeur (un robot, un lien au bout du message, livré par notre
          propre e-mail) : la base refuse lien et adresse jetable, un champ
          piège avale les robots, l'alerte désarme tout lien ; quatre faux
          établissements effacés.
          · 2026-11-22 · Une longue définition rétrécit pour tenir en
          entier dans la carte, texte agrandi compris ; au plancher, elle
          défile sous un fondu (ajusterTextes, en hauteur aussi).
          · 2026-11-20 · La séance : le compteur ne grossit plus quand une
          carte revient (compteSeance, « 13/77 » et une flèche), un mot plus
          large que la carte rétrécit au lieu d'en sortir (ajusterTextes).
          · 2026-11-18 · L'ouverture de l'app sans barre : la pile du logo
          se construit (public/ouverture.svg, tools/logo.py), un halo
          bleu-rose dérive, le nom arrive lettre par lettre.
          · 2026-11-18 · Sous un titre, une seule information, en mots :
          plus de ligne d'icônes et de chiffres ni de points (Mes amis, défis,
          clubs, profil, classe, devoirs, mémoire d'une carte, espace prof,
          console du référent) ; le détail en tuiles nommées (ui/tuiles.js) ;
          « Signaler tom » sans texte dessous.
          · 2026-11-18 · Un seul chargeur, animé, partout (trois flashcards
          qu'on bat, dans la matière de l'offre ; e2e/chargeur.e2e.js). Sortis
          du démarrage : la création, la récitation, un club, un défi, les
          feuilles du cercle, le suivi d'une classe (src/classe-suivi.js),
          préchauffés au calme ; démarrage 127,3 → 112,2 Ko JS, 24,9 → 22,5
          CSS, plafonds abaissés à 120 et 24. Le site ne partage plus rien
          avec l'app (copiesDuSite) : accueil 52 → 46,7 Ko.
          · 2026-11-18 · La sauvegarde ne contourne plus l'offre : jamais plus
          de paquets que Mirandola gratuit n'en garde (la feuille le dit avant
          d'écrire), ni image en data:, ni faux devoir ; le lien recto/verso
          est parti (e2e/sauvegarde.e2e.js). La mémoire d'une carte en trois
          tuiles, une vraie carte pour régler la taille du texte, les
          fonctions + en or et celles d'Infini en bleu-rose, pour tous ;
          fermées, grisées sous leur pastille d'or ou d'Infini.
          · 2026-11-18 · La barre ne garde plus un mauvais onglet allumé après
          un geste abandonné ; « Créer un club » ne change plus de couleur ;
          les onglets n'empilent plus l'historique, et l'app de l'écran
          d'accueil d'un iPhone n'en garde qu'une entrée : plus d'animation
          de retour d'iOS en plein balayage (e2e/navigation.e2e.js).
          · 2026-11-18 · Revenir au doigt : sur un paquet, les réglages, un
          club, la création… un glissé vers la droite découvre l'onglet
          d'origine dessous et y revient (ui/balayage-geste.js). Les
          feuilles se tirent vers le bas d'où que parte le doigt, avec
          l'élan, sans être coupées (ui/menus-a.js) ; la croix du menu d'un
          paquet ne chevauche plus rien (e2e/navigation.e2e.js).
          · 2026-11-18 · Le balayage entre onglets refait (ui/balayage-geste.js,
          à part) : voisines prêtes d'avance, la page quittée recyclée, un
          geste pendant la course la rattrape — huit balayages rapides, huit
          changements ; plus aucune couche figée par-dessus l'écran ; .page
          sans calque permanent (les bandes vides des Réglages) ; un onglet
          s'ouvre net. « Mes amis » et « Classe » gardés sur l'appareil
          (core/memoire-ecrans.js) : plus de blocs gris. L'en-tête de
          l'accueil sur une ligne, l'engrenage au bout (e2e/navigation,
          cercle, animations).
          · 2026-11-17 · « J'ai un code » est universel (src/codes.js) :
          partie, paquet, @pseudo, établissement, professeur, classe ou club,
          tapé, lien ou message collé entier ; un lien partagé ouvert dans un
          navigateur mène à la page du code (code.html : le copier, où
          l'entrer) ; l'app ne rebondit plus (overscroll none) et se
          rafraîchit en tirant d'en haut (ui/tirer.js) ; un club a la même
          couleur sur tous les comptes ; un ami se partage par @pseudo
          (e2e/cercle.e2e.js, e2e/site.e2e.js).
          · 2026-11-16 · La séance ne tourne plus en rond : une carte
          en apprentissage revient à son heure, la plus proche d'abord ;
          la file vue, seules les ratées reviennent ; les sues attendent
          leur palier et le bilan propose « Revoir maintenant » ; « Rejouer »
          reprend les cartes de la séance (e2e/seance.e2e.js). L'en-tête de
          l'accueil ne se casse plus, l'anneau abrège (1,2k), le bas de
          « Nouveau défi » se voit chez un abonné, le QR du club ne saute
          plus.
          · La fiche se note au doigt sur quatre notes, à
          la Quizlet (ui/geste.js) : un peu à gauche Difficile, loin Encore,
          un peu à droite Correct, loin Facile ; le contour prend la couleur
          du bouton, le bouton s'allume, une bulle dit « Facile · dans
          19 j », le lâcher donne cette note (e2e/geste.e2e.js).
          · L'app native iPhone, iPad et Android
          (Capacitor 8), prête pour les magasins sans rien changer au web :
          le build de l'app dans un WebView, projets ios/ et android/,
          icônes, fiches et captures, liens universels et App Links, bouton
          retour, partage et téléchargement natifs, la vente par Apple et
          Google aux prix du magasin avec le renouvellement dit en toutes
          lettres (un achat Infini achetait Mirandola+ : corrigé), les deux
          apps compilées par la CI (natif.yml). Reste, à la main :
          docs/MAGASINS.md. Avant, le même jour · La barre du bas vivante, comme Instagram : à
          l'appui la pastille grossit, suit le doigt sur un ressort, s'étire
          et se pose sur l'onglet où l'on lâche (ui/barre.js) ; en changeant
          vite, elle finit toujours sous l'onglet ouvert, harcelée elle ne
          reste jamais coincée (Safari), et fluide : une seule barre qui ne
          quitte jamais la page, la pose sur le compositeur, 60 images/s
          mesurées. Et la matière
          des abonnés devient organique : Infini
          en lampe à lave dans le bleu-rose de la marque (taches aux bords
          fondus qui dérivent chacune à son rythme, un halo discret qui
          respire ; l'arc-en-ciel, trop flashy, est parti), Mirandola+ en or
          fondu ; plus aucun reflet ni filet blanc, ni dans l'app ni sur le
          site. Calée sur l'horloge (ui/lumiere.js) : elle ne saute plus
          d'un écran à l'autre ni en appuyant sur le même onglet. Rendue au
          passage : la courbe en pointillés de l'accueil, figée depuis la
          veille. Avant : 2026-11-15 · Plus de quota de cartes neuves : toute carte
          Nouvelle est proposée, puis seul le moteur la ramène (des cartes
          ajoutées attendaient douze jours derrière les neuves anciennes).
          La porte d'installation suit l'iPhone : ≡ à gauche de l'adresse
          dans Safari 26, Partager puis « Ouvrir dans Safari » dans l'app Google.
          Les abonnements inversés partout : Mirandola+ l'or vif, Infini
          l'arc-en-ciel profond, en relief et à reflet (app et site). Infini
          s'écoule et rayonne : sa lueur floue respire sous les boutons.
          Avant : 2026-11-14 · La grande vérification avant la vente. Le
          premier passage : un paquet neuf se propose en entier, 20 neuves
          par jour ensuite. Les devis : émis par l'éditeur, acceptés en
          ligne par le référent, la licence ouverte et la facture émise
          d'un geste (migration 20261114090000, PAS ENCORE APPLIQUÉE : elle
          attend ta confirmation ; prouvée 46/46 sur base vierge) ;
          docs/DOCUMENTS.md (circuit de vente, relances, modèles, RGPD). Un
          test à retardement de la purge corrigé. Le site : « l'alternative
          à Anki et Quizlet », les affiches et images de partage refaites
          (elles montraient l'ancien vocabulaire et un ancien prix). Le
          singe de nuit n'attend plus une cible partie (il échouait sans
          qu'aucune erreur n'ait eu lieu). Avant :
          2026-11-13 · L'IA choisit le modèle le moins cher qui fait
          la tâche : Claude Haiku 5.5 pour un texte, un PDF, une retouche ;
          Sonnet pour des photos, un examen, une copie, des cartes de
          mémoire ; une réponse vide ou refusée de Haiku repart sur Sonnet ;
          Infini garde Sonnet pour ses 150 (promis) ; conditions de vente
          2026-11-13 (fonction ai v20). Avant :
          2026-11-13 · Le professeur particulier à part de
          l'établissement : sa demande à lui (/professeur-particulier,
          migration 20261113171304, fonction prevenir v6), reçue en tête
          des Comptes de l'éditeur ; ni lui ni ses élèves ne lisent plus
          « Campus ». Et la fonction ai v19 enfin en ligne (l'examen blanc
          offert : le déploiement du 2026-11-08 n'avait pas pris). Avant :
          2026-11-08 · L'examen blanc offert : 1 en Mirandola gratuit,
          2 en Mirandola+, sans limite pour Infini (migration
          20261108134716), dans le menu de chaque paquet. Avant :
          2026-11-08 · L'essai de 7 jours pour Mirandola+ seul, mis en
          avant (site et app ; fonction paiement déployée) ; le bandeau du
          code : Infini en or, ce que donne le code dit clairement ; la
          phrase « Pour tout l'établissement… » retirée. Avant :
          2026-11-08 · Statistiques sans révision : plus de volet
          flouté ; le liseré du jeton dit l'offre de chacun (arc-en-ciel
          Mirandola+, or Infini, rien sinon), plus celle de qui regarde
          (migration 20261108133515 appliquée). Avant :
          2026-11-08 · L'IA rentable quel que soit l'usage : un plafond
          de coût par compte et par mois (la moitié du pire net :
          0,89 $ Mirandola+, 1,60 $ Infini), le pire coût de chaque
          génération réservé avant l'appel, Haiku aux trois quarts
          (migration 20261108111044, fonction ai redéployée,
          docs/RENTABILITE.md). Avant :
          2026-11-07 · « Modifier avec l'IA » : un paquet entier se
          retouche par une consigne (Mirandola+, Infini, Campus), une
          carte corrigée garde son état d'apprentissage ; Annuler.
          Avant :
          2026-11-07 · Les défis à son rythme se règlent : QCM, vrai
          ou faux, réponse écrite, 5 à 20 questions (migration
          20261107232536) ; un score envoyé ne disparaît plus de l'écran.
          Avant :
          2026-11-07 · L'éditeur offre Mirandola Infini (migration
          20261107231943, 11 tests SQL, parcours e2e) ; la licence d'un
          abonné Infini garde sa formule et son prix. Avant :
          2026-11-07 · Le site au téléphone : les tableaux en cartes,
          le comparatif dans la largeur, les rubans sur le bord des
          offres. Le code LANCEMENT en tête de chaque page, au-dessus
          des offres, et d'office dans l'écran Mirandola+ avec le prix
          qu'il donne. Avant :
          2026-11-07 · Les fonctions déployées : ai v17, paiement v9,
          stripe-webhook v9, magasins v8 (Infini, l'examen blanc, la
          barre de l'IA en entier). « Brancher Stripe » s'arrêtait sur
          « Stripe a refusé » : le compte Stripe, récent, refuse
          `coupon` pour un code promo (journal de la fonction) —
          `promotion[coupon]` d'abord, l'ancienne forme en repli
          (tools/paiement/essai.js 53/53, rouge sans la correction).
          Reste à rappuyer sur « Brancher Stripe ». Avant :
          2026-11-07 · L'IA de la création n'est plus une méthode :
          une barre « Demande à l'IA » sous Écrire, Coller, Fichier et
          Photo. Des photos (8) ou un PDF y attendent avec une consigne
          facultative, un texte collé aussi ; sans rien, elle crée ou
          retouche la liste, cartes écrites à la main comprises. Ce
          qu'elle rend va dans la liste, « Annuler » la remet. Fonction
          ai : consigne et contexte à leur place, 8 photos en un appel
          (tools/ia/essai.js 8/8, pas encore déployée : l'app se replie
          sur hint et une photo par appel) ; e2e/prompt.e2e.js 8/8.
          « Mes amis » relit aussi clubs et défis à l'ouverture, et la
          page Amis ses amis (e2e/cercle.e2e.js, rouge sans le
          correctif ; suite e2e 152/152). Avant :
          2026-11-07 · La fiabilité, demandé : « le max du debug
          possible ». Un rapporteur d'erreurs à nous, anonyme (M05.T1),
          la vigie et son alerte (M05.T6), l'onglet Santé de l'éditeur,
          un écran de secours si l'app ne s'ouvre pas en 15 s. Sept
          workflows : CI (plus gitleaks et npm audit), CodeQL, la base
          rejouée de zéro avec toute la suite SQL, la nuit (Safari, le
          singe, la mutation le dimanche), la sauvegarde chiffrée puis
          restaurée, la vigie toutes les 3 h, la revue de sécurité des
          pull requests ; actions épinglées, Dependabot. Tests par
          propriétés (fast-check : un vrai défaut d'empreinte trouvé),
          mutation 78,4 %. Accessibilité 0 violation grave (M09.T3).
          Safari : le flou des 33 cartes de l'Academy faisait gonfler la
          mémoire de WebKit sans fin — retiré. docs/FIABILITE.md.
          Premier passage : la base neuve rejoue toutes les migrations,
          trouve cinq tests SQL périmés (mis à jour, vérifiés sur la
          production) et un vrai défaut — le nom corrigé par le référent
          n'arrivait pas chez le professeur (20261107213201). Cliquet des
          types stricts : 289, jamais plus. La sauvegarde de bout en
          bout verte (575 cas SQL sur la base restaurée, après avoir
          rendu les droits que le vidage perdait) ; un ami accepté app
          ouverte paraît enfin dans « Mes amis » sans redémarrer.
Avant :   2026-11-07 · Le vocabulaire redevient classique partout
          (app, site, démo, textes du cadre, e-mails, manifeste) : paquet,
          cartes, réviser, Mes amis, Statistiques, Messages ; nouvelles
          adresses (/eleve/paquets, /statistiques, /messages, /amis), les
          anciennes se lisent encore (test/routes.test.js) ; noms internes
          inchangés. L'offre et l'IA se relisent sans redémarrer (un
          Mirandola+ offert laissait les onglets d'IA fermés « Ton
          établissement… » : e2e/mirandola-plus.e2e.js « sans redémarrer »,
          rouge sur l'ancien code). Infini a son identité, l'or sur la
          nuit, et la montée depuis Mirandola+ (e2e/examen.e2e.js) ; le
          site met Mirandola+ au milieu, plus haut, Infini à droite,
          Campus en bandeau dessous. Avant :
          2026-11-06 · Suite du débogage. M10.T3 cochée : les 156
          fonctions de la base relues, puis attaquées par un inconnu
          (2 028 appels, rien d'un autre ne revient). Le singe a fait le
          tour de la démo, trois rôles, téléphone et ordinateur : aucune
          erreur JavaScript. vite 8.3.6 et vitest 5.1 (deux failles
          élevées des outils de build fermées ; reste minimatch dans
          ESLint, sans surface). Le tuto du professeur s'arrêtait sur sa
          dernière étape dans les parcours : la borne du test, pas l'app.
          La CSP appliquée vérifiée en production. Avant :
          2026-11-06 · Mirandola Infini se montre : l'écran Mirandola+
          choisit le niveau puis la période (e2e/mirandola-plus.e2e.js),
          la licence et l'engagement disent son nom, « ∞ » et sa lumière
          chez un abonné ; le site a son bandeau sous les offres et ses
          deux offres en données structurées ; conditions de vente § 2 bis
          (CGV 2026-11-06). docs/ENTREPRISE.md : la forme d'entreprise,
          ses coûts, les démarches, sources datées. Avant :
          2026-11-06 · L'examen blanc de Mirandola Infini : l'IA compose
          un sujet depuis un livre (les pages qui résistent d'abord), la
          copie se tape ou se photographie (8 pages), l'IA corrige — rien
          sur ce qui est juste, la correction et un conseil sur le reste —,
          note sur 20, « Revoir N pages ». Table examens (migration
          20261106054530, supabase/tests/examens.sql 13/13), règles dans
          src/examen-blanc.js (test/examen-blanc.test.js 8/8), parcours
          e2e/examen.e2e.js ; fonction ai : ops examen et corriger (pas
          encore déployée). Avant :
          2026-11-06 · Mirandola Infini, ses premiers avantages : l'IA
          sans compter (150 sur le meilleur modèle puis Haiku, gros
          documents ; posée sur la réservation de l'IA de main, fonction
          ai pas encore redéployée) et l'objectif examen (src/examen.js :
          95 % visés à 30 jours, rien après le jour J ; test/examen.test.js
          9/9, e2e/examen.e2e.js). Avant, les prix : Mirandola+ 5,99 € /
          44,99 €, Infini 9,99 € / 79,99 €, essai de 7 jours, code
          LANCEMENT, Campus sur devis (paiement et stripe-webhook à
          déployer). Et, d'une autre session :
          2026-11-05 · Session de débogage, demandée : « que tout soit
          nickel, fais-toi attaquer ». Le partage d'un livre passe par un
          CODE (« J'ai un code », dans Nouveau livre et les Réglages ; le
          lien attend la connexion ou l'app installée) ; shared_deck ne
          rend plus que recto et verso. Cinq trous de la base fermés, chacun
          prouvé avant : amitié forcée, demande détournée, courrier d'un
          inconnu sous un faux nom, adresse e-mail et vrai nom d'un élève
          lisibles par une demande ou un pseudo deviné, code de partage sur
          le livre d'un autre. L'IA réservée avant l'appel (une rafale ne
          vide plus le budget du mois). Ce qu'on tape au mot de passe ne
          s'efface plus (l'instabilité des parcours de connexion). « J'ai
          un code » sorti du démarrage (123,6 Ko). M10.T5 cochée : CSP
          appliquée, 0 violation sur toute la suite.
Avant :   2026-11-06 · Le cadre légal, demandé : « le légal, en entier,
          parfait ». Le site ne dit plus que FSRS est « l'algorithme
          d'Anki », ni « le meilleur moteur au monde » (le banc public en
          classe d'autres devant FSRS-6), ni de prix barré ; le comparatif
          vérifié et daté. Cinq textes dans l'app : conditions
          d'utilisation (DSA, IA, mineurs), conditions de vente de
          Mirandola+ (nouvelles : prix, renouvellement, résiliation,
          rétractation et son modèle, garantie, médiation), confidentialité
          (chaque donnée, chaque prestataire), mentions LCEN, logiciels
          libres (fsrs, py-fsrs, Lucide, Feather, et les 28 bibliothèques
          Rust de fsrs.wasm dans public/licences.txt). Payer demande
          l'accord coché (L221-25), gardé chez Stripe. Sauvegarde revenue
          dans les Réglages. Reste : l'identité de l'entreprise (crochets),
          le rappel de renouvellement annuel. Aucune tâche cochée.
Avant :   2026-11-06 · La Mirandola Academy (/academie, docs/LANDING.md
          tour 9) : 33 tutos vidéo listés par rôle et par écran, en
          « Bientôt » tant que leur vidéo manque (src/site/academie.js,
          test/academie.test.js) ; « ∞ livres » pour Mirandola+, la ligne
          des codes renouvelés retirée. Puis moins de texte sur toutes les
          pages du site sauf l'accueil (les vignettes de l'Academy sans
          description, une ligne courte au lieu d'un paragraphe ailleurs).
          Puis l'en-tête refait : la marque ne se serre plus (elle
          chevauchait les liens), deux menus « Apprendre » et
          « Établissements » (Professeurs aussi sur ordinateur), le menu du
          téléphone en tuiles. Aucune tâche cochée.
Avant :   2026-11-05 · L'éditeur sur tous les comptes, demandé :
          « le compte god : supprimer les comptes, trier les comptes de
          toute l'app ». Console → Comptes : trier (récents, anciens,
          dernière connexion, dernière révision, révisions, livres, nom),
          filtrer (rôle, offre, actifs 30 j, jamais connectés, adresse à
          confirmer, suspendus), la fiche dit tout sauf le contenu ;
          confirmer une adresse, suspendre (1, 7, 30 j, sans fin) et
          rétablir, supprimer un compte ou une sélection (deux appuis ; un
          abonné Stripe qui court est refusé). Base : migration
          20261105122753 appliquée (admin_comptes, admin_supprimer_compte,
          admin_suspendre, admin_confirmer), supabase/tests/
          editeur_comptes.sql 22/22 à blanc avant ; src/comptes.js pur et
          testé ; e2e/editeur.e2e.js 6/6. Le même jour : les réglages
          d'Authentication posés par tools/supabase-auth.js (modèles,
          longueur 10, 100 e-mails/h ; SMTP Brevo déjà là), un code
          d'essai parti sans erreur — la confirmation d'adresse attend que
          l'éditeur l'ait vu arriver. Aucune tâche cochée.
Avant :   2026-11-04 · La sécurité du compte, demandée : « que tous
          les e-mails servent ». L'inscription ne s'ouvre qu'avec le code
          à 8 chiffres reçu (une adresse qui n'existe pas ne reçoit rien ;
          « gmial.com » se voit proposer « gmail.com ») ; mot de passe
          oublié et connexion par code ; la vérification en deux étapes
          (TOTP, une fois par connexion, rien n'est lu avant) ; « Sécurité
          du compte » dans les Réglages (adresse avec ses deux codes, mot
          de passe avec le code de réauthentification, 2FA) ; les
          gestionnaires de mots de passe (autocomplete, PasswordCredential,
          /.well-known/change-password) ; les modèles d'e-mail portent le
          code. Base : migration 20261105115806 appliquée le 2026-11-05
          (2FA tenue par la RLS sur 13 tables, adresse suivie, purge des
          comptes jamais confirmés chaque nuit) ; supabase/tests/
          securite_compte.sql 17/17 à blanc avant. Puis, demandé : la purge
          ne touche plus aucun compte d'avant le 2026-11-06 (migration
          purge_jamais_les_comptes_existants, 0 compte visable vérifié) ;
          sam@gmail.com devient samuel.francois.pro@gmail.com (profil
          suivi, 16 livres intacts). Les réglages d'Authentication : un
          script, tools/supabase-auth.js, qui attend SUPABASE_ACCESS_TOKEN
          dans une session neuve. Aucune tâche cochée.
Avant :   2026-11-04 · Les pages du site au niveau de l'accueil
          (docs/LANDING.md, tour 8) : une neuvième page, /moteur,
          FSRS-6 formule par formule (MathML, 21 paramètres, banc
          d'essai, quatre laboratoires, tout calculé par src/fsrs.js et
          recalculé par test/moteur.test.js) ; les sept autres refaites,
          le visuel d'abord (haut de page en deux colonnes, bande de
          nuit, tuiles dessinées, exemples), une feuille par page.
          Aucune tâche cochée.
Avant :   2026-11-02 (nuit) · Le référencement « à fond »
          (docs/SEO.md) : le site passe de une à huit pages, une par
          recherche, tirées d'une seule liste (src/site/pages.js) par un
          gabarit ; favicon, images de partage, llms.txt, IndexNow.
Avant :   2026-11-02 · Retours de l'utilisateur, ses captures à
          l'appui : Reprendre, l'accueil au téléphone, la porte
          d'installation, le PDF d'un livre, « Brancher Stripe », les
          e-mails (Brevo, docs/COURRIELS.md). Aucune tâche cochée.
Avant :   2026-10-29 (soir, quater) · « IA indisponible » pour tous :
          la fonction ai n'autorisait pas l'en-tête apikey que l'app
          envoie — le navigateur n'envoyait jamais la demande (OPTIONS 200,
          aucun POST). Corrigé et déployé (v12), avec des secours (Sonnet
          5.5 puis Haiku 5.5 quand Sonnet 5 est surchargé) et un message
          clair par panne (crédit épuisé, surcharge, réseau). Aucune tâche
          cochée.
Avant :   2026-10-29 (soir, ter) · Tout est mirandola.fr : l'ancien
          domaine (folioflashcard.online) et l'alias vercel.app de
          production renvoient tout vers mirandola.fr ; l'app installée
          là-bas reçoit un dernier service worker qui vide ses caches, se
          désinscrit et l'y mène. La confirmation par e-mail est coupée
          (décidé), Brevo plus tard. Aucune tâche cochée.
Avant :   2026-10-29 (nuit, bis) · Un code dès l'accueil : l'accueil
          continue sur place (il repartait au choix « pour moi / j'ai un
          code »). Chez un professeur particulier, l'élève attend sur son
          accueil, la professeure le voit arriver sans recharger ; validé,
          pseudo, visage, puis le tuto de la classe (Campus, sans
          Mirandola+) ; refusé, retour au choix. Un code tapé sur le site
          attend la connexion (une heure, d'un onglet à l'autre) : une
          classe ouvre l'accueil sur le nom et la classe, un club ou une
          partie après le tuto. Parcours e2e/premiers-pas-code.e2e.js.
          Aucune tâche cochée.
Avant :   2026-10-29 (nuit) · Le Prompt : l'onglet « Cours » de la
          création devient une conversation avec l'IA (un cours collé et
          une consigne, puis « ajoute… », « inverse… », « enlève… » ;
          chaque message est une génération) ; une pastille dit le reste
          du mois sur Fichier, Photo et Prompt (mon_ia) ; un élève Campus
          sans IA voit ces onglets grisés, et pourquoi. Fonction ai
          déployée (v11). La console du référent ne vide plus un champ
          en se redessinant. Parcours e2e/prompt.e2e.js, SQL 53/53.
          Aucune tâche cochée.
Avant :   2026-10-29 (soir) · L'inscription par e-mail « ne faisait rien » :
          le SMTP intégré de Supabase (2 e-mails/h, l'équipe seulement)
          refusait en 429 ou laissait les comptes sans confirmation, et
          l'app effaçait elle-même « Compte créé… » en redessinant l'écran.
          Le message reste, chaque refus dit son motif, « Renvoyer
          l'e-mail » ; SMTP à poser (docs/CONNEXION.md § 1). Apple écarté,
          Google en place.
Avant :   2026-10-29 · Premiers pas refaits au téléphone : le tuto
          n'a plus de saccades (voile en SVG posé image par image, trou
          qui épouse sa cible, se ferme d'un écran à l'autre au lieu de
          laisser un rectangle clair), plus de secousse à chaque appui,
          écrit lui-même la première page (« 1789 », « Prise de la
          Bastille ») sans ouvrir le clavier, finit sur Mes livres.
          L'accueil : visage composé trait par trait (14 traits, hijab,
          turban, locks, barbe, lunettes, appareil auditif… sans
          migration, les visages d'avant intacts), niveau puis année,
          matières de l'année cochées d'office et les siennes à la main ;
          plus aucun sous-titre, ni à la connexion. Budget de démarrage
          126 Ko (les visages). Aucune tâche cochée.
Avant :   2026-10-29 · Le professeur particulier en licence, de bout en
          bout : l'éditeur ouvre son compte (mot de passe provisoire,
          message tout écrit) et lui accorde places et IA (coût estimé en
          direct) ; mot de passe choisi à la première connexion ; l'élève
          crée son compte, entre le code à son accueil, passe en salle
          d'attente (une place réservée, Campus aussitôt) ; accepté, ou
          refusé (place rendue, un mot, retour en gratuit) ; places et
          commande chez le professeur. La carte élève est partie ; le
          référent ouvre les comptes de ses élèves d'un coup et prend une
          place ; Google/Apple prêts (docs/CONNEXION.md), le lien « mot de
          passe oublié » enfin ouvert. Migrations 20261029090000→094000
          appliquées, prof_particulier.sql 48/48 ; la fonction `ai`
          redéployée (le quota IA de la licence, ia_quota). Deux défauts
          trouvés par les parcours : le curseur d'ouverture de « J'ai un
          code » envoyait le nom dans le prénom (« léamartin »), et la
          connexion demandait la liste des fournisseurs avant que /essayer
          n'ouvre la démo ; /mentions/confidentialite (pied de la page
          d'accueil, consentement Google) ouvrait « undefined ». Aucune
          tâche cochée.
Avant :   2026-10-28 · Folio devient Mirandola (mirandola.fr) : le nom
          partout où il se lit, les clés internes gardées (CLAUDE.md, « Le
          nom ») ; référencement de la page d'accueil. Les prix : Mirandola+
          6,99 €/mois ou 49,99 €/an, l'IA 30 cours/mois (400 pour un prof),
          Campus dégressif (src/tarifs.js, calculateur). L'écran Mirandola+ :
          sa licence en détail, « Résilier », l'entrée de la barre latérale
          qui reste. La synchro entre appareils sans recharger, des onglets
          préchargés.
```

Légende : `[ ]` à faire · `[~]` en cours · `[x]` fait et prouvé.
Une tâche n'est cochée que si sa **preuve** tourne au vert. Pas d'exception.

---

# P0 · Stabilité et lancement B2C

But de phase : **zéro perte de données démontrée**, zéro erreur console sur les
parcours principaux, et une app vendable à un particulier.
Sortie de phase : les 13 missions P0 à 100 %.

## M01 · Noyau testable [P0] 5/5 ✅
But : toutes les règles métier dans du code pur, testé, sans DOM ni réseau.
- [x] M01.T1 · extraire le moteur FSRS dans `src/core/` — cible: 0 accès DOM/réseau — preuve: `grep -cE 'document|fetch|localStorage' src/fsrs.js` = 0
- [x] M01.T2 · tests du moteur — cible: ≥ 14 tests, ordre des 4 boutons garanti — preuve: `npm test`
- [x] M01.T3 · extraire la file de révision (sélection, mélange, quotas) — cible: fonction pure, 20 tests — preuve: `npm test -- file` → 27/27 (`grep -cE 'document|fetch|localStorage' src/file.js` = 0)
- [x] M01.T4 · extraire le parseur de cartes (collage, Quizlet, CSV) — cible: 25 cas, 0 crash sur entrée malformée — preuve: `npm test -- parseur` → 54/54 (dont 25 cas malformés dédiés) ; `grep -cE 'document|fetch|localStorage' src/parseur.js` = 0 ; vérifié aussi dans le navigateur (Playwright)
- [x] M01.T5 · couverture du noyau — cible: ≥ 90 % lignes sur `src/core/` — preuve: `npx vitest run --coverage` → 100 % lignes (327/327) sur fsrs.js/fusion.js/file.js/parseur.js

## M02 · Écritures qui ne se perdent jamais [P0] 4/4 ✅
- [x] M02.T1 · file d'attente durable pour révisions et séances — preuve: `grep -c enqueue src/app.js` ≥ 3
- [x] M02.T2 · idempotence (client_id + merge-duplicates) — preuve: migration `20260917200000`
- [x] M02.T3 · `rating` nullable (mode simple n'écrivait rien depuis le J1) — preuve: advisor + insert test
- [x] M02.T4 · triage des erreurs 4xx/5xx dans la file — cible: une ligne refusée ne bloque pas les suivantes — preuve: revue `flushOutbox`

## M03 · Synchronisation par carte [P0] 5/7 ⬅ EN COURS
But : deux appareils travaillent sur le même paquet sans conflit ni perte.
Cible globale : **0 perte et 0 conflit visible sur 10 000 opérations concurrentes simulées.**
- [x] M03.T1 · table `cards` (une ligne par carte) + `usn` par objet — preuve: migrations `20260917220000`/`20260917221000`/`20260917221500` + `list_tables` (`public.cards`, `public.sync_counters`, `decks.usn`) ; test en transaction annulée : deux insertions puis une modification sur le même compte donnent usn = 1, 2, 3
- [x] M03.T2 · `revlog` ajoutable, l'état de carte s'en recalcule — cible: recalcul de 10 000 révisions < 500 ms — preuve: `npm test -- revlog` → 8/8, recalcul en 6 ms ; rejeu (`fsrsReplayCard`/`fsrsReplayAll`) extrait d'`app.js` vers `src/fsrs.js`, pur (`grep -cE 'document|fetch|localStorage' src/fsrs.js` = 0) ; suite complète `npm test` → 22/22
- [x] M03.T3 · double écriture (ancien champ JSONB + nouvelles tables) — cible: 100 % des écritures dans les deux, 7 jours — preuve: `select * from card_sync_audit order by checked_at` (relu le 2026-10-16) → **0 écart chaque jour du 2026-10-07 au 2026-10-16** (10 relevés consécutifs), cartes 2099 → 3303 au fil de la fenêtre, JSONB et `cards` toujours égaux. La fenêtre prévue à l'origine (2026-09-18 → 2026-09-25) a **échoué** et reste au dossier : 48, 251, 386, 80, 81, 24, 24, 24 écarts (le 2026-09-20, 1103 cartes dans le JSONB contre 975 dans `cards`), puis 23–24 jusqu'au 2026-09-30, 1–2 jusqu'au 2026-10-06. Aucun commit entre le 2026-09-20 et cette relecture : les écarts se sont résorbés sans correctif, paquet par paquet (`sync_deck_cards` réécrit le paquet entier, donc un paquet repoussé par un client à jour se répare). Cause probable, **non prouvée** (journaux de l'époque hors rétention) : des appareils encore sur l'app d'avant le 2026-09-18 (onglet PWA jamais rechargé), qui n'écrivaient que le JSONB — la double écriture est appelée par le client (`flush()`), aucun déclencheur serveur ne la garantit. Fenêtre 2026-10-07 → 2026-10-16 retenue sur décision explicite de l'utilisateur le 2026-10-16. Mécanisme : migrations `20260918090000` (`sync_deck_cards`) et `20260918100000` (audit `pg_cron` quotidien, 4 h 03, `supabase/REGLAGES.md`).
- [x] M03.T4 · fusion à trois versions (base commune, locale, distante) — cible: 0 boîte de dialogue de conflit sur le jeu de tests — preuve: `npm test -- fusion` → 18/18 (dont 200 scénarios synthétiques, 0 exception, résultat déterministe) ; `src/fusion.js`, pur (`grep -cE 'document|fetch|localStorage'` = 0) ; suite complète `npm test` → 40/40 — **Branchée dans l'app le 2026-10-16 seulement** : jusque-là `src/fusion.js` n'était appelé nulle part, l'app ouvrait toujours la boîte « Modifié sur un autre appareil », et `pull()` redonnait au paquet en attente le `rev` du serveur sans comparer, ce qui écrasait en silence le travail de l'autre appareil à la réouverture. Voir M07.T4.
- [x] M03.T5 · simulateur de concurrence (2 appareils, hors ligne, reconnexion) — cible: 10 000 opérations, 0 divergence — preuve: `npm test -- concurrence` → 1/1 ; sur la même graine, 2381 reconnexions désordonnées, 340 conflits tranchés sans dialogue, 20 points de calme sans écart entre A, B et le serveur, point fixe atteint à la fin (une reconnexion de plus ne change plus rien) ; suite complète `npm test` → 41/41 ; `test/concurrence.test.js`, appuyé uniquement sur `mergeDeck` (`src/fusion.js`, M03.T4), aucune règle métier réécrite
- [x] M03.T6 · bascule des lectures sur les nouvelles tables — cible: temps de `pull()` < 800 ms pour 5 000 cartes — preuve: mesure journalisée — `pull()` lit désormais `cards` (M03.T1) par un `select` aliasé (`f:front`, `S:stability`...) qui rend au client les mêmes clés courtes qu'avant, sans conversion ; `decks` ne demande plus sa colonne `cards` (le JSONB reste écrit, M03.T3, en observation jusqu'au 2026-09-25, mais n'est plus lu ici). En vérifiant, trouvé un vrai bug avant toute mesure : PostgREST plafonne toute lecture à `db-max-rows` (1000 sur ce projet) et tronque au-delà **sans erreur** — un compte à plus de 1000 cartes aurait silencieusement perdu les suivantes. Corrigé par pagination (`apiPage`/`apiAll`, `src/app.js`) : première page avec `Range`+`Prefer: count=exact`, total lu dans `Content-Range`, pages suivantes en parallèle. Mesure : 5 000 cartes de test injectées sur `eleve@folio.app` (paquet temporaire, JSONB et `cards` mirroirs pour ne pas fausser l'audit M03.T3), 8 appels réels à `/rest/v1` (authentification comprise, comme fait l'app) : 468–597 ms, moyenne hors 1re connexion 483 ms — sous la cible de 800 ms. Nettoyage vérifié après coup : `decks` 32→32, `cards` 974→974. `npm run check` propre (41/41 tests, build ok) ; `get_advisors` (sécurité + performance) sans nouveau signalement.
- [ ] M03.T7 · retrait du champ `cards` JSONB — preuve: migration + `npm test` — débloqué le 2026-10-16 (M03.T3 coché) ; avant de couper, vérifier qu'aucun client d'avant le 2026-09-18 n'écrit encore que le JSONB (voir M03.T3)

## M04 · Intégrité de la bibliothèque [P0] 6/6 ✅
- [x] M04.T1 · invariants de carte (S>0, 1≤D≤10, échéance future, état cohérent) — cible: 12 invariants — preuve: `npm test -- invariants` → 29/29. **Corrigé le 2026-10-16** (en préparant M04.T3, sur les données réelles) : deux règles supposaient la sémantique d'Anki (`n` = tous les passages) alors que le moteur compte les réussites (`grade()`, `fsrsReplayCard()`) — « n = 0 ⇒ aucune mémoire » devient `memory-complete` (S et D ensemble, lr ⇒ mémoire), « rechutes ≤ révisions » est retiré. Sans ça, « Vérifier ma bibliothèque » aurait « réparé » 175 cartes saines (n relevé → flou décalé, rechutes écrasées). Deux tests ajoutés qui passent des cartes produites par le rejeu du moteur.
- [x] M04.T2 · écran « Vérifier ma bibliothèque » qui détecte et répare — cible: répare 8 familles d'anomalies — preuve: `npm test -- reparation` → 26/26 (après la correction de M04.T1 du même jour), dont une base corrompue fabriquée portant les 8 familles à la fois (`scanLibrary` les détecte toutes, `repairLibrary` n'en laisse aucune, la carte sans contenu disparaît, la carte saine reste intacte au bit près). `src/reparation.js` pur (12 invariants de M04.T1 → 8 familles), branché dans Réglages → « Vérifier ma bibliothèque » (`verifScan`/`verifRepair`, `src/core/reglages-corbeille.js`, écriture par `saveDeck` donc par la file hors ligne, annulable par `pushUndo`). Vérifié au navigateur (390 px, réseau Supabase coupé pour ne rien envoyer) : 9 cartes corrompues injectées → 8 cartes à corriger sur 7 familles (la 8ᵉ, fiche révisée sans mémoire, est déjà migrée par `fsrsSeed()` au chargement), « Réparer » → « Aucune anomalie trouvée », 1 carte retirée, 0 débordement horizontal. `npm run check` vert (186/186), `npm run typecheck` propre.
- [x] M04.T3 · contrainte en base sur l'état de carte (CHECK) — cible: 0 ligne invalide acceptable — preuve: migration `20261016120000_contrainte_etat_de_carte` (7 contraintes `cards_*` : état ∈ {1,2,3}, palier cohérent avec l'état, S/D/F dans les bornes du moteur — NaN compris —, S et D ensemble et lr ⇒ mémoire, compteurs ≥ 0), validée sur les 3 303 lignes existantes ; transaction annulée volontairement : **11 insertions invalides sur 11 refusées** (`check_violation`), une carte saine ratée d'emblée (n = 0, l > n) acceptée, 0 ligne de test restante. Synchro réelle vérifiée depuis l'app (compte `eleve@folio.app`, `grade()` puis `flush()`) : `sync_deck_cards` → 204, `dirty` vide, paquet de test supprimé ensuite. Exprès hors CHECK (expliqué dans la migration) : recto/verso vides et échéance < dernière révision (1 et 17 lignes réelles héritées) et « révisée ⇒ mémoire » (fiches d'avant FSRS) — une seule carte refusée bloquerait la synchro de tout le paquet ; ces cas se réparent par M04.T2. `get_advisors` : rien de nouveau sur `cards`.
- [x] M04.T4 · déduplication des cartes (même recto/verso) — cible: 0 doublon après passage — preuve: `npm test -- doublons` → 10/10, dont une bibliothèque fabriquée (3 paquets, 600 cartes, >100 doublons sous des graphies variées) qui ressort à **0 doublon**, exactement une carte par contenu distinct, et un second passage qui ne change plus rien. `src/doublons.js` pur : doublon = même recto ET même verso (`norm`, sorti dans `src/normaliser.js`) dans un même paquet — ni entre paquets, ni sur le recto seul (deux sens d'un mot) ; on garde la plus avancée (n, puis lr, puis mémoire), rechutes additionnées. Branché sur « Vérifier ma bibliothèque » (ligne « doublons », même bouton Réparer, annulable). Vérifié au navigateur (390 px) : 2 doublons détectés → « Réparer » → 0, carte gardée n=3 avec l=2 reprise du doublon, les deux sens de « bank » intacts ; le paquet de test, poussé par un rechargement, a traversé `sync_deck_cards` et les contraintes de M04.T3 (4 cartes en base), puis mis à la corbeille. `npm run check` vert (199/199).
- [x] M04.T5 · corbeille et purge vérifiées de bout en bout — cible: 30 j exactement, tâche pg_cron active — preuve: `select * from cron.job` → `purge-corbeille-quotidienne` (`17 3 * * *`, active) et `purge-signalements-mensuelle` (`32 3 1 * *`, active). **Trouvé en vérifiant : la migration `20260917090000_purge_corbeille_programmee` n'avait jamais été appliquée en production** (absente de `list_migrations`, pas de `purge_corbeille()`, 4 livres en corbeille depuis plus de 30 jours) — appliquée le 2026-10-16 à l'identique du fichier, `mod_act` comparé avant (seul ajout : `closed_at`). 30 jours exactement, en transaction annulée : livre supprimé il y a 30 j + 1 min → purgé avec ses cartes (cascade `cards`), 30 j − 1 min → gardé, livre hors corbeille → intact ; client aligné (`KEEP = 30`, `trashPull`). Première purge réelle : nuit du 2026-10-16 au 17 (relire `cron.job_run_details`, requête dans `supabase/REGLAGES.md`).
- [x] M04.T6 · export/import intégral de la bibliothèque — cible: export puis import = état identique au bit près — preuve: `npm test -- export` → 13/13 : bibliothèque de 600 cartes (états produits par le rejeu du moteur, flottants pleine précision, paliers, suspendues, réglages de paquet) exportée puis importée dans une bibliothèque vide → `JSON.stringify` identique ; par-dessus une bibliothèque modifiée → chaque paquet revient à l'état du fichier (son `rev` local gardé) ; réexporter redonne le même fichier ; fichier d'un autre compte → nouveaux identifiants de paquet, contenu identique ; 6 fichiers invalides refusés avec un message lisible. `src/sauvegarde.js` pur. Feuille « Sauvegarde » : « Exporter toute ma bibliothèque » (fichier .json) et « Restaurer depuis un fichier » (annulable) — l'ancien lien `#i=`, qui perdait toute la progression, reste pour partager. Vérifié au navigateur (390 px, réseau coupé) : téléchargement réel → bibliothèque abîmée (nom, carte retirée, S=999) → restauration par le sélecteur de fichier → réexport **identique au fichier, octet pour octet**. `npm run check` vert (212/212). Hors périmètre, exprès : le journal `reviews` (export de toutes les données du compte = M11.T3).

## M05 · Observabilité [P0] 2/6
But : ne plus jamais deviner pourquoi ça plante.
- [x] M05.T1 · Sentry branché (erreurs + rejets de promesse) — cible: 100 % des erreurs remontées, 0 donnée perso — preuve: erreur test visible dans Sentry — **fait le 2026-11-07, sans Sentry** (un tiers de plus à qui confier des données d'élèves mineurs, et un script de plus au démarrage) : un rapporteur à nous, `src/core/rapport-erreurs.js`, évalué avant tout autre module (exceptions, promesses rejetées, violations de CSP, ouverture bloquée, temps jusqu'au premier écran), anonyme et nettoyé deux fois (`src/erreurs.js`, puis `texte_propre` en base), rangé hors ligne ; table `erreurs_client` (migration `20261107143227`, `supabase/tests/erreurs_client.sql` 13/13 sur la production), onglet Santé de la console de l'éditeur. Preuves : `e2e/demarrage.e2e.js` (une erreur levée au chargement arrive, sans en-tête d'autorisation de compte), la chaîne réelle (un rapport posté à l'API de production avec la seule clé anon → 204, rangé nettoyé ; la table illisible sans droits → 401), `test/erreurs.test.js`, `test/proprietes.test.js` (aucune adresse, aucun identifiant, aucun long nombre ne passe, sur 1 000 tirages)
- [x] M05.T2 · supprimer les `catch {}` muets — cible: 0 bloc vide sans commentaire (41 aujourd'hui) — preuve: `npx eslint .` → sortie 0, aucune ligne, avec `no-empty: ['error', { allowEmptyCatch: false }]` (le gros du travail fait par M06.T6 : les 41 justifiés un par un ou supprimés) ; balayage complémentaire de la forme que `no-empty` ne voit pas, `.catch(() => {})` sur une promesse : 7 trouvés le 2026-10-16, tous traités — 5 partages (`partager()`, menus-c.js : fermer la feuille de partage rejette la promesse, ce n'est pas une erreur, dit une fois), la lecture audio refusée (commentée), et l'échec d'enregistrement du service worker, qui privait l'app du hors-ligne sans un mot, désormais journalisé (`console.warn`, onboarding.js). Fonction Edge `ai` relue : chaque `catch` rend une réponse ou journalise. `npm run check` vert (212/212).
- [x] M05.T3 · journal des erreurs serveur consultable — cible: requête MCP `query_logs` documentée dans CLAUDE.md — preuve: les deux requêtes de CLAUDE.md (« Déboguer un bug », étape 2) rendent des lignes le 2026-10-16 — erreurs HTTP par route : 1 ligne (`GET /rest/v1/decks` → 401, la session périmée d'un navigateur de test) ; erreurs Postgres par SQLSTATE : 4 lignes (les transactions de test volontairement annulées de M04.T3/T5, `P0001`, et deux fautes de frappe de requêtes manuelles, `42804`/`42P01`). Sources du journal relevées (`edge_logs`, `postgres_logs`, `postgrest_logs`, `auth_logs`, `auth_audit_logs`). Aucune donnée personnelle sélectionnée (ni IP, ni ville, ni navigateur, ni identifiant de compte), règle écrite à côté des requêtes.
- [ ] M05.T4 · mesure du démarrage (temps jusqu'à l'écran utile) — cible: p75 < 2 s en 4G simulée — preuve: Lighthouse — **bloqué le 2026-10-16, deux choses à trancher** : (1) **décision produit** — l'écran d'ouverture tient au moins 3 s exprès (`BOOTMS = 3000`, `src/ui/import-cartes.js`) + 0,52 s de fondu : mesuré en 4G lente simulée (1,6 Mbit/s, 150 ms, CPU ×4, 5 passages, GitHub Pages), écran utile à **3 521–3 523 ms** à chaque fois, alors que l'app est prête derrière en ~60 ms ; la cible < 2 s est impossible tant que ce plancher existe (idem M08.T8 < 1,5 s). (2) **Lighthouse ne mesure rien** : `NO_FCP` sur Folio (5/5, local comme Pages) alors qu'il marche sur un site témoin ; Chrome n'émet jamais d'entrée `first-contentful-paint` pour cette page. Piste vue mais pas prouvée : retirer `<i class="statusmask">` de la tête du `<body>` fait apparaître le FCP sous Playwright via `page.route`, pas sur le build servi normalement — non livré. En chemin, corrigé et prouvé : la première visite chargeait l'app deux fois (rechargement sur `controllerchange` à l'installation du service worker), voir le commit du 2026-10-16.
- [ ] M05.T5 · sonde externe + page d'état publique — cible: contrôle toutes les 5 min — preuve: URL publique
- [x] M05.T6 · alerte si le taux d'erreur dépasse 1 % sur 1 h — preuve: alerte déclenchée en test — **fait le 2026-11-07** : `vigie()` (base, sans aucun texte d'erreur : le dépôt est public) dit `alerte` et ses `raisons` — plus de 1 % d'erreurs sur l'heure dès 20 ouvertures, plus de 1 % sur 24 h dès 10 erreurs, deux ouvertures bloquées, une erreur nouvelle ; déclenchée dans `supabase/tests/erreurs_client.sql` (cas 9). Le ticket « vigie » de GitHub part de `.github/workflows/vigie.yml` toutes les 3 h (`tools/vigie/verifier.sh`) dès que le secret `SUPABASE_DB_URL` est posé (docs/FIABILITE.md)

## M06 · Qualité du code [P0] 8/8
- [x] M06.T1 · build Vite + variables d'environnement — preuve: `npm run build`
- [x] M06.T2 · ESLint au dépôt + CI — preuve: `.github/workflows/ci.yml`
- [x] M06.T3 · découpe `src/app.js` en modules — cible: **aucun fichier > 800 lignes** (9 795 au départ) — preuve: `awk 'END{print FILENAME, NR}'` sur chaque fichier → le plus gros, `classement.js`, fait 716 lignes.
      Fait en deux étapes. 1) Les 109 variables d'état (`let` au niveau module
      — `db`, `view`, `study`, `animate`...) qui rendaient tout le fichier
      solidaire sorties vers `src/data/etat.js` (liaisons vives + un
      « setter » par variable ; front-loadé sur M06.T4). 2) `app.js`
      (9 539 lignes) découpé selon ses anciennes sections en 18 modules
      (`coeur-sync.js`, `bibliotheque.js`, `revision.js`... voir CLAUDE.md) +
      2 fichiers de constantes sans dépendance (`icones.js`, `racine.js`) ;
      `app.js` n'est plus qu'un point d'entrée de 26 lignes qui importe les
      18. `paintMenu` (952 lignes à elle seule, plus que la cible d'un
      fichier entier) décomposée d'abord en 46 fonctions (une par branche
      `menu === 'x'`, chacune se refermait déjà sur un `return` — vérifié par
      AST avant de toucher au fichier, 44 branches sur 44).
      Les deux étapes, comme M01.T3-T5, faites par codemod AST (espree +
      eslint-scope + estraverse, déjà en dépendance transitive d'ESLint —
      aucune dépendance ajoutée) et jamais par regex : le risque réel était
      qu'une variable locale de même nom (un paramètre `team` ou `me` dans un
      callback) masque une variable de module — une réécriture texte l'aurait
      corrompue en silence, l'analyse de portée l'exclut par construction.
      Un nom de setter entrait en collision avec une fonction réelle déjà
      existante (`setOnline`, qui met aussi à jour la pastille hors-ligne) —
      elle a gardé son vrai nom, la variable brute a un setter à part
      (`setOnlineState`) appelé uniquement par `setOnline`.
      La découpe en 18 fichiers a un vrai risque que l'étape 1 n'avait pas :
      des cycles d'import (deux écrans qui s'appellent l'un l'autre — 40+
      paires trouvées, inévitable vu le couplage réel de l'app). Deux bugs
      trouvés au premier chargement navigateur (pas au build, ni au lint) :
      `Cannot access 'I'/'$' before initialization` — une constante sans
      dépendance (icônes, racine DOM) utilisée au niveau module par un
      fichier qui n'avait pas fini de se lier. Corrigé en sortant `I`/`svg`/
      `SWIPE` et `$` dans deux fichiers dédiés, sans aucun import — un
      utilitaire sans dépendance ne doit jamais rester dans un module qui a
      lui-même des imports, sous peine de cycle. Un troisième bug de la même
      famille (`LEGAL` inaccessible) a montré la vraie cause : `boot()`
      s'appelait au fil de l'évaluation des modules ; différé d'un
      micro-tick (`queueMicrotask(boot)`, dans `onboarding.js`), le graphe
      entier a fini de se lier avant qu'il tourne, quel que soit l'ordre des
      cycles.
      Preuve : `npx eslint src/` → 0 nouvelle erreur `no-undef` (seule reste
      `profCartesDeDevoir`, dette déjà connue) — le filet qui aurait attrapé
      un site d'écriture ou un import manqué ; `npm test` → 134/134 ;
      `npm run build` → ok (30 modules, une seule erreur d'export/import
      manquant aurait fait planter le build, pas juste un avertissement) ;
      vérifié en plus dans un vrai navigateur (Playwright, 390 px, compte
      `eleve@folio.app`) après chaque correction : connexion, classe,
      bibliothèque, création d'un livre, collage d'une carte, révision
      complète (retourner, noter « Correct », l'échéance FSRS s'affiche
      juste), menu « Réglages du livre », et spécifiquement la page
      « Conditions d'utilisation » (`LEGAL`, le dernier bug) — 0 nouvelle
      erreur console sur tout le parcours.
- [x] M06.T4 · séparation core / data / ui — cible: `src/ui/` n'appelle jamais `api()` directement — preuve: `grep -rc "api(" src/ui/*.js` → 0 sur les 17 fichiers ; `npm run check` vert (134/134, build ok, lint identique à avant : 41/1) ; parcours Playwright (390 px, 3 comptes) sans nouvelle erreur console. Détail sur la ligne ÉTAT.
- [x] M06.T5 · 0 variable globale mutable partagée hors `src/data/etat.js` — preuve: revue + lint — `grep -rn "^export let \|^let \|^var \|^export var " src/*.js src/core/*.js src/ui/*.js` → tout dans `src/data/etat.js`, rien ailleurs ; une seule vraie exception trouvée, `mediaCache` (un `Map` exporté depuis `src/ui/carte-media.js`, importé et muté par `resetSession()` dans `src/ui/onboarding.js`) — déplacée dans `etat.js` avec son setter (`setMediaCache`), même schéma que les 109 autres. `npm run check` vert ; vérifié au navigateur : une déconnexion (qui vide `mediaCache` via `resetSession`) ne plante pas.
- [x] M06.T6 · ESLint strict (complexité ≤ 15, profondeur ≤ 4) — cible: 0 erreur, 0 avertissement — preuve: `npm run lint` → 0 problème (`eslint .` sort en code 0). Détail sur la ligne ÉTAT.
- [x] M06.T7 · réparer « Redonner un devoir » (`profCartesDeDevoir`) — cible: CI verte — preuve: `npx eslint src/` → 0 erreur (était 1) ; `npm run check` vert ; test bout-en-bout Playwright (compte prof@folio.app, devoir « Anglais · Révisions — 1 ») — 17 cartes préremplies, 1 classe cochée, 0 erreur console. La fonction manquante lisait la mauvaise source (`prof_cartes`, des statistiques d'erreur recto/verso, pas le contenu) ; corrigé pour lire `assignments.cards` via une nouvelle RPC `prof_assignment_cards` (migration `20260920140000`) plutôt qu'un SELECT PostgREST direct — RLS (`asg_read`) n'autorise que l'élève inscrit ou le propriétaire de la classe, pas le professeur de matière qui l'enseigne sans la posséder ; un SELECT direct aurait filtré la ligne en silence pour ce cas, exactement celui du compte de test.
- [x] M06.T8 · TypeScript en vérification douce (`checkJs` + JSDoc) sur `src/core/` — cible: 0 erreur `tsc --noEmit` — preuve: `npm run typecheck` → rien affiché ; `npm run check` vert. Détail sur la ligne ÉTAT.

## M07 · Tests bout-en-bout [P0] 7/7 ✅
- [x] M07.T1 · Playwright installé, 1 parcours témoin — preuve: `npx playwright test` → 1 passed (4,0 s) : `e2e/temoin.e2e.js` ouvre le build de production servi par `vite preview` sur un téléphone 390 px, attend l'écran de connexion (bouton, e-mail, mot de passe), le retrait de l'écran d'ouverture, 0 erreur JavaScript non rattrapée, 0 débordement horizontal. `@playwright/test` 1.64 en dépendance de développement seulement (rien au démarrage de l'app) ; fichiers `*.e2e.js` pour ne pas être ramassés par vitest (212 tests inchangés) ; ESLint couvre `e2e/`.
- [x] M07.T2 · parcours élève B2C: inscription → créer un livre → réviser 10 cartes → statistiques justes — cible: assertions sur les chiffres affichés — preuve: `npx playwright test eleve-b2c` → vert, 3/3 avec `--repeat-each=3`. Inscription par l'écran, livre de 10 pages écrit page par page, séance de 10 (7 « Facile », 3 « Encore », puis les 3 revues) ; chiffres affichés vérifiés : fin de séance 70 %, 7 / 10, 3 erreurs, 3 à revoir ; livre « Relue 10 » ; compteur du jour 13 ; journal de lecture 13 pages lues, **77 % de réussite** (10/13), 1 jour d'affilée, 0 sue sur 10, 3 pages les plus ratées ; et côté serveur 13 révisions dont 3 fausses, 10 lignes `cards` en révision, 1 séance à 0,7. Contre un **faux Supabase en mémoire** (`e2e/faux-supabase.js`) : aucun compte créé dans la vraie base, faute de préproduction (M13.T4).
- [x] M07.T3 · parcours hors ligne: réviser sans réseau → reconnexion → 0 révision perdue — cible: 50 révisions, 50 retrouvées — preuve: `npx playwright test hors-ligne` → vert (1,4 min). 50 cartes dues révisées réseau coupé (`context.setOffline` + faux serveur coupé : `page.route` passe avant la coupure de Playwright, il faut couper les deux), 0 révision arrivée ; **app fermée et rouverte toujours hors ligne** (servie par le service worker), 0 arrivée, la file survit ; réseau revenu → **50 révisions retrouvées**, 50 `client_id` distincts (aucun doublon), 50 cartes différentes, et les 50 cartes repoussées à plus tard côté serveur.
- [x] M07.T4 · parcours deux appareils: édition croisée → 0 perte — preuve: `npx playwright test deux-appareils` → 2/2 (et 3/3 en `--repeat-each=3` sur le premier). Deux contextes de navigateur (deux stockages), un même compte sur le faux Supabase. (1) Les deux hors ligne, A corrige un recto, B un verso du même livre, A revient puis B → les deux corrections en base, **aucune boîte de choix**, et chaque appareil rouvert les voit. (2) B corrige hors ligne et ferme l'app, A corrige et envoie, B rouvre avec le réseau → les deux corrections en base. **Les deux scénarios échouent sur l'ancien code** (vérifié en remettant l'ancien `coeur-sync.js`) : (2) écrasait la correction de A sans un mot. Pour y arriver, trois vrais défauts corrigés : la fusion de M03.T4 n'était branchée nulle part ; `pull()` donnait le `rev` du serveur au paquet en attente sans comparer (écrasement silencieux) ; une page modifiée n'était enregistrée qu'après 700 ms de silence et ne se savait pas « à envoyer » avant — fermer l'app ou passer en arrière-plan dans ce délai perdait la correction.
- [x] M07.T5 · parcours quiz, association, QCM, vrai/faux — cible: 4 modes, score attendu exact — preuve: `npx playwright test quiz` → 4/4 (17 s), chaque mode joué avec des erreurs voulues et le score de fin vérifié à l'écran : **récitation** 4 justes (casse et espaces tolérés) + 2 fausses → 67 %, 4 / 6, 2 erreurs ; **QCM** une mauvaise case → 83 %, 5 / 6, 1 erreur (les cartes neuves reviennent sur leurs paliers FSRS jusqu'à la fin) ; **association** une paire ratée → 67 %, 4 / 6, 2 erreurs (la paire ratée coûte ses deux pages, comme le dit le code) ; **vrai/faux** (cartes de type `tf`) une affirmation mal jugée → 75 %, 3 / 4, 1 erreur. Livres semés dans le faux Supabase (`semerLivre`).
- [x] M07.T6 · captures de référence mobile (390 px) et bureau (1440 px) — cible: 12 écrans, 0 débordement horizontal — preuve: `npx playwright test captures` → 2/2, stable sur 3 passages : 12 écrans (connexion, inscription, bibliothèque vide puis remplie, nouveau livre, livre, révision recto et verso, QCM, association, réglages, cercle des lecteurs) × 2 largeurs = **24 captures de référence** (`e2e/captures.e2e.js-snapshots/`), **0 débordement** à 390 comme à 1440 px. Horloge figée et hasard tiré d'une graine pour des images identiques d'un passage à l'autre ; tolérance de couleur resserrée (0,03) après avoir vu qu'à 0,2 par défaut une vraie régression passait (vérifié : l'ancien CSS est désormais détecté). Comparaison d'images en local seulement (polices Linux ≠ Mac en CI), le contrôle de débordement tourne partout. En chemin, corrigé : sur ordinateur, l'écran du livre plaçait mal son panneau gauche (règle visant un `.duo` disparu) — les quatre boutons de mode s'étiraient sur toute la hauteur de la liste.
- [x] M07.T7 · les tests tournent en CI — cible: < 5 min — preuve: job `e2e` de `.github/workflows/ci.yml`, run 38956836012 → succès en **2 min 18 s** (19:42:04 → 19:44:22, installation de Chromium comprise), à côté du job `check` (20 s). Contre le faux Supabase : aucun secret ni écriture en base ; captures comparées en local seulement, débordement contrôlé en CI ; rapport HTML joint en cas d'échec.

## M08 · PWA, performance, mobile [P0] 2/8
- [x] M08.T1 · service worker fabriqué au build (fini le numéro à la main) — preuve: `dist/sw.js`
- [x] M08.T2 · budget de poids — cible: JS ≤ 120 Ko gzip, CSS ≤ 25 Ko (97 + 20 aujourd'hui) — preuve: `npm run budget` (`tools/budget.js`) → ✓ JS 105,7 Ko gzip / 120, ✓ CSS 19,0 Ko / 25 ; branché dans `npm run check` et dans le job `check` de la CI, juste après le build ; vérifié qu'un dépassement fait échouer (budget JS abaissé à 100 Ko pour l'essai → code de sortie 1).
- [ ] M08.T3 · hors ligne complet — cible: 100 % des écrans consultables sans réseau — preuve: test Playwright en mode offline
- [ ] M08.T4 · mise à jour sans perdre la saisie en cours — cible: 0 rechargement pendant une révision — preuve: test
- [ ] M08.T5 · iOS installée: zones sûres, pas de rebond, clavier — cible: 0 défaut sur 6 contrôles — preuve: capture iPhone
- [ ] M08.T6 · Lighthouse — cible: PWA 100, Performance ≥ 90, Best practices ≥ 95 — preuve: rapport
- [ ] M08.T7 · fluidité des gestes (balayage) — cible: ≥ 55 im/s sur mobile d'entrée de gamme — preuve: trace navigateur
- [ ] M08.T8 · démarrage à froid — cible: écran utile < 1,5 s en 4G — preuve: Lighthouse

## M09 · Accessibilité (socle) [P0] 0/4
- [ ] M09.T1 · navigation clavier complète — cible: 100 % des actions atteignables — preuve: test Playwright clavier
- [ ] M09.T2 · contrastes — cible: 100 % du texte ≥ 4,5:1 — preuve: axe-core 0 violation
- [x] M09.T3 · lecteur d'écran sur les 6 écrans principaux — cible: 0 élément sans nom accessible — preuve: axe-core — **fait le 2026-11-07** : `e2e/accessibilite.e2e.js`, axe-core (WCAG 2.2 AA) sur 13 écrans — cinq pages du site, la connexion, l'inscription, et la vraie app dans la démo : l'élève (sa classe, ses paquets, un paquet, ses amis), le professeur, le référent — 0 violation grave ou critique, sous Chromium et sous Safari (WebKit). Corrigé pour y arriver : `--soft` à 4,5:1 sur nos fonds (3,1 avant), des boutons à icône sans nom (aperçu, supprimer une page, micro, retourner une question, gérer), des noms qui disent la pastille (« Boîte de réception, 3 non lues »), les onglets de l'espace professeur en vrais onglets, les zones qui défilent rejointes au clavier, les formules du moteur nommées
- [ ] M09.T4 · taille de cible tactile ≥ 44 px — cible: 0 bouton en dessous — preuve: test

## M10 · Sécurité [P0] 3/8
- [x] M10.T1 · `anon` ne peut plus appeler les fonctions d'administration — preuve: migration `20260917210000` + curl 400 — **corrigé le 2026-10-24** : ce retrait visait `anon`, mais Postgres accorde `execute` à PUBLIC, dont `anon` hérite — 30 fonctions restaient appelables sans compte, et `ref_trace` par tout compte connecté (faux journal d'audit). Migration `20261024122609` : PUBLIC retiré partout, privilèges par défaut changés ; `anon` n'appelle plus que `shared_deck` (vérifié par `has_function_privilege`)
- [ ] M10.T2 · revue des 100+ politiques RLS, une par une — cible: 0 avertissement Supabase — preuve: `get_advisors security`
- [x] M10.T3 · chaque fonction `security definer` teste son appelant en première ligne — cible: 100 % — preuve: revue documentée — **fait le 2026-11-06** : les 156 fonctions ouvertes à `authenticated` relues par requête sur `pg_proc` — celles qui écrivent ont leur garde avant d'écrire (première instruction, ou dès la déclaration : `licence_org`, `ref_garde`, `class_manager`, `class_staff`, `auth.uid()` exigé), `eleve_annuler` ne touche que les lignes de l'appelant ; celles qui lisent filtrent sur l'appelant ou sur une garde (`is_admin()`, `is_ref() and my_org()`, `class_staff`, `in_group`, `voit_personne`) — les huit dont l'extrait laissait un doute (`prof_devoirs`, `leaderboard`…) relues en entier ; seules `shared_deck` et `demander_demo` s'ouvrent à `anon`, exprès. Puis **l'attaque** : `supabase/tests/fonctions_inconnu.sql` sème un établissement, deux classes, des élèves, un devoir, une partie, un club, un livre, et un compte neuf appelle chaque fonction avec chaque identifiant (2 028 appels) → **17/17**, rien d'un autre ne revient (le seul « vrai » relevé, `blocked`, était un blocage que l'inconnu venait de poser lui-même par `block_user`) ; `code_apercu` répond « trop » dès le onzième code faux.
- [ ] M10.T4 · protection mots de passe compromis + longueur 10 — preuve: réglage Supabase actif
- [x] M10.T5 · CSP en application réelle (plus en observation) — cible: 0 violation sur les parcours de test — preuve: console vide — **fait le 2026-11-05** : `vite preview` sert la CSP de `vercel.json` appliquée avec un `report-uri` (`cspStricte`, `tools/pw-csp.config.js`) ; 138 parcours et ~1 200 gestes du singe (élève, téléphone et ordinateur) : 0 violation (une violation provoquée exprès arrive bien dans le fichier : le canal marche) ; `vercel.json` passe de `Content-Security-Policy-Report-Only` à `Content-Security-Policy`
- [ ] M10.T6 · limitation de débit sur inscription, connexion, IA — cible: 5 tentatives / 15 min — preuve: 6ᵉ tentative refusée
- [ ] M10.T7 · audit des jetons: expiration, rotation, déconnexion partout — preuve: test
- [ ] M10.T8 · revue de sécurité automatisée avant chaque livraison — preuve: `/security-review` en CI

## M11 · Conformité produit [P0] 0/6
- [ ] M11.T1 · mentions légales complètes (les ⟦crochets⟧ encore servis) — cible: 0 occurrence de ⟦ — preuve: `grep -c '⟦' src/app.js` = 0
- [ ] M11.T2 · CGU et CGV relues — preuve: fichier daté
- [ ] M11.T3 · export de mes données en 1 clic — cible: < 30 s, format lisible — preuve: test
- [ ] M11.T4 · suppression de compte effective — cible: 0 ligne restante après 24 h — preuve: requête SQL
- [ ] M11.T5 · registre des traitements + sous-traitants listés — preuve: document
- [ ] M11.T6 · bandeau cookies inutile car 0 traceur — cible: 0 cookie non essentiel — preuve: inspection

## M12 · Paiement B2C [P0] 1/5
- [~] M12.T1 · Stripe en test: abonnement mensuel et annuel — preuve: paiement test abouti — code prêt et en ligne (migrations 20261027190000 et 20261027210000 appliquées, fonctions paiement, stripe-webhook et magasins déployées le 2026-10-28, écran et onglet Folio+), attend le compte Stripe, RevenueCat et leurs clés (STRIPE_SECRET_KEY et RC_SECRET manquent) : docs/VENTE.md § 1 à 4. Le 2026-11-02 : « Brancher Stripe » (console de l'éditeur → Entreprise) pose produit, prix, webhook et portail d'une seule clé — il ne manque plus que STRIPE_SECRET_KEY, puis le bouton ; tools/paiement/essai.js 45/45
- [x] M12.T2 · limites du gratuit appliquées côté serveur — cible: contournement impossible depuis le client — preuve: test d'attaque — ce qui coûte est tenu en base (médias : politiques restrictives ; IA : offre_de dans la fonction ai, redéployée le 2026-10-28) ; livres, QCM et journal restent des règles d'écran (décidé le 2026-10-27 : refuser un livre en base bloquerait la synchro). Preuve en base, le 2026-10-28 : supabase/tests/abonnements.sql 17/17 et folio_plus_pour_tous.sql 15/15 (s'offrir ou rallonger Folio+ par l'API brute, déposer un média en gratuit, lire l'offre d'un autre, offrir Folio+ sans être l'éditeur : tous refusés en 42501)
- [~] M12.T3 · quotas IA par compte et par mois — cible: budget global jamais dépassé — preuve: simulation 100 comptes — 30 cours par mois pour un élève en Mirandola+ ou Campus, 400 pour un professeur (rôle lu dans user_roles, 2026-10-28), 0 en gratuit (AI_MONTHLY_PLUS, AI_MONTHLY_PROF, fonction ai) ; reste la simulation et un pool par établissement
- [x] M12.T4 · webhooks Stripe idempotents — cible: 0 double facturation sur 100 rejeux — preuve: test — node tools/paiement/essai.js 32/32 (sous Deno, face à un faux Stripe et un faux RevenueCat : 100 rejeux sans écriture de plus, un évènement neuf livré 100 fois à la fois → une seule ligne juste, 20 appuis à la fois → une seule page de paiement)
- [ ] M12.T5 · passage en clés réelles + première vente test — preuve: paiement réel remboursé

## M13 · Infrastructure de production [P0] 1/6
- [x] M13.T1 · CI lint + tests + build à chaque poussée — preuve: `.github/workflows/ci.yml`
- [ ] M13.T2 · Vercel Pro (le gratuit interdit l'usage commercial) + domaine — preuve: facture
- [ ] M13.T3 · Supabase Pro, région Paris (`eu-west-3`) — preuve: `get_project`
- [ ] M13.T4 · environnement de préproduction séparé — cible: 0 test sur la base de production — preuve: 2 projets distincts
- [x] M13.T5 · restauration réellement testée — cible: base restaurée en < 30 min, procédure écrite — preuve: journal de l'exercice — **fait le 2026-11-07** : `sauvegarde.yml` (source « essai », sans secret) vide une base faite de toutes nos migrations, la chiffre, la restaure dans une pile Supabase vierge (`tools/sauvegarde/restaurer.sh`), compare 97 tables (0 écart) et y passe toute la suite SQL : 575 cas, en 1 min 47 s (exécution GitHub 42417507626). Les deux premiers essais ont échoué et l'ont rendue vraie : le chargement en superutilisateur, puis `droits.sql` (sans lui, la base restaurée ouvrait à anon toutes les fonctions internes et perdait nos déclencheurs sur auth.users, nos politiques du stockage et les tâches pg_cron). Procédure à la main : docs/FIABILITE.md, « Restaurer la base ». La même chaîne sur la production chaque nuit dès que `SUPABASE_DB_URL` et `SAUVEGARDE_CLE` sont posés (M22.T5).
- [ ] M13.T6 · migrations appliquées par la CI, jamais à la main — preuve: workflow

---

# P1 · B2B — pilote en établissement

But de phase : un lycée pilote utilise Folio une année entière sans incident.

## M14 · Modèle multi-établissement [P1] 1/5
- [ ] M14.T1 · entité établissement avec code UAI — cible: unicité garantie — preuve: contrainte
- [ ] M14.T2 · années scolaires et archivage — cible: passage d'année sans perte, 3 années conservées — preuve: test
- [ ] M14.T3 · cloisonnement strict entre établissements — cible: 0 fuite sur 50 tentatives croisées — preuve: `npm test -- cloisonnement`
- [x] M14.T4 · quotas et licences par établissement — cible: dépassement bloqué côté serveur — preuve: test — `supabase/tests/licence.sql` 50/50 (cas 1-4 : le code, le compte ouvert par le référent et les cartes élève s'arrêtent au plafond ; une place par élève et par professeur), joué sur la base le 2026-10-26
- [ ] M14.T5 · tableau de bord d'occupation (élèves actifs, cartes, stockage) — preuve: écran

## M15 · Rôles et permissions [P1] 0/6
- [ ] M15.T1 · matrice écrite: 4 rôles × toutes les actions — cible: 100 % des cases décidées — preuve: tableau dans le dépôt
- [ ] M15.T2 · un test par case — cible: ≥ 120 tests de permission, 0 échec — preuve: `npm test -- permissions`
- [ ] M15.T3 · journal d'audit des actes sensibles — cible: 100 % tracés, consultables par le référent — preuve: test
- [ ] M15.T4 · prise d'identité pour le support, tracée — cible: impossible sans trace — preuve: test
- [ ] M15.T5 · un élève ne voit jamais les données d'un autre — cible: 0 fuite sur 50 tentatives — preuve: test
- [x] M15.T6 · un prof ne voit que ses classes — cible: 0 fuite — preuve: test — `supabase/tests/classes_securisees.sql` (transaction annulée, comptes jetables) : un prof hors de la classe lit 0 élève et 0 demande, le référent d'un autre lycée 0 (fuite `is_ref()` sans établissement fermée dans 5 fonctions, migration `20261024113815`), le référent du lycée 2/2

## M16 · Espace professeur (ordinateur d'abord) [P1] 1/7
- [ ] M16.T1 · liste + détail côte à côte ≥ 1024 px, empilés en dessous — cible: 0 duplication de composant — preuve: revue
- [ ] M16.T2 · créer un devoir en ≤ 5 clics depuis un livre — preuve: test chronométré
- [ ] M16.T3 · suivi de classe: rendu, réussite, alertes — cible: chiffres égaux au SQL de référence — preuve: test
- [ ] M16.T4 · redonner un devoir (bug M06.T7) — preuve: test
- [x] M16.T5 · calendrier et agenda des devoirs — cible: 0 décalage de fuseau — preuve: test sur 3 fuseaux — `npx vitest run test/classe.test.js` → 48/48, dont « aucun décalage de fuseau » sur 4 fuseaux (Kiritimati +14 h, Los Angeles, Paris, Nouméa) et le passage à l'heure d'été ; l'agenda du professeur (mois de toutes les classes, `ui/prof-accueil.js`), l'onglet Devoirs en mois et le choix de la date de rendu ne passent que par ces fonctions (`iso`, `auJour`, `dansJours`, `grilleMois`, dates « AAAA-MM-JJ » posées à midi)
- [ ] M16.T6 · import d'un livre depuis Quizlet/Anki/CSV — cible: 4 formats, 95 % des cartes conservées — preuve: test
- [ ] M16.T7 · tout l'espace prof utilisable au clavier — preuve: test

## M17 · Espace élève scolaire (mobile d'abord) [P1] 1/5
- [x] M17.T1 · devoirs du jour en page d'accueil — cible: ≤ 2 taps pour commencer — preuve: test — `e2e/espace-prof.e2e.js` (390 px) : un élève à carte connecté arrive sur « Mes classes », « À faire » en tête (0 tap) ; un tap sur le devoir l'ouvre, un second sur « Lire » montre la première page
- [ ] M17.T2 · rendu d'un devoir hors ligne, remonté à la reconnexion — cible: 0 perte — preuve: test
- [ ] M17.T3 · séparation stricte livres perso / devoirs — cible: le prof ne voit rien du perso — preuve: test
- [ ] M17.T4 · rappels (notification) sans compte tiers — cible: 0 service externe — preuve: revue
- [ ] M17.T5 · parcours complet élève en < 3 min — preuve: test chronométré

## M18 · Espace référent / administration [P1] 0/6
- [ ] M18.T1 · import de comptes par fichier — cible: 1 000 élèves en < 60 s, rapport d'erreurs ligne à ligne — preuve: test
- [ ] M18.T2 · création de classes et affectation en masse — preuve: test
- [ ] M18.T3 · réinitialisation de mot de passe tracée — preuve: test
- [ ] M18.T4 · export des données de l'établissement — cible: < 5 min — preuve: test
- [ ] M18.T5 · suppression d'un élève et de toutes ses données — cible: 0 ligne restante — preuve: SQL
- [ ] M18.T6 · console d'état: incidents, quotas, dernières connexions — preuve: écran

## M19 · Classes, clubs, défis [P1] 0/6
- [ ] M19.T1 · scores recalculés côté serveur uniquement — cible: score forgé depuis le client = refusé — preuve: test d'attaque
- [ ] M19.T2 · classement cohérent — cible: 0 écart avec le SQL de référence sur 1 000 comptes — preuve: test
- [ ] M19.T3 · défi: départage, égalités, abandon — cible: 8 cas limites couverts — preuve: test
- [ ] M19.T4 · club: invitation, sortie, suppression — cible: 0 donnée orpheline — preuve: test
- [ ] M19.T5 · anti-triche: temps de réponse invraisemblables écartés — cible: détection > 95 % sur jeu fabriqué — preuve: test
- [ ] M19.T6 · étagère commune: retrait immédiat d'un livre signalé — cible: < 5 s — preuve: test

## M20 · Modération (données de mineurs) [P1] 0/4
- [ ] M20.T1 · signalement en 2 taps, copie jointe conservée — preuve: test
- [ ] M20.T2 · console de modération: délai de traitement affiché — cible: 100 % des signalements < 48 h — preuve: mesure
- [ ] M20.T3 · blocage réciproque effectif partout — cible: 0 contournement sur 20 chemins — preuve: test
- [ ] M20.T4 · purge des signalements clos à 12 mois — preuve: `cron.job`

## M21 · RGPD B2B [P1] 0/6
- [ ] M21.T1 · contrat de sous-traitance article 28 — preuve: document signable
- [ ] M21.T2 · AIPD rédigée (mineurs, grande échelle) — preuve: document
- [ ] M21.T3 · registre + liste des sous-traitants ultérieurs — preuve: document
- [ ] M21.T4 · IA en région européenne, ou désactivable par établissement — cible: 0 donnée élève hors UE — preuve: revue technique
- [ ] M21.T5 · DPA Supabase signé et archivé — preuve: document
- [ ] M21.T6 · dossier validé par un DPD d'académie — preuve: retour écrit

## M22 · Exploitation [P1] 0/5
- [ ] M22.T1 · disponibilité mesurée — cible: ≥ 99,5 % sur 90 jours glissants — preuve: sonde
- [ ] M22.T2 · temps de réponse API — cible: p95 < 400 ms — preuve: journaux
- [ ] M22.T3 · restauration testée chaque trimestre — preuve: journal daté
- [ ] M22.T4 · procédure d'incident écrite (qui, quoi, en combien de temps) — preuve: document
- [ ] M22.T5 · sauvegarde hors Supabase, chiffrée — cible: quotidienne, 30 jours — preuve: fichiers

---

# P2 · Échelle

## M23 · GAR et connexion par l'ENT [P2] 0/6
- [ ] M23.T1 · compte sans adresse e-mail (identité pseudonyme) — cible: tout le parcours élève fonctionne sans e-mail — preuve: test
- [ ] M23.T2 · SAML2 ou OpenID Connect — preuve: connexion réussie sur bac à sable
- [ ] M23.T3 · fiches ScoLOMFR publiées — preuve: moisson réussie
- [ ] M23.T4 · service web des abonnements (le GAR décide des droits) — preuve: test
- [ ] M23.T5 · contrat d'adhésion signé, opérateurs déclarés — preuve: accusé
- [ ] M23.T6 · tests de conformité RTFS passés — preuve: validation RENATER

## M24 · Accessibilité RGAA 4.1 [P2] 0/3
- [ ] M24.T1 · audit externe — cible: ≥ 75 % de conformité — preuve: rapport
- [ ] M24.T2 · corrections des non-conformités bloquantes — cible: 0 critère A en échec — preuve: contre-audit
- [ ] M24.T3 · déclaration d'accessibilité publiée — preuve: URL

## M25 · Montée en charge [P2] 0/5
- [ ] M25.T1 · index et plans de requête revus — cible: 0 séquentiel sur table > 100 k lignes — preuve: `explain`
- [ ] M25.T2 · pagination partout — cible: 0 requête sans limite — preuve: revue
- [ ] M25.T3 · test de charge — cible: 5 000 comptes simultanés, p95 < 800 ms — preuve: rapport k6
- [ ] M25.T4 · rentrée scolaire simulée — cible: 1 000 connexions/min tenues 10 min — preuve: rapport
- [ ] M25.T5 · coût par élève et par an mesuré — cible: < 0,50 € — preuve: facture rapportée aux comptes actifs

## M26 · Livraison et support [P2] 0/4
- [ ] M26.T1 · canal bêta (preview) avant chaque version — preuve: URL
- [ ] M26.T2 · journal des versions lisible par un prof — preuve: écran
- [ ] M26.T3 · page d'état publique — preuve: URL
- [ ] M26.T4 · délai de première réponse au support — cible: < 24 h ouvrées — preuve: mesure
