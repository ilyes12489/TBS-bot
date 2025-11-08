require('./keep_alive.js');
const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'timbocraft.aternos.me', // عنوان السيرفر
  port: 27452,                   // البورت
  username: 'TBS_bot'            // اسم اللاعب
});

bot.on('login', () => {
  console.log('✅ TBS bot دخل السيرفر بنجاح!');
});

bot.on('error', err => {
  console.log('❌ خطأ في الاتصال:', err);
});

bot.on('end', () => {
  console.log('📴 TBS bot خرج من السيرفر');
});
