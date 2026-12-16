/** Texte de recherche normalisé : minuscules, sans accents ni ponctuation (« Café » → « cafe »). */
export const normalize = (s: string | null | undefined) =>
  (s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
