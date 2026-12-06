import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Inicializa o servidor NestJS com suporte a CORS e prefixo global /api/v1
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`MANGAiBA Server running on http://localhost:${port}/api/v1/matches`);
}

bootstrap();
