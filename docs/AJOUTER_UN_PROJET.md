# Ajouter un projet réel au portfolio

## 1. Médias
Créer `public/projects/<slug>/` et y déposer :
- `cover.webp` : 2400 × 1500 px environ (ratio 16:10), < 400 Ko ;
- 3 à 8 visuels de galerie (`01.webp`, `02.webp`…), 1600–2400 px de large ;
- vidéo éventuelle : `film.mp4` (H.264, 1080p, < 15 Mo) + `film-poster.webp` + `film.vtt` (sous-titres FR si la vidéo est parlée).

Vérifier les **droits de diffusion** et l'**accord écrit du client** avant toute publication.

## 2. Fiche
Dans `src/content/projects.ts`, ajouter une entrée (et supprimer les entrées `demo: true` quand le portfolio est prêt) :

```ts
{
  slug: "nom-du-projet",                 // URL : /projets/nom-du-projet
  title: "Nom du projet",
  client: "Nom du client",               // seulement avec autorisation
  categories: ["Branding", "Digital"],   // Branding | Digital | Contenus | Campagne | Stratégie
  sector: "Hôtellerie",
  year: 2026,
  mission: "Identité, site web",
  excerpt: "Une phrase qui résume le projet (≈ 150 caractères).",
  cover: { type: "image", src: "/projects/nom-du-projet/cover.webp", width: 2400, height: 1500, alt: "Description utile de l’image" },
  context: "…",
  objective: "…",
  approach: ["Étape 1", "Étape 2"],
  deliverables: ["Identité visuelle", "Site web"],
  media: [
    { type: "image", src: "/projects/nom-du-projet/01.webp", width: 2000, height: 1250, alt: "…", caption: "…" },
  ],
  video: { type: "video", src: "/projects/nom-du-projet/film.mp4", poster: "/projects/nom-du-projet/film-poster.webp", captions: "/projects/nom-du-projet/film.vtt", alt: "Film du projet" },
  verifiedMetrics: [
    // Uniquement des données mesurées et autorisées, avec période et source :
    // { value: "+38 %", label: "Demandes de devis", period: "janv.–mars 2026 vs 2025", source: "Google Analytics 4 du client, export validé" },
  ],
  featured: true,     // projet mis en avant dans « Étude de cas » sur l’accueil
  published: true,
  demo: false,
}
```

## 3. Vérifier
```bash
npm test          # refuse une métrique sans période ni source
npm run build && npm start
```
Le projet apparaît dans le carrousel de l'accueil, la grille `/projets` (filtrable), la page d'expertise associée, le sitemap, et obtient sa page `/projets/<slug>` avec le projet suivant et un CTA.

## Logos clients, témoignages, articles, reels
- Logos : `src/content/editorial.ts` → `clients` (`approved: true` seulement avec autorisation écrite ; fichier dans `public/clients/`).
- Témoignages : `testimonials` (`approved: true`, citation exacte validée par la personne citée).
- Articles : `articles` avec `published: true, demo: false, publishedAt: "2026-12-01"`.
- Reels : `socialItems` avec `video`, `poster`, `captions`, `demo: false`.
- Showreel : `src/content/site.ts` → `showreel`.
