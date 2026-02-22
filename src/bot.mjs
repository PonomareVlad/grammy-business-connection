import { Bot } from 'grammy'

export const {

    // Telegram bot token from t.me/BotFather
    TELEGRAM_BOT_TOKEN: token,

    // Secret token to validate incoming updates
    TELEGRAM_SECRET_TOKEN: secretToken = String(token).split(':').pop(),

} = process.env

// Default grammY bot instance
export const bot = new Bot(token)

bot.use((ctx, next) => {
    console.log('bot.use', ctx.businessConnectionId?.())
    return next()
})

bot.on(':business_connection_id', ctx => console.log(':business_connection_id', ctx.businessConnectionId?.()))

bot.on('business_message', ctx => console.log('business_message', ctx.businessConnectionId?.()))
