import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AiService } from './ai.service';
import { GenerateGameDraftDto } from './dto/generate-game-draft.dto';

/**
 * Controller layanan AI GAMEHUB (Tugas Pekan 13).
 * - POST /ai/game-draft: dilindungi JwtAuthGuard (401 tanpa Bearer token valid)
 *   dan rate limiting untuk mencegah penyalahgunaan kuota API AI.
 */
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('game-draft')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  generateGameDraft(@Body() dto: GenerateGameDraftDto) {
    return this.aiService.generateGameDraft(dto);
  }
}
