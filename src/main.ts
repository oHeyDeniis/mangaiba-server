import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express = require('express');
import { AppModule } from './app.module';

const expressServer = express();
let cachedApp: any;

// Rota simples na raiz para confirmar que a API está online ao abrir no navegador
expressServer.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'MANGAiBA API',
    endpoints: ['/api/v1/matches'],
  });
});

async function createNestServer(instance: express.Express) {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(instance), {
      logger: ['error', 'warn', 'log'],
    });
    app.enableCors();
    app.setGlobalPrefix('api/v1');
    await app.init();
    cachedApp = app;
  }
  return cachedApp;
}

if (!process.env.VERCEL) {
  createNestServer(expressServer).then(() => {
    const port = Number(process.env.PORT) || 3000;
    expressServer.listen(port, '0.0.0.0', () => {
      console.log(`MANGAiBA Server running on http://localhost:${port}/api/v1/matches`);
    });
  });
}

export default async function handler(req: any, res: any) {
  await createNestServer(expressServer);
  expressServer(req, res);
}