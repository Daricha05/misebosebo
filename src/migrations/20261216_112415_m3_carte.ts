import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_labels_locales" ADD COLUMN "map_area" varchar DEFAULT 'Rechercher dans cette zone';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "map_area_reset" varchar DEFAULT 'Toute la région';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "map_empty" varchar DEFAULT 'Aucun lieu ne correspond à ces filtres dans cette zone.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "offline" varchar DEFAULT 'Vous êtes hors ligne : les fiches déjà consultées restent disponibles.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "offline_link" varchar DEFAULT 'Voir les fiches enregistrées';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "offline_title" varchar DEFAULT 'Hors ligne';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "offline_text" varchar DEFAULT 'Cette page n’a pas encore été consultée sur cet appareil. Voici les fiches disponibles sans connexion :';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "offline_none" varchar DEFAULT 'Aucune fiche enregistrée pour l’instant. Consultez des fiches quand vous avez du réseau : elles resteront disponibles ici.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_labels_locales" DROP COLUMN "map_area";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "map_area_reset";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "map_empty";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "offline";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "offline_link";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "offline_title";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "offline_text";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "offline_none";`)
}
