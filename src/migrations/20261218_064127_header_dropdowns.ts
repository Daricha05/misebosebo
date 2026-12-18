import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_header_nav_children_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_header_nav_children_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_header_nav_children_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_header_nav_children_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_header_nav_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TABLE "header_nav_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_header_nav_children_icon",
  	"link_type" "enum_header_nav_children_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_header_nav_children_link_route",
  	"link_url" varchar,
  	"link_style" "enum_header_nav_children_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "header_nav_children_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "header_nav" ADD COLUMN "icon" "enum_header_nav_icon";
  ALTER TABLE "header_nav_children" ADD CONSTRAINT "header_nav_children_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav_children" ADD CONSTRAINT "header_nav_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_children_locales" ADD CONSTRAINT "header_nav_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_children"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "header_nav_children_order_idx" ON "header_nav_children" USING btree ("_order");
  CREATE INDEX "header_nav_children_parent_id_idx" ON "header_nav_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_children_link_link_page_idx" ON "header_nav_children" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "header_nav_children_locales_locale_parent_id_unique" ON "header_nav_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_nav_children_locales_parent_id_idx" ON "header_nav_children_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "header_nav_children" CASCADE;
  DROP TABLE "header_nav_children_locales" CASCADE;
  ALTER TABLE "header_nav" DROP COLUMN "icon";
  DROP TYPE "public"."enum_header_nav_children_icon";
  DROP TYPE "public"."enum_header_nav_children_link_type";
  DROP TYPE "public"."enum_header_nav_children_link_route";
  DROP TYPE "public"."enum_header_nav_children_link_style";
  DROP TYPE "public"."enum_header_nav_icon";`)
}
