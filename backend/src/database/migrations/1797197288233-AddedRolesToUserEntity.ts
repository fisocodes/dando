import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedRolesToUserEntity1797197288233 implements MigrationInterface {
	name = "AddedRolesToUserEntity1797197288233";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			`CREATE TYPE "public"."user_roles" AS ENUM('admin', 'member', 'viewer')`,
		);
		await queryRunner.query(
			`ALTER TABLE "users" ADD "role" "public"."user_roles" NOT NULL DEFAULT 'viewer'`,
		);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "role"`);
		await queryRunner.query(`DROP TYPE "public"."user_roles"`);
	}
}
