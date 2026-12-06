import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as express from 'express';
import { AppModule } from './app.module';

const expressServer = express();
let cachedApp: any;

// Inicializa e reutiliza a instância NestJS entre invocações serverless na Vercel
async function createNestServer(instance: express.Express) {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(instance));
    app.enableCors();
    app.setGlobalPrefix('api/v1');
    await app.init();
    cachedApp = app;
  }
  return cachedApp;
}

// Execução local (npm run start / start:dev)
if (!process.env.VERCEL) {
  createNestServer(expressServer).then(() => {
    const port = Number(process.env.PORT) || 3000;
    expressServer.listen(port, '0.0.0.0', () => {
      console.log(`MANGAiBA Server running on http://localhost:${port}/api/v1/matches`);
    });
  });
}

// Handler exportado para execução serverless na Vercel
export default async function handler(req: any, res: any) {
  await createNestServer(expressServer);
  expressServer(req, res);
}
