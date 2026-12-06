import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { MatchRecordDto } from './match-record.dto';

// Serviço responsável por armazenar e consultar partidas em arquivo JSON local (com fallback em memória)
@Injectable()
export class MatchesService {
  private readonly dataFilePath = path.join(process.cwd(), 'data', 'matches.json');
  private inMemoryMatches: MatchRecordDto[] = [];

  constructor() {
    this.loadFromDisk();
  }

  private loadFromDisk(): void {
    try {
      if (fs.existsSync(this.dataFilePath)) {
        const raw = fs.readFileSync(this.dataFilePath, 'utf-8');
        this.inMemoryMatches = JSON.parse(raw);
      } else {
        // Seed inicial para facilitar testes da tela de Histórico no Android
        this.inMemoryMatches = [
          {
            id: '1',
            playerNickname: 'MangoMaster',
            matchDate: '2026-12-06 08:30',
            score: 800,
            durationSeconds: 60,
            isNewRecord: true,
          },
          {
            id: '2',
            playerNickname: 'SlingShotPro',
            matchDate: '2026-12-06 08:40',
            score: 575,
            durationSeconds: 60,
            isNewRecord: false,
          },
        ];
        this.saveToDisk();
      }
    } catch {
      // Em ambientes serverless read-only (como Vercel), mantém em memória sem falhar
    }
  }

  private saveToDisk(): void {
    try {
      const dir = path.dirname(this.dataFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.dataFilePath, JSON.stringify(this.inMemoryMatches, null, 2), 'utf-8');
    } catch {
      // Ignora erro de escrita em ambiente read-only
    }
  }

  // Registra uma nova partida recebida via POST
  createMatch(dto: MatchRecordDto): MatchRecordDto {
    const newRecord: MatchRecordDto = {
      id: String(Date.now()),
      playerNickname: dto.playerNickname || 'Player1',
      matchDate: dto.matchDate || new Date().toISOString(),
      score: Number(dto.score) || 0,
      durationSeconds: Number(dto.durationSeconds) || 60,
      isNewRecord: Boolean(dto.isNewRecord),
    };

    this.inMemoryMatches.push(newRecord);
    this.saveToDisk();
    return newRecord;
  }

  // Retorna todas as partidas armazenadas para consulta via GET
  findAllMatches(): MatchRecordDto[] {
    return this.inMemoryMatches;
  }
}
