import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MailerModule } from "../mailer/mailer.module";
import { User } from "./users.entity";
import { UsersPolicy } from "./users.policy";
import { UsersService } from "./users.service";
import { UsersRestController } from "./users-rest.controller";

@Module({
	imports: [TypeOrmModule.forFeature([User]), MailerModule],
	controllers: [UsersRestController],
	providers: [UsersService, UsersPolicy],
	exports: [UsersService],
})
export class UsersModule {}
