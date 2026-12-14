import { COLLAB_LIMITS, COLLAB_OTHER, COLLAB_TOPICS } from "@/lib/collaborate";

// Delivers the /collaborate form to a Telegram chat. Needs two environment
// variables on the server: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.

const MAX_BODY = 12_000;
const WINDOW_MS = 10 * 60 * 1000;
const PER_SENDER = 5;
const OVERALL = 40;

// In memory on purpose: one small server, and losing the counters on a
// restart costs nothing.
const recent: { ip: string; at: number }[] = [];

function rateLimited(ip: string): boolean {
  const now = Date.now();
  while (recent.length && now - recent[0].at > WINDOW_MS) recent.shift();
  if (recent.length >= OVERALL) return true;
  if (recent.filter((r) => r.ip === ip).length >= PER_SENDER) return true;
  recent.push({ ip, at: now });
  return false;
}

function reply(status: number, error?: string) {
  return Response.json(error ? { ok: false, error } : { ok: true }, { status });
}

function field(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= max ? text : null;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, "Not allowed.");

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "Not allowed.");
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, "That message is too long.");

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, "Please fill in the form and try again.");
  }
  if (!data || typeof data !== "object") return reply(400, "Please fill in the form and try again.");

  // Honeypot: people never see this field. Answer as if it worked.
  if (data.website) return reply(200);

  const topic = [...COLLAB_TOPICS, COLLAB_OTHER].find((t) => t.id === data.topic);
  const name = field(data.name, COLLAB_LIMITS.name);
  const contact = field(data.contact, COLLAB_LIMITS.contact);
  const message = field(data.message, COLLAB_LIMITS.message);
  if (!topic || !name || !contact || !message) {
    return reply(400, "Please fill in every field.");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("collaborate: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return reply(503, "The form is not switched on yet. Please try again later.");
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return reply(429, "Too many messages. Please try again in a few minutes.");

  // Plain text, no parse_mode: nothing a visitor types is read as markup.
  const text = `rts.fm: ${topic.title}\n\nFrom: ${name}\nReply to: ${contact}\n\n${message}`;

  try {
    const sent = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) {
      console.error(`collaborate: Telegram answered ${sent.status}`);
      return reply(502, "Your message did not go through. Please try again later.");
    }
  } catch (error) {
    // The request URL holds the token, so only the error name is logged.
    console.error(`collaborate: ${error instanceof Error ? error.name : "send failed"}`);
    return reply(502, "Your message did not go through. Please try again later.");
  }

  return reply(200);
}
