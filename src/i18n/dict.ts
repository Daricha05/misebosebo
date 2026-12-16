/**
 * Vocabulaire structurel (types et sous-catégories de fiches, équipements).
 * Les textes éditoriaux et les libellés d'interface sont dans Payload (globals « ui-labels »).
 * Roadmap : déplacer ce vocabulaire dans une collection « Taxonomies » si l'équipe veut l'éditer.
 */
import type { Locale } from './locales'

type L = Record<Locale, string>
const l = (fr: string, en: string, mg: string): L => ({ fr, en, mg })

export const TYPE_LABEL: Record<string, L> = {
  place: l('Lieux', 'Places', 'Toerana'),
  restaurant: l('Restaurants', 'Restaurants', 'Fisakafoana'),
  stay: l('Hébergements', 'Stays', 'Fandriana'),
  activity: l('Activités', 'Activities', 'Hetsika'),
  artisan: l('Artisans', 'Artisans', 'Mpanao asa tanana'),
}

/** Segment d'URL /explore/[segment] ↔ type de fiche */
export const EXPLORE: Record<string, string> = {
  places: 'place',
  restaurants: 'restaurant',
  stays: 'stay',
  activities: 'activity',
  artisans: 'artisan',
}

export const SUB_LABEL: Record<string, Record<string, L>> = {
  place: {
    beach: l('Plages', 'Beaches', 'Morontsiraka'),
    water: l('Voies d’eau', 'Waterways', 'Lakandrano'),
    village: l('Villages', 'Villages', 'Tanàna'),
    nature: l('Nature', 'Nature', 'Natiora'),
    heritage: l('Patrimoine', 'Heritage', 'Lova'),
    view: l('Points de vue', 'Viewpoints', 'Fijerena'),
  },
  restaurant: {
    seafood: l('Poissons & fruits de mer', 'Fish & seafood', 'Hazandrano'),
    malagasy: l('Cuisine malgache', 'Malagasy cuisine', 'Nahandro malagasy'),
    street: l('Gargotes', 'Local eateries', 'Hotely madinika'),
    cafe: l('Cafés', 'Cafés', 'Kafe'),
  },
  stay: {
    hotel: l('Hôtels', 'Hotels', 'Hotely'),
    lodge: l('Lodges', 'Lodges', 'Lodge'),
    guest: l('Chambres d’hôtes', 'Guesthouses', 'Trano fandraisam-bahiny'),
    home: l('Maisons d’accueil', 'Homestays', 'Fandraisana an-tokantrano'),
    unusual: l('Insolites', 'Unusual stays', 'Tsy mahazatra'),
  },
  activity: {
    excursion: l('Excursions', 'Excursions', 'Fitsangatsanganana'),
    hike: l('Randonnées', 'Hikes', 'Dia an-tongotra'),
    nature: l('Découvertes nature', 'Nature', 'Natiora'),
    water: l('Activités nautiques', 'Water activities', 'An-drano'),
    culture: l('Découverte culturelle', 'Culture', 'Kolontsaina'),
    guided: l('Visites guidées', 'Guided tours', 'Fitsidihana voatarika'),
    craft: l('Expériences artisanales', 'Craft experiences', 'Asa tanana'),
  },
  artisan: {
    weaving: l('Tissage', 'Weaving', 'Tenona'),
    paper: l('Papier', 'Paper', 'Taratasy'),
    basket: l('Vannerie', 'Basketry', 'Harona'),
    wood: l('Bois', 'Woodwork', 'Hazo'),
  },
}

export const AMENITY: Record<string, [string, L]> = {
  wifi: ['wifi', l('Wi-Fi', 'Wi-Fi', 'Wi-Fi')],
  resto: ['utensils', l('Restaurant', 'Restaurant', 'Fisakafoana')],
  parking: ['car', l('Parking', 'Parking', 'Fijanonan’ny fiara')],
  garden: ['leaf', l('Jardin', 'Garden', 'Zaridaina')],
  beach: ['waves', l('Accès plage', 'Beach access', 'Akaiky ny morontsiraka')],
  shuttle: ['bus', l('Navette', 'Transfer', 'Fitaterana')],
  guide: ['compass', l('Guide local', 'Local guide', 'Mpitarika eto an-toerana')],
  view: ['sun', l('Vue sur l’eau', 'Water view', 'Mijery rano')],
  fan: ['sun', l('Ventilateur', 'Fan', 'Vantilatera')],
  ac: ['sun', l('Climatisation', 'Air conditioning', 'Fampangatsiahana')],
}

export const subOf = (x: { type: string } & Record<string, unknown>) => (x[`${x.type}Sub`] as string | null | undefined) ?? null
