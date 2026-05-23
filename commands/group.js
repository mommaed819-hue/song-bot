module.exports = async(sock,m,cmd,reply)=>{

if(cmd==="دعوة") return reply("👥 دعوة")
if(cmd==="رابط") return reply("🔗 رابط")
if(cmd==="وصف") return reply("📝 وصف")
if(cmd==="اسم") return reply("🏷️ اسم")
if(cmd==="صورة") return reply("🖼️ صورة")
if(cmd==="أعضاء") return reply("👥 أعضاء")
if(cmd==="مشرفين") return reply("🛡️ مشرفين")
if(cmd==="نشاط") return reply("📊 نشاط")
if(cmd==="احصائيات") return reply("📈 إحصائيات")
if(cmd==="قوانين") return reply("📜 قوانين")

}
