import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../common/entities/base.entity";
import { User } from "../users/users.entity";

@Entity("refresh_tokens")
export class RefreshToken extends BaseEntity {
	@Column({ name: "token_hash", length: 64, unique: true })
	tokenHash: string;

	@Index()
	@Column({ name: "family_id", length: 64 })
	familyId: string;

	@Index()
	@Column({ name: "user_id", type: "uuid" })
	userId: string;

	@ManyToOne(() => User)
	@JoinColumn({ name: "user_id" })
	user: User;

	@Column({ name: "expires_at", type: "timestamptz" })
	expiresAt: Date;

	@Column({ name: "family_expires_at", type: "timestamptz" })
	familyExpiresAt: Date;

	@Column({ name: "used_at", type: "timestamptz", nullable: true })
	usedAt: Date | null;

	@Column({ default: false })
	revoked: boolean;

	@Column({ type: "jsonb", nullable: true })
	claims: Record<string, unknown> | null;
}
