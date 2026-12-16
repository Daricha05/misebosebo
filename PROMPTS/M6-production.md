# Prompt Claude Code — M6 Mise en production

Lis CLAUDE.md.
1. Désactive le push de schéma en production (déjà le cas) : génère la migration initiale (`npm run migrate:create initial`) et documente `npm run migrate` au déploiement.
2. Stockage des médias : `@payloadcms/storage-s3` (compatible Cloudflare R2), variables d'environnement.
3. E-mails : `@payloadcms/email-nodemailer` (SMTP) ; MailST reste l'unique point d'envoi.
4. Dockerfile multi-étapes (`output: 'standalone'`), docker-compose prod (app + Postgres + sauvegarde quotidienne `pg_dump`).
5. Pages publiques en ISR : `revalidate` + revalidation ciblée dans les hooks `afterChange` (déjà centralisés dans src/utilities/revalidate.ts).
Point de validation : build Docker local, migration sur base vide, test de restauration d'une sauvegarde.
