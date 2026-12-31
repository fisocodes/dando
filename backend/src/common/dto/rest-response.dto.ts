import { Expose } from "class-transformer";

export abstract class RestResponseDto {
	@Expose() id: string;
	@Expose() createdAt: Date;
	@Expose() updatedAt: Date;
}
