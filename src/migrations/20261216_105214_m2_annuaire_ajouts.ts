import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_submission_form_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_submission_form_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_taxonomies_kind" AS ENUM('type', 'sub', 'amenity');
  CREATE TYPE "public"."enum_taxonomies_listing_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum_taxonomies_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_submissions_status" AS ENUM('new', 'accepted', 'rejected');
  CREATE TYPE "public"."enum_submissions_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TABLE "pages_blocks_submission_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_submission_form_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_submission_form_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"rights_text" varchar DEFAULT 'Je certifie détenir les droits sur ces photos et l’accord des personnes reconnaissables.',
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_submission_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_submission_form_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_submission_form_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"rights_text" varchar DEFAULT 'Je certifie détenir les droits sur ces photos et l’accord des personnes reconnaissables.',
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "taxonomies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_taxonomies_kind" NOT NULL,
  	"listing_type" "enum_taxonomies_listing_type",
  	"key" varchar NOT NULL,
  	"icon" "enum_taxonomies_icon" DEFAULT 'arrow',
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "taxonomies_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_submissions_status" DEFAULT 'new' NOT NULL,
  	"listing_id" integer,
  	"type" "enum_submissions_type" NOT NULL,
  	"name" varchar NOT NULL,
  	"town" varchar,
  	"address" varchar,
  	"description" varchar NOT NULL,
  	"contact_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"whatsapp" varchar,
  	"website" varchar,
  	"rights_declared" boolean,
  	"locale" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "submissions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "listings" ADD COLUMN "sub_id" integer;
  ALTER TABLE "_listings_v" ADD COLUMN "version_sub_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "taxonomies_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "submissions_id" integer;
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_type" varchar DEFAULT 'Type d’établissement';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_biz_name" varchar DEFAULT 'Nom de l’établissement';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_town" varchar DEFAULT 'Commune';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_address" varchar DEFAULT 'Adresse';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_description" varchar DEFAULT 'Présentation (20 caractères min.)';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_phone" varchar DEFAULT 'Téléphone';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_website" varchar DEFAULT 'Site web ou page Facebook';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_photos" varchar DEFAULT 'Photos (4 max., JPG / PNG / WebP, 4 Mo chacune)';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "form_required" varchar DEFAULT '* champs obligatoires';
  ALTER TABLE "pages_blocks_submission_form" ADD CONSTRAINT "pages_blocks_submission_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_submission_form_locales" ADD CONSTRAINT "pages_blocks_submission_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_submission_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_submission_form" ADD CONSTRAINT "_pages_v_blocks_submission_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_submission_form_locales" ADD CONSTRAINT "_pages_v_blocks_submission_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_submission_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "taxonomies_locales" ADD CONSTRAINT "taxonomies_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."taxonomies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "submissions" ADD CONSTRAINT "submissions_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "submissions_rels" ADD CONSTRAINT "submissions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "submissions_rels" ADD CONSTRAINT "submissions_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_submission_form_order_idx" ON "pages_blocks_submission_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_submission_form_parent_id_idx" ON "pages_blocks_submission_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_submission_form_path_idx" ON "pages_blocks_submission_form" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_submission_form_locales_locale_parent_id_unique" ON "pages_blocks_submission_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_submission_form_locales_parent_id_idx" ON "pages_blocks_submission_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_submission_form_order_idx" ON "_pages_v_blocks_submission_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_submission_form_parent_id_idx" ON "_pages_v_blocks_submission_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_submission_form_path_idx" ON "_pages_v_blocks_submission_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_submission_form_locales_locale_parent_id_uni" ON "_pages_v_blocks_submission_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_submission_form_locales_parent_id_idx" ON "_pages_v_blocks_submission_form_locales" USING btree ("_parent_id");
  CREATE INDEX "taxonomies_key_idx" ON "taxonomies" USING btree ("key");
  CREATE INDEX "taxonomies_updated_at_idx" ON "taxonomies" USING btree ("updated_at");
  CREATE INDEX "taxonomies_created_at_idx" ON "taxonomies" USING btree ("created_at");
  CREATE UNIQUE INDEX "taxonomies_locales_locale_parent_id_unique" ON "taxonomies_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "taxonomies_locales_parent_id_idx" ON "taxonomies_locales" USING btree ("_parent_id");
  CREATE INDEX "submissions_listing_idx" ON "submissions" USING btree ("listing_id");
  CREATE INDEX "submissions_updated_at_idx" ON "submissions" USING btree ("updated_at");
  CREATE INDEX "submissions_created_at_idx" ON "submissions" USING btree ("created_at");
  CREATE INDEX "submissions_rels_order_idx" ON "submissions_rels" USING btree ("order");
  CREATE INDEX "submissions_rels_parent_idx" ON "submissions_rels" USING btree ("parent_id");
  CREATE INDEX "submissions_rels_path_idx" ON "submissions_rels" USING btree ("path");
  CREATE INDEX "submissions_rels_media_id_idx" ON "submissions_rels" USING btree ("media_id");
  ALTER TABLE "listings" ADD CONSTRAINT "listings_sub_id_taxonomies_id_fk" FOREIGN KEY ("sub_id") REFERENCES "public"."taxonomies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_listings_v" ADD CONSTRAINT "_listings_v_version_sub_id_taxonomies_id_fk" FOREIGN KEY ("version_sub_id") REFERENCES "public"."taxonomies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_taxonomies_fk" FOREIGN KEY ("taxonomies_id") REFERENCES "public"."taxonomies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_submissions_fk" FOREIGN KEY ("submissions_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "listings_sub_idx" ON "listings" USING btree ("sub_id");
  CREATE INDEX "_listings_v_version_version_sub_idx" ON "_listings_v" USING btree ("version_sub_id");
  CREATE INDEX "payload_locked_documents_rels_taxonomies_id_idx" ON "payload_locked_documents_rels" USING btree ("taxonomies_id");
  CREATE INDEX "payload_locked_documents_rels_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("submissions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_submission_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_submission_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_submission_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_submission_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "taxonomies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "taxonomies_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "submissions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "submissions_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_submission_form" CASCADE;
  DROP TABLE "pages_blocks_submission_form_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_submission_form" CASCADE;
  DROP TABLE "_pages_v_blocks_submission_form_locales" CASCADE;
  DROP TABLE "taxonomies" CASCADE;
  DROP TABLE "taxonomies_locales" CASCADE;
  DROP TABLE "submissions" CASCADE;
  DROP TABLE "submissions_rels" CASCADE;
  ALTER TABLE "listings" DROP CONSTRAINT "listings_sub_id_taxonomies_id_fk";
  
  ALTER TABLE "_listings_v" DROP CONSTRAINT "_listings_v_version_sub_id_taxonomies_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_taxonomies_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_submissions_fk";
  
  DROP INDEX "listings_sub_idx";
  DROP INDEX "_listings_v_version_version_sub_idx";
  DROP INDEX "payload_locked_documents_rels_taxonomies_id_idx";
  DROP INDEX "payload_locked_documents_rels_submissions_id_idx";
  ALTER TABLE "listings" DROP COLUMN "sub_id";
  ALTER TABLE "_listings_v" DROP COLUMN "version_sub_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "taxonomies_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "submissions_id";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_type";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_biz_name";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_town";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_address";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_description";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_phone";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_website";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_photos";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "form_required";
  DROP TYPE "public"."enum_pages_blocks_submission_form_theme";
  DROP TYPE "public"."enum__pages_v_blocks_submission_form_theme";
  DROP TYPE "public"."enum_taxonomies_kind";
  DROP TYPE "public"."enum_taxonomies_listing_type";
  DROP TYPE "public"."enum_taxonomies_icon";
  DROP TYPE "public"."enum_submissions_status";
  DROP TYPE "public"."enum_submissions_type";`)
}
