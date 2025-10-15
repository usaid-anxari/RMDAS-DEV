import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1760020529780 implements MigrationInterface {
    name = 'InitialMigration1760020529780'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recommendations" DROP CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551"`);
        await queryRunner.query(`DROP INDEX "public"."ix_user_profiles_owner_type_owner_id"`);
        await queryRunner.query(`DROP INDEX "public"."ix_company_profiles_owner_type_owner_id"`);
        await queryRunner.query(`ALTER TABLE "recommendations" DROP COLUMN "invitation_id"`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "profile_completed" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "created_at" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "created_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "updated_at" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "updated_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "business_profile_completed" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "created_at" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "created_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "updated_at" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "updated_at" SET DEFAULT now()`);
        await queryRunner.query(`CREATE INDEX "IDX_dacb28e54b0d59709d697cc0a0" ON "user_profiles" ("owner_type", "owner_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_ab134b02088efb8736f0b24fdf" ON "company_profiles" ("owner_type", "owner_id") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_ab134b02088efb8736f0b24fdf"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_dacb28e54b0d59709d697cc0a0"`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "updated_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "updated_at" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "created_at" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "company_profiles" ALTER COLUMN "business_profile_completed" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "updated_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "updated_at" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "created_at" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_profiles" ALTER COLUMN "profile_completed" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "recommendations" ADD "invitation_id" uuid`);
        await queryRunner.query(`CREATE INDEX "ix_company_profiles_owner_type_owner_id" ON "company_profiles" ("owner_id", "owner_type") `);
        await queryRunner.query(`CREATE INDEX "ix_user_profiles_owner_type_owner_id" ON "user_profiles" ("owner_id", "owner_type") `);
        await queryRunner.query(`ALTER TABLE "recommendations" ADD CONSTRAINT "FK_d06d7fbed8dde90431b1ba0e551" FOREIGN KEY ("invitation_id") REFERENCES "invitations"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

}
