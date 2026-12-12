import { AuthenticationModule as NestJsAuthenticationModule } from "@nestjs/authentication";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigurationService } from "../configuration/configuration.service";
import { MailerModule } from "../mailer/mailer.module";
import { OtpModule } from "../otp/otp.module";
import { UsersModule } from "../users/users.module";
import { AuthenticationController } from "./authentication.controller";
import { AuthenticationService } from "./authentication.service";
import { JwtProvider } from "./jwt.provider";
import { RefreshToken } from "./refresh-token.entity";
import { RefreshTokenStore } from "./refresh-token.store";

@Module({
	imports: [
		NestJsAuthenticationModule.forRootAsync({
			inject: [ConfigurationService],
			useFactory: (configurationService: ConfigurationService) => ({
				accessToken: {
					key: configurationService.authJwtSecret,
					issuer: "dando",
					ttl: configurationService.authJwtTtlSeconds * 1000,
				},
				refreshToken: { ttl: "30d", absoluteTtl: "90d" },
			}),
		}),
		UsersModule,
		OtpModule,
		MailerModule,
		TypeOrmModule.forFeature([RefreshToken]),
	],
	controllers: [AuthenticationController],
	providers: [JwtProvider, AuthenticationService, RefreshTokenStore],
})
export class AuthenticationModule {}
