import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { RestResponseDto } from "../../common/dto/rest-response.dto";
import { type UserRole, UserRoles } from "../users.constants";

export class UsersRestResponseDto extends RestResponseDto {
	@Expose() email: string;

	@ApiProperty({ enum: Object.values(UserRoles) })
	@Expose()
	role: UserRole;
}
