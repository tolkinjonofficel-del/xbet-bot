const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = "8172087830:AAH8ALlKK8-JScnJ9SkgoLEX56wylWvSME4";
const ADMINS = "7633561058";

console.log('🚀 TEZKOR BOT ISHGA TUSHMODA...');

const bot = new Telegraf(BOT_TOKEN);

// Start komandasi
bot.start((ctx) => {
    console.log(`👤 Yangi user: ${ctx.from.first_name}`);
    
    const text = `🎉 *Xush kelibsiz!*

🎮 *O'yin platformalari:*
💰 Pul ishlash imkoniyatlari
⚡ Tez ishlov berish
🎁 Bonuslar va sovg'alar

Platformani tanlang:`;

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.callback('🎰 1XBet', 'xbet')],
        [Markup.button.callback('🎲 DBbet', 'dbbet')],
        [Markup.button.callback('🎯 WinWin', 'winwin')],
        [Markup.button.callback('🎪 Melbet', 'melbet')],
        [Markup.button.url('🚀 O\'ynash', 'https://signal7.digital')]
    ]);

    return ctx.reply(text, { 
        parse_mode: 'Markdown',
        ...keyboard 
    });
});

// 1XBet
bot.action('xbet', (ctx) => {
    const text = `🎰 *1XBet*

Dunyoning eng yirik bukmeker kontorasi!
💰 100% bonus depozitga
⚡ Tez to'lovlar
🎁 Doimiy aksiyalar`;

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.url('📲 Yuklab olish', 'https://1xbet.com/mobile')],
        [Markup.button.url('🌐 Saytga o\'tish', 'https://1xbet.com')],
        [Markup.button.callback('🔙 Orqaga', 'back')]
    ]);

    ctx.reply(text, { parse_mode: 'Markdown', ...keyboard });
    ctx.answerCbQuery();
});

// DBbet
bot.action('dbbet', (ctx) => {
    const text = `🎲 *DBbet*

Ishonchli platforma!
💰 100% bonus depozitga
⚡ Tez to'lovlar
🎁 Doimiy aksiyalar`;

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.url('📲 Yuklab olish', 'https://dbbet.com/download')],
        [Markup.button.url('🌐 Saytga o\'tish', 'https://dbbet.com')],
        [Markup.button.callback('🔙 Orqaga', 'back')]
    ]);

    ctx.reply(text, { parse_mode: 'Markdown', ...keyboard });
    ctx.answerCbQuery();
});

// WinWin
bot.action('winwin', (ctx) => {
    const text = `🎯 *WinWin*

Yutuqlaringizni oshiring!
💰 100% bonus depozitga
⚡ Tez to'lovlar
🎁 Doimiy aksiyalar`;

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.url('📲 Yuklab olish', 'https://winwin.com/app')],
        [Markup.button.url('🌐 Saytga o\'tish', 'https://winwin.com')],
        [Markup.button.callback('🔙 Orqaga', 'back')]
    ]);

    ctx.reply(text, { parse_mode: 'Markdown', ...keyboard });
    ctx.answerCbQuery();
});

// Melbet
bot.action('melbet', (ctx) => {
    const text = `🎪 *Melbet*

Xalqaro platforma!
💰 100% bonus depozitga
⚡ Tez to'lovlar
🎁 Doimiy aksiyalar`;

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.url('📲 Yuklab olish', 'https://melbet.com/mobile')],
        [Markup.button.url('🌐 Saytga o\'tish', 'https://melbet.com')],
        [Markup.button.callback('🔙 Orqaga', 'back')]
    ]);

    ctx.reply(text, { parse_mode: 'Markdown', ...keyboard });
    ctx.answerCbQuery();
});

// Orqaga
bot.action('back', (ctx) => {
    ctx.deleteMessage();
    ctx.reply('/start ni bosing');
});

// Admin
bot.command('admin', (ctx) => {
    if (ctx.from.id.toString() !== ADMINS) {
        return ctx.reply('❌ Admin emassiz');
    }
    
    ctx.reply('👨‍💻 Admin paneli\n\nFoydalanuvchilar: 0\n1XBet: 0\nDBbet: 0\nWinWin: 0\nMelbet: 0');
});

// Help
bot.help((ctx) => {
    ctx.reply('Yordam: /start ni bosing');
});

// Botni ishga tushirish
bot.launch()
    .then(() => console.log('✅ BOT ISHGA TUSHDI!'))
    .catch(err => console.error('❌ Xato:', err));

// To'xtatish
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
