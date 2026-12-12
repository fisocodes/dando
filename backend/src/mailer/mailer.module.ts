import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { MAILER_QUEUE } from "./mailer.constants";
import { MailerProcessor } from "./mailer.processor";
import { MailerService } from "./mailer.service";

@Module({
	imports: [BullModule.registerQueue({ name: MAILER_QUEUE })],
	providers: [MailerService, MailerProcessor],
	exports: [MailerService],
})
export class MailerModule {}
