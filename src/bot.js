Boa, Corinthiano! O **package.json** tá criado! Agora o segundo arquivo:

**Na barra de endereço do Chrome, digite:**

```
github.com/deivsonvaladares74-wq/Deivigol/new/main?filename=src/bot.js
```

Vai abrir uma tela nova. Cola esse código na caixa de texto:

```javascript
import "dotenv/config";
import { Bot } from "grammy";
import OpenAI from "openai";
import { SYSTEM_PROMPT } from "./persona.js";
import http from "http";
const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
const openaiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
if (!telegramToken) { console.error("TELEGRAM_BOT_TOKEN não configurado."); process.exit(1); }
if (!openaiKey) { console.error("OPENAI_API_KEY não configurado."); process.exit(1); }
const server = http.createServer((req, res) => { res.writeHead(200); res.end("DeiviGOL tá no ar!"); });
server.listen(3000);
const bot = new Bot(telegramToken);
const openai = new OpenAI({ apiKey: openaiKey });
const chatHistories = new Map();
const MAX_HISTORY = 20;
bot.on("message:text", async (ctx) => {
  const chatId = ctx.chat.id;
  const userMessage = ctx.message.text;
  if (!chatHistories.has(chatId)) { chatHistories.set(chatId, []); }
  const history = chatHistories.get(chatId);
  history.push({ role: "user", content: userMessage });
  if (history.length > MAX_HISTORY) history.splice(0, history.length - MAX_HISTORY);
  try {
    await ctx.replyWithChatAction("typing");
    const completion = await openai.chat.completions.create({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
      max_tokens: 500,
      temperature: 0.9,
    });
    const reply = completion.choices[0].message.content;
    history.push({ role: "assistant", content: reply });
    if (history.length > MAX_HISTORY) history.splice(0, history.length - MAX_HISTORY);
    await ctx.reply(reply);
  } catch (err) {
    console.error("Erro OpenAI:", err.message);
    await ctx.reply("Eita, Corinthiano! Deu um pau aqui do meu lado. Tenta de novo daqui a pouco.");
  }
});
setInterval(() => chatHistories.clear(), 30 * 60 * 1000);
console.log("DeiviGOL bot iniciado!");
bot.start();
```

Rola pra baixo e toque em **"Commit changes"**. Me avisa quando fizer!
