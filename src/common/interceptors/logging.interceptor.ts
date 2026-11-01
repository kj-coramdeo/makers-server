import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import type { Request } from 'express';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('Controller');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const target = `${context.getClass().name}.${context.getHandler().name}()`;
    const startedAt = Date.now();

    this.logger.log(`[START] ${target}  ${request.method} ${request.url}`);

    return next.handle().pipe(
      tap({
        next: () => this.logger.log(`[END]   ${target}  ${Date.now() - startedAt}ms`),
        error: (error: unknown) =>
          this.logger.warn(
            `[FAIL]  ${target}  ${Date.now() - startedAt}ms  ${error instanceof Error ? error.message : String(error)}`,
          ),
      }),
    );
  }
}