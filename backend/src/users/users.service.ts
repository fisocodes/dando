import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./users.entity";

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(User)
		private readonly _repository: Repository<User>,
	) {}

	async findByEmail(email: string): Promise<User | null> {
		return this._repository.findOneBy({ email: email.trim().toLowerCase() });
	}

	async findById(id: string): Promise<User | null> {
		return this._repository.findOneBy({ id });
	}
}
