import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCompanyAndRecipientNameToInvitations1759756330025 implements MigrationInterface {
    name = 'AddCompanyAndRecipientNameToInvitations1759756330025'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recipient_name" character varying(255)`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recommender_company" character varying(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recommender_company"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recipient_name"`);
    }
}