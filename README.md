# JadLabs — site web 3D « Architectural Digital Studio »

Site professionnel de JadLabs, agence de communication et de digitalisation au Maroc.
Next.js 16 (App Router) · React 19 · TypeScript strict · Three.js / React Three Fiber / Drei · CSS (variables + fichiers par zone) · Vitest · Playwright.

---

## 1. Démarrage

Prérequis : Node.js ≥ 20.9 (testé avec Node 22), npm.

```bash
npm install
cp .env.example .env.local     # puis compléter
npm run dev                    # http://localhost:3000 — mode démo activé par défaut en dev
```

| Script | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (mode démo **désactivé** par défaut) |
| `npm run build:preview` | Build avec contenus de démonstration (bandeau, badges, noindex) |
| `npm start` | Sert le build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm test` | Tests unitaires (validation du brief, règles démo/production, intégrité des contenus) |
| `npm run check:links` | Crawl des liens internes d'un serveur lancé (`BASE_URL=http://localhost:3000`) |
| `npm run test:e2e` | 29 contrôles navigateur + API (Python Playwright + Chrome, voir en-tête de `scripts/e2e.py`) |
| `npm run check` | lint + typecheck + tests + build |

## 2. Mode démonstration vs production

Aucun contenu client, chiffre, témoignage, logo ou article n'a été fourni : **rien n'est inventé**.

- **Démo** (`NEXT_PUBLIC_DEMO_MODE=true`, ou `npm run dev`) : 6 projets de démonstration explicitement fictifs, emplacements logos / reels / témoignage / photo d'équipe, articles « exemple de format » non datés. Bandeau vert en haut, badges « Démo », `noindex` + `robots.txt` bloquant.
- **Production** (défaut de `npm run build`) : toutes ces données sont retirées. Les sections sans contenu validé sont masquées (confiance, étude de cas, témoignages, insights) ou remplacées par un état honnête (« Nos études de cas sont en cours de publication », « Premiers articles en préparation », lien Instagram réel). Les URLs des projets démo renvoient 404 et ne sont pas dans le sitemap.

Pour publier un vrai projet : voir **`docs/AJOUTER_UN_PROJET.md`**.

## 3. Formulaire de brief

`POST /api/contact` : validation serveur (même règles que le client, `src/lib/brief.ts`), honeypot, délai minimal anti-bot, limitation 5 requêtes / 10 min / IP (en mémoire, par instance — prévoir Redis/Upstash à grande échelle), échappement HTML.

Envoi (le premier configuré gagne) :
1. **Resend** : `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (domaine expéditeur vérifié chez Resend).
2. **Webhook** : `CONTACT_WEBHOOK_URL` (+ `CONTACT_WEBHOOK_SECRET` envoyé en `Authorization: Bearer`). Compatible Make, Zapier, n8n, CRM.

Sans configuration, l'API répond `503 not_configured` et l'interface indique clairement que le message **n'a pas été envoyé**. L'écran de succès n'apparaît qu'après une réponse 2xx du fournisseur. Échec fournisseur → `502` + message d'erreur.

WhatsApp : affiché uniquement si `NEXT_PUBLIC_WHATSAPP_E164` est valide **et** `NEXT_PUBLIC_WHATSAPP_CONFIRMED=true`.

## 4. 3D et performances

`src/components/three/SceneMount.tsx` monte 4 scènes R3F réelles : cube de verre à noyau vert (hero), laptop sur socle de pierre (étude de cas), plaques de verre empilées (Lab, interactive sur `/le-lab`), sculpture verre + pierre (CTA contact). Les pictogrammes d'expertises et les cartes portfolio sont en **CSS 3D** (aucun canvas par carte).

- Import dynamique sans SSR, montage à l'approche du viewport, rendu suspendu (`frameloop="never"`) hors écran ou onglet masqué.
- DPR plafonné (1–1,5 desktop, 1 mobile). Matériaux et textures procéduraux (pas de HDRI ni de modèle à télécharger).
- **Poster SVG** affiché tant que la scène n'est pas prête, et utilisé à la place du WebGL si : `prefers-reduced-motion`, WebGL indisponible ou contexte perdu, `saveData`, appareil faible (≤ 2 cœurs ou < 4 Go), mobile pour les scènes secondaires (seul le hero est en 3D sur mobile).
- Paramètres de QA : `?no3d` force les posters ; `?force3d` ignore uniquement l'heuristique de puissance (jamais reduced-motion ni l'absence de WebGL).
- Pas de GSAP : les apparitions au scroll utilisent un seul `IntersectionObserver` et du CSS ; le contenu reste visible sans JavaScript.

## 5. Logo et identité

`public/brand/jadlabs-logo-original.png` est la copie **octet pour octet** du fichier fourni (vérifié par `cmp`). Il est affiché sans filtre, recoloration ni recadrage (`object-fit: contain`, `unoptimized`). Ce PNG contient son propre fond charbon `#0C1014` : il est donc toujours posé sur une surface `--ink` identique. `src/app/icon.png` / `apple-icon.png` placent ce même logo, à l'échelle, sur un carré de cette couleur de fond.
**À obtenir :** le master SVG officiel (le PNG 160 × 200 limite la taille d'affichage nette à ~100 px de haut).

Couleurs : `#BBE253` (vert du logo) pour les CTA et accents sur fond sombre. Pour le texte d'accent sur fond clair, `--lime-dark` vaut `#4E6B19` au lieu du `#55751C` du kit : ce dernier n'atteint que 4,12:1 sur le fond pierre (WCAG AA exige 4,5:1) ; `#4E6B19` atteint 4,72:1 sur pierre et 5,64:1 sur ivoire. Le logo et le vert de marque ne sont pas modifiés.

## 6. Internationalisation

Français par défaut et seule langue publiée. `src/lib/i18n/` contient le dictionnaire FR, un brouillon EN **non validé et non exposé**, et la résolution `dir` (prête pour une langue RTL). Pour activer l'anglais : faire valider la traduction, créer un segment `src/app/en/…` (ou `[lang]`) qui utilise `getDictionary("en")`, traduire les contenus de `src/content/`, puis ajouter les `alternates.languages` (hreflang).

## 7. Déploiement

**Vercel** (recommandé) : importer le dépôt, définir les variables de `.env.example`, déployer. Pour une préversion, définir `NEXT_PUBLIC_DEMO_MODE=true` sur l'environnement Preview uniquement.
**Serveur Node** : `npm ci && npm run build && npm start` derrière un reverse proxy (HTTPS). La route `/api/contact` nécessite un runtime Node (pas d'export statique).

Avant la mise en ligne : `NEXT_PUBLIC_SITE_URL`, envoi du formulaire, email vérifié, mentions légales (`NEXT_PUBLIC_LEGAL_*`), validation juridique de la politique de confidentialité, au moins quelques projets réels. Voir la liste complète dans `docs/RAPPORT_QA.md`.

## 8. Structure

```
src/app/                 routes, métadonnées, sitemap, robots, OG image, API contact, CSS
src/components/layout/   header (menu accessible), footer, logo, observer de révélation
src/components/home/     13 sections de l'accueil, showreel, expérience Lab
src/components/three/    SceneMount + scènes R3F (hero, case, lab, contact)
src/components/art/      compositions SVG procédurales (démo), architecture, pictos CSS 3D
src/components/projects/ carrousel, grille filtrable, médias projet
src/content/             données typées (services, projets, éditorial, agence, site)
src/lib/                 config/env, sélecteurs démo/prod, validation brief, i18n, analytics
public/brand, public/3d  logo original, posters SVG de secours
tests/, scripts/         Vitest, e2e Playwright, vérificateur de liens
```

Événements analytics prêts (`project_view`, `contact_start`, `form_success`, `whatsapp_click`, `showreel_open`) : émis en `CustomEvent("jadlabs:analytics")`, **aucun traceur chargé**. À brancher uniquement avec un mécanisme de consentement.
