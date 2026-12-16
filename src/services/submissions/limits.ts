/**
 * Limites des photos du formulaire « Proposer mon établissement » (partagées client / serveur).
 * Les photos sont réduites dans le navigateur (côté le plus long ≤ `maxSide`, JPEG) avant l'envoi : sur Vercel,
 * une requête ne peut pas dépasser 4,5 Mo, d'où 4 photos × 1 Mo au plus. Le serveur revérifie ces limites.
 */
export const SUBMISSION_LIMITS = {
  photos: 4,
  /** Taille maximale d'une photo telle qu'elle arrive au serveur (après réduction). */
  photoBytes: 1024 * 1024,
  /** Taille maximale d'une photo choisie par le visiteur, avant réduction dans le navigateur. */
  sourceBytes: 25 * 1024 * 1024,
  /** Côté le plus long après réduction, en pixels. */
  maxSide: 1600,
  types: ['image/jpeg', 'image/png', 'image/webp'],
}
