# Prompt Claude Code — M2 Annuaire réel & contributions

Lis CLAUDE.md. Objectif : permettre aux professionnels de proposer leur fiche et à l'équipe de saisir des données réelles.

1. Collection `submissions` (création publique via `SubmissionSA` uniquement, comme `requests`) : type, nom, description, contacts, photos (upload via collection media avec `consent`), statut (nouvelle / acceptée / refusée).
2. Action admin « Créer la fiche » sur une soumission acceptée → crée un `listing` en brouillon, `isDemo: false`.
3. Composant de champ admin `GeoPickerField` (Mapbox GL) pour `listings.geo` : clic sur la carte → lat/lng. Ne jamais pré-remplir de coordonnées.
4. Script `src/scripts/import-listings.ts` (payload run) : import CSV → fiches en brouillon, rapport d'erreurs.
5. Collection `taxonomies` pour remplacer `src/i18n/dict.ts` (types, sous-catégories, équipements, localisés FR/EN/MG).

Point de validation : migration générée, typecheck OK, scénario : soumission publique → acceptation → fiche publiée visible sur la carte.
