import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"priority" numeric,
  	"slug" varchar,
  	"listing_type" varchar,
  	"is_demo" boolean,
  	"cover_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"search_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "search_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"listings_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "search_id" integer;
  ALTER TABLE "ui_labels_locales" ADD COLUMN "close" varchar DEFAULT 'Fermer';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "prev" varchar DEFAULT 'Précédent';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "next" varchar DEFAULT 'Suivant';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_title" varchar DEFAULT 'Rechercher dans Fitovinagny';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_hint" varchar DEFAULT 'Recherches fréquentes';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_popular" varchar DEFAULT 'Plage, Pirogue, Café, Festival, Lodge';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_none" varchar DEFAULT 'Aucun résultat. Essayez « plage », « café » ou « pirogue ».';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_keys" varchar DEFAULT '↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_pages" varchar DEFAULT 'Pages';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_listings" varchar DEFAULT 'Fiches';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_events" varchar DEFAULT 'Événements';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "search_news" varchar DEFAULT 'Actualités';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip" varchar DEFAULT 'Mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_empty" varchar DEFAULT 'Touchez le cœur d’une fiche pour l’enregistrer ici et construire votre voyage.';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_add" varchar DEFAULT 'Ajouter à mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_added" varchar DEFAULT 'Ajouté à mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_removed" varchar DEFAULT 'Retiré de mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_share" varchar DEFAULT 'Partager mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_copied" varchar DEFAULT 'Lien copié';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_shared" varchar DEFAULT 'Voyage partagé';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_save_all" varchar DEFAULT 'Tout ajouter à mon voyage';
  ALTER TABLE "ui_labels_locales" ADD COLUMN "trip_mine" varchar DEFAULT 'Voir mon voyage';
  ALTER TABLE "search" ADD CONSTRAINT "search_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_locales" ADD CONSTRAINT "search_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_listings_fk" FOREIGN KEY ("listings_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  CREATE INDEX "search_cover_idx" ON "search" USING btree ("cover_id");
  CREATE INDEX "search_updated_at_idx" ON "search" USING btree ("updated_at");
  CREATE INDEX "search_created_at_idx" ON "search" USING btree ("created_at");
  CREATE UNIQUE INDEX "search_locales_locale_parent_id_unique" ON "search_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "search_locales_parent_id_idx" ON "search_locales" USING btree ("_parent_id");
  CREATE INDEX "search_rels_order_idx" ON "search_rels" USING btree ("order");
  CREATE INDEX "search_rels_parent_idx" ON "search_rels" USING btree ("parent_id");
  CREATE INDEX "search_rels_path_idx" ON "search_rels" USING btree ("path");
  CREATE INDEX "search_rels_pages_id_idx" ON "search_rels" USING btree ("pages_id");
  CREATE INDEX "search_rels_listings_id_idx" ON "search_rels" USING btree ("listings_id");
  CREATE INDEX "search_rels_events_id_idx" ON "search_rels" USING btree ("events_id");
  CREATE INDEX "search_rels_posts_id_idx" ON "search_rels" USING btree ("posts_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_fk" FOREIGN KEY ("search_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_search_id_idx" ON "payload_locked_documents_rels" USING btree ("search_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "search" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "search_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "search_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "search" CASCADE;
  DROP TABLE "search_locales" CASCADE;
  DROP TABLE "search_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_search_fk";
  
  DROP INDEX "payload_locked_documents_rels_search_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "search_id";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "close";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "prev";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "next";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_title";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_hint";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_popular";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_none";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_keys";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_pages";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_listings";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_events";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "search_news";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_empty";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_add";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_added";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_removed";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_share";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_copied";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_shared";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_save_all";
  ALTER TABLE "ui_labels_locales" DROP COLUMN "trip_mine";`)
}
