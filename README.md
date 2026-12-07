# QueenBur - Chatbot com Inteligência Artificial

Projeto de chatbot para a hamburgueria QueenBur.

## Funcionalidades solicitadas

- Interface funcional para conversar com o chatbot.
- Integração com Inteligência Artificial.
- Duas funcionalidades adicionais: consulta sobre cardápio e entrega.
- Respostas por regras tradicionais para "oi" e "ajuda".
- Tratamento de erros.
- Código organizado em frontend e backend.

## Tecnologias

Frontend: Svelte.

Backend: Node.js, Express, CORS, dotenv e express-rate-limit.

## Como executar

### Frontend

Na pasta principal do projeto:

```bash
npm install
npm run dev
```

### Backend

Em outro terminal:

```bash
cd backend
npm install
```

Copie o arquivo `.env.example` para `.env` e coloque sua chave de API em `OPENAI_API_KEY`.

Depois execute:

```bash
npm start
```

A API será iniciada na porta 3000.

## Testes

1. Envie `oi`: deve responder pela regra tradicional.
2. Envie `cardápio`: deve responder pela funcionalidade adicional.
3. Envie uma pergunta aberta, por exemplo `O que é um hambúrguer artesanal?`: deve consultar a IA, desde que a chave esteja configurada.

## Estrutura

- `src/`: interface do chatbot.
- `backend/server.js`: API e processamento das mensagens.
- `backend/.env.example`: exemplo de configuração da chave da IA.

Não publique o arquivo `.env` nem compartilhe sua chave de API.
