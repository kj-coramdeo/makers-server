import { Injectable } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto.js";
import { SignupDto } from "./dto/signup.dto.js";
import { CoramdeoApiResponse } from "../../common/dto/coramdeo-api-response.dto.js";
import { AuthSuccessType } from "./type/auth-success.type.js";

@Injectable()
export class AuthService {
  login(loginDto: LoginDto) {

    return CoramdeoApiResponse.success(AuthSuccessType.LOGIN_SUCCESS, null);
  }

  signup(signupDto: SignupDto) {

    return CoramdeoApiResponse.success(AuthSuccessType.SIGNUP_SUCCESS, null);
  }
}