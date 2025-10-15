import { MigrationInterface, QueryRunner } from "typeorm";

export class FixRecommendationsTable1760030000000 implements MigrationInterface {
    name = 'FixRecommendationsTable1760030000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Drop the old recommendations table and recreate with correct structure
        await queryRunner.query(`DROP TABLE IF EXISTS "recommendations" CASCADE`);
        
        // Create signature type enum
        await queryRunner.query(`CREATE TYPE "public"."recommendations_signature_type_enum" AS ENUM('drawn', 'typed', 'none')`);
        
        // Recreate recommendations table with correct structure
        await queryRunner.query(`
            CREATE TABLE "recommendations" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "invitation_id" uuid NOT NULL,
                "recipient_id" uuid NOT NULL,
                "recommender_name" character varying(255) NOT NULL,
                "recommender_email" character varying(255) NOT NULL,
                "recommender_position" character varying(255),
                "content" text NOT NULL,
                "signature_data" text,
                "signature_type" "public"."recommendations_signature_type_enum" NOT NULL DEFAULT 'none',
                "is_locked" boolean NOT NULL DEFAULT false,
                "status" "public"."recommendations_status_enum" NOT NULL DEFAULT 'draft',
                "pdf_url" character varying(500),
                "submitted_at" TIMESTAMP WITH TIME ZONE,
                "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                CONSTRAINT "PK_23a8d2db26db8cabb6ae9d6cd87" PRIMARY KEY ("id")
            )
        `);
        
        // Add foreign key constraint
        await queryRunner.query(`ALTER TABLE "recommendations" ADD CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551" FOREIGN KEY ("invitation_id") REFERENCES "invitations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recommendations" DROP CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551"`);
        await queryRunner.query(`DROP TABLE "recommendations"`);
        await queryRunner.query(`DROP TYPE "public"."recommendations_signature_type_enum"`);
    }
}