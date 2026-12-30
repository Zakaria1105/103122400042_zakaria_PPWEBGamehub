import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import type { Express, Request, Response } from 'express';
import * as expressModule from 'express';
import { AppModule } from '../src/app.module';
import { applyAppSetup } from '../src/app.setup';
import { validateProductionEnv } from '../src/config/env.validation';

const createExpressApp =
  (expressModule as unknown as { default?: () => Express }).default ??
  (expressModule as unknown as () => Express);

let cachedServerPromise: Promise<Express> | null = null;

async function getServer(): Promise<Express> {
  if (!cachedServerPromise) {
    cachedServerPromise = (async () => {
      validateProductionEnv();

      const expressApp = createExpressApp();
      const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));
      applyAppSetup(app);
      await app.init();

      return expressApp;
    })().catch((error) => {
      cachedServerPromise = null;
      throw error;
    });
  }

  return cachedServerPromise;
}

/**
 * Vercel Serverless Function entrypoint untuk backend NestJS GAMEHUB.
 * Meng-cache instance Express + NestJS di seluruh warm invocation.
 */
export default async function handler(req: Request, res: Response): Promise<void> {
  const server = await getServer();
  server(req, res);
}
