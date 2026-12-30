import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { GenerateTasksDto } from './dto/generate-tasks.dto';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('generate-tasks')
  @HttpCode(200)
  generate(@Body() dto: GenerateTasksDto) {
    return this.ai.generate(dto);
  }
}