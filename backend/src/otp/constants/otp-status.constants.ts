export const OtpStatus = {
	PENDING: "pending",
	VERIFIED: "verified",
	EXPIRED: "expired",
	SUPERSEDED: "superseded",
	LOCKED: "locked",
} as const;

export type OtpStatus = (typeof OtpStatus)[keyof typeof OtpStatus];
