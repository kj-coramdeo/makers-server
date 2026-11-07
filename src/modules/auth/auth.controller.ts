import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { LoginRequestDto } from "./dto/request/login-request.dto.js";
import { SignupRequestDto } from "./dto/request/signup-request.dto.js";
import {
  ApiBody, ApiExtraModels, ApiOkResponse, getSchemaPath,
} from "@nestjs/swagger";
import { LoginResponseDto } from "./dto/response/login-response.dto.js";
import { CoramdeoApiResponse } from "../../common/dto/coramdeo-api-response.dto.js";

@Controller('/api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiBody({ type: LoginRequestDto })
  @ApiExtraModels(CoramdeoApiResponse, LoginResponseDto)
  @ApiOkResponse({
    schema: {
      allOf: [
        { $ref: getSchemaPath(CoramdeoApiResponse) },
        {
          properties: {
            data: { $ref: getSchemaPath(LoginResponseDto) },
          },
        },
      ],
    },
  })
  login(@Body() loginDto: LoginRequestDto) {
    return this.authService.login(loginDto);
  }

  @Post('signup')
  signup(@Body() signupDto: SignupRequestDto) {
    return this.authService.signup(signupDto);
  }
}