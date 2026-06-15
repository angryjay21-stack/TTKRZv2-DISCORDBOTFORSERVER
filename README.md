# TTK Discord Profile API

Flat Node.js Discord bot/API for the FiveM HUD Discord profile card.

## Local setup
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Fill in:
   - `DISCORD_BOT_TOKEN`
   - `DISCORD_GUILD_ID`
   - `API_KEY`
5. Run `npm start`.

Test:
`http://localhost:3000/profile/DISCORD_ID_HERE?key=YOUR_API_KEY`

## Railway variables
Add these Railway variables:
- `DISCORD_BOT_TOKEN`
- `DISCORD_GUILD_ID`
- `API_KEY`

Do not add `PORT`; Railway supplies it automatically.

## FiveM HUD config
Use the Railway public URL as your Discord API URL, for example:
`https://your-app.up.railway.app/profile/%s?key=YOUR_API_KEY`
