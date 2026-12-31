import { Transform } from "class-transformer";
import { IsEmail, IsEnum, MaxLength } from "class-validator";
import { type UserRole, UserRoles } from "../users.constants";

export class UsersRestCreateDto {
	@Transform(({ value }) =>
		typeof value === "string" ? value.trim().toLocaleLowerCase() : value,
	)
	@IsEmail()
	@MaxLength(254)
	email: string;

	@IsEnum(UserRoles)
	role: UserRole;
}
