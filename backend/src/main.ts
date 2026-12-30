import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';
import { resolveServerPort, validateProductionEnv } from './config/env.validation';

async function bootstrap() {
  // Fail-fast pada mode production bila JWT_SECRET / DATABASE_URL / CORS_ORIGIN belum valid
  validateProductionEnv();

  const app = await NestFactory.create(AppModule);
  configureApp(app);

  const host = (process.env.HOST || '0.0.0.0').trim();
  const port = resolveServerPort(process.env.PORT);

  await app.listen(port, host);
  console.log(`GAMEHUB API berjalan di http://${host}:${port} (NODE_ENV=${process.env.NODE_ENV || 'development'})`);
}

bootstrap();
