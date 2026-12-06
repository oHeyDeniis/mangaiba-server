# 🌐 MANGAiBA Server (NestJS WebService)

API REST desenvolvida em **NestJS** para receber (`POST`) e disponibilizar (`GET`) os registros de partidas em **JSON** para o aplicativo Android **MANGAiBA**.

---

## 📌 Endpoints disponíveis

* **`GET /api/v1/matches`**  
  Retorna a lista de partidas registradas no servidor em formato JSON.

* **`POST /api/v1/matches`**  
  Registra uma nova partida finalizada enviada pelo aplicativo Android.

### Exemplo de payload JSON (`POST`)

```json
{
  "playerNickname": "Player1",
  "matchDate": "2026-12-06 10:15",
  "score": 500,
  "durationSeconds": 60,
  "isNewRecord": true
}