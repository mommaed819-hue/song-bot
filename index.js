const { makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys")
const pino = require("pino")

const developer = require("./commands/developer")
const admin = require("./commands/admin")
const games = require("./commands/games")
const religion = require("./commands/religion")
const users = require("./commands/users")
const settings = require("./commands/settings")
const group = require("./commands/group")

async function start(){

const { state, saveCreds } = await useMultiFileAuthState("./session")
const { version } = await fetchLatestBaileysVersion()

const sock = makeWASocket({
auth: state,
version,
logger: pino({ level: "silent" })
})

sock.ev.on("creds.update", saveCreds)

sock.ev.on("messages.upsert", async({messages})=>{

const m = messages[0]
if(!m.message) return

const jid = m.key.remoteJid

const text =
m.message.conversation ||
m.message.extendedTextMessage?.text || ""

const reply = (t)=>sock.sendMessage(jid,{text:t},{quoted:m})

if(!text.startsWith(".")) return

const cmd = text.slice(1).split(" ")[0]

// 🔥 تشغيل الأقسام
developer(sock,m,cmd,reply)
admin(sock,m,cmd,reply)
games(sock,m,cmd,reply)
religion(sock,m,cmd,reply)
users(sock,m,cmd,reply)
settings(sock,m,cmd,reply)
group(sock,m,cmd,reply)

})

console.log("🤖 BOT RUNNING...")

}

start()
