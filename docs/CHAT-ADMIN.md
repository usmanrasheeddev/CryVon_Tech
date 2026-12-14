# CryVon chat storage and administration

- Dashboard: /chat-admin
- Sign in: use usmanrasheed.dev@gmail.com and the owner's chosen fixed password. Normal login does not send an OTP.
- First-time setup and Forgot password send a one-time code only to usmanrasheed.dev@gmail.com, using EMAIL_USER and EMAIL_PASS. The owner enters the code and chooses the password privately on /chat-admin. Codes expire in ten minutes, permit five guesses and cannot be reused.
- Passwords use scrypt with a random salt. Only the hash is stored. Resetting a password atomically consumes the code, invalidates other reset codes and rotates the credential version so all older admin sessions stop working.
- Admin sessions use a secure, HttpOnly, SameSite=Strict cookie for twelve hours. Sign out clears it.
- The admin workspace still shows conversations saved before the public assistant stopped persisting chats. This change does not delete existing data. The public widget now keeps conversation context only in the open page and sends recent messages with each request; it does not write new transcripts or issue a visitor session cookie.
- The admin lists all sessions with pagination, and each session's exchanges with pagination. Times display in Asia/Karachi.
- The white workspace supports server-side message/visitor-ID search, newest/oldest sorting, last-activity date ranges in Pakistan time, and Today/Yesterday/7-day/30-day presets. Date range ends are inclusive local calendar dates.
- Conversations can be moved individually or in page-sized batches into Inbox or owner-created folders. Leads, Follow-up and Completed are included initially. Folder names can be changed.
- Delete moves conversations into recoverable Trash; Restore preserves their original folder. The confirmation dialog and Undo action do not erase message rows. There is no permanent-delete endpoint.
- Folder and Trash metadata is server-side and persists across devices. These mutations require the same signed owner session and same-origin checks as the administration API; the new tables and RPCs remain service-role-only with RLS enabled.

## Infrastructure

The CryVon Chat Supabase project stores turns, one-time-code hashes, the owner password hash and rate-limit counters. RLS is enabled and anon/authenticated access is revoked. Only the server-side edge gateway's service role accesses these tables. Its own high-entropy shared key authentication is required on every action.

The private admin workspace still requires CHAT_STORAGE_URL and the sensitive CHAT_STORAGE_SECRET. Neither is included in client code. The gateway checks the shared key hash; the raw key exists only in Vercel. Source: backend/chat-store-edge.js and backend/chat-schema.sql.

Old stored transcripts remain subject to the existing admin and database permissions. Configure backups/retention for production requirements. Public chat no longer depends on the database, even for rate limiting. Its per-instance in-memory rate limit is best-effort, not a global quota; for distributed traffic, set an appropriate edge rate limit and model-provider quota in production.

There is no public conversation-read endpoint. All /api/chat-admin GET operations require the admin cookie; mutation requests additionally require same-origin requests. Email-code requests are persistently throttled.

## Robot

Both the closed launcher and open header now share the idle animation. Its idle base, eyes-off frame and curious frame run on the same CSS timeline. Active conversation states replace idle frames. Reduced-motion preferences disable decorative animation.

## Public assistant availability

The public widget does not need a database. Gemini handles normal replies.
If Gemini is unavailable, the API uses public FAQ responses. If the API
cannot be reached or returns a server error, an already-loaded widget can
use the same FAQ locally. No new visitor transcripts are persisted and no
storage status is displayed. This does not guarantee full AI availability
or allow opening the website when hosting itself is down.
