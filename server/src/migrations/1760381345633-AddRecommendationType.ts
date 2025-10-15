import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRecommendationType1760381345633 implements MigrationInterface {
    name = 'AddRecommendationType1760381345633'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recommendations" ADD "recommendation_type" character varying(100) DEFAULT 'job'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recommendations" DROP COLUMN "recommendation_type"`);
    }
}