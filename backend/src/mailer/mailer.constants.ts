export const MAILER_QUEUE = "mailer";

export const MailerJob = {
	SEND_OTP: "send:otp",
	SEND_WELCOME: "send:welcome",
} as const;

export type MailerOtpJobData = { address: string; code: string };
export type MailerWelcomeJobData = { address: string };
