import { CurrentUser } from "@nestjs/authentication";
import { Can } from "@nestjs/authorization";
import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	ParseUUIDPipe,
	Patch,
	Post,
} from "@nestjs/common";
import {
	ApiBadRequestResponse,
	ApiBearerAuth,
	ApiConflictResponse,
	ApiCreatedResponse,
	ApiForbiddenResponse,
	ApiNoContentResponse,
	ApiNotFoundResponse,
	ApiOkResponse,
	ApiTags,
	ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { plainToInstance } from "class-transformer";
import { UsersRestCreateDto } from "./dto/users-rest-create.dto";
import { UsersRestResponseDto } from "./dto/users-rest-response.dto";
import { UsersRestUpdateDto } from "./dto/users-rest-update.dto";
import { User } from "./users.entity";
import { UsersPolicy } from "./users.policy";
import { UsersService } from "./users.service";

@ApiTags("users")
@ApiBadRequestResponse()
@ApiBearerAuth()
@Controller("users")
export class UsersRestController {
	constructor(private readonly _usersService: UsersService) {}

	private toResponse(data: User): UsersRestResponseDto {
		return plainToInstance(UsersRestResponseDto, data, {
			excludeExtraneousValues: true,
		});
	}

	@Post()
	@ApiCreatedResponse({ type: UsersRestResponseDto })
	@ApiConflictResponse()
	@ApiUnauthorizedResponse()
	@ApiForbiddenResponse()
	@Can(UsersPolicy, "create")
	async create(@Body() dto: UsersRestCreateDto): Promise<UsersRestResponseDto> {
		const createdUser = await this._usersService.createOne(dto);
		return this.toResponse(createdUser);
	}

	@Get("me")
	@ApiOkResponse({ type: UsersRestResponseDto })
	@ApiNotFoundResponse()
	@ApiUnauthorizedResponse()
	@Can.Anyone()
	async me(@CurrentUser() user: User): Promise<UsersRestResponseDto> {
		const readUser = await this._usersService.readOneOrThrow({ id: user.id });
		return this.toResponse(readUser);
	}

	@Get(":id")
	@ApiOkResponse({ type: UsersRestResponseDto })
	@ApiNotFoundResponse()
	@ApiUnauthorizedResponse()
	@Can(UsersPolicy, "read")
	async read(
		@Param("id", ParseUUIDPipe) id: string,
	): Promise<UsersRestResponseDto> {
		const readUser = await this._usersService.readOneOrThrow({ id });
		return this.toResponse(readUser);
	}

	@Patch(":id")
	@ApiOkResponse({ type: UsersRestResponseDto })
	@ApiNotFoundResponse()
	@ApiConflictResponse()
	@ApiUnauthorizedResponse()
	@ApiForbiddenResponse()
	@Can(UsersPolicy, "update")
	async update(
		@Param("id", ParseUUIDPipe) id: string,
		@Body() dto: UsersRestUpdateDto,
	): Promise<UsersRestResponseDto> {
		const updatedUser = await this._usersService.updateOne(id, dto);
		return this.toResponse(updatedUser);
	}

	@Delete(":id")
	@HttpCode(204)
	@ApiNoContentResponse()
	@ApiNotFoundResponse()
	@ApiUnauthorizedResponse()
	@ApiForbiddenResponse()
	@Can(UsersPolicy, "delete")
	delete(@Param("id", ParseUUIDPipe) id: string): Promise<void> {
		return this._usersService.deleteOne(id);
	}
}
