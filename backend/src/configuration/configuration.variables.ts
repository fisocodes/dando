import { Transform, Type } from "class-transformer";
import {
	IsBoolean,
	IsEmail,
	IsInt,
	IsNotEmpty,
	IsString,
	Matches,
	Max,
	MaxLength,
	Min,
	MinLength,
} from "class-validator";

export class ConfigurationVariables {
	@Type(() => Number)
	@IsInt()
	@Min(1)
	@Max(65_535)
	APP_PORT!: number;

	@IsString()
	@Matches(
		/^(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<fix>0|[1-9]\d*)$/u,
		{
			message: "version must be in the format major.minor.fix (e.g. 1.4.2)",
		},
	)
	APP_VERSION!: string;

	@IsString()
	@MinLength(32)
	AUTH_JWT_SECRET!: string;

	@Type(() => Number)
	@IsInt()
	@Min(300)
	@Max(900)
	AUTH_JWT_TTL_SECONDS!: number;

	@IsString()
	@IsNotEmpty()
	DATABASE_HOST!: string;

	@IsString()
	@IsNotEmpty()
	DATABASE_NAME!: string;

	@IsString()
	@IsNotEmpty()
	DATABASE_PASSWORD!: string;

	@Type(() => Number)
	@IsInt()
	@Min(1)
	@Max(65_535)
	DATABASE_PORT!: number;

	@IsString()
	@IsNotEmpty()
	DATABASE_USERNAME!: string;

	@IsString()
	@MinLength(10)
	@MaxLength(32)
	OTP_ALPHABET!: string;

	@Type(() => Number)
	@IsInt()
	@Min(6)
	@Max(8)
	OTP_LENGTH!: number;

	@Type(() => Number)
	@IsInt()
	@Min(3)
	@Max(10)
	OTP_MAX_ATTEMPTS!: number;

	@Type(() => Number)
	@IsInt()
	@Min(30)
	@Max(300)
	OTP_RESEND_COOLDOWN_SECONDS!: number;

	@IsString()
	@MinLength(32)
	OTP_SECRET!: string;

	@Type(() => Number)
	@IsInt()
	@Min(300)
	@Max(900)
	OTP_TTL_SECONDS!: number;

	@IsString()
	@IsNotEmpty()
	REDIS_HOST!: string;

	@IsString()
	@IsNotEmpty()
	REDIS_PASSWORD!: string;

	@Type(() => Number)
	@IsInt()
	@Min(1)
	@Max(65_535)
	REDIS_PORT!: number;

	@IsEmail()
	SEEDER_ADMIN_EMAIL!: string;

	@IsEmail()
	SMTP_FROM!: string;

	@IsString()
	@IsNotEmpty()
	SMTP_FROM_NAME!: string;

	@IsString()
	@IsNotEmpty()
	SMTP_HOST!: string;

	@IsString()
	@IsNotEmpty()
	SMTP_PASSWORD!: string;

	@Type(() => Number)
	@IsInt()
	@Min(1)
	@Max(65_535)
	SMTP_PORT!: number;

	@Transform(({ value }) => value === "true" || value === true)
	@IsBoolean()
	SMTP_SECURE!: boolean;

	@IsString()
	@IsNotEmpty()
	SMTP_USER!: string;
}
