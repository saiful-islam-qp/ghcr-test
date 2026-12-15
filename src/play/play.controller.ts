import { Controller, Get } from '@nestjs/common';

@Controller('play')
export class PlayController {
  @Get()
  getHealth(): string {
    return 'Play service is healthy!';
  }
}
