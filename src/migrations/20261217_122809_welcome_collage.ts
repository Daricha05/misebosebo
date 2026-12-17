import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_text_image_facts_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_facts_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  ALTER TABLE "pages_blocks_text_image_facts" ADD COLUMN "icon" "enum_pages_blocks_text_image_facts_icon";
  ALTER TABLE "pages_blocks_text_image" ADD COLUMN "image2_id" integer;
  ALTER TABLE "_pages_v_blocks_text_image_facts" ADD COLUMN "icon" "enum__pages_v_blocks_text_image_facts_icon";
  ALTER TABLE "_pages_v_blocks_text_image" ADD COLUMN "image2_id" integer;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_image2_id_media_id_fk" FOREIGN KEY ("image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_image2_id_media_id_fk" FOREIGN KEY ("image2_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_text_image_image2_idx" ON "pages_blocks_text_image" USING btree ("image2_id");
  CREATE INDEX "_pages_v_blocks_text_image_image2_idx" ON "_pages_v_blocks_text_image" USING btree ("image2_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_text_image" DROP CONSTRAINT "pages_blocks_text_image_image2_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_text_image" DROP CONSTRAINT "_pages_v_blocks_text_image_image2_id_media_id_fk";
  
  DROP INDEX "pages_blocks_text_image_image2_idx";
  DROP INDEX "_pages_v_blocks_text_image_image2_idx";
  ALTER TABLE "pages_blocks_text_image_facts" DROP COLUMN "icon";
  ALTER TABLE "pages_blocks_text_image" DROP COLUMN "image2_id";
  ALTER TABLE "_pages_v_blocks_text_image_facts" DROP COLUMN "icon";
  ALTER TABLE "_pages_v_blocks_text_image" DROP COLUMN "image2_id";
  DROP TYPE "public"."enum_pages_blocks_text_image_facts_icon";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_facts_icon";`)
}
