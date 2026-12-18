import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_footer_columns_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_footer_legal_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_footer_legal_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_footer_legal_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_legal_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_footer_legal_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_footer_legal_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "footer_legal_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "footer_columns" ADD COLUMN "icon" "enum_footer_columns_icon";
  ALTER TABLE "footer" ADD COLUMN "background_id" integer;
  ALTER TABLE "footer" ADD COLUMN "newsletter_enabled" boolean DEFAULT false;
  ALTER TABLE "footer_locales" ADD COLUMN "newsletter_title" varchar;
  ALTER TABLE "footer_locales" ADD COLUMN "newsletter_text" varchar;
  ALTER TABLE "footer_locales" ADD COLUMN "origin" varchar;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links_locales" ADD CONSTRAINT "footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_link_link_page_idx" ON "footer_legal_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "footer_legal_links_locales_locale_parent_id_unique" ON "footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_legal_links_locales_parent_id_idx" ON "footer_legal_links_locales" USING btree ("_parent_id");
  ALTER TABLE "footer" ADD CONSTRAINT "footer_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "footer_background_idx" ON "footer" USING btree ("background_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "footer_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_legal_links_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer_legal_links_locales" CASCADE;
  ALTER TABLE "footer" DROP CONSTRAINT "footer_background_id_media_id_fk";
  
  DROP INDEX "footer_background_idx";
  ALTER TABLE "footer_columns" DROP COLUMN "icon";
  ALTER TABLE "footer" DROP COLUMN "background_id";
  ALTER TABLE "footer" DROP COLUMN "newsletter_enabled";
  ALTER TABLE "footer_locales" DROP COLUMN "newsletter_title";
  ALTER TABLE "footer_locales" DROP COLUMN "newsletter_text";
  ALTER TABLE "footer_locales" DROP COLUMN "origin";
  DROP TYPE "public"."enum_footer_columns_icon";
  DROP TYPE "public"."enum_footer_legal_links_link_type";
  DROP TYPE "public"."enum_footer_legal_links_link_route";
  DROP TYPE "public"."enum_footer_legal_links_link_style";`)
}
