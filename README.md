# 🌐 MANGAiBA Server (NestJS + Supabase + Vercel)

API REST desenvolvida em **NestJS** pronta para execução local e deploy **Serverless na Vercel**, integrada ao **Supabase (PostgreSQL)** para registrar (`POST`) e consultar (`GET`) o histórico de partidas em **JSON** do aplicativo Android **MANGAiBA**.

---

## 📌 Endpoints disponíveis

* **`GET /api/v1/matches`**  
  Retorna todas as partidas registradas no Supabase em formato JSON.

* **`POST /api/v1/matches`**  
  Registra uma nova partida finalizada enviada pelo aplicativo Android.

### Exemplo de payload JSON (`POST`)

```json
{
  "playerNickname": "Player1",
  "matchDate": "2026-12-06 10:33",
  "score": 500,
  "durationSeconds": 60,
  "isNewRecord": true
}
```

---

## 🗄️ 1. Configurar o banco no Supabase

1. Crie um projeto no **Supabase**.
2. Abra o **SQL Editor**, cole e execute o conteúdo do arquivo `supabase_schema.sql`.
3. Em **Project Settings > API**, copie:
   * `Project URL` (`SUPABASE_URL`)
   * `anon` public key ou `service_role` key (`SUPABASE_KEY`)

---

## ▶️ 2. Executar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env` e preencha `SUPABASE_URL` e `SUPABASE_KEY`.
3. Inicie o servidor (em Node 20+, pode usar `--env-file=.env`):
   ```bash
   node --env-file=.env node_modules/@nestjs/cli/bin/nest.js start --watch
   ```
   Ou exporte as variáveis no terminal e rode:
   ```bash
   npm run start:dev
   ```
4. Endpoint local: `http://localhost:3000/api/v1/matches`

---

## ☁️ 3. Deploy Serverless na Vercel

1. Suba esta pasta (`mangaiba-server`) para um repositório no **GitHub**.
2. Na **Vercel**, clique em **Add New > Project** e importe o repositório.
3. Em **Environment Variables**, adicione:
   * `SUPABASE_URL`
   * `SUPABASE_KEY`
4. Clique em **Deploy**. O arquivo `vercel.json` e o handler exportado em `src/main.ts` configuram a execução serverless automaticamente.

---

## 📱 4. Conectar no App Android

No arquivo `ApiService.java` do projeto Android, atualize `BASE_URL` com a URL gerada pela Vercel:

```java
private static final String BASE_URL = "https://SEU-PROJETO.vercel.app/api/v1/matches";
```
