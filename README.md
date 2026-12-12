# Rahim Approval System

Website form → Telegram with **Approve / Decline** buttons → only continues when approved.

## Flow

1. User selects a data plan
2. Enters phone number + 4-digit PIN
3. You receive a Telegram message with Approve / Decline
4. Only if **Approved** → user goes to OTP page
5. User enters 6-digit OTP
6. You receive another Telegram message with Approve / Decline
7. Only if **Approved** → success page

While waiting, the button shows a spinning circle (no "Waiting for approval…" text).

## Setup (local)

1. Create `.env`:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_from_BotFather
TELEGRAM_CHAT_ID=your_chat_id
PORT=3000
```

2. Install and run:

```bash
npm install
npm start
```

3. Open http://localhost:3000

## Deploy on Render (recommended)

1. Push this folder to GitHub
2. Create a **Web Service** on Render
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add environment variables:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
   - `BASE_URL` = your Render URL (e.g. `https://rahim-approval-xxxx.onrender.com`)
6. Deploy

The server will automatically set the Telegram webhook on startup when `BASE_URL` is present.

### Manual webhook (if needed)

After the service is live, open this URL once in your browser (replace the values):

```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=https://YOUR-APP.onrender.com/telegram-webhook
```

To check the current webhook:

```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
```

To remove the webhook:

```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/deleteWebhook
```

## Why webhook instead of long polling?

Long polling breaks easily on Render (sleep / restarts) and causes Telegram to show **"This request has expired"** on the Approve button.  
Webhooks are the reliable production method — Telegram pushes the button click straight to your server.
