import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_artists_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_artists_source" AS ENUM('event', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_artists_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_artists_source" AS ENUM('event', 'manual');
  CREATE TYPE "public"."enum_artists_links_network" AS ENUM('facebook', 'instagram', 'youtube', 'tiktok', 'spotify', 'soundcloud', 'website');
  CREATE TABLE "pages_blocks_artists" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_artists_theme" DEFAULT 'light',
  	"source" "enum_pages_blocks_artists_source" DEFAULT 'event',
  	"event_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_artists_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_artists" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_artists_theme" DEFAULT 'light',
  	"source" "enum__pages_v_blocks_artists_source" DEFAULT 'event',
  	"event_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_artists_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "artists_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" "enum_artists_links_network" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  ALTER TABLE "pages_blocks_partners" ADD COLUMN "empty_slots" numeric DEFAULT 4;
  ALTER TABLE "pages_rels" ADD COLUMN "artists_id" integer;
  ALTER TABLE "_pages_v_blocks_partners" ADD COLUMN "empty_slots" numeric DEFAULT 4;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "artists_id" integer;
  ALTER TABLE "events_program_sessions" ADD COLUMN "place_id" integer;
  ALTER TABLE "_events_v_version_program_sessions" ADD COLUMN "place_id" integer;
  ALTER TABLE "artists" ADD COLUMN "generate_slug" boolean DEFAULT true;
  ALTER TABLE "artists" ADD COLUMN "slug" varchar;
  -- Artistes existants : slug provisoire « nom-id » (unique), modifiable ensuite dans l'admin
  UPDATE "artists" SET "slug" = trim(both '-' from regexp_replace(lower("name"), '[^a-z0-9]+', '-', 'g')) || '-' || "id" WHERE "slug" IS NULL;
  ALTER TABLE "artists" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "artists" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "artists" ADD COLUMN "is_demo" boolean DEFAULT false;
  ALTER TABLE "artists_locales" ADD COLUMN "discipline" varchar;
  ALTER TABLE "artists_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "artists_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "ui_labels_locales" ADD COLUMN "partners_institutional" varchar DEFAULT 'Partenaires institutionnels';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "partners_sponsor" varchar DEFAULT 'Sponsors officiels';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "partners_media" varchar DEFAULT 'Partenaires médias';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "partners_tourism" varchar DEFAULT 'Partenaires touristiques';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "event_program" varchar DEFAULT 'Programme';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "program_with" varchar DEFAULT 'Avec';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "artists_soon" varchar DEFAULT 'La programmation sera annoncée prochainement.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "artist_on_stage" varchar DEFAULT 'Au programme';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "artist_links" varchar DEFAULT 'Écouter et suivre';
  ALTER TABLE "pages_blocks_artists" ADD CONSTRAINT "pages_blocks_artists_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_artists" ADD CONSTRAINT "pages_blocks_artists_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_artists_locales" ADD CONSTRAINT "pages_blocks_artists_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_artists" ADD CONSTRAINT "_pages_v_blocks_artists_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_artists" ADD CONSTRAINT "_pages_v_blocks_artists_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_artists_locales" ADD CONSTRAINT "_pages_v_blocks_artists_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artists_links" ADD CONSTRAINT "artists_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_artists_order_idx" ON "pages_blocks_artists" USING btree ("_order");
  CREATE INDEX "pages_blocks_artists_parent_id_idx" ON "pages_blocks_artists" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_artists_path_idx" ON "pages_blocks_artists" USING btree ("_path");
  CREATE INDEX "pages_blocks_artists_event_idx" ON "pages_blocks_artists" USING btree ("event_id");
  CREATE UNIQUE INDEX "pages_blocks_artists_locales_locale_parent_id_unique" ON "pages_blocks_artists_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_artists_locales_parent_id_idx" ON "pages_blocks_artists_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_artists_order_idx" ON "_pages_v_blocks_artists" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_artists_parent_id_idx" ON "_pages_v_blocks_artists" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_artists_path_idx" ON "_pages_v_blocks_artists" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_artists_event_idx" ON "_pages_v_blocks_artists" USING btree ("event_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_artists_locales_locale_parent_id_unique" ON "_pages_v_blocks_artists_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_artists_locales_parent_id_idx" ON "_pages_v_blocks_artists_locales" USING btree ("_parent_id");
  CREATE INDEX "artists_links_order_idx" ON "artists_links" USING btree ("_order");
  CREATE INDEX "artists_links_parent_id_idx" ON "artists_links" USING btree ("_parent_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_artists_fk" FOREIGN KEY ("artists_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_artists_fk" FOREIGN KEY ("artists_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_program_sessions" ADD CONSTRAINT "events_program_sessions_place_id_listings_id_fk" FOREIGN KEY ("place_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_version_program_sessions" ADD CONSTRAINT "_events_v_version_program_sessions_place_id_listings_id_fk" FOREIGN KEY ("place_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artists" ADD CONSTRAINT "artists_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_rels_artists_id_idx" ON "pages_rels" USING btree ("artists_id");
  CREATE INDEX "_pages_v_rels_artists_id_idx" ON "_pages_v_rels" USING btree ("artists_id");
  CREATE INDEX "events_program_sessions_place_idx" ON "events_program_sessions" USING btree ("place_id");
  CREATE INDEX "_events_v_version_program_sessions_place_idx" ON "_events_v_version_program_sessions" USING btree ("place_id");
  CREATE UNIQUE INDEX "artists_slug_idx" ON "artists" USING btree ("slug");
  CREATE INDEX "artists_meta_meta_image_idx" ON "artists" USING btree ("meta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_artists" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_artists_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_artists" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_artists_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artists_links" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_artists" CASCADE;
  DROP TABLE "pages_blocks_artists_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_artists" CASCADE;
  DROP TABLE "_pages_v_blocks_artists_locales" CASCADE;
  DROP TABLE "artists_links" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_artists_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_artists_fk";
  
  ALTER TABLE "events_program_sessions" DROP CONSTRAINT "events_program_sessions_place_id_listings_id_fk";
  
  ALTER TABLE "_events_v_version_program_sessions" DROP CONSTRAINT "_events_v_version_program_sessions_place_id_listings_id_fk";
  
  ALTER TABLE "artists" DROP CONSTRAINT "artists_meta_image_id_media_id_fk";
  
  DROP INDEX "pages_rels_artists_id_idx";
  DROP INDEX "_pages_v_rels_artists_id_idx";
  DROP INDEX "events_program_sessions_place_idx";
  DROP INDEX "_events_v_version_program_sessions_place_idx";
  DROP INDEX "artists_slug_idx";
  DROP INDEX "artists_meta_meta_image_idx";
  ALTER TABLE "pages_blocks_partners" DROP COLUMN "empty_slots";
  ALTER TABLE "pages_rels" DROP COLUMN "artists_id";
  ALTER TABLE "_pages_v_blocks_partners" DROP COLUMN "empty_slots";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "artists_id";
  ALTER TABLE "events_program_sessions" DROP COLUMN "place_id";
  ALTER TABLE "_events_v_version_program_sessions" DROP COLUMN "place_id";
  ALTER TABLE "artists" DROP COLUMN "generate_slug";
  ALTER TABLE "artists" DROP COLUMN "slug";
  ALTER TABLE "artists" DROP COLUMN "meta_image_id";
  ALTER TABLE "artists" DROP COLUMN "is_demo";
  ALTER TABLE "artists_locales" DROP COLUMN "discipline";
  ALTER TABLE "artists_locales" DROP COLUMN "meta_title";
  ALTER TABLE "artists_locales" DROP COLUMN "meta_description";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "partners_institutional";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "partners_sponsor";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "partners_media";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "partners_tourism";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "event_program";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "program_with";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "artists_soon";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "artist_on_stage";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "artist_links";
  DROP TYPE "public"."enum_pages_blocks_artists_theme";
  DROP TYPE "public"."enum_pages_blocks_artists_source";
  DROP TYPE "public"."enum__pages_v_blocks_artists_theme";
  DROP TYPE "public"."enum__pages_v_blocks_artists_source";
  DROP TYPE "public"."enum_artists_links_network";`)
}
