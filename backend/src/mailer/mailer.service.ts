import { InjectQueue } from "@nestjs/bullmq";
import { Injectable } from "@nestjs/common";
import { Queue } from "bullmq";
import { MAILER_QUEUE, MailerJob, MailerOtpJobData } from "./mailer.constants";

@Injectable()
export class MailerService {
	constructor(
		@InjectQueue(MAILER_QUEUE) private readonly _mailerQueue: Queue,
	) {}

	async sendOtp(data: MailerOtpJobData): Promise<void> {
		await this._mailerQueue.add(MailerJob.SEND_OTP, data, {
			attempts: 3,
			backoff: { delay: 1000, type: "exponential" },
			removeOnComplete: true,
			removeOnFail: { age: 3600 },
		});
	}
}
