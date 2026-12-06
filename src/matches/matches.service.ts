import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { MatchRecordDto } from './match-record.dto';

// Serviço responsável por persistir e consultar partidas no Supabase PostgreSQL
@Injectable()
export class MatchesService {
  private readonly supabaseUrl = process.env.SUPABASE_URL;
  private readonly supabaseKey = process.env.SUPABASE_KEY;

  private validateConfig(): void {
    if (!this.supabaseUrl || !this.supabaseKey) {
      throw new InternalServerErrorException(
        'Missing SUPABASE_URL or SUPABASE_KEY environment variables.',
      );
    }
  }

  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      apikey: this.supabaseKey || '',
      Authorization: `Bearer ${this.supabaseKey || ''}`,
    };
  }

  // Retorna todas as partidas registradas no Supabase em formato JSON
  async findAllMatches(): Promise<MatchRecordDto[]> {
    this.validateConfig();

    const endpoint = `${this.supabaseUrl}/rest/v1/matches?select=*&order=id.desc`;
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new InternalServerErrorException(`Supabase GET error: ${errorText}`);
    }

    const rows = await response.json();
    return rows.map((row: any) => ({
      id: String(row.id),
      playerNickname: row.player_nickname,
      matchDate: row.match_date,
      score: Number(row.score),
      durationSeconds: Number(row.duration_seconds),
      isNewRecord: Boolean(row.is_new_record),
    }));
  }

  // Registra uma nova partida enviada pelo app Android via POST
  async createMatch(dto: MatchRecordDto): Promise<MatchRecordDto> {
    this.validateConfig();

    const endpoint = `${this.supabaseUrl}/rest/v1/matches`;
    const payload = {
      player_nickname: dto.playerNickname || 'Player1',
      match_date: dto.matchDate || new Date().toISOString(),
      score: Number(dto.score) || 0,
      duration_seconds: Number(dto.durationSeconds) || 60,
      is_new_record: Boolean(dto.isNewRecord),
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        ...this.getHeaders(),
        Prefer: 'return=representation',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new InternalServerErrorException(`Supabase POST error: ${errorText}`);
    }

    const inserted = await response.json();
    const created = Array.isArray(inserted) ? inserted[0] : inserted;

    return {
      id: String(created.id),
      playerNickname: created.player_nickname,
      matchDate: created.match_date,
      score: Number(created.score),
      durationSeconds: Number(created.duration_seconds),
      isNewRecord: Boolean(created.is_new_record),
    };
  }
}
