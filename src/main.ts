import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { environment } from './environments/environment';
import { validationPipeConfig } from './common/config/validation.config';

const bootstrap = async (): Promise<void> => {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: environment.corsOrigin,
    credentials: true,
  });

  app.setGlobalPrefix(environment.globalPrefix);

  app.useGlobalPipes(new ValidationPipe(validationPipeConfig));

  await app.listen(environment.port);
};

void bootstrap();
