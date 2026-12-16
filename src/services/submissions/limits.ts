/** Limites des photos du formulaire « Proposer mon établissement » (partagées client / serveur). */
export const SUBMISSION_LIMITS = {
  photos: 4,
  photoBytes: 4 * 1024 * 1024,
  types: ['image/jpeg', 'image/png', 'image/webp'],
}
