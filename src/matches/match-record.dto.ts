// Estrutura do JSON trocado entre o app Android e o WebService
export class MatchRecordDto {
  id?: string;
  playerNickname: string;
  matchDate: string;
  score: number;
  durationSeconds: number;
  isNewRecord: boolean;
}
