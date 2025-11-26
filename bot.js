const TelegramBot = require('node-telegram-bot-api');
const token = "ВАШ_ТОКЕН";

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, msg => {
    bot.sendMessage(msg.chat.id, "Готовы сыграть в пазл?", {
        reply_markup: {
            inline_keyboard: [
                [
                    { 
                        text: "Играть 🧩", 
                        web_app: { url: "https://your-host-url.com/game" }
                    }
                ]
            ]
        }
    });
});

// получение результата
bot.on("message", msg => {
    if (msg.web_app_data) {
        const data = JSON.parse(msg.web_app_data.data);
        console.log("Игрок прошел игру:", data);

        bot.sendMessage(msg.chat.id, "Пазл собран! Отличная работа!");
    }
});
