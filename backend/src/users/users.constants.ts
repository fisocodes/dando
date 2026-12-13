export const UserRoles = {
	ADMIN: "admin",
	MEMBER: "member",
	VIEWER: "viewer",
} as const;

export type UserRole = (typeof UserRoles)[keyof typeof UserRoles];
