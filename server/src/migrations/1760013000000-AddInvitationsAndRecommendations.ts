import { MigrationInterface, QueryRunner } from "typeorm";

export class AddInvitationsAndRecommendations1760013000000 implements MigrationInterface {
    name = 'AddInvitationsAndRecommendations1760013000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "hello" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "message" character varying(255) NOT NULL, CONSTRAINT "PK_8a11c3956fec7db6df1a0244e5f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."invitations_recipient_type_enum" AS ENUM('user', 'company')`);
        await queryRunner.query(`CREATE TYPE "public"."invitations_status_enum" AS ENUM('pending', 'completed', 'expired')`);
        await queryRunner.query(`CREATE TYPE "public"."invitations_relationship_enum" AS ENUM('professor', 'mentor', 'colleague', 'manager', 'supervisor', 'other')`);
        await queryRunner.query(`CREATE TABLE "invitations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "recipient_id" uuid NOT NULL, "recipient_type" "public"."invitations_recipient_type_enum" NOT NULL, "recommender_email" character varying(255) NOT NULL, "recommender_name" character varying(255) NOT NULL, "relationship" "public"."invitations_relationship_enum" NOT NULL DEFAULT 'other', "unique_token" character varying(100) NOT NULL, "personal_message" text, "status" "public"."invitations_status_enum" NOT NULL DEFAULT 'pending', "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_953be1e31d53c1cb16b5738277b" UNIQUE ("unique_token"), CONSTRAINT "PK_5dec98cfdfd562e4ad3648bbb07" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."recommendations_recipient_type_enum" AS ENUM('user', 'company')`);
        await queryRunner.query(`CREATE TYPE "public"."recommendations_status_enum" AS ENUM('draft', 'completed')`);
        await queryRunner.query(`CREATE TABLE "recommendations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "recipient_type" "public"."recommendations_recipient_type_enum" NOT NULL, "recipient_id" uuid NOT NULL, "recommender_name" character varying(255) NOT NULL, "recommender_email" character varying(255) NOT NULL, "recommender_title" character varying(255), "recommender_company" character varying(255), "original_content" text NOT NULL, "final_content" text NOT NULL, "ai_corrected" boolean NOT NULL DEFAULT false, "ai_corrections_applied" jsonb, "status" "public"."recommendations_status_enum" NOT NULL DEFAULT 'draft', "is_featured" boolean NOT NULL DEFAULT false, "is_deleted" boolean NOT NULL DEFAULT false, "drafted_at" TIMESTAMP WITH TIME ZONE, "submitted_at" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP WITH TIME ZONE, "invitation_id" uuid, CONSTRAINT "PK_23a8d2db26db8cabb6ae9d6cd87" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "recommendations" ADD CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551" FOREIGN KEY ("invitation_id") REFERENCES "invitations"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recommendations" DROP CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551"`);
        await queryRunner.query(`DROP TABLE "recommendations"`);
        await queryRunner.query(`DROP TYPE "public"."recommendations_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."recommendations_recipient_type_enum"`);
        await queryRunner.query(`DROP TABLE "invitations"`);
        await queryRunner.query(`DROP TYPE "public"."invitations_relationship_enum"`);
        await queryRunner.query(`DROP TYPE "public"."invitations_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."invitations_recipient_type_enum"`);
        await queryRunner.query(`DROP TABLE "hello"`);
    }
}