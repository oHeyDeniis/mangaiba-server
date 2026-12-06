import { Module } from '@nestjs/common';
import { MatchesController } from './matches/matches.controller';
import { MatchesService } from './matches/matches.service';

// Módulo principal da aplicação NestJS
@Module({
  imports: [],
  controllers: [MatchesController],
  providers: [MatchesService],
})
export class AppModule {}
