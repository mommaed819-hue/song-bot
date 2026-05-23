module.exports = async(sock,m,cmd,reply)=>{

if(cmd==="ذكر") return reply("سبحان الله 🤍")
if(cmd==="دعاء") return reply("اللهم اغفر لنا 🤲")
if(cmd==="قرآن") return reply("📖 ورتل القرآن")
if(cmd==="حديث") return reply("📜 حديث")
if(cmd==="استغفار") return reply("🌙 أستغفر الله")
if(cmd==="تسبيح") return reply("🤍 سبحان الله")
if(cmd==="أذكار_صباح") return reply("🌅 صباح الخير")
if(cmd==="أذكار_مساء") return reply("🌙 مساء الخير")
if(cmd==="صلاة") return reply("🕌 صلّ")
if(cmd==="آية") return reply("📖 آية")
if(cmd==="سورة") return reply("📖 سورة")
if(cmd==="تكبير") return reply("الله أكبر")
if(cmd==="تهليل") return reply("لا إله إلا الله")
if(cmd==="تحميد") return reply("الحمد لله")
if(cmd==="صل_على_النبي") return reply("ﷺ")

}
