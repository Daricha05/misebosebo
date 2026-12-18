import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_labels_locales" ADD COLUMN "back_to_top" varchar DEFAULT 'Retour en haut';`)
  await db.execute(sql`
   UPDATE "ui_labels_locales" SET "back_to_top" = 'Back to top' WHERE "_locale" = 'en';
   UPDATE "ui_labels_locales" SET "back_to_top" = 'Hiverina any ambony' WHERE "_locale" = 'mg';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_labels_locales" DROP COLUMN "back_to_top";`)
}
