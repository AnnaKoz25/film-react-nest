import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DevLogger } from './logger/dev.logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.setGlobalPrefix('api/afisha');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //если в запросе пришли какие-то поля, которых нет в dto, валидатор их удалит
      transform: true,
    }),
  );
  app.useLogger(new DevLogger());
  await app.listen(3000);
}
bootstrap();
