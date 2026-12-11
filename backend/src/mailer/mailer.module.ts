import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";

import { MailerProcessor } from "./mailer.processor";
import { MailerService } from "./mailer.service";

@Module({
	imports: [BullModule.registerQueue({ name: "mailer" })],
	providers: [MailerService, MailerProcessor],
	exports: [MailerService],
})
export class MailerModule {}
