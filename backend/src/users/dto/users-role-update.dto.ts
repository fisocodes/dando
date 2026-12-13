import { IsIn } from "class-validator";
import { type UserRole, UserRoles } from "../users.constants";

export class UsersRoleUpdateDto {
	@IsIn(Object.values(UserRoles))
	role: UserRole;
}
