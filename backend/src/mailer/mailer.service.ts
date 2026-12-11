import { InjectQueue } from "@nestjs/bullmq";
import { Injectable } from "@nestjs/common";
import { Queue } from "bullmq";

@Injectable()
export class MailerService {
	constructor(
		// biome-ignore lint/correctness/noUnusedPrivateClassMembers: used once Auth adds jobs
		@InjectQueue("mailer") private readonly _mailerQueue: Queue,
	) {}
}
