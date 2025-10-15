import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdataDbs1760381850660 implements MigrationInterface {
    name = 'UpdataDbs1760381850660'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "recommendations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "invitation_id" uuid NOT NULL, "recipient_id" uuid NOT NULL, "recommender_name" character varying(255) NOT NULL, "recommender_email" character varying(255) NOT NULL, "recommender_position" character varying(255), "content" text NOT NULL, "signature_data" text, "signature_type" "public"."recommendations_signature_type_enum" NOT NULL DEFAULT 'none', "is_locked" boolean NOT NULL DEFAULT false, "status" "public"."recommendations_status_enum" NOT NULL DEFAULT 'draft', "pdf_url" character varying(500), "submitted_at" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_23a8d2db26db8cabb6ae9d6cd87" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "invitations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "recipient_id" uuid NOT NULL, "recipient_name" character varying(255) NOT NULL, "recipient_type" "public"."invitations_recipient_type_enum" NOT NULL, "recommender_email" character varying(255) NOT NULL, "recommender_name" character varying(255) NOT NULL, "recommender_company" character varying(255), "relationship" "public"."invitations_relationship_enum" NOT NULL DEFAULT 'other', "unique_token" character varying(100) NOT NULL, "personal_message" text, "status" "public"."invitations_status_enum" NOT NULL DEFAULT 'pending', "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_953be1e31d53c1cb16b5738277b" UNIQUE ("unique_token"), CONSTRAINT "PK_5dec98cfdfd562e4ad3648bbb07" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "invitations"`);
        await queryRunner.query(`DROP TABLE "recommendations"`);
    }

}
