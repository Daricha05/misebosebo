# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Un public mixte, à parts comparables :
- **Touristes étrangers** (francophones et anglophones) qui découvrent ou préparent un séjour dans le Sud-Est de Madagascar.
- **Visiteurs malgaches** (tourisme national, diaspora), d'où le malgache comme langue de contenu à part entière.

Situation : la plupart consultent sur téléphone, souvent avec une connexion lente ou intermittente, avant le voyage comme sur place.
Tâche : se faire une idée de la région, puis trouver quoi voir, où manger, où dormir et quoi faire.

## Product Purpose

« Discover Fitovinagny » est le portail touristique et culturel de la région Fitovinagny (Sud-Est de Madagascar, autour de Manakara), porté par le Festival Misebosebo.

**Priorité confirmée : donner envie de venir.** Le site réussit quand il fait connaître la région et déclenche la visite (culture, nature, expériences). L'annuaire, la carte et le programme du festival servent ensuite à concrétiser ce désir.

## Positioning

C'est le portail de la région porté par son propre festival culturel : un regard de l'intérieur sur Fitovinagny, et non un agrégateur touristique générique. Il réunit en un seul lieu la culture locale, l'annuaire des acteurs de la région et le Festival Misebosebo, en trois langues dont le malgache.

## Operating Context

- Contenus gérés dans le back-office Payload par l'équipe du festival (rôles admin / éditeur / contributeur) ; édition directe des textes sur le site.
- Établissements proposés par le public (formulaire « Proposer mon établissement »), puis validés par un éditeur.
- Visiteurs : mobile d'abord, réseau faible ; le mode hors ligne garde les pages consultées.

## Capabilities and Constraints

- Pages composées de blocs, actualités, annuaire (5 types : sites, restaurants, hébergements, activités, artisans), carte Mapbox avec regroupement et filtres, recherche, « Mon voyage » (favoris locaux, partage par lien), festival (programme, artistes, partenaires), newsletter en double opt-in.
- Trois langues de contenu : `fr` (repli), `en`, `mg`.
- **Tout texte visible est géré dans le back-office** : aucun texte éditorial en dur dans le code.
- **Réseau mobile faible** : la légèreté des pages (poids, images, polices, scripts) est une contrainte de premier ordre.

## Brand Commitments

- Nom **MISEBOSEBO** et signature « Discover Fitovinagny » fixés.
- **Logo imposé** : `maquette/logo.png` (médaillon illustré : femme de profil au foulard, soleil, côte et case, hibiscus ; « MISEBOSEBO » en vert, « Discover Fitovinagny » en script brun, « Manakara · Madagascar »). À conserver tel quel ; version monochrome claire sur fond sombre comme dans la maquette.
- **Maquette de référence du client** : `maquette/Misebosebo, l’âme de Fitovinagny.png` (page d'accueil complète), avec ses visuels `Panorama côtier tropical au coucher du soleil.png` (hero) et `Bannière botanique vert forêt.png` (bandes vertes).
- **Culture locale authentique** : montrer la culture malgache réelle de la région, sans cliché « paradis exotique ».

## Evidence on Hand

- Visuels de référence dans `maquette/` (bannières, panorama côtier, logo, favicon) et maquettes HTML dans `docs/prototype/`.
- Le contenu d'exemple (fiches, actualités, artistes) est **fictif** et marqué `isDemo` (badge « Démo »). Ne jamais inventer d'établissements, de coordonnées GPS, de tarifs, d'horaires, d'événements ni de témoignages.
- Les photos n'ont leurs droits vérifiés que si la case dédiée est cochée dans la médiathèque.

## Product Principles

1. **Donner envie d'abord** : chaque page d'entrée doit inspirer avant d'informer.
2. **Authentique avant exotique** : la région est montrée telle qu'elle est, par ceux qui y vivent.
3. **Léger partout** : une page doit rester utile sur un téléphone avec un réseau faible.
4. **Trois langues égales** : le malgache n'est pas une traduction de second rang.
5. **Le vrai seulement** : aucune information pratique inventée ; le contenu de démonstration est toujours signalé.
