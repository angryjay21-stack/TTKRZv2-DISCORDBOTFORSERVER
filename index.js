require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Client, GatewayIntentBits } = require('discord.js');

const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD_ID = process.env.DISCORD_GUILD_ID;
const API_KEY = process.env.API_KEY || '';

if (!BOT_TOKEN) {
  console.error('Missing DISCORD_BOT_TOKEN');
  process.exit(1);
}
if (!GUILD_ID) {
  console.error('Missing DISCORD_GUILD_ID');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

function checkKey(req, res, next) {
  if (!API_KEY) return next();
  const key = req.get('x-api-key') || req.query.key;
  if (key !== API_KEY) return res.status(401).json({ ok: false, error: 'unauthorized' });
  next();
}

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'TTK Discord Profile API',
    botReady: client.isReady(),
    guildId: GUILD_ID
  });
});

app.get('/profile/:discordId', checkKey, async (req, res) => {
  try {
    const discordId = String(req.params.discordId).replace(/\D/g, '');
    if (!discordId) return res.status(400).json({ ok: false, error: 'invalid_discord_id' });
    if (!client.isReady()) return res.status(503).json({ ok: false, error: 'bot_not_ready' });

    const guild = await client.guilds.fetch(GUILD_ID);
    let member = null;

    try {
      member = await guild.members.fetch({ user: discordId, force: true });
    } catch (_) {
      member = null;
    }

    const user = member ? member.user : await client.users.fetch(discordId).catch(() => null);
    if (!user) return res.status(404).json({ ok: false, error: 'user_not_found' });

    const displayName = member?.displayName || user.globalName || user.username;
    const avatar = member?.displayAvatarURL({ extension: 'png', size: 256 })
      || user.displayAvatarURL({ extension: 'png', size: 256 });

    return res.json({
      ok: true,
      id: discordId,
      username: user.username,
      globalName: user.globalName,
      displayName,
      avatar
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.login(BOT_TOKEN);

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
