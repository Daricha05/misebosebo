import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_featured_event" ADD COLUMN "countdown" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_featured_event_locales" ADD COLUMN "countdown_title" varchar;
  ALTER TABLE "pages_blocks_featured_event_locales" ADD COLUMN "countdown_live" varchar;
  ALTER TABLE "_pages_v_blocks_featured_event" ADD COLUMN "countdown" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_featured_event_locales" ADD COLUMN "countdown_title" varchar;
  ALTER TABLE "_pages_v_blocks_featured_event_locales" ADD COLUMN "countdown_live" varchar;
  ALTER TABLE "ui_labels_locales" ADD COLUMN "countdown_days" varchar DEFAULT 'jours';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "countdown_hours" varchar DEFAULT 'heures';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "countdown_minutes" varchar DEFAULT 'minutes';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "countdown_seconds" varchar DEFAULT 'secondes';
  UPDATE "ui_labels_locales" SET "countdown_days" = 'days', "countdown_hours" = 'hours', "countdown_minutes" = 'minutes', "countdown_seconds" = 'seconds' WHERE "_locale" = 'en';
  UPDATE "ui_labels_locales" SET "countdown_days" = 'andro', "countdown_hours" = 'ora', "countdown_minutes" = 'minitra', "countdown_seconds" = 'segondra' WHERE "_locale" = 'mg';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_featured_event" DROP COLUMN "countdown";
  ALTER TABLE "pages_blocks_featured_event_locales" DROP COLUMN "countdown_title";
  ALTER TABLE "pages_blocks_featured_event_locales" DROP COLUMN "countdown_live";
  ALTER TABLE "_pages_v_blocks_featured_event" DROP COLUMN "countdown";
  ALTER TABLE "_pages_v_blocks_featured_event_locales" DROP COLUMN "countdown_title";
  ALTER TABLE "_pages_v_blocks_featured_event_locales" DROP COLUMN "countdown_live";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "countdown_days";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "countdown_hours";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "countdown_minutes";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "countdown_seconds";`)
}
