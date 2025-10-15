import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProfilesWithIndexesConstraints1678456789012 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // USER PROFILES TABLE
        await queryRunner.query(`
            CREATE TABLE user_profiles (
                auth0_id VARCHAR(255) PRIMARY KEY,
                owner_type VARCHAR(50) NOT NULL DEFAULT 'user',
                owner_id VARCHAR(255) NOT NULL,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255),
                company_name VARCHAR(255),
                job_title VARCHAR(255),
                email VARCHAR(255) NOT NULL,
                phone VARCHAR(50),
                slug VARCHAR(255) NOT NULL,
                profile_completed BOOLEAN DEFAULT false,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await queryRunner.query(`
            ALTER TABLE user_profiles
            ADD CONSTRAINT uq_user_profiles_email UNIQUE(email);
        `);

        await queryRunner.query(`
            ALTER TABLE user_profiles
            ADD CONSTRAINT uq_user_profiles_slug UNIQUE(slug);
        `);

        await queryRunner.query(`
            CREATE INDEX ix_user_profiles_owner_type_owner_id 
            ON user_profiles(owner_type, owner_id);
        `);

        // COMPANY PROFILES TABLE
        await queryRunner.query(`
            CREATE TABLE company_profiles (
                auth0_id VARCHAR(255) PRIMARY KEY,
                owner_type VARCHAR(50) NOT NULL DEFAULT 'company',
                owner_id VARCHAR(255) NOT NULL,
                company_name VARCHAR(255) NOT NULL,
                email VARCHAR(255),
                phone VARCHAR(50),
                address TEXT,
                website VARCHAR(255),
                slug VARCHAR(255) NOT NULL,
                business_profile_completed BOOLEAN DEFAULT false,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await queryRunner.query(`
            ALTER TABLE company_profiles
            ADD CONSTRAINT uq_company_profiles_company_name UNIQUE(company_name);
        `);

        await queryRunner.query(`
            ALTER TABLE company_profiles
            ADD CONSTRAINT uq_company_profiles_slug UNIQUE(slug);
        `);

        await queryRunner.query(`
            CREATE INDEX ix_company_profiles_owner_type_owner_id 
            ON company_profiles(owner_type, owner_id);
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS company_profiles`);
        await queryRunner.query(`DROP TABLE IF EXISTS user_profiles`);
    }
}
