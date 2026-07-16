const express = require('express');
const TelegramBot = require('node-telegram-bot-api');

// --- [ 1. كود إبقاء البوت مستيقظاً ] ---
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('مرحباً يا الحسن! بوتك يعمل الآن بأقصى سرعة وقوة ومستيقظ 24/7! 🚀⚡');
});

app.listen(PORT, () => {
  console.log(`خادم الويب يعمل بنجاح على المنفذ ${PORT}`);
});


// --- [ 2. إعداد البوت والتوكن ] ---
// ⚠️ ضع التوكن الحقيقي الخاص ببوتك هنا بين علامات التنصيص بدلاً من العبارة أدناه
const BOT_TOKEN = "ضع_توكن_بوتك_هنا";

const bot = new TelegramBot(BOT_TOKEN, {
  polling: {
    params: {
      allowed_updates: ['message', 'business_message', 'callback_query']
    }
  }
});


// --- [ 3. أزرار التحكم والقوائم ] ---
const getMainMarkup = () => {
  return {
    inline_keyboard: [
      [{ text: "🇯🇵 أنمي ياباني (مترجم)", callback_data: "phone_anime" }],
      [{ text: "🎬 أنميشن عالمي (مدبلج/مترجم)", callback_data: "phone_animation" }]
    ]
  };
};


// --- [ 4. استقبال الأوامر ] ---
bot.onText(/\/start/, (msg) => {
  const name = msg.from.first_name;
  bot.sendMessage(msg.chat.id, `مرحباً بك يا ${name} في بوت المشاهدة السريعة للهواتف! 📱🍿\n\nاضغط على الأزرار بالأسفل للتصفح:`, {
    reply_markup: getMainMarkup()
  });
});

bot.on('business_message', (msg) => {
  if (msg.from.id !== msg.chat.id) return;
  const name = msg.from.first_name;
  bot.sendMessage(msg.chat.id, `أهلاً بك يا ${name}! 👋🍿\n\nأنا المساعد الآلي لـ الحسن. تفضل بتصفح عروض الأنمي والأنميشن المجهزة للهاتف:`, {
    reply_markup: getMainMarkup(),
    business_connection_id: msg.business_connection_id
  });
});


// --- [ 5. التفاعل مع الأزرار والروابط ] ---
bot.on('callback_query', (callbackQuery) => {
  const action = callbackQuery.data;
  const msg = callbackQuery.message;
  const opts = { chat_id: msg.chat.id, message_id: msg.message_id };

  bot.answerCallbackQuery(callbackQuery.id);

  if (action === "phone_anime") {
    opts.reply_markup = {
      inline_keyboard: [
        [{ text: "🏴‍☠️ ون بيس (حلقات كاملة)", url: "https://www.crunchyroll.com/series/GRMG8ZQZR/one-piece" }],
        [{ text: "🏹 القناص (Hunter x Hunter)", url: "https://www.crunchyroll.com/series/GY3KFP1MY/hunter-x-hunter" }],
        [{ text: "⬅️ رجوع للأقسام", callback_data: "back_to_sections" }]
      ]
    };
    bot.editMessageText("🍿 **قسم الأنمي الياباني (مناسب للهاتف):**", opts);
  } 
  else if (action === "phone_animation") {
    opts.reply_markup = {
      inline_keyboard: [
        [{ text: "🌬️ أفاتار: أسطورة أنج", url: "https://www.netflix.com/title/70142405" }],
        [{ text: "🌲 غرافيتي فولز (ديزني)", url: "https://www.disneyplus.com/series/gravity-falls/5Uvsn6gYvFH7" }],
        [{ text: "⬅️ رجوع للأقسام", callback_data: "back_to_sections" }]
      ]
    };
    bot.editMessageText("🎬 **قسم الأنميشن العالمي (مناسب للهاتف):**", opts);
  } 
  else if (action === "back_to_sections") {
    opts.reply_markup = getMainMarkup();
    bot.editMessageText("📱 **قائمة المشاهدة للهاتف**\n\nاختر القسم الذي تريد تصفحه بمجرد الضغط عليه بأصبعك:", opts);
  }
});

console.log("تم تشغيل البوت بنجاح! 🎉");
