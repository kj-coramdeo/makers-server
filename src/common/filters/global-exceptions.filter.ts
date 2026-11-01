import { ArgumentsHost, Catch, ExceptionFilter, Logger } from "@nestjs/common";
import type { Response } from 'express';
import { CoramdeoBaseException } from "../exceptions/coramdeo-base.exception.js";
import { CoramdeoApiResponse } from "../dto/coramdeo-api-response.dto.js";

@Catch()
export class GlobalExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionsFilter.name);
  
  catch(exception: CoramdeoBaseException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    this.logger.error(exception.message, exception.stack);

    response.status(exception.httpStatus).json(CoramdeoApiResponse.fail(exception));
  }
}