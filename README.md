# MISEBOSEBO — Discover Fitovinagny

Portail touristique et culturel du Sud-Est de Madagascar, entièrement administrable.
Next.js 16 + Payload CMS 3 (back-office intégré) + PostgreSQL. Contenus en français, anglais et malgache.

## Démarrage (Windows, macOS, Linux)
Prérequis : Node.js 22.23.5+ (ou 24.22.3+), PostgreSQL 16+ installé localement (service démarré, port 5432).

```bash
cp .env.example .env            # puis renseigner DATABASE_URL (mot de passe postgres local), PAYLOAD_SECRET, PREVIEW_SECRET, SEED_ADMIN_*
createdb -U postgres misebosebo # crée la base (une seule fois)
npm install
npm run seed                    # pages, annuaire de démonstration, festival, navigation
npm run dev
```
- Site : http://localhost:3000 (redirige vers /fr, /en ou /mg)
- Back-office : http://localhost:3000/admin (compte défini par `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`)
- Carte : ajouter `NEXT_PUBLIC_MAPBOX_TOKEN` dans `.env`

## Gérer le contenu
- **Back-office** : Pages (blocs), Actualités, Annuaire, Agenda (événements, artistes, partenaires), Médiathèque, Demandes reçues, Réglages, En-tête, Pied de page, Libellés de l'interface.
- **Sur le site** : une fois connecté, la barre en bas à gauche permet d'activer « Modifier sur le site » : les textes deviennent modifiables en place (sauvegarde en quittant le champ, `Échap` pour annuler). Chaque section affiche un bouton « ✎ » vers l'admin pour les images, liens et l'ordre des blocs.
- **Langue** : on modifie la langue affichée. Une traduction manquante retombe sur le français.

## Documentation
- `CLAUDE.md` — conventions et procédures (à lire avant de coder, y compris avec Claude Code)
- `docs/ARCHITECTURE.md` — modèle de contenu, édition en ligne, rôles, routes
- `ROADMAP.md` + `PROMPTS/` — jalons suivants et prompts prêts à l'emploi
- `docs/prototype/` — maquettes HTML de référence (ouvrir `index.html` dans un navigateur)

## Données de démonstration
Les fiches de l'annuaire et les actualités importées par le seed sont **fictives** (badge « Démo », sans coordonnées GPS).
Décocher « Contenu de démonstration » uniquement pour des informations réelles et vérifiées.
Les photos fournies doivent avoir leurs droits vérifiés (case « Droits et autorisations vérifiés » dans la médiathèque).
