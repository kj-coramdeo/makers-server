import { SuccessType } from "../../../common/types/success.type.js";

export class AuthSuccessType implements SuccessType {
  
  static readonly LOGIN_SUCCESS: AuthSuccessType = new AuthSuccessType("AUTH_LOGIN_SUCCESS", "로그인에 성공했습니다.");
  static readonly SIGNUP_SUCCESS: AuthSuccessType = new AuthSuccessType("AUTH_SIGNUP_SUCCESS", "회원가입에 성공했습니다.");

  private constructor(
    readonly code: string,
    readonly message: string
  ) {}
}