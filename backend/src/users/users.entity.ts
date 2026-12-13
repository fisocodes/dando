import { Column, Entity, Index } from "typeorm";
import { BaseEntity } from "../common/entities/base.entity";
import type { UserRole } from "./users.constants";
import { UserRoles } from "./users.constants";

@Entity("users")
export class User extends BaseEntity {
	@Index({ unique: true })
	@Column()
	email: string;

	@Column({
		type: "enum",
		enum: UserRoles,
		enumName: "user_roles",
		default: UserRoles.VIEWER,
	})
	role: UserRole;
}
