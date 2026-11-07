import { Injectable } from "@nestjs/common";
import { LoginRequestDto } from "./dto/request/login-request.dto.js";
import { SignupRequestDto } from "./dto/request/signup-request.dto.js";
import { CoramdeoApiResponse } from "../../common/dto/coramdeo-api-response.dto.js";
import { AuthErrorType } from "./type/auth-error.type.js";
import { AuthSuccessType } from "./type/auth-success.type.js";
import { AuthRepository } from "./auth.repository.js";
import { NotFoundException } from "../../common/exceptions/notfound.exception.js";
import { JwtService } from "@nestjs/jwt";
import { LoginResponseDto } from "./dto/response/login-response.dto.js";

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService
  ) {}

  async login(loginDto: LoginRequestDto) {
    const { socialProvider, idToken, socialAccessToken, socialRefreshToken } = loginDto;
    const member = await this.authRepository.findOne(socialProvider, idToken);

    if(!member) {
      throw new NotFoundException(AuthErrorType.MEMBER_NOT_FOUND);
    }

    // 회원이 존재하면 social accessToken, refreshToken 갱신
    if(socialRefreshToken) {
      await this.authRepository.updateSocialTokens(member.memberId, { socialAccessToken, socialRefreshToken });
    } else {
      await this.authRepository.updateSocialAccessToken(member.memberId, socialAccessToken);
    }

    // accessToken, refreshToken 발급
    const { accessToken, refreshToken } = await this.generateTokens(member.memberId, member.role);

    // accessToken, refreshToken DB에 저장
    await this.authRepository.updateTokens(member.memberId, { accessToken: accessToken, refreshToken: refreshToken });

    // 응답 body 세팅
    const loginResponse = new LoginResponseDto(member.memberId, accessToken, refreshToken);

    return CoramdeoApiResponse.success(AuthSuccessType.LOGIN_SUCCESS, loginResponse);
  }

  private async generateTokens(memberId: number, role: string): Promise<{ accessToken: any; refreshToken: any; } | PromiseLike<{ accessToken: any; refreshToken: any; }>> {

    const accessToken = await this.jwtService.signAsync({sub: memberId, role}, { expiresIn: '3h' });
    const refreshToken = await this.jwtService.signAsync({sub: memberId, role}, { expiresIn: '2w' });

    return { accessToken, refreshToken };
  }

  async signup(signupDto: SignupRequestDto) {

    return CoramdeoApiResponse.success(AuthSuccessType.SIGNUP_SUCCESS, null);
  }
}