# Rapport QA — site JadLabs

Date : 28 novembre 2026. Environnement : conteneur Linux, Node 22.23, Next.js 16.4.6, React 19.3, three 0.187, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, Chrome headless (WebGL via SwiftShader, rendu logiciel).
Seuls les tests décrits ci-dessous ont été réellement exécutés. **Aucun déploiement n'a été effectué.**

## 1. Contrôles automatiques exécutés

| Contrôle | Résultat |
|---|---|
| `npm run lint` (ESLint, config Next core-web-vitals + TS) | 0 erreur, 0 avertissement |
| `npm run typecheck` (TS strict) | 0 erreur |
| `npm test` (Vitest) | 16/16 : validation du brief, anti-spam, échappement HTML, aucune donnée démo en production, intégrité des métriques, unicité des slugs |
| `npm run build` (production) | OK, 24 routes statiques + API |
| `npm run build:preview` (démo) | OK, 31 routes statiques + API |
| `npm run check:links` (build démo) | 23 pages + 22 assets, aucun lien interne cassé ; robots, sitemap, OG image, icône en 200 |
| `scripts/e2e.py` sans fournisseur d'envoi | 29/29 après correction d'un défaut de focus (voir §3) |
| `scripts/e2e.py --expect-delivery` avec webhook local factice | 29/29 : le brief arrive au webhook avec `Authorization: Bearer`, le honeypot est retiré, l'écran de succès n'apparaît qu'après la réponse 200 |
| API avec fournisseur injoignable | `502 delivery_failed`, aucun faux succès |

Détail des 29 contrôles E2E : API (corps vide 422, content-type 415, JSON invalide 400, envoi trop rapide 400, honeypot 400, sans backend 503 `not_configured`, rate limit 429) ; un seul H1 ; skip link au premier Tab ; `aria-current` ; sous-menu Expertises au clavier + Échap ; carrousel (suivant annoncé en aria-live, filtre) ; alt sur toutes les images ; aucune erreur JS ; filtre portfolio + URL `?categorie=` ; formulaire vide (aria-invalid, focus sur le premier champ) ; formulaire valide ; menu mobile (dialog modal, focus piégé, Échap rend le focus, navigation ferme le menu) ; pas de scroll horizontal à 390 px ; reduced-motion → uniquement posters SVG ; contenu lisible sans JavaScript ; 404.

## 2. Rendus inspectés (captures dans `docs/captures/`)

- 12 routes × 3 largeurs (1440, 768, 390 px) : aucun débordement horizontal (`scrollWidth` = largeur), aucune erreur console hors 404 attendu.
- 4 scènes WebGL vérifiées prêtes (`data-mode=webgl`, `is-ready`) à 1440 et 768 px ; à 390 px seul le hero est en 3D, les autres en poster.
- Accueil en mode production : sections démo absentes, états de remplacement honnêtes.

Corrections faites après inspection visuelle : verre du cube trop opaque (fond de réfraction ajouté), socles 3D coupés par les bords du canvas (recadrage des 4 caméras), débordement horizontal à 1440 px causé par les cartes latérales du carrousel, dalle décorative qui chevauchait les CTA, palmiers SVG peu lisibles retirés, logo du header agrandi.

Mesures locales indicatives (serveur local, pas de throttling, **pas des données terrain**) : accueil 375–400 Ko transférés sans 3D, 672 Ko avec les 4 scènes chargées ; LCP 0,2–0,3 s ; CLS 0,05 desktop, 0,002 mobile.

## 3. Défauts trouvés par les tests et corrigés

1. Focus envoyé au message global au lieu du premier champ invalide après une erreur de validation → corrigé, re-testé.
2. Débordement horizontal 1440 px (carrousel) → `overflow-x: clip` sur la section, re-testé.
3. `.gitignore` ignorait `.env.example` → exception ajoutée.

## 4. Non testé ici (à faire avant mise en ligne)

- Safari, Firefox, Edge et appareils réels (seul Chrome headless a été utilisé ; le WebGL logiciel ne reflète pas les performances GPU d'un téléphone).
- Lighthouse et Core Web Vitals terrain (Search Console / CrUX après mise en ligne).
- Lecteur d'écran réel (NVDA, VoiceOver) : seules les propriétés ARIA ont été vérifiées automatiquement.
- Largeurs 320, 1024 et 1920 px : non capturées (la mise en page est fluide, mais à vérifier).
- Envoi réel via Resend : seul le chemin webhook a été testé de bout en bout (Resend nécessite une clé et un domaine vérifié).
- Connexion lente et perte de contexte WebGL réelle (le gestionnaire existe mais n'a pas été déclenché en test).

## 5. Défauts et limites restants

- Avertissement console `THREE.Clock deprecated` émis par @react-three/fiber 9.8 (bibliothèque, sans effet visible).
- Rate limit en mémoire : par instance serveur ; utiliser un store partagé (Redis/Upstash) en serverless à fort trafic.
- Logo disponible uniquement en PNG 160 × 200 : net jusqu'à ~100 px de haut ; master SVG nécessaire.
- Fourchettes de budget du formulaire (en MAD) proposées par défaut, à valider par l'agence.
- Textes des 5 expertises, des valeurs, du processus et du Lab : repris du kit / de la maquette ou rédigés, **à valider par JadLabs**.

## 6. TODO bloquants avant production

- [ ] `NEXT_PUBLIC_SITE_URL` (domaine officiel)
- [ ] Envoi du formulaire configuré (Resend ou webhook) et testé avec une vraie adresse
- [ ] Email public vérifié ; numéro WhatsApp E.164 + `NEXT_PUBLIC_WHATSAPP_CONFIRMED=true` si souhaité
- [ ] Mentions légales (`NEXT_PUBLIC_LEGAL_*`) et politique de confidentialité validées juridiquement (loi 09-08, CNDP)
- [ ] Logo SVG officiel
- [ ] Au moins 4 projets réels avec médias, autorisation client et, le cas échéant, métriques sourcées
- [ ] Showreel (MP4 + poster + sous-titres), photos réelles du studio/de l'équipe
- [ ] Liens officiels LinkedIn / YouTube / TikTok s'ils existent (seul Instagram est renseigné)
- [ ] Logos clients et témoignages **uniquement** avec autorisation écrite
- [ ] Projets évoqués (Sofa Living, NeoSkills, Couronne Urban…) : à confirmer par l'agence avant tout ajout
