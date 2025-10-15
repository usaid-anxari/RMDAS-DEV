import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeRecipientIdToVarchar1760020000000 implements MigrationInterface {
    name = 'ChangeRecipientIdToVarchar1760020000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" ALTER COLUMN "recipient_id" TYPE character varying(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" ALTER COLUMN "recipient_id" TYPE uuid USING recipient_id::uuid`);
    }
}