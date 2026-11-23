import { PartialType } from '@nestjs/mapped-types';
import { CreateGameDto } from './create-game.dto';

/**
 * DTO untuk operasi PATCH /games/:id.
 * Seluruh field CreateGameDto bersifat opsional namun tetap tervalidasi.
 */
export class UpdateGameDto extends PartialType(CreateGameDto) {}
