import { AuthorizationModule as NestJsAuthorizationModule } from "@nestjs/authorization";
import { Module } from "@nestjs/common";

@Module({
	imports: [NestJsAuthorizationModule.forRoot()],
})
export class AuthorizationModule {}
