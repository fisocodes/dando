import { OnWorkerEvent, Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { createTransport, Transporter } from "nodemailer";
import { render } from "react-email";
import { ConfigurationService } from "../configuration/configuration.service";
import {
	MAILER_QUEUE,
	MailerJob,
	MailerOtpJobData,
	MailerWelcomeJobData,
} from "./mailer.constants";
import OtpTemplate from "./templates/otp.template";
import WelcomeTemplate from "./templates/welcome.template";

@Processor(MAILER_QUEUE)
export class MailerProcessor extends WorkerHost {
	private readonly _transporter: Transporter;
	private readonly _logger: Logger = new Logger(MailerProcessor.name);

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
			case MailerJob.SEND_WELCOME:
				return this.sendWelcome(job.data as MailerWelcomeJobData);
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

	private async sendWelcome({ address }: MailerWelcomeJobData): Promise<void> {
		const html = await render(WelcomeTemplate({ address }));

		await this._transporter.sendMail({
			from: {
				address: this._configurationService.smtpFrom,
				name: this._configurationService.smtpFromName,
			},
			html,
			subject: "Welcome to Dando!",
			text: `Welcome to Dando! You can now sign in with ${address}. You will receive a code each time, so you do not need a password.`,
			to: address,
		});
	}

	@OnWorkerEvent("failed")
	onFailed(job: Job | undefined, error: Error): void {
		const attempts = job?.opts.attempts ?? 1;
		const message = `${job?.name} (${job?.id}) failed, attempt ${job?.attemptsMade} of ${attempts}: ${error.message}`;

		if (job && job.attemptsMade < attempts) {
			this._logger.warn(message);
		} else {
			this._logger.error(message, error.stack);
		}
	}
}
