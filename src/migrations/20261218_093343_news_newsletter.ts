import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_news" ADD COLUMN "newsletter_enabled" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_news_locales" ADD COLUMN "newsletter_title" varchar;
  ALTER TABLE "pages_blocks_news_locales" ADD COLUMN "newsletter_text" varchar;
  ALTER TABLE "pages_blocks_news_locales" ADD COLUMN "newsletter_note" varchar;
  ALTER TABLE "_pages_v_blocks_news" ADD COLUMN "newsletter_enabled" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_news_locales" ADD COLUMN "newsletter_title" varchar;
  ALTER TABLE "_pages_v_blocks_news_locales" ADD COLUMN "newsletter_text" varchar;
  ALTER TABLE "_pages_v_blocks_news_locales" ADD COLUMN "newsletter_note" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_news" DROP COLUMN "newsletter_enabled";
  ALTER TABLE "pages_blocks_news_locales" DROP COLUMN "newsletter_title";
  ALTER TABLE "pages_blocks_news_locales" DROP COLUMN "newsletter_text";
  ALTER TABLE "pages_blocks_news_locales" DROP COLUMN "newsletter_note";
  ALTER TABLE "_pages_v_blocks_news" DROP COLUMN "newsletter_enabled";
  ALTER TABLE "_pages_v_blocks_news_locales" DROP COLUMN "newsletter_title";
  ALTER TABLE "_pages_v_blocks_news_locales" DROP COLUMN "newsletter_text";
  ALTER TABLE "_pages_v_blocks_news_locales" DROP COLUMN "newsletter_note";`)
}
