import { Controller, Get } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';

/**
 * Endpoint publik ringan untuk root URL dan health check production (Vercel / Render / Railway).
 * Tidak pernah mengekspos variabel lingkungan, kredensial, maupun informasi sensitif.
 */
@Controller()
export class HealthController {
  @Get()
  @SkipThrottle()
  getRoot() {
    return {
      status: 'ok',
      service: 'gamehub-api',
      health: '/health',
    };
  }

  @Get('health')
  @SkipThrottle()
  getHealth() {
    return {
      status: 'ok',
      service: 'gamehub-api',
      timestamp: new Date().toISOString(),
    };
  }
}
