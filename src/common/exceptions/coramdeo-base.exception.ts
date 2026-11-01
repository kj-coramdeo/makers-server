import { HttpException } from "@nestjs/common";
import { ErrorType } from "../types/error.type.js";

export class CoramdeoBaseException extends HttpException {
  errorType: ErrorType;
  httpStatus: number;

  constructor(errorType: ErrorType, httpStatus: number) {
    super(errorType.message, httpStatus);
    this.errorType = errorType;
    this.httpStatus = httpStatus;
  }
}