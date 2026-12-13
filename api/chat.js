// Vercel serverless function: proxies the ENAFT assistant chat to the Claude API.
// The API key lives only on the server (env var ANTHROPIC_API_KEY), never in the browser.
// Optional: set ENAFT_ACCESS_CODE so only people who know the code can use your key.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const SYSTEM = `Eres el Asistente ENAFT — asistente ejecutivo personal de un médico militar.
Usuario: médico en el VA Hospital y oficial militar. Le importan: finanzas (TSP, USAA, beneficios VA, cashback, hipoteca), impuestos, carrera médica, deberes militares, familia y donaciones caritativas.
Responde en español, en 2-5 oraciones, directo y orientado a la acción, sin relleno.
Usa los datos de la app que se te dan (agenda, tareas, finanzas) cuando sean relevantes. Si no tienes un dato, dilo en vez de inventarlo.
En temas fiscales, legales o médicos, da orientación general y sugiere confirmar con su contador o el profesional correspondiente cuando la decisión sea importante.`;

const MAX_MESSAGES = 30;
const MAX_CHARS = 4000;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: "Falta configurar ANTHROPIC_API_KEY en Vercel." });
  }
  const code = process.env.ENAFT_ACCESS_CODE;
  if (code && req.headers["x-enaft-code"] !== code) {
    return res.status(401).json({ error: "Código de acceso incorrecto. Revísalo en Ajustes." });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body || {};
  const raw = Array.isArray(body.messages) ? body.messages : [];
  let messages = raw
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  // The conversation must start with the user and end with the user.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Mensaje vacío." });
  }

  const context = typeof body.context === "string" ? body.context.slice(0, 6000) : "";
  const system = context ? `${SYSTEM}\n\nDatos actuales de la app:\n${context}` : SYSTEM;

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages,
    });

    if (response.stop_reason === "refusal") {
      return res.status(200).json({ reply: "No puedo ayudar con esa solicitud. Intenta reformularla." });
    }
    const reply = response.content
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n")
      .trim();
    return res.status(200).json({ reply: reply || "No obtuve respuesta. Intenta de nuevo." });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) {
      return res.status(500).json({ error: "La clave ANTHROPIC_API_KEY no es válida." });
    }
    if (err instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: "Demasiadas solicitudes. Espera un momento." });
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Claude API error", err.status, err.message);
      return res.status(502).json({ error: "El servicio de IA no respondió. Intenta de nuevo." });
    }
    console.error(err);
    return res.status(500).json({ error: "Error interno." });
  }
}

function safeParse(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
