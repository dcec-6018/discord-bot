require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ]
});

client.once('ready', () => {
  console.log(`已登入：${client.user.tag}`);
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.get('1503725998213038204');

  if (!channel) return;

  channel.send(`👋 歡迎 ${member} 進入宿舍！在這裡慢慢放鬆吧~<:Kn:1507972421448368199>`);
});

client.on('guildMemberRemove', member => {
  const channel = member.guild.channels.cache.get('1507972782263369799');

  if (!channel) return;

  channel.send(`再見啦！ ${member} 我們會懷念你的！`);
});

client.on('messageCreate', message => {
  if (message.author.bot) return;

  const msg = message.content.trim();

  if (msg === '!ping') {
    message.reply('Pong! 🏓');
  }

  if (msg === '!阿0很笨') {
    message.reply('言之有理！');
  }
});

client.on('interactionCreate', async interaction => {

  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'dice') {

    const dice = Math.floor(Math.random() * 100) + 1;

    await interaction.reply(`🎲 你擲出了 ${dice} 點！`);
  }
});

const {
  SlashCommandBuilder,
  REST,
  Routes
} = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('dice')
    .setDescription('擲骰子 🎲')
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('開始註冊 slash commands...');

    await rest.put(
    Routes.applicationGuildCommands(
      process.env.CLIENT_ID,
      '1503725997709590658'
    ),
    { body: commands }
);

    console.log('Slash commands 註冊成功！');
  } catch (error) {
    console.error(error);
  }
})();

client.login(process.env.TOKEN);