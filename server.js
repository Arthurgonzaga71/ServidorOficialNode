import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

// ✅ CONFIGURAÇÃO CORS CORRETA - PERMITE QUALQUER ORIGEM
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// ============================================
// 🔐 CONFIGURAÇÕES DO BOT
// ============================================
const TOKEN = "8806537012:AAGrP5II0zXQZ3aKEY8tq_8bIdnhjkFEU4M";
const CHAT_ID = "-1004386138493";

// ============================================
// 📡 FUNÇÃO PARA ENVIAR AO TELEGRAM
// ============================================
async function sendTelegramMessage(text) {
    const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;
    const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text,
            parse_mode: "Markdown"
        })
    };
    
    const response = await fetch(url, options);
    return await response.json();
}

// ============================================
// 📡 ENDPOINT PRINCIPAL
// ============================================
app.post("/confirmar", async (req, res) => {
    try {
        console.log("📥 Requisição recebida:", req.body);
        
        const { nome, telefone, pessoas, mensagem } = req.body;

        if (!nome || !pessoas) {
            return res.status(400).json({ 
                sucesso: false,
                erro: "Nome e quantidade são obrigatórios" 
            });
        }

        const texto = `
🎉 *NOVA CONFIRMAÇÃO DE PRESENÇA!* 🎉

👤 *Nome:* ${nome}
📱 *Telefone:* ${telefone || "Não informado"}
👥 *Pessoas:* ${pessoas} pessoa(s)
💬 *Mensagem:* ${mensagem || "Sem mensagem adicional"}

📅 Evento: 61 anos da Maria Angélica
📍 Data: 02/07/2026 às 11:00
`;

        console.log("📤 Enviando para o grupo...");
        const dados = await sendTelegramMessage(texto);
        console.log("📥 Resposta:", dados);

        if (!dados.ok) {
            throw new Error(dados.description);
        }

        res.json({ 
            sucesso: true, 
            mensagem: "Presença confirmada com sucesso!" 
        });

    } catch (erro) {
        console.error("❌ Erro:", erro.message);
        res.status(500).json({ 
            sucesso: false,
            erro: erro.message || "Erro ao processar confirmação" 
        });
    }
});

// ============================================
// 🏠 ROTA DE TESTE
// ============================================
app.get("/", (req, res) => {
    res.json({ 
        status: "online",
        bot: "MA61 Bot",
        versao: "1.0.0",
        chat_id: CHAT_ID,
        grupo: "Aniversário de Angélica"
    });
});

// ============================================
// 🚀 INICIA O SERVIDOR
// ============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("\n" + "=".repeat(50));
    console.log("🚀 MA61 BOT RODANDO!");
    console.log("=".repeat(50));
    console.log(`📡 Porta: ${PORT}`);
    console.log(`🤖 Bot: @angelicaAnivesario_bot`);
    console.log(`📌 Grupo: Aniversário de Angélica`);
    console.log(`📌 Chat ID: ${CHAT_ID}`);
    console.log("=".repeat(50) + "\n");
});