import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_category_grid_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  ALTER TABLE "pages_blocks_category_grid_items" ADD COLUMN "icon" "enum_pages_blocks_category_grid_items_icon";
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "background_id" integer;
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "cta_type" "enum_pages_blocks_category_grid_cta_type" DEFAULT 'page';
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "cta_page_id" integer;
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "cta_route" "enum_pages_blocks_category_grid_cta_route";
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "pages_blocks_category_grid" ADD COLUMN "cta_style" "enum_pages_blocks_category_grid_cta_style" DEFAULT 'primary';
  ALTER TABLE "pages_blocks_category_grid_locales" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "pages_blocks_listings" ADD COLUMN "background_id" integer;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD COLUMN "icon" "enum__pages_v_blocks_category_grid_items_icon";
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "background_id" integer;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "cta_type" "enum__pages_v_blocks_category_grid_cta_type" DEFAULT 'page';
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "cta_page_id" integer;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "cta_route" "enum__pages_v_blocks_category_grid_cta_route";
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD COLUMN "cta_style" "enum__pages_v_blocks_category_grid_cta_style" DEFAULT 'primary';
  ALTER TABLE "_pages_v_blocks_category_grid_locales" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_listings" ADD COLUMN "background_id" integer;
  ALTER TABLE "pages_blocks_category_grid" ADD CONSTRAINT "pages_blocks_category_grid_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid" ADD CONSTRAINT "pages_blocks_category_grid_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings" ADD CONSTRAINT "pages_blocks_listings_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD CONSTRAINT "_pages_v_blocks_category_grid_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD CONSTRAINT "_pages_v_blocks_category_grid_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings" ADD CONSTRAINT "_pages_v_blocks_listings_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_category_grid_background_idx" ON "pages_blocks_category_grid" USING btree ("background_id");
  CREATE INDEX "pages_blocks_category_grid_cta_cta_page_idx" ON "pages_blocks_category_grid" USING btree ("cta_page_id");
  CREATE INDEX "pages_blocks_listings_background_idx" ON "pages_blocks_listings" USING btree ("background_id");
  CREATE INDEX "_pages_v_blocks_category_grid_background_idx" ON "_pages_v_blocks_category_grid" USING btree ("background_id");
  CREATE INDEX "_pages_v_blocks_category_grid_cta_cta_page_idx" ON "_pages_v_blocks_category_grid" USING btree ("cta_page_id");
  CREATE INDEX "_pages_v_blocks_listings_background_idx" ON "_pages_v_blocks_listings" USING btree ("background_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_category_grid" DROP CONSTRAINT "pages_blocks_category_grid_background_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_category_grid" DROP CONSTRAINT "pages_blocks_category_grid_cta_page_id_pages_id_fk";
  
  ALTER TABLE "pages_blocks_listings" DROP CONSTRAINT "pages_blocks_listings_background_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_category_grid" DROP CONSTRAINT "_pages_v_blocks_category_grid_background_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_category_grid" DROP CONSTRAINT "_pages_v_blocks_category_grid_cta_page_id_pages_id_fk";
  
  ALTER TABLE "_pages_v_blocks_listings" DROP CONSTRAINT "_pages_v_blocks_listings_background_id_media_id_fk";
  
  DROP INDEX "pages_blocks_category_grid_background_idx";
  DROP INDEX "pages_blocks_category_grid_cta_cta_page_idx";
  DROP INDEX "pages_blocks_listings_background_idx";
  DROP INDEX "_pages_v_blocks_category_grid_background_idx";
  DROP INDEX "_pages_v_blocks_category_grid_cta_cta_page_idx";
  DROP INDEX "_pages_v_blocks_listings_background_idx";
  ALTER TABLE "pages_blocks_category_grid_items" DROP COLUMN "icon";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "background_id";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "cta_type";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "cta_page_id";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "cta_route";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "cta_url";
  ALTER TABLE "pages_blocks_category_grid" DROP COLUMN "cta_style";
  ALTER TABLE "pages_blocks_category_grid_locales" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_listings" DROP COLUMN "background_id";
  ALTER TABLE "_pages_v_blocks_category_grid_items" DROP COLUMN "icon";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "background_id";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "cta_type";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "cta_page_id";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "cta_route";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "cta_url";
  ALTER TABLE "_pages_v_blocks_category_grid" DROP COLUMN "cta_style";
  ALTER TABLE "_pages_v_blocks_category_grid_locales" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_listings" DROP COLUMN "background_id";
  DROP TYPE "public"."enum_pages_blocks_category_grid_items_icon";
  DROP TYPE "public"."enum_pages_blocks_category_grid_cta_type";
  DROP TYPE "public"."enum_pages_blocks_category_grid_cta_route";
  DROP TYPE "public"."enum_pages_blocks_category_grid_cta_style";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_cta_route";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_cta_style";`)
}
