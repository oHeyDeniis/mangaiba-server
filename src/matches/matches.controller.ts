import { Body, Controller, Get, Post } from '@nestjs/common';
import { MatchRecordDto } from './match-record.dto';
import { MatchesService } from './matches.service';

// Controller REST expondo POST /api/v1/matches e GET /api/v1/matches
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post()
  registerMatch(@Body() matchDto: MatchRecordDto): MatchRecordDto {
    console.log('[POST /api/v1/matches] Payload received:', JSON.stringify(matchDto));
    return this.matchesService.createMatch(matchDto);
  }

  @Get()
  getAllMatches(): MatchRecordDto[] {
    const records = this.matchesService.findAllMatches();
    console.log(`[GET /api/v1/matches] Returning ${records.length} records`);
    return records;
  }
}
