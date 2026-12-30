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
} from "@nestjs/swagger";
import { CrudController } from "../common/controllers/crud.controller";
import { UsersCreateDto } from "./dto/users-create.dto";
import { UsersCrudResponseDto } from "./dto/users-crud-response.dto";
import { UsersRoleUpdateDto } from "./dto/users-role-update.dto";
import { UsersUpdateDto } from "./dto/users-update.dto";
import { User } from "./users.entity";
import { UsersPolicy } from "./users.policy";
import { UsersCrudService } from "./users-crud.service";

@ApiTags("users")
@ApiBadRequestResponse()
@ApiBearerAuth()
@Controller("users")
export class UsersCrudController extends CrudController<
	User,
	UsersCreateDto,
	UsersUpdateDto,
	UsersCrudResponseDto
> {
	constructor(private readonly _crudService: UsersCrudService) {
		super(_crudService);
	}

	@Post()
	@ApiCreatedResponse({ type: UsersCrudResponseDto })
	@ApiConflictResponse()
	@Can(UsersPolicy, "create")
	create(@Body() dto: UsersCreateDto): Promise<UsersCrudResponseDto> {
		return this._crudService.create(dto);
	}

	@Get("me")
	@ApiOkResponse({ type: UsersCrudResponseDto })
	@ApiNotFoundResponse()
	@Can.Anyone()
	me(@CurrentUser() user: User): Promise<UsersCrudResponseDto> {
		return this._crudService.read(user.id);
	}

	@Get(":id")
	@ApiOkResponse({ type: UsersCrudResponseDto })
	@ApiNotFoundResponse()
	@Can(UsersPolicy, "read")
	read(@Param("id", ParseUUIDPipe) id: string): Promise<UsersCrudResponseDto> {
		return this._crudService.read(id);
	}

	@Patch(":id/role")
	@ApiOkResponse({ type: UsersCrudResponseDto })
	@ApiForbiddenResponse()
	@ApiNotFoundResponse()
	@Can(UsersPolicy, "update")
	updateRole(
		@Param("id", ParseUUIDPipe) id: string,
		@Body() dto: UsersRoleUpdateDto,
	): Promise<UsersCrudResponseDto> {
		return this._crudService.updateRole(id, dto.role);
	}

	@Patch(":id")
	@ApiOkResponse({ type: UsersCrudResponseDto })
	@ApiNotFoundResponse()
	@ApiConflictResponse()
	@Can(UsersPolicy, "update")
	update(
		@Param("id", ParseUUIDPipe) id: string,
		@Body() dto: UsersUpdateDto,
	): Promise<UsersCrudResponseDto> {
		return this._crudService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(204)
	@ApiNoContentResponse()
	@ApiNotFoundResponse()
	@Can(UsersPolicy, "delete")
	delete(@Param("id", ParseUUIDPipe) id: string): Promise<void> {
		return this._crudService.delete(id);
	}
}
