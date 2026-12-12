import { IssuedTokens, TokenService } from "@nestjs/authentication";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { MailerService } from "../mailer/mailer.service";
import { OtpService } from "../otp/otp.service";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthenticationService {
	constructor(
		private readonly _usersService: UsersService,
		private readonly _otpService: OtpService,
		private readonly _mailerService: MailerService,
		private readonly _tokenService: TokenService,
	) {}

	async requestOtp(email: string): Promise<void> {
		const foundUser = await this._usersService.findByEmail(email);
		if (!foundUser) return;

		const otpCode = await this._otpService.create(foundUser.id);
		await this._mailerService.sendOtp({
			address: foundUser.email,
			code: otpCode,
		});
	}

	async verifyOtp(email: string, code: string): Promise<IssuedTokens> {
		const foundUser = await this._usersService.findByEmail(email);
		if (!foundUser) throw new UnauthorizedException();

		const codeIsValid = await this._otpService.verify(foundUser.id, code);
		if (!codeIsValid) throw new UnauthorizedException();
		return this._tokenService.issue(foundUser.id, { method: "otp" });
	}

	async refresh(refreshToken: string): Promise<IssuedTokens> {
		return this._tokenService.refresh(refreshToken);
	}

	async signOut(refreshToken: string): Promise<void> {
		await this._tokenService.revoke(refreshToken);
	}
}
