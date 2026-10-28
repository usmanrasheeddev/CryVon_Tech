# CryVon chat storage and administration

- Dashboard: /chat-admin
- Sign in: click Send login code. The one-time code is sent to the existing TO_EMAIL owner inbox using EMAIL_USER and EMAIL_PASS. It expires in ten minutes, permits at most five guesses, and cannot be reused.
- Admin sessions use a secure, HttpOnly, SameSite=Strict cookie for twelve hours. Sign out clears it.
- Conversation sessions use a separate random anonymous, HttpOnly cookie. Messages contain server timestamps; visitors' names/contact details exist only if voluntarily typed in the conversation.
- Message storage begins after this deployment. Earlier browser-only chats cannot be recovered.
- The admin lists all sessions with pagination, and each session's exchanges with pagination. Times display in Asia/Karachi.

## Infrastructure

The CryVon Chat Supabase project stores turns, one-time-code hashes and rate-limit counters. RLS is enabled and anon/authenticated access is revoked. Only the server-side edge gateway's service role accesses these tables. Its own high-entropy shared key authentication is required on every action.

Vercel production requires CHAT_STORAGE_URL and the sensitive CHAT_STORAGE_SECRET. Neither is included in client code. The gateway checks the shared key hash; the raw key exists only in Vercel. Source: backend/chat-store-edge.js and backend/chat-schema.sql.

The server writes each visitor message before generation and saves the assistant response before returning it. Interrupted requests remain visible as pending; storage failures return an explicit temporary-unavailable response. Generated fallback responses are marked as error/fallback in administration. This is persistent storage, not a guarantee against all outages or data loss; configure backups/retention for production requirements.

There is no public conversation-read endpoint. All /api/chat-admin GET operations require the admin cookie; mutation requests additionally require same-origin requests. Email-code requests are persistently throttled.

## Robot

Both the closed launcher and open header now share the idle animation. Its idle base, eyes-off frame and curious frame run on the same CSS timeline. Active conversation states replace idle frames. Reduced-motion preferences disable decorative animation.
