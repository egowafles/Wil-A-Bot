const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
require('dotenv').config();

module.exports = {
  data: new SlashCommandBuilder()
    .setName('live')
    .setDescription('Announce you are going live on Twitch/YouTube')
    .addStringOption(opt =>
      opt.setName('platform').setDescription('Platform').setRequired(true)
        .addChoices(
          { name: 'Twitch', value: 'twitch' },
          { name: 'YouTube', value: 'youtube' },
        ))
    .addStringOption(opt =>
      opt.setName('title').setDescription('Stream title').setRequired(true))
    .addStringOption(opt =>
      opt.setName('game').setDescription('Game you\'re playing').setRequired(false))
    .addStringOption(opt =>
      opt.setName('url').setDescription('Stream URL').setRequired(false)),
  cooldown: 60,
  async execute(interaction) {
    const platform = interaction.options.getString('platform');
    const title = interaction.options.getString('title');
    const game = interaction.options.getString('game') || 'Fortnite';
    const url = interaction.options.getString('url') ||
      (platform === 'twitch' ? 'https://twitch.tv/randomrudyyt' : 'https://youtube.com/@Randomrudyyt');

    const color = platform === 'twitch' ? '#9146FF' : '#FF0000';
    const icon = platform === 'twitch' ? '🟣' : '🔴';
    const platformName = platform === 'twitch' ? 'Twitch' : 'YouTube';

    const embed = new EmbedBuilder()
      .setColor(color)
      .setTitle(`${icon} RUDY IS LIVE!`)
      .setDescription([
        `**${title}**`,
        '',
        `🎮 Playing: **${game}**`,
        `📺 Platform: **${platformName}**`,
        `🔗 [Watch Now](${url})`,
        '',
        '> Come hang out, drop a follow and let\'s get it! 🔥',
      ].join('\n'))
      .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true }))
      .setImage('https://i.imgur.com/your-banner-here.png') // replace with your banner
      .setFooter({ text: 'Rudy Galaxy • Fortnite Creative' })
      .setTimestamp();

    const channelId = process.env.LIVE_NOTIFICATIONS_CHANNEL_ID;
    const channel = channelId
      ? interaction.guild.channels.cache.get(channelId)
      : interaction.channel;

    if (channel) {
      await channel.send({ content: '@everyone 🔴 **RUDY IS LIVE!**', embeds: [embed] });
    }

    await interaction.reply({ content: `✅ Live announcement posted in ${channel}!`, ephemeral: true });
  },
};
