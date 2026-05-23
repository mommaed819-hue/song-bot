module.exports = async(sock,m,cmd,reply)=>{

const r = (x)=>reply(x)

if(cmd==="XO") return r("⭕❌ XO")
if(cmd==="حرب") return r("⚔️ حرب بدأت")
if(cmd==="كنز") return r("💰 كنز")
if(cmd==="لغز") return r("🧩 لغز")
if(cmd==="نرد") return r("🎲 "+Math.floor(Math.random()*6))
if(cmd==="تخمين") return r("🤔 تخمين")
if(cmd==="حظ") return r("🍀 "+Math.floor(Math.random()*100))
if(cmd==="ذكاء") return r("🧠 "+Math.floor(Math.random()*100))
if(cmd==="شطرنج") return r("♟️ شطرنج")
if(cmd==="حجر") return r("🪨")
if(cmd==="ورقة") return r("📄")
if(cmd==="مقص") return r("✂️")

// باقي الألعاب بسيطة ردود
if(cmd==="سباق") return r("🏎️ سباق")
if(cmd==="سرعة") return r("⚡ سرعة")
if(cmd==="من_أنا") return r("🤖 سؤال")
if(cmd==="روليت") return r("🎰")
if(cmd==="قرعة") return r("🎲")
if(cmd==="سؤال") return r("❓")
if(cmd==="قنبلة") return r("💣")
if(cmd==="مغامرة") return r("🗺️")
if(cmd==="متاهة") return r("🌀")
if(cmd==="تحدي") return r("🔥 تحدي")

}
