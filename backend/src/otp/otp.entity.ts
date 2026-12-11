import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../common/entities/base.entity";
import { User } from "../users/users.entity";
import { OtpStatus } from "./constants/otp-status.constants";

@Entity()
@Index(["userId"], { unique: true, where: '"deleted_at" IS NULL' })
export class Otp extends BaseEntity {
	@Column({ name: "code_hash" })
	codeHash: string;

	@Column({ default: 0 })
	attempts: number;

	@Column({ name: "expires_at", type: "timestamptz" })
	expiresAt: Date;

	@Column({
		type: "enum",
		enumName: "otp_status",
		enum: Object.values(OtpStatus),
		default: OtpStatus.PENDING,
	})
	status: OtpStatus;

	@ManyToOne(() => User)
	@JoinColumn({ name: "user_id" })
	user: User;

	@Column({ name: "user_id", type: "uuid" })
	userId: string;
}
