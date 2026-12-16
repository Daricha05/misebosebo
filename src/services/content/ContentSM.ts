/**
 * ContentSM — Service Métier : accès aux données de contenu via la Local API Payload.
 * Appelé par les pages (Server Components) et par les SA. Aucune règle métier ici.
 */
import config from '@payload-config'
import { getPayload, type CollectionSlug, type GlobalSlug, type Where } from 'payload'
import type { Locale } from '@/i18n/locales'
import type { Artist, Event, Listing, Page, Partner, Post, Taxonomy, User } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config })

type Opts = { locale: Locale; draft?: boolean; user?: User | null }

/** En mode brouillon (Live Preview), on lit les versions non publiées avec les droits de l'utilisateur connecté. */
const readOpts = ({ locale, draft, user }: Opts) => ({
  locale,
  fallbackLocale: 'fr' as const,
  draft: Boolean(draft && user),
  overrideAccess: false,
  user: user ?? undefined,
})

export const ContentSM = {
  async globals(locale: Locale) {
    const payload = await getPayloadClient()
    const o = { locale, fallbackLocale: 'fr' as const, depth: 2 }
    const [settings, header, footer, ui] = await Promise.all([
      payload.findGlobal({ slug: 'settings', ...o }),
      payload.findGlobal({ slug: 'header', ...o }),
      payload.findGlobal({ slug: 'footer', ...o }),
      payload.findGlobal({ slug: 'ui-labels', ...o }),
    ])
    return { settings, header, footer, ui }
  },

  async page(slug: string, o: Opts): Promise<Page | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, depth: 2, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  async listings(
    o: Opts & { type?: Listing['type']; subId?: number; q?: string; featured?: boolean; ids?: number[]; limit?: number; withGeo?: boolean },
  ): Promise<Listing[]> {
    const payload = await getPayloadClient()
    const and: Where[] = []
    if (o.type) and.push({ type: { equals: o.type } })
    if (o.subId) and.push({ sub: { equals: o.subId } })
    if (o.featured) and.push({ featured: { equals: true } })
    if (o.ids?.length) and.push({ id: { in: o.ids } })
    if (o.withGeo) and.push({ 'geo.lat': { exists: true } }, { 'geo.lng': { exists: true } })
    if (o.q) and.push({ or: [{ title: { like: o.q } }, { excerpt: { like: o.q } }] })
    const r = await payload.find({
      collection: 'listings',
      where: and.length ? { and } : undefined,
      limit: o.limit ?? 100,
      sort: '-updatedAt',
      depth: 1,
      ...readOpts(o),
    })
    return r.docs
  },

  async listing(slug: string, o: Opts): Promise<Listing | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'listings', where: { slug: { equals: slug } }, depth: 1, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  async posts(o: Opts & { limit?: number; category?: number | null; page?: number }) {
    const payload = await getPayloadClient()
    return payload.find({
      collection: 'posts',
      where: o.category ? { category: { equals: o.category } } : undefined,
      limit: o.limit ?? 9,
      page: o.page ?? 1,
      sort: '-publishedAt',
      depth: 1,
      ...readOpts(o),
    })
  },

  async post(slug: string, o: Opts): Promise<Post | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, depth: 2, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  async event(slug: string, o: Opts): Promise<Event | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'events', where: { slug: { equals: slug } }, depth: 2, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  async artist(slug: string, o: Opts): Promise<Artist | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'artists', where: { slug: { equals: slug } }, depth: 1, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  async artistsByIds(ids: number[], o: Opts): Promise<Artist[]> {
    if (!ids.length) return []
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'artists', where: { id: { in: ids } }, depth: 1, limit: ids.length, ...readOpts(o) })
    // Conserver l'ordre choisi dans l'admin
    return ids.map((id) => r.docs.find((d) => d.id === id)).filter((d): d is Artist => Boolean(d))
  },

  async eventById(id: number, o: Opts): Promise<Event | null> {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'events', where: { id: { equals: id } }, depth: 2, limit: 1, ...readOpts(o) })
    return r.docs[0] ?? null
  },

  /** Événements publiés dont une séance du programme accueille cet artiste. */
  async eventsWithArtist(artistId: number, o: Opts): Promise<Event[]> {
    const payload = await getPayloadClient()
    const r = await payload.find({
      collection: 'events',
      where: { or: [{ 'program.sessions.artists': { in: [artistId] } }, { artists: { in: [artistId] } }] },
      sort: 'startDate',
      depth: 1,
      limit: 50,
      ...readOpts(o),
    })
    return r.docs
  },

  /** Types (libellés), sous-catégories et équipements, triés par ordre. */
  async taxonomies(locale: Locale): Promise<Taxonomy[]> {
    const payload = await getPayloadClient()
    return (await payload.find({ collection: 'taxonomies', locale, fallbackLocale: 'fr', sort: ['order', 'label'], limit: 500, depth: 0 })).docs
  },

  /** Sitemap : documents publiés et lisibles par un visiteur, hors contenu de démonstration (slug + date). */
  async sitemapDocs() {
    const payload = await getPayloadClient()
    const read = async (collection: 'pages' | 'posts' | 'listings' | 'events' | 'artists', where?: Where) =>
      (
        await payload.find({
          collection,
          where,
          select: { slug: true, updatedAt: true },
          pagination: false,
          depth: 0,
          overrideAccess: false,
        })
      ).docs.map((d) => ({ collection, slug: d.slug as string, updatedAt: d.updatedAt as string }))
    const notDemo: Where = { isDemo: { not_equals: true } }
    const all = await Promise.all([read('pages'), read('posts', notDemo), read('listings', notDemo), read('events', notDemo), read('artists', notDemo)])
    return all.flat().filter((d) => d.slug)
  },

  async partners(): Promise<Partner[]> {
    const payload = await getPayloadClient()
    return (await payload.find({ collection: 'partners', sort: 'order', limit: 100, depth: 1 })).docs
  },

  /* ---- lecture / écriture pour l'édition en ligne ---- */
  async readForEdit(target: EditTarget, locale: Locale, user: User) {
    const payload = await getPayloadClient()
    if (target.global) {
      return (await payload.findGlobal({ slug: target.global, locale, depth: 0, overrideAccess: false, user })) as unknown as Record<string, unknown>
    }
    return (await payload.findByID({
      collection: target.collection!,
      id: target.id!,
      locale,
      depth: 0,
      draft: true,
      overrideAccess: false,
      user,
    })) as unknown as Record<string, unknown>
  },

  async writeForEdit(target: EditTarget, data: Record<string, unknown>, locale: Locale, user: User, draft: boolean) {
    const payload = await getPayloadClient()
    if (target.global) {
      return payload.updateGlobal({ slug: target.global, data, locale, overrideAccess: false, user })
    }
    return payload.update({ collection: target.collection!, id: target.id!, data, locale, draft, overrideAccess: false, user })
  },
}

export type EditTarget = { collection?: CollectionSlug; id?: number | string; global?: GlobalSlug }
