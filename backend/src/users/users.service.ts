import {
	ConflictException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRole } from "./users.constants";
import { User } from "./users.entity";

export type CreateOneUserData = {
	email: string;
	role?: UserRole;
};

export type UpdateOneUserData = Partial<CreateOneUserData>;
export type ReadOneUserData = { id: string } | { email: string };

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(User)
		private readonly _repository: Repository<User>,
	) {}

	private normalizeEmail(email: string): string {
		return email.trim().toLowerCase();
	}

	async createOne(data: CreateOneUserData): Promise<User> {
		const existingUser = await this._repository.findOne({
			where: { email: this.normalizeEmail(data.email) },
			withDeleted: true,
		});

		if (existingUser) throw new ConflictException();

		return this._repository.save(
			this._repository.create({
				...data,
				email: this.normalizeEmail(data.email),
			}),
		);
	}

	async readOne(data: ReadOneUserData): Promise<User | null> {
		return this._repository.findOneBy(
			"email" in data
				? { email: this.normalizeEmail(data.email) }
				: { id: data.id },
		);
	}

	async readOneOrThrow(data: ReadOneUserData): Promise<User> {
		const foundUser = await this.readOne(data);
		if (!foundUser) throw new NotFoundException();
		return foundUser;
	}

	async updateOne(id: string, data: UpdateOneUserData): Promise<User> {
		const userToUpdate = await this.readOneOrThrow({ id });

		if (data.email) {
			const existingUser = await this._repository.findOne({
				where: { email: this.normalizeEmail(data.email) },
				withDeleted: true,
			});
			if (existingUser && existingUser.id !== id) throw new ConflictException();
			userToUpdate.email = this.normalizeEmail(data.email);
		}

		if (data.role) userToUpdate.role = data.role;

		return this._repository.save(userToUpdate);
	}

	async deleteOne(id: string): Promise<void> {
		await this.readOneOrThrow({ id });
		await this._repository.softDelete(id);
	}
}
