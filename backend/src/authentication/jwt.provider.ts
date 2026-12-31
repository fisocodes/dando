import {
	AuthenticationRegistry,
	JwtBearerProvider,
	JwtClaims,
} from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { User } from "../users/users.entity";
import { UsersService } from "../users/users.service";

@Injectable()
export class JwtProvider extends JwtBearerProvider<User> {
	constructor(
		private readonly _usersService: UsersService,
		registry: AuthenticationRegistry,
	) {
		super();
		registry.registerProvider(this);
	}

	protected async validate({ sub }: JwtClaims): Promise<User | null> {
		return sub ? this._usersService.readOne({ id: sub }) : null;
	}
}
