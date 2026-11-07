import { HttpStatus } from "@nestjs/common";
import { ErrorType } from "../types/error.type.js";
import { CoramdeoBaseException } from "./coramdeo-base.exception.js";

export class UnAuthorizedException extends CoramdeoBaseException {
  constructor(errorType: ErrorType) {
    super(errorType, HttpStatus.UNAUTHORIZED);
  }
}
