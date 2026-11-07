import { HttpStatus } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { CoramdeoBaseException } from "../exceptions/coramdeo-base.exception.js";
import { SuccessType } from "../types/success.type.js";

export class CoramdeoApiResponse<T> {
  @ApiProperty({ description: "HTTP status code", example: 200 })
  status: number;

  @ApiProperty({ description: "Application response code", example: "AUTH_LOGIN_SUCCESS" })
  code: string;

  @ApiProperty({ description: "Response message" })
  message: string;

  @ApiProperty({ description: "Response data" })
  data: T;

  @ApiProperty({ description: "Response creation time", type: String, format: "date-time" })
  timestamp: Date;

  constructor(status: number, code: string, message: string, data: T) {
    this.status = status;
    this.code = code;
    this.message = message;
    this.data = data;
    this.timestamp = new Date();
  }

  public static success<T>(successType: SuccessType, data: T | null): CoramdeoApiResponse<T | null> {
    if (data === null || data === undefined) {
      return new CoramdeoApiResponse<T | null>(HttpStatus.OK, successType.code, successType.message, null);
    }
    return new CoramdeoApiResponse<T>(HttpStatus.OK, successType.code, successType.message, data);
  }

  public static fail<T>(exception: CoramdeoBaseException): CoramdeoApiResponse<T | null> {
    return new CoramdeoApiResponse<T | null>(
      exception.httpStatus, exception.errorType.code, exception.errorType.message, null);
  }
}