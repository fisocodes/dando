import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { createTransport, Transporter } from "nodemailer";
import { render } from "react-email";

import { ConfigurationService } from "../configuration/configuration.service";
import { MAILER_QUEUE, MailerJob, MailerOtpJobData } from "./mailer.constants";
import OtpTemplate from "./templates/otp.template";

@Processor(MAILER_QUEUE)
export class MailerProcessor extends WorkerHost {
	private readonly _transporter: Transporter;

	constructor(private readonly _configurationService: ConfigurationService) {
		super();
		this._transporter = createTransport({
			auth: {
				pass: this._configurationService.smtpPassword,
				user: this._configurationService.smtpUser,
			},
			host: this._configurationService.smtpHost,
			port: this._configurationService.smtpPort,
			secure: this._configurationService.smtpSecure,
		});
	}

	async process(job: Job<unknown>): Promise<void> {
		switch (job.name) {
			case MailerJob.SEND_OTP:
				return this.sendOtp(job.data as MailerOtpJobData);
			default:
				throw new Error(`Unknown mailer job: ${job.name}`);
		}
	}

	private async sendOtp({ address, code }: MailerOtpJobData): Promise<void> {
		const html = await render(
			OtpTemplate({
				code,
				ttlMinutes: Math.floor(this._configurationService.otpTtlSeconds / 60),
			}),
		);
		await this._transporter.sendMail({
			from: {
				address: this._configurationService.smtpFrom,
				name: this._configurationService.smtpFromName,
			},
			html,
			subject: "Your Dando sign-in code",
			text: `Your sign-in code is ${code}`,
			to: address,
		});
	}
}
