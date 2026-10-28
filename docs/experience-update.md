# CryVon website experience update

The implementation follows the existing Next.js App Router and `app/components` structure. The separate Express/Railway backend, admin dashboard, authentication routes and existing tracking routes remain in place.

## Main changes

- Navy, blue and purple visual system using the supplied CryVon SVG mark and locally bundled Geist fonts.
- Interactive project previews, service selection, process explorer, sample workflow demonstration and native accessible FAQ disclosures.
- Portfolio data lives in `app/lib/projects.js`; delivered work and portfolio builds are separated from concepts. Project details use `app/projects/[slug]/page.js`, with static generation and sitemap entries.
- Guided three-step inquiry with back navigation, service preselection, validation, retained input on failure, timeout feedback and direct contact alternatives.
- Existing `/api/contact` Gmail configuration retained: `EMAIL_USER`, `EMAIL_PASS`, `TO_EMAIL`. These values must be configured in the intended Vercel environment. No credentials are stored in source.
- Email uses plain text and a fixed sender, with the visitor email in Reply-To. Missing configuration returns 503, delivery rejection 502, and invalid input 400. Success means SMTP accepted the message, not a guarantee of inbox delivery.
- Successful inquiries still forward to the existing Railway `/track/contact` endpoint. That secondary record is best-effort and does not change email status.
- Crisp loads only after the visitor clicks the chat button. The existing website ID is retained.
- `/api/events` accepts known engagement names and bounded, allowlisted labels. Events go to hosting runtime logs; no new analytics dashboard, database or durable reporting service is implied. Existing PageTracker/UserEntryTracker integrations remain separate. The new engagement client respects Do Not Track.

## Validation

Run `node --test tests/*.test.mjs` for request validation and mocked SMTP success/failure cases. No real emails are sent by these tests. Run `npm run build` for production compilation, lint and type validation.

Manual checks: project selector; portfolio filters and detail links; process buttons; sample workflow reset; FAQ keyboard behavior; guided form back/next and error retention; responsive navigation, reduced motion and keyboard focus.

## Operational notes

- The automation example is a deterministic demonstration, clearly labeled; it does not call an AI service or send example input externally.
- No fabricated testimonials, client metrics or delivery guarantees were added. Existing unsupported homepage counters and placeholder social links were removed from updated pages.
- Canonicals, organization schema, sitemap and robots now use `https://getcryvon.tech`, confirmed as a verified domain on the existing Vercel project. Google verification is preserved. No DNS settings were changed.
- Existing Gmail and WhatsApp contact channels remain. A branded mailbox requires separate mailbox provisioning.
- The contact honeypot and input limits are basic controls, not distributed rate limiting. Hosting-level abuse controls can be added if traffic requires them.
- Real inbox delivery and production credentials need a controlled owner test; development verification uses a mocked transport.
