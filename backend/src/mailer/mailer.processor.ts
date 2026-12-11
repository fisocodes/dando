import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { createTransport, Transporter } from "nodemailer";

import { ConfigurationService } from "../configuration/configuration.service";

@Processor("mailer")
export class MailerProcessor extends WorkerHost {
	// biome-ignore lint/correctness/noUnusedPrivateClassMembers: used once Auth adds jobs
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

	async process(job: Job): Promise<void> {
		throw new Error(`Unknown mailer job: ${job.name}`);
	}
}
