import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "listings_stay_amenities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_listings_v_version_stay_amenities" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "listings_stay_amenities" CASCADE;
  DROP TABLE "_listings_v_version_stay_amenities" CASCADE;
  ALTER TABLE "listings_rels" ADD COLUMN "taxonomies_id" integer;
  ALTER TABLE "_listings_v_rels" ADD COLUMN "taxonomies_id" integer;
  ALTER TABLE "listings_rels" ADD CONSTRAINT "listings_rels_taxonomies_fk" FOREIGN KEY ("taxonomies_id") REFERENCES "public"."taxonomies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v_rels" ADD CONSTRAINT "_listings_v_rels_taxonomies_fk" FOREIGN KEY ("taxonomies_id") REFERENCES "public"."taxonomies"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "listings_rels_taxonomies_id_idx" ON "listings_rels" USING btree ("taxonomies_id");
  CREATE INDEX "_listings_v_rels_taxonomies_id_idx" ON "_listings_v_rels" USING btree ("taxonomies_id");
  ALTER TABLE "listings" DROP COLUMN "place_sub";
  ALTER TABLE "listings" DROP COLUMN "restaurant_sub";
  ALTER TABLE "listings" DROP COLUMN "stay_sub";
  ALTER TABLE "listings" DROP COLUMN "activity_sub";
  ALTER TABLE "listings" DROP COLUMN "artisan_sub";
  ALTER TABLE "_listings_v" DROP COLUMN "version_place_sub";
  ALTER TABLE "_listings_v" DROP COLUMN "version_restaurant_sub";
  ALTER TABLE "_listings_v" DROP COLUMN "version_stay_sub";
  ALTER TABLE "_listings_v" DROP COLUMN "version_activity_sub";
  ALTER TABLE "_listings_v" DROP COLUMN "version_artisan_sub";
  DROP TYPE "public"."enum_listings_stay_amenities";
  DROP TYPE "public"."enum_listings_place_sub";
  DROP TYPE "public"."enum_listings_restaurant_sub";
  DROP TYPE "public"."enum_listings_stay_sub";
  DROP TYPE "public"."enum_listings_activity_sub";
  DROP TYPE "public"."enum_listings_artisan_sub";
  DROP TYPE "public"."enum__listings_v_version_stay_amenities";
  DROP TYPE "public"."enum__listings_v_version_place_sub";
  DROP TYPE "public"."enum__listings_v_version_restaurant_sub";
  DROP TYPE "public"."enum__listings_v_version_stay_sub";
  DROP TYPE "public"."enum__listings_v_version_activity_sub";
  DROP TYPE "public"."enum__listings_v_version_artisan_sub";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_listings_stay_amenities" AS ENUM('wifi', 'resto', 'parking', 'garden', 'beach', 'shuttle', 'guide', 'view', 'fan', 'ac');
  CREATE TYPE "public"."enum_listings_place_sub" AS ENUM('beach', 'water', 'village', 'nature', 'heritage', 'view');
  CREATE TYPE "public"."enum_listings_restaurant_sub" AS ENUM('seafood', 'malagasy', 'street', 'cafe');
  CREATE TYPE "public"."enum_listings_stay_sub" AS ENUM('hotel', 'lodge', 'guest', 'home', 'unusual');
  CREATE TYPE "public"."enum_listings_activity_sub" AS ENUM('excursion', 'hike', 'nature', 'water', 'culture', 'guided', 'craft');
  CREATE TYPE "public"."enum_listings_artisan_sub" AS ENUM('weaving', 'paper', 'basket', 'wood');
  CREATE TYPE "public"."enum__listings_v_version_stay_amenities" AS ENUM('wifi', 'resto', 'parking', 'garden', 'beach', 'shuttle', 'guide', 'view', 'fan', 'ac');
  CREATE TYPE "public"."enum__listings_v_version_place_sub" AS ENUM('beach', 'water', 'village', 'nature', 'heritage', 'view');
  CREATE TYPE "public"."enum__listings_v_version_restaurant_sub" AS ENUM('seafood', 'malagasy', 'street', 'cafe');
  CREATE TYPE "public"."enum__listings_v_version_stay_sub" AS ENUM('hotel', 'lodge', 'guest', 'home', 'unusual');
  CREATE TYPE "public"."enum__listings_v_version_activity_sub" AS ENUM('excursion', 'hike', 'nature', 'water', 'culture', 'guided', 'craft');
  CREATE TYPE "public"."enum__listings_v_version_artisan_sub" AS ENUM('weaving', 'paper', 'basket', 'wood');
  CREATE TABLE "listings_stay_amenities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_listings_stay_amenities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_listings_v_version_stay_amenities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__listings_v_version_stay_amenities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "listings_rels" DROP CONSTRAINT "listings_rels_taxonomies_fk";
  
  ALTER TABLE "_listings_v_rels" DROP CONSTRAINT "_listings_v_rels_taxonomies_fk";
  
  DROP INDEX "listings_rels_taxonomies_id_idx";
  DROP INDEX "_listings_v_rels_taxonomies_id_idx";
  ALTER TABLE "listings" ADD COLUMN "place_sub" "enum_listings_place_sub";
  ALTER TABLE "listings" ADD COLUMN "restaurant_sub" "enum_listings_restaurant_sub";
  ALTER TABLE "listings" ADD COLUMN "stay_sub" "enum_listings_stay_sub";
  ALTER TABLE "listings" ADD COLUMN "activity_sub" "enum_listings_activity_sub";
  ALTER TABLE "listings" ADD COLUMN "artisan_sub" "enum_listings_artisan_sub";
  ALTER TABLE "_listings_v" ADD COLUMN "version_place_sub" "enum__listings_v_version_place_sub";
  ALTER TABLE "_listings_v" ADD COLUMN "version_restaurant_sub" "enum__listings_v_version_restaurant_sub";
  ALTER TABLE "_listings_v" ADD COLUMN "version_stay_sub" "enum__listings_v_version_stay_sub";
  ALTER TABLE "_listings_v" ADD COLUMN "version_activity_sub" "enum__listings_v_version_activity_sub";
  ALTER TABLE "_listings_v" ADD COLUMN "version_artisan_sub" "enum__listings_v_version_artisan_sub";
  ALTER TABLE "listings_stay_amenities" ADD CONSTRAINT "listings_stay_amenities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v_version_stay_amenities" ADD CONSTRAINT "_listings_v_version_stay_amenities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_listings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "listings_stay_amenities_order_idx" ON "listings_stay_amenities" USING btree ("order");
  CREATE INDEX "listings_stay_amenities_parent_idx" ON "listings_stay_amenities" USING btree ("parent_id");
  CREATE INDEX "_listings_v_version_stay_amenities_order_idx" ON "_listings_v_version_stay_amenities" USING btree ("order");
  CREATE INDEX "_listings_v_version_stay_amenities_parent_idx" ON "_listings_v_version_stay_amenities" USING btree ("parent_id");
  ALTER TABLE "listings_rels" DROP COLUMN "taxonomies_id";
  ALTER TABLE "_listings_v_rels" DROP COLUMN "taxonomies_id";`)
}
