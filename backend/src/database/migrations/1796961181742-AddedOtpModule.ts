import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedOtpModule1796961181742 implements MigrationInterface {
	name = "AddedOtpModule1796961181742";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			`CREATE TYPE "public"."otp_status" AS ENUM('pending', 'verified', 'expired', 'superseded', 'locked')`,
		);
		await queryRunner.query(
			`CREATE TABLE "otp" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP(3) WITH TIME ZONE, "code_hash" character varying NOT NULL, "attempts" integer NOT NULL DEFAULT '0', "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."otp_status" NOT NULL DEFAULT 'pending', "user_id" uuid NOT NULL, CONSTRAINT "PK_32556d9d7b22031d7d0e1fd6723" PRIMARY KEY ("id"))`,
		);
		await queryRunner.query(
			`CREATE UNIQUE INDEX "IDX_cdff73636aab72e812ca12e7f5" ON "otp"  ("user_id") WHERE "deleted_at" IS NULL`,
		);
		await queryRunner.query(
			`ALTER TABLE "otp" ADD CONSTRAINT "FK_258d028d322ea3b856bf9f12f25" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
		);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			`ALTER TABLE "otp" DROP CONSTRAINT "FK_258d028d322ea3b856bf9f12f25"`,
		);
		await queryRunner.query(
			`DROP INDEX "public"."IDX_cdff73636aab72e812ca12e7f5"`,
		);
		await queryRunner.query(`DROP TABLE "otp"`);
		await queryRunner.query(`DROP TYPE "public"."otp_status"`);
	}
}
