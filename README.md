# Telegram AI Bot (Groq + Netlify)

This project runs a Telegram webhook as a Netlify Function and uses Groq for AI replies.

## Required Netlify environment variables

Add these in Netlify site/project environment variables:

- `TELEGRAM_TOKEN` — your Telegram bot token from BotFather
- `GROQ_API_KEY` — your Groq API key

Keep both values secret. Never put them in GitHub source files.

## Deploy

1. Upload the contents of this project to your GitHub repository, preserving the folder structure.
2. Connect that repository to Netlify, or trigger a new deploy if it is already connected.
3. Wait for the deploy to finish successfully.
4. The function endpoint is:
   `https://YOUR-SITE-NAME.netlify.app/.netlify/functions/telegram`
5. Set the Telegram webhook by opening this URL in a browser, replacing `YOUR_BOT_TOKEN` with your bot token:
   `https://api.telegram.org/botYOUR_BOT_TOKEN/setWebhook?url=https://YOUR-SITE-NAME.netlify.app/.netlify/functions/telegram`

## Conversation memory

The bot stores a rolling history of the most recent 12 messages (up to 6 user/assistant turns) per Telegram chat using Netlify Blobs. This persists across function calls and deployments. It is not unlimited or permanent chat archival.

## Test

Open the function endpoint in a browser. A working endpoint should respond:
`Telegram AI bot endpoint is online.`

Then message your bot in Telegram.
