import { PartialType } from "@nestjs/swagger";
import { UsersRestCreateDto } from "./users-rest-create.dto";

export class UsersRestUpdateDto extends PartialType(UsersRestCreateDto) {}
