import { Controller, Get } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';

/**
 * Endpoint health check publik ringan untuk verifikasi server production (Render/Railway).
 * Tidak pernah mengekspos variabel lingkungan, kredensial, maupun informasi sensitif.
 */
@Controller('health')
export class HealthController {
  @Get()
  @SkipThrottle()
  getHealth() {
    return {
      status: 'ok',
      service: 'gamehub-api',
      timestamp: new Date().toISOString(),
    };
  }
}
