# CryVon chat storage and administration

- Dashboard: /chat-admin
- Sign in: use usmanrasheed.dev@gmail.com and the owner's chosen fixed password. Normal login does not send an OTP.
- First-time setup and Forgot password send a one-time code only to usmanrasheed.dev@gmail.com, using EMAIL_USER and EMAIL_PASS. The owner enters the code and chooses the password privately on /chat-admin. Codes expire in ten minutes, permit five guesses and cannot be reused.
- Passwords use scrypt with a random salt. Only the hash is stored. Resetting a password atomically consumes the code, invalidates other reset codes and rotates the credential version so all older admin sessions stop working.
- Admin sessions use a secure, HttpOnly, SameSite=Strict cookie for twelve hours. Sign out clears it.
- Conversation sessions use a separate random anonymous, HttpOnly cookie. Messages contain server timestamps; visitors' names/contact details exist only if voluntarily typed in the conversation.
- Message storage begins after this deployment. Earlier browser-only chats cannot be recovered.
- The admin lists all sessions with pagination, and each session's exchanges with pagination. Times display in Asia/Karachi.
- The white workspace supports server-side message/visitor-ID search, newest/oldest sorting, last-activity date ranges in Pakistan time, and Today/Yesterday/7-day/30-day presets. Date range ends are inclusive local calendar dates.
- Conversations can be moved individually or in page-sized batches into Inbox or owner-created folders. Leads, Follow-up and Completed are included initially. Folder names can be changed.
- Delete moves conversations into recoverable Trash; Restore preserves their original folder. The confirmation dialog and Undo action do not erase message rows. There is no permanent-delete endpoint.
- Folder and Trash metadata is server-side and persists across devices. These mutations require the same signed owner session and same-origin checks as the administration API; the new tables and RPCs remain service-role-only with RLS enabled.

## Infrastructure

The CryVon Chat Supabase project stores turns, one-time-code hashes, the owner password hash and rate-limit counters. RLS is enabled and anon/authenticated access is revoked. Only the server-side edge gateway's service role accesses these tables. Its own high-entropy shared key authentication is required on every action.

Vercel production requires CHAT_STORAGE_URL and the sensitive CHAT_STORAGE_SECRET. Neither is included in client code. The gateway checks the shared key hash; the raw key exists only in Vercel. Source: backend/chat-store-edge.js and backend/chat-schema.sql.

The server writes each visitor message before generation and saves the assistant response before returning it. Interrupted requests remain visible as pending; storage failures return an explicit temporary-unavailable response. Generated fallback responses are marked as error/fallback in administration. This is persistent storage, not a guarantee against all outages or data loss; configure backups/retention for production requirements.

There is no public conversation-read endpoint. All /api/chat-admin GET operations require the admin cookie; mutation requests additionally require same-origin requests. Email-code requests are persistently throttled.

## Robot

Both the closed launcher and open header now share the idle animation. Its idle base, eyes-off frame and curious frame run on the same CSS timeline. Active conversation states replace idle frames. Reduced-motion preferences disable decorative animation.

## Public chat recovery behavior

If the conversation store cannot start or confirm a turn, the public widget
returns limited replies drawn from CryVon's public information and tells the
visitor the reply was not saved. It does not send new messages to Gemini
when storage is already unavailable, does not set a new session cookie in
degraded mode, and does not queue any unsaved messages for later replay.
The existing per-instance request limit still applies.

For a sustained outage, look for `CryVon chat storage degraded` in the
Vercel runtime logs. The stage and upstream status help distinguish
configuration, gateway and database failures; logs do not print request
text or key values. Verify that the Supabase project and edge gateway are
active and that production `CHAT_STORAGE_URL` and `CHAT_STORAGE_SECRET`
match the deployed gateway configuration. Check gateway logs if it returns
5xx. After recovery, verify one test conversation can be completed and saved.
