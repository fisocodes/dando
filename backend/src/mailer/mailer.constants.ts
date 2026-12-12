export const MAILER_QUEUE = "mailer";

export const MailerJob = {
	SEND_OTP: "send:otp",
} as const;

export type MailerOtpJobData = { address: string; code: string };
