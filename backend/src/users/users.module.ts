import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./users.entity";
import { UsersPolicy } from "./users.policy";
import { UsersService } from "./users.service";
import { UsersRestController } from "./users-rest.controller";

@Module({
	imports: [TypeOrmModule.forFeature([User])],
	controllers: [UsersRestController],
	providers: [UsersService, UsersPolicy],
	exports: [UsersService],
})
export class UsersModule {}
