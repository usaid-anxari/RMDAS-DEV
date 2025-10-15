import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeRecipientIdToVarchar1760023698291 implements MigrationInterface {
    name = 'ChangeRecipientIdToVarchar1760023698291'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recipient_id"`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recipient_id" character varying(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitations" DROP COLUMN "recipient_id"`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD "recipient_id" uuid NOT NULL`);
    }

}
