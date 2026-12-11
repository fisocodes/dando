import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import {
	HttpException,
	HttpStatus,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ConfigurationService } from "../configuration/configuration.service";
import { User } from "../users/users.entity";
import { OtpStatus } from "./constants/otp-status.constants";
import { Otp } from "./otp.entity";

@Injectable()
export class OtpService {
	constructor(
		@InjectRepository(Otp)
		private readonly _repository: Repository<Otp>,
		private readonly _configurationService: ConfigurationService,
	) {}

	private generateCode(): string {
		let code = "";
		for (let i = 0; i < this._configurationService.otpLength; i++) {
			code +=
				this._configurationService.otpAlphabet[
					randomInt(this._configurationService.otpAlphabet.length)
				];
		}
		return code;
	}

	private hashCode(userId: string, code: string): string {
		return createHmac("sha256", this._configurationService.otpSecret)
			.update(`${userId}:${code}`)
			.digest("hex");
	}

	async create(userId: string): Promise<string> {
		return this._repository.manager.transaction(async (manager) => {
			const user = await manager.getRepository(User).findOne({
				where: { id: userId },
				lock: { mode: "pessimistic_write" },
			});

			if (!user) throw new NotFoundException();

			const transactionRepository = manager.getRepository(Otp);

			const lastOtp = await transactionRepository.findOne({
				where: { userId },
				order: { createdAt: "DESC" },
				withDeleted: true,
			});

			if (
				lastOtp &&
				Date.now() - lastOtp.createdAt.getTime() <
					this._configurationService.otpResendCooldownSeconds * 1000
			) {
				throw new HttpException(
					"Too many requests",
					HttpStatus.TOO_MANY_REQUESTS,
				);
			}

			const existingOtp = await transactionRepository.findOne({
				where: {
					userId,
					status: OtpStatus.PENDING,
				},
				lock: { mode: "pessimistic_write" },
			});

			if (existingOtp) {
				existingOtp.status = OtpStatus.SUPERSEDED;
				await transactionRepository.save(existingOtp);
				await transactionRepository.softDelete(existingOtp.id);
			}

			const code = this.generateCode();
			const codeHash = this.hashCode(userId, code);

			const otp = transactionRepository.create({
				userId,
				codeHash,
				expiresAt: new Date(
					Date.now() + this._configurationService.otpTtlSeconds * 1000,
				),
			});

			await transactionRepository.save(otp);

			return code;
		});
	}

	async verify(userId: string, code: string): Promise<boolean> {
		return this._repository.manager.transaction(async (manager) => {
			const transactionRepository = manager.getRepository(Otp);

			const pendingOtp = await transactionRepository.findOne({
				where: { userId, status: OtpStatus.PENDING },
				lock: { mode: "pessimistic_write" },
			});

			if (!pendingOtp) return false;

			if (pendingOtp.expiresAt <= new Date()) {
				pendingOtp.status = OtpStatus.EXPIRED;
				await transactionRepository.save(pendingOtp);
				await transactionRepository.softDelete(pendingOtp.id);
				return false;
			}

			const expectedHash = Buffer.from(pendingOtp.codeHash, "hex");
			const actualHash = Buffer.from(this.hashCode(userId, code), "hex");
			const hashesMatch = timingSafeEqual(expectedHash, actualHash);

			if (!hashesMatch) {
				pendingOtp.attempts++;
				await transactionRepository.save(pendingOtp);

				if (pendingOtp.attempts >= this._configurationService.otpMaxAttempts) {
					pendingOtp.status = OtpStatus.LOCKED;
					await transactionRepository.save(pendingOtp);
					await transactionRepository.softDelete(pendingOtp.id);
				}

				return false;
			}

			pendingOtp.status = OtpStatus.VERIFIED;
			await transactionRepository.save(pendingOtp);
			await transactionRepository.softDelete(pendingOtp.id);

			return true;
		});
	}
}
