import { Policy } from "@nestjs/authorization";
import { UserRoles } from "./users.constants";
import { User } from "./users.entity";

@Policy()
export class UsersPolicy {
	create(user: User | null): boolean {
		return user?.role === UserRoles.ADMIN;
	}

	read(user: User | null): boolean {
		return user !== null;
	}

	update(user: User | null): boolean {
		return user?.role === UserRoles.ADMIN;
	}

	delete(user: User | null): boolean {
		return user?.role === UserRoles.ADMIN;
	}
}
