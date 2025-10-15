import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdataRecommendation1760381345632 implements MigrationInterface {
    name = 'UpdataRecommendation1760381345632'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Add new columns as nullable first
        await queryRunner.query(`ALTER TABLE "user_profiles" ADD "owner_id_new" uuid`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ADD "owner_id_new" uuid`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recipient_id_new" uuid`);
        
        // Generate UUIDs for existing records
        await queryRunner.query(`UPDATE "user_profiles" SET "owner_id_new" = gen_random_uuid() WHERE "owner_id_new" IS NULL`);
        await queryRunner.query(`UPDATE "company_profiles" SET "owner_id_new" = gen_random_uuid() WHERE "owner_id_new" IS NULL`);
        
        // Update invitations to use new UUIDs from profiles
        await queryRunner.query(`
            UPDATE "invitations" 
            SET "recipient_id_new" = up."owner_id_new" 
            FROM "user_profiles" up 
            WHERE "invitations"."recipient_id" = up."auth0_id"
        `);
        
        await queryRunner.query(`
            UPDATE "invitations" 
            SET "recipient_id_new" = cp."owner_id_new" 
            FROM "company_profiles" cp 
            WHERE "invitations"."recipient_id" = cp."auth0_id" AND "invitations"."recipient_id_new" IS NULL
        `);
        
        // Generate UUIDs for any remaining NULL values
        await queryRunner.query(`UPDATE "invitations" SET "recipient_id_new" = gen_random_uuid() WHERE "recipient_id_new" IS NULL`);
        
        // Drop old columns and constraints
        await queryRunner.query(`ALTER TABLE "recommendations" DROP CONSTRAINT IF EXISTS "FK_d06d7fbed8dde90431b1ba0e551"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_dacb28e54b0d59709d697cc0a0"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_ab134b02088efb8736f0b24fdf"`);
        
        await queryRunner.query(`ALTER TABLE "user_profiles" DROP COLUMN IF EXISTS "owner_id"`);
        await queryRunner.query(`ALTER TABLE "company_profiles" DROP COLUMN IF EXISTS "owner_id"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recipient_id"`);
        
        // Rename new columns to final names
        await queryRunner.query(`ALTER TABLE "user_profiles" RENAME COLUMN "owner_id_new" TO "owner_id"`);
        await queryRunner.query(`ALTER TABLE "company_profiles" RENAME COLUMN "owner_id_new" TO "owner_id"`);
        await queryRunner.query(`ALTER TABLE "invitations" RENAME COLUMN "recipient_id_new" TO "recipient_id"`);
        
        // Verify no NULL values remain before setting NOT NULL
        await queryRunner.query(`UPDATE "invitations" SET "recipient_id" = gen_random_uuid() WHERE "recipient_id" IS NULL`);
        
        // Set NOT NULL constraints
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "owner_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "owner_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "invitations" ALTER COLUMN "recipient_id" SET NOT NULL`);
        
        // Add recipient_name and recommender_company columns if they don't exist
        await queryRunner.query(`ALTER TABLE "invitations" ADD COLUMN IF NOT EXISTS "recipient_name" character varying(255)`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD COLUMN IF NOT EXISTS "recommender_company" character varying(255)`);
        
        // Create indexes
        await queryRunner.query(`CREATE INDEX "IDX_dacb28e54b0d59709d697cc0a0" ON "user_profiles" ("owner_type", "owner_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_ab134b02088efb8736f0b24fdf" ON "company_profiles" ("owner_type", "owner_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_ab134b02088efb8736f0b24fdf"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_dacb28e54b0d59709d697cc0a0"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN IF EXISTS "recommender_company"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN IF EXISTS "recipient_name"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recipient_id"`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recipient_id" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" DROP COLUMN "owner_id"`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ADD "owner_id" character varying(255) NOT NULL`);
        await queryRunner.query(`CREATE INDEX "IDX_ab134b02088efb8736f0b24fdf" ON "company_profiles" ("owner_id", "owner_type")`);
        await queryRunner.query(`ALTER TABLE "user_profiles" DROP COLUMN "owner_id"`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ADD "owner_id" character varying(255) NOT NULL`);
        await queryRunner.query(`CREATE INDEX "IDX_dacb28e54b0d59709d697cc0a0" ON "user_profiles" ("owner_id", "owner_type")`);
        await queryRunner.query(`ALTER TABLE "recommendations" ADD CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551" FOREIGN KEY ("invitation_id") REFERENCES "invitations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
