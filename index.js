require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const prefix = "!";

bot.once("clientReady", (readyClient) => {
  console.log(`Connecté en tant que ${readyClient.user.tag}`);
});

bot.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === `${prefix}ping`) {
    message.channel.send("Pong !");
  }

  if (message.content.toLowerCase().trim() === `quoi` || message.content.slice(-4).toLowerCase() === "quoi" || message.content.slice(-6).toLowerCase() === "quoi ?" || message.content.slice(-5).toLowerCase() === "quoi?") {
    message.channel.send("Feur !");
  }
});

bot.login(process.env.DISCORD_TOKEN);
