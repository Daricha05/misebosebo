import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_newsletter_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_subscribers_status" AS ENUM('pending', 'confirmed');
  CREATE TYPE "public"."enum_subscribers_locale" AS ENUM('fr', 'en', 'mg');
  CREATE TABLE "pages_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_newsletter_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_newsletter_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"note" varchar DEFAULT 'Un e-mail de confirmation vous sera envoyé. Désinscription en un clic depuis chaque newsletter.',
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_newsletter_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"note" varchar DEFAULT 'Un e-mail de confirmation vous sera envoyé. Désinscription en un clic depuis chaque newsletter.',
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"status" "enum_subscribers_status" DEFAULT 'pending' NOT NULL,
  	"locale" "enum_subscribers_locale",
  	"confirmed_at" timestamp(3) with time zone,
  	"brevo_synced" boolean,
  	"requested_at" timestamp(3) with time zone,
  	"source" varchar,
  	"token_hash" varchar,
  	"token_expires" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "events" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "events_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "events_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_meta_image_id" integer;
  ALTER TABLE "_events_v_locales" ADD COLUMN "version_meta_title" varchar;
  ALTER TABLE "_events_v_locales" ADD COLUMN "version_meta_description" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "subscribers_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_image_id" integer;
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_submit" varchar DEFAULT 'Je m’inscris';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_sent" varchar DEFAULT 'Merci ! Confirmez votre inscription grâce au lien que nous venons de vous envoyer par e-mail.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_error" varchar DEFAULT 'Merci d’indiquer une adresse e-mail valide.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_email_subject" varchar DEFAULT 'Confirmez votre inscription à la newsletter';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_email_text" varchar DEFAULT 'Bonjour, vous avez demandé à recevoir les actualités de Discover Fitovinagny. Confirmez votre inscription en ouvrant ce lien (valable 48 heures) :';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_email_button" varchar DEFAULT 'Confirmer mon inscription';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_email_ignore" varchar DEFAULT 'Si vous n’êtes pas à l’origine de cette demande, ignorez simplement ce message : vous ne serez pas inscrit.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_title" varchar DEFAULT 'Newsletter';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_confirm_text" varchar DEFAULT 'Plus qu’une étape : confirmez votre inscription à la newsletter.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_confirmed" varchar DEFAULT 'Votre inscription est confirmée. À bientôt dans votre boîte mail !';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "newsletter_invalid" varchar DEFAULT 'Ce lien n’est plus valide (déjà utilisé ou expiré). Vous pouvez vous réinscrire depuis le site.';
  ALTER TABLE "pages_blocks_newsletter" ADD CONSTRAINT "pages_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter_locales" ADD CONSTRAINT "pages_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter" ADD CONSTRAINT "_pages_v_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter_locales" ADD CONSTRAINT "_pages_v_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_newsletter_order_idx" ON "pages_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "pages_blocks_newsletter_parent_id_idx" ON "pages_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_newsletter_path_idx" ON "pages_blocks_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_newsletter_locales_locale_parent_id_unique" ON "pages_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_newsletter_locales_parent_id_idx" ON "pages_blocks_newsletter_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_order_idx" ON "_pages_v_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_newsletter_parent_id_idx" ON "_pages_v_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_path_idx" ON "_pages_v_blocks_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_newsletter_locales_locale_parent_id_unique" ON "_pages_v_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_locales_parent_id_idx" ON "_pages_v_blocks_newsletter_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subscribers_email_idx" ON "subscribers" USING btree ("email");
  CREATE INDEX "subscribers_token_hash_idx" ON "subscribers" USING btree ("token_hash");
  CREATE INDEX "subscribers_updated_at_idx" ON "subscribers" USING btree ("updated_at");
  CREATE INDEX "subscribers_created_at_idx" ON "subscribers" USING btree ("created_at");
  ALTER TABLE "events" ADD CONSTRAINT "events_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subscribers_fk" FOREIGN KEY ("subscribers_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "events_meta_meta_image_idx" ON "events" USING btree ("meta_image_id");
  CREATE INDEX "_events_v_version_meta_version_meta_image_idx" ON "_events_v" USING btree ("version_meta_image_id");
  CREATE INDEX "payload_locked_documents_rels_subscribers_id_idx" ON "payload_locked_documents_rels" USING btree ("subscribers_id");
  CREATE INDEX "settings_seo_image_idx" ON "settings" USING btree ("seo_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subscribers" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_newsletter" CASCADE;
  DROP TABLE "pages_blocks_newsletter_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter_locales" CASCADE;
  DROP TABLE "subscribers" CASCADE;
  ALTER TABLE "events" DROP CONSTRAINT "events_meta_image_id_media_id_fk";
  
  ALTER TABLE "_events_v" DROP CONSTRAINT "_events_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_subscribers_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_image_id_media_id_fk";
  
  DROP INDEX "events_meta_meta_image_idx";
  DROP INDEX "_events_v_version_meta_version_meta_image_idx";
  DROP INDEX "payload_locked_documents_rels_subscribers_id_idx";
  DROP INDEX "settings_seo_image_idx";
  ALTER TABLE "events" DROP COLUMN "meta_image_id";
  ALTER TABLE "events_locales" DROP COLUMN "meta_title";
  ALTER TABLE "events_locales" DROP COLUMN "meta_description";
  ALTER TABLE "_events_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "_events_v_locales" DROP COLUMN "version_meta_title";
  ALTER TABLE "_events_v_locales" DROP COLUMN "version_meta_description";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "subscribers_id";
  ALTER TABLE "settings" DROP COLUMN "seo_image_id";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_submit";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_sent";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_error";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_email_subject";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_email_text";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_email_button";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_email_ignore";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_title";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_confirm_text";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_confirmed";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "newsletter_invalid";
  DROP TYPE "public"."enum_pages_blocks_newsletter_theme";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_theme";
  DROP TYPE "public"."enum_subscribers_status";
  DROP TYPE "public"."enum_subscribers_locale";`)
}
