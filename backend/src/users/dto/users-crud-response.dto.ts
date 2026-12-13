import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { CrudResponseDto } from "../../common/dto/crud-response.dto";
import { type UserRole, UserRoles } from "../users.constants";

export class UsersCrudResponseDto extends CrudResponseDto {
	@Expose() email: string;

	@ApiProperty({ enum: Object.values(UserRoles) })
	@Expose()
	role: UserRole;
}
