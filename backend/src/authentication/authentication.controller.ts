import { IssuedTokens, Public } from "@nestjs/authentication";
import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AuthenticationService } from "./authentication.service";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import { RequestOtpDto } from "./dto/request-otp.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";

@Controller("authentication")
export class AuthenticationController {
	constructor(private readonly _authenticationService: AuthenticationService) {}

	@Public()
	@Post("otp/request")
	@HttpCode(HttpStatus.ACCEPTED)
	async requestOtp(@Body() { email }: RequestOtpDto): Promise<void> {
		await this._authenticationService.requestOtp(email);
	}

	@Public()
	@Post("otp/verify")
	@HttpCode(HttpStatus.OK)
	verifyOtp(@Body() { email, code }: VerifyOtpDto): Promise<IssuedTokens> {
		return this._authenticationService.verifyOtp(email, code);
	}

	@Public()
	@Post("token/refresh")
	@HttpCode(HttpStatus.OK)
	refresh(@Body() { refreshToken }: RefreshTokenDto): Promise<IssuedTokens> {
		return this._authenticationService.refresh(refreshToken);
	}

	@Public()
	@Post("token/revoke")
	@HttpCode(HttpStatus.NO_CONTENT)
	async signOut(@Body() { refreshToken }: RefreshTokenDto): Promise<void> {
		await this._authenticationService.signOut(refreshToken);
	}
}
