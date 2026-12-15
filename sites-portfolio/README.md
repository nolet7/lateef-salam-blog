# Live portfolio source

This directory tracks the ChatGPT Sites version of [lateefsalam.com](https://lateefsalam.com/). The Next.js and Netlify application lives at the repository root.

The site is a Cloudflare Worker with bundled HTML, CSS, and client JavaScript. From this directory, run:

```sh
node scripts/build.mjs
node --check dist/server/index.js
```

The build needs Node.js and uses no external packages. The deployment entry point is `dist/server/index.js`. Configure the hosting manifest in the destination Sites project before publishing.

## Runtime configuration

| Setting | Purpose |
| --- | --- |
| `OPENROUTER_API_KEY` | Server-side OpenRouter credential |
| `OPENROUTER_MODEL` | Optional model override. Defaults to Gemini 2.5 Flash-Lite |
| `RESEND_API_KEY` | Server-side Resend credential for hiring inquiries and consent receipts |
| `ALERT_EMAIL_FROM` | Optional override for the verified sending address |
| `ALERT_EMAIL_TO` | Optional override for the owner email |
| `SMS_OWNER_USER_ID` or `SMS_OWNER_EMAIL` | Authorized site owner identity for the SMS opt-in form |
| `ALERT_SMS_TO` | Owner cellphone in E.164 format for opt-in validation |

The SMS consent form uses the site's hosted identity integration. Twilio SMS sending remains pending. Live hosting identity, private owner identifiers, environment values, and generated builds are deployment configuration.
