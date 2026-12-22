import { ErrorType } from "./error.type.js";

export class CommonErrorType implements ErrorType {

  static readonly INVALID_REQUEST: CommonErrorType = new CommonErrorType("COMMON_INVALID_REQUEST", "요청 값이 올바르지 않습니다.");

  private constructor(
    readonly code: string,
    readonly message: string
  ) {}
}
