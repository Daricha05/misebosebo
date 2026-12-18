import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_duo_panels_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_duo_panels_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_duo_panels_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_duo_panels_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_duo_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_duo_panels_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_duo_panels_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_duo_panels_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_duo_panels_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_duo_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TABLE "pages_blocks_duo_panels_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" "enum_pages_blocks_duo_panels_items_icon"
  );
  
  CREATE TABLE "pages_blocks_duo_panels_items_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_duo_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_duo_panels_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_duo_panels_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_duo_panels_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_duo_panels_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_duo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_duo_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_duo_panels_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" "enum__pages_v_blocks_duo_panels_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_duo_panels_items_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_duo_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_duo_panels_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_duo_panels_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_duo_panels_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_duo_panels_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_duo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_duo_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_duo_panels_items" ADD CONSTRAINT "pages_blocks_duo_panels_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo_panels_items" ADD CONSTRAINT "pages_blocks_duo_panels_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_duo_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo_panels_items_locales" ADD CONSTRAINT "pages_blocks_duo_panels_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_duo_panels_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo_panels" ADD CONSTRAINT "pages_blocks_duo_panels_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo_panels" ADD CONSTRAINT "pages_blocks_duo_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_duo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo_panels_locales" ADD CONSTRAINT "pages_blocks_duo_panels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_duo_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_duo" ADD CONSTRAINT "pages_blocks_duo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels_items" ADD CONSTRAINT "_pages_v_blocks_duo_panels_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels_items" ADD CONSTRAINT "_pages_v_blocks_duo_panels_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_duo_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels_items_locales" ADD CONSTRAINT "_pages_v_blocks_duo_panels_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_duo_panels_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels" ADD CONSTRAINT "_pages_v_blocks_duo_panels_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels" ADD CONSTRAINT "_pages_v_blocks_duo_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_duo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo_panels_locales" ADD CONSTRAINT "_pages_v_blocks_duo_panels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_duo_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_duo" ADD CONSTRAINT "_pages_v_blocks_duo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_duo_panels_items_order_idx" ON "pages_blocks_duo_panels_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_duo_panels_items_parent_id_idx" ON "pages_blocks_duo_panels_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_duo_panels_items_image_idx" ON "pages_blocks_duo_panels_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_duo_panels_items_locales_locale_parent_id_uniqu" ON "pages_blocks_duo_panels_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_duo_panels_items_locales_parent_id_idx" ON "pages_blocks_duo_panels_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_duo_panels_order_idx" ON "pages_blocks_duo_panels" USING btree ("_order");
  CREATE INDEX "pages_blocks_duo_panels_parent_id_idx" ON "pages_blocks_duo_panels" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_duo_panels_link_link_page_idx" ON "pages_blocks_duo_panels" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_duo_panels_locales_locale_parent_id_unique" ON "pages_blocks_duo_panels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_duo_panels_locales_parent_id_idx" ON "pages_blocks_duo_panels_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_duo_order_idx" ON "pages_blocks_duo" USING btree ("_order");
  CREATE INDEX "pages_blocks_duo_parent_id_idx" ON "pages_blocks_duo" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_duo_path_idx" ON "pages_blocks_duo" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_duo_panels_items_order_idx" ON "_pages_v_blocks_duo_panels_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_duo_panels_items_parent_id_idx" ON "_pages_v_blocks_duo_panels_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_panels_items_image_idx" ON "_pages_v_blocks_duo_panels_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_duo_panels_items_locales_locale_parent_id_un" ON "_pages_v_blocks_duo_panels_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_panels_items_locales_parent_id_idx" ON "_pages_v_blocks_duo_panels_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_panels_order_idx" ON "_pages_v_blocks_duo_panels" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_duo_panels_parent_id_idx" ON "_pages_v_blocks_duo_panels" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_panels_link_link_page_idx" ON "_pages_v_blocks_duo_panels" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_duo_panels_locales_locale_parent_id_unique" ON "_pages_v_blocks_duo_panels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_panels_locales_parent_id_idx" ON "_pages_v_blocks_duo_panels_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_order_idx" ON "_pages_v_blocks_duo" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_duo_parent_id_idx" ON "_pages_v_blocks_duo" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_duo_path_idx" ON "_pages_v_blocks_duo" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_duo_panels_items" CASCADE;
  DROP TABLE "pages_blocks_duo_panels_items_locales" CASCADE;
  DROP TABLE "pages_blocks_duo_panels" CASCADE;
  DROP TABLE "pages_blocks_duo_panels_locales" CASCADE;
  DROP TABLE "pages_blocks_duo" CASCADE;
  DROP TABLE "_pages_v_blocks_duo_panels_items" CASCADE;
  DROP TABLE "_pages_v_blocks_duo_panels_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_duo_panels" CASCADE;
  DROP TABLE "_pages_v_blocks_duo_panels_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_duo" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_duo_panels_items_icon";
  DROP TYPE "public"."enum_pages_blocks_duo_panels_link_type";
  DROP TYPE "public"."enum_pages_blocks_duo_panels_link_route";
  DROP TYPE "public"."enum_pages_blocks_duo_panels_link_style";
  DROP TYPE "public"."enum_pages_blocks_duo_theme";
  DROP TYPE "public"."enum__pages_v_blocks_duo_panels_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_duo_panels_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_duo_panels_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_duo_panels_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_duo_theme";`)
}
