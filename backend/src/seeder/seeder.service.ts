import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
import { ConfigurationService } from "../configuration/configuration.service";
import { UserRoles } from "../users/users.constants";
import { UsersService } from "../users/users.service";

@Injectable()
export class SeederService implements OnApplicationBootstrap {
	constructor(
		private readonly _configurationService: ConfigurationService,
		private readonly _usersService: UsersService,
	) {}

	async onApplicationBootstrap() {
		const { length: thereIsAdmins } = await this._usersService.readMany({
			role: UserRoles.ADMIN,
		});

		if (thereIsAdmins) return;

		const existingUser = await this._usersService.readOne({
			email: this._configurationService.seederAdminEmail,
		});
		if (existingUser)
			await this._usersService.updateOne(existingUser.id, {
				role: UserRoles.ADMIN,
			});
		else
			await this._usersService.createOne({
				email: this._configurationService.seederAdminEmail,
				role: UserRoles.ADMIN,
			});
	}
}
