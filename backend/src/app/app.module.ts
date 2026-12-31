import { Module } from "@nestjs/common";
import { AuthenticationModule } from "../authentication/authentication.module";
import { AuthorizationModule } from "../authorization/authorization.module";
import { ConfigurationModule } from "../configuration/configuration.module";
import { DatabaseModule } from "../database/database.module";
import { MailerModule } from "../mailer/mailer.module";
import { OtpModule } from "../otp/otp.module";
import { QueueModule } from "../queue/queue.module";
import { SeederModule } from "../seeder/seeder.module";
import { UsersModule } from "../users/users.module";

@Module({
	imports: [
		ConfigurationModule,
		DatabaseModule,
		QueueModule,
		MailerModule,
		UsersModule,
		OtpModule,
		AuthenticationModule,
		AuthorizationModule,
		SeederModule,
	],
})
export class AppModule {}
