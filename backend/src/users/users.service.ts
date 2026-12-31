import {
	ConflictException,
	Injectable,
	Logger,
	NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FindOptionsWhere, Repository } from "typeorm";
import { MailerService } from "../mailer/mailer.service";
import { UserRole } from "./users.constants";
import { User } from "./users.entity";

export type CreateOneUserData = {
	email: string;
	role?: UserRole;
};

export type UpdateOneUserData = Partial<CreateOneUserData>;
export type ReadOneUserData = { id: string } | { email: string };
export type ReadManyUsersData = FindOptionsWhere<User>;

@Injectable()
export class UsersService {
	private readonly _logger = new Logger(UsersService.name);

	constructor(
		@InjectRepository(User)
		private readonly _repository: Repository<User>,
		private readonly _mailerService: MailerService,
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

		const createdUser = await this._repository.save(
			this._repository.create({
				...data,
				email: this.normalizeEmail(data.email),
			}),
		);

		this._mailerService
			.sendWelcome({ address: createdUser.email })
			.catch((e) => this._logger.error("Could not queue welcome email", e));

		return createdUser;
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

	async readMany(data: ReadManyUsersData): Promise<User[]> {
		return this._repository.findBy(data);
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
