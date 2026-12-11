import {
	CreateDateColumn,
	DeleteDateColumn,
	PrimaryGeneratedColumn,
	UpdateDateColumn,
} from "typeorm";

export abstract class BaseEntity {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@CreateDateColumn({ name: "created_at", type: "timestamptz", precision: 3 })
	createdAt: Date;

	@UpdateDateColumn({ name: "updated_at", type: "timestamptz", precision: 3 })
	updatedAt: Date;

	@DeleteDateColumn({ name: "deleted_at", type: "timestamptz", precision: 3 })
	deletedAt: Date | null;
}
