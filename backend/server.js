
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60
}));

async function consultarIA(mensagem) {
  const { GoogleGenAI } = await import("@google/genai");

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });

  const resposta = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    contents: mensagem,
    config: {
      systemInstruction:
        "Você é o chatbot do QueenBur, uma hamburgueria. Responda em português brasileiro. Não invente preços, horários ou informações que não foram fornecidas."
    }
  });

  return resposta.text;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { mensagem } = req.body;

    if (typeof mensagem !== "string" || !mensagem.trim()) {
      return res.status(400).json({
        erro: "Digite uma mensagem."
      });
    }

    const texto = mensagem.toLowerCase().trim();

    // Regras tradicionais
    if (texto === "oi") {
      return res.json({
        resposta: "Olá! Como posso ajudar?"
      });
    }

    if (texto === "ajuda") {
      return res.json({
        resposta: "Faça uma pergunta sobre o QueenBur!"
      });
    }

    // Funcionalidade adicional 1: cardápio
    if (texto.includes("cardápio") || texto.includes("cardapio")) {
      return res.json({
        resposta: "Para consultar o cardápio e os valores atualizados, entre em contato com a equipe do QueenBur."
      });
    }

    // Funcionalidade adicional 2: entrega
    if (texto.includes("entrega") || texto.includes("delivery")) {
      return res.json({
        resposta: "Para confirmar a disponibilidade e a taxa de entrega, consulte a equipe do QueenBur."
      });
    }

    // Verifica a chave da Gemini
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        erro: "A chave da Gemini não foi configurada no arquivo .env."
      });
    }

    // Perguntas não previstas são enviadas à IA
    const resposta = await consultarIA(mensagem);

    return res.json({ resposta });

  } catch (erro) {
    console.error("Erro:", erro);

    return res.status(500).json({
      erro: "Erro ao processar a mensagem. Tente novamente."
    });
  }
});

app.listen(3000, () => {
  console.log("API do QueenBur rodando na porta 3000");
});
