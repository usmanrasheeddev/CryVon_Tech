# Mian g — CryVon website assistant

The custom assistant is served by `/api/cryvon-bot`. It uses the Google Gemini API only on the server, so the API key never reaches a visitor's browser.

## Required Vercel environment variables

| Variable | Value |
| --- | --- |
| `GEMINI_API_KEY` | A Google AI Studio API key, stored as an encrypted Vercel secret |
| `GEMINI_MODEL` | Optional. Defaults to `gemini-3.1-flash-lite`, a free-tier-eligible low-cost model. |

The project-brief form additionally needs these existing email variables:

| Variable | Value |
| --- | --- |
| `EMAIL_USER` | Gmail address used to send lead notifications |
| `EMAIL_PASS` | Gmail app password (not the account password) |
| `TO_EMAIL` | Inbox that receives new project briefs |

## Behaviour configured in code

- Replies in the visitor's language; ambiguous Roman Urdu defaults to Punjabi-flavoured Roman Urdu.
- The bot identifies itself as **Mian g** only when asked.
- Punjabi chats are friendly and lightly funny; professional requests get concise professional replies with no jokes.
- Usman Rasheed is identified as CryVon Tech's CEO and founder.
- It only uses the documented CryVon services and contact details; it does not invent prices, timings, guarantees, or project results.
- Requests are limited to 10 messages per IP per minute as a basic abuse guard.

## Important free-tier note

Google's Free Tier has usage limits and Google states free-tier content may be used to improve its products. Never paste passwords, payment data, government IDs, or confidential client material into the chat. Review Google AI Studio's current terms and quotas before enabling the key.
