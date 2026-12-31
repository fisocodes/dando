import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

import { ConfigurationVariables } from "./configuration.variables";

@Injectable()
export class ConfigurationService {
	constructor(
		private readonly _configService: ConfigService<
			ConfigurationVariables,
			true
		>,
	) {}

	get appPort(): number {
		return this._configService.get("APP_PORT");
	}

	get appVersion(): string {
		return this._configService.get("APP_VERSION");
	}

	get authJwtSecret(): string {
		return this._configService.get("AUTH_JWT_SECRET");
	}

	get authJwtTtlSeconds(): number {
		return this._configService.get("AUTH_JWT_TTL_SECONDS");
	}

	get databaseHost(): string {
		return this._configService.get("DATABASE_HOST");
	}

	get databaseName(): string {
		return this._configService.get("DATABASE_NAME");
	}

	get databasePassword(): string {
		return this._configService.get("DATABASE_PASSWORD");
	}

	get databasePort(): number {
		return this._configService.get("DATABASE_PORT");
	}

	get databaseUsername(): string {
		return this._configService.get("DATABASE_USERNAME");
	}

	get otpAlphabet(): string {
		return this._configService.get("OTP_ALPHABET");
	}

	get otpLength(): number {
		return this._configService.get("OTP_LENGTH");
	}

	get otpMaxAttempts(): number {
		return this._configService.get("OTP_MAX_ATTEMPTS");
	}

	get otpResendCooldownSeconds(): number {
		return this._configService.get("OTP_RESEND_COOLDOWN_SECONDS");
	}

	get otpSecret(): string {
		return this._configService.get("OTP_SECRET");
	}

	get otpTtlSeconds(): number {
		return this._configService.get("OTP_TTL_SECONDS");
	}

	get redisHost(): string {
		return this._configService.get("REDIS_HOST");
	}

	get redisPassword(): string {
		return this._configService.get("REDIS_PASSWORD");
	}

	get redisPort(): number {
		return this._configService.get("REDIS_PORT");
	}

	get seederAdminEmail(): string {
		return this._configService.get("SEEDER_ADMIN_EMAIL");
	}

	get smtpFrom(): string {
		return this._configService.get("SMTP_FROM");
	}

	get smtpFromName(): string {
		return this._configService.get("SMTP_FROM_NAME");
	}

	get smtpHost(): string {
		return this._configService.get("SMTP_HOST");
	}

	get smtpPassword(): string {
		return this._configService.get("SMTP_PASSWORD");
	}

	get smtpPort(): number {
		return this._configService.get("SMTP_PORT");
	}

	get smtpSecure(): boolean {
		return this._configService.get("SMTP_SECURE");
	}

	get smtpUser(): string {
		return this._configService.get("SMTP_USER");
	}
}
