// One-time setup for the /collaborate form. Run it yourself, in a terminal:
//   node scripts/telegram-setup.mjs
// It asks for the bot token (only stars are shown as you paste), finds your chat,
// sends a test message and saves both values to .env.local, which git ignores.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ENV_FILE = new URL("../.env.local", import.meta.url);

function ask(question, { hidden = false } = {}) {
  process.stdout.write(question);
  const tty = process.stdin.isTTY;
  if (tty && hidden) process.stdin.setRawMode(true);
  process.stdin.setEncoding("utf8");
  process.stdin.resume();
  return new Promise((resolve) => {
    let value = "";
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === "\u0003") process.exit(1);
        if (char === "\r" || char === "\n") {
          if (tty && hidden) {
            process.stdin.setRawMode(false);
            process.stdout.write("\n");
          }
          process.stdin.off("data", onData);
          process.stdin.pause();
          // Drop the markers some terminals wrap around pasted text.
          return resolve(value.replace(/\u001b?\[\d+~/g, "").trim());
        }
        if (char === "\u007f") {
          if (tty && hidden && value) process.stdout.write("\b \b");
          value = value.slice(0, -1);
        } else {
          if (tty && hidden && char >= " ") process.stdout.write("*");
          value += char;
        }
      }
    };
    process.stdin.on("data", onData);
  });
}

function stop(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

let token = "";
for (let attempt = 1; !/^\d+:[\w-]{30,}$/.test(token); attempt++) {
  if (attempt > 5) stop("Still no token. Run the script again when you have it copied.");
  if (attempt > 1) console.log(token ? "That is not a whole bot token." : "Nothing was pasted.");
  token = await ask("Copy the token in @BotFather, press Cmd+V here (you will see stars), then Enter: ", {
    hidden: true,
  });
}

// The request URL holds the token, so errors are never printed as they are.
async function call(method, body = {}) {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(35_000),
    });
    return await res.json();
  } catch {
    stop("Could not reach Telegram. Check the connection and run the script again.");
  }
}

const me = await call("getMe");
if (!me.ok) stop("Telegram rejected the token. In @BotFather send /token and copy it again.");
console.log(`Bot: @${me.result.username}`);

const chats = new Map();
let updates = await call("getUpdates");
const collect = () => {
  for (const update of updates.ok ? updates.result : []) {
    const chat = (update.message ?? update.my_chat_member)?.chat;
    if (chat) chats.set(String(chat.id), chat.title ?? chat.username ?? chat.first_name ?? "chat");
  }
};
collect();

// Nothing to read yet: wait for the first message instead of starting over.
if (updates.ok && !chats.size) {
  console.log(`\nNow open @${me.result.username} in Telegram, press Start and send it any word. Waiting...`);
  const until = Date.now() + 10 * 60_000;
  while (updates.ok && !chats.size && Date.now() < until) {
    updates = await call("getUpdates", { timeout: 25 });
    collect();
  }
}

let chatId;
if (chats.size === 1) {
  [chatId] = chats.keys();
} else if (chats.size > 1) {
  for (const [id, name] of chats) console.log(`  ${id}  ${name}`);
  chatId = await ask("Which chat should get the messages? Type its number: ");
} else if (updates.ok) {
  stop("No message arrived. Run the script again when you are ready to write to the bot.");
} else {
  console.log("This bot is already connected to another service, so its chats cannot be listed here.");
  chatId = await ask("Type the chat number that should get the messages: ");
}
if (!/^-?\d+$/.test(chatId)) stop("A chat number has digits only. Run the script again.");

const test = await call("sendMessage", { chat_id: chatId, text: "rts.fm: the site form is connected." });
if (!test.ok) stop(`The test message was not delivered (${test.description}).`);
console.log("Test message sent. Check Telegram.");

const kept = existsSync(ENV_FILE)
  ? readFileSync(ENV_FILE, "utf8")
      .split("\n")
      .filter((line) => line && !/^TELEGRAM_(BOT_TOKEN|CHAT_ID)=/.test(line))
  : [];
writeFileSync(
  ENV_FILE,
  [...kept, `TELEGRAM_BOT_TOKEN=${token}`, `TELEGRAM_CHAT_ID=${chatId}`, ""].join("\n"),
  { mode: 0o600 },
);
console.log(`\nSaved to .env.local. In Render add the same two values:
  TELEGRAM_BOT_TOKEN = the token you just pasted
  TELEGRAM_CHAT_ID   = ${chatId}`);
