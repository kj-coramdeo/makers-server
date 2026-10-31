import { Injectable } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto.js";
import { SignupDto } from "./dto/signup.dto.js";

@Injectable()
export class AuthService {
  login(loginDto: LoginDto) {

  }

  signup(signupDto: SignupDto) {
    
  }
}