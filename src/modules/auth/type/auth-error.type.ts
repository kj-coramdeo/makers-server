import { ErrorType } from "../../../common/types/error.type.js";

export class AuthErrorType implements ErrorType {
  
  static readonly MEMBER_NOT_FOUND: AuthErrorType = new AuthErrorType("AUTH_MEMBER_NOT_FOUND", "회원을 찾을 수 없습니다.");
  static readonly INVALID_TOKEN: AuthErrorType = new AuthErrorType("AUTH_INVALID_TOKEN", "유효하지 않은 토큰입니다.");
  static readonly UNAUTHORIZED_MEMBER: AuthErrorType = new AuthErrorType("AUTH_UNAUTHORIZED_MEMBER", "권한이 없습니다.");

  static readonly MEMBER_ALREADY_EXISTS: AuthErrorType = new AuthErrorType("AUTH_MEMBER_ALREADY_EXISTS", "이미 가입된 회원입니다.")

  private constructor(
    readonly code: string,
    readonly message: string
  ) {}
}