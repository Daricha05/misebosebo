# Prompt Claude Code — M4 SEO & newsletter

Lis CLAUDE.md.
1. Ajoute `@payloadcms/plugin-seo` aux collections pages, posts, listings, events (remplace le groupe `meta` actuel en conservant les données).
2. `generateMetadata` : titre, description, OpenGraph image, `alternates.languages` (fr/en/mg) sur toutes les routes.
3. `app/sitemap.ts` multilingue et `robots.ts`.
4. Newsletter : bloc `newsletter` + `NewsletterSA` → `BrevoST` (clé API en variable d'environnement), double opt-in.
Point de validation : sitemap valide, test Brevo en sandbox, typecheck.
