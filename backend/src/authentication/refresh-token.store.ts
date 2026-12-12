import {
	AuthenticationStorage,
	RefreshTokenStore as NestJsRefreshTokenStore,
	RefreshTokenRecord,
} from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { IsNull, LessThanOrEqual, Repository } from "typeorm";
import { RefreshToken } from "./refresh-token.entity";

@Injectable()
export class RefreshTokenStore implements NestJsRefreshTokenStore {
	constructor(
		@InjectRepository(RefreshToken)
		private readonly _repository: Repository<RefreshToken>,
		private readonly _authenticationStorage: AuthenticationStorage,
	) {
		this._authenticationStorage.registerSource({ refreshTokens: this });
	}

	async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
		const row = await this._repository.findOneBy({ tokenHash: id });
		if (!row) return undefined;
		return {
			id: row.tokenHash,
			familyId: row.familyId,
			userId: row.userId,
			createdAt: row.createdAt,
			expiresAt: row.expiresAt,
			familyExpiresAt: row.familyExpiresAt,
			usedAt: row.usedAt ?? undefined,
			claims: row.claims ?? undefined,
		};
	}

	async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
		await this._repository.insert({
			tokenHash: record.id,
			familyId: record.familyId,
			userId: record.userId,
			expiresAt: record.expiresAt,
			familyExpiresAt: record.familyExpiresAt,
			claims: (record.claims ?? null) as never,
			createdAt: record.createdAt,
		});

		await this._repository.delete({
			familyExpiresAt: LessThanOrEqual(record.createdAt),
		});
	}

	async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
		const result = await this._repository.update(
			{ tokenHash: id, usedAt: IsNull() },
			{ usedAt: at },
		);
		return (result.affected ?? 0) > 0;
	}

	async revokeRefreshTokenFamily(familyId: string): Promise<void> {
		await this._repository.update({ familyId }, { revoked: true });
	}

	async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
		return this._repository.exists({ where: { familyId, revoked: true } });
	}

	async revokeUserRefreshTokens(userId: string): Promise<void> {
		await this._repository.update({ userId }, { revoked: true });
	}
}
