import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { GlobalExceptionsFilter } from './common/filters/global-exceptions.filter.js';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpStatus, ValidationPipe } from '@nestjs/common';
import { CoramdeoBaseException } from './common/exceptions/coramdeo-base.exception.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('코람데오 메이커스 API')
    .setDescription('코람데오 대표앱 API 문서입니다.')
    .setVersion('1.0')
    .addTag('CORAMDEO')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.useGlobalFilters(new GlobalExceptionsFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());
  
  app.useGlobalPipes(new ValidationPipe({
    exceptionFactory: () => new CoramdeoBaseException(
    { code: 'COMMON_INVALID_REQUEST', message: '요청 값이 올바르지 않습니다.' },
    HttpStatus.BAD_REQUEST,
    ),
  }));
  
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
