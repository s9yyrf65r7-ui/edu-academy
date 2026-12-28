# EDU Academy security notes

## Current server-side controls

- All 42 tables in the `public` schema have Row Level Security enabled at the time of this review.
- Personal profiles, learning progress, Premium subscriptions, payment records, trial claims, friend graph, learning memory, support tickets, broadcasts, and rate-limit counters are server-only. Direct table grants to `anon` and `authenticated` are absent for these tables.
- Seventeen tables have RLS enabled without policies. PostgreSQL denies access to ordinary client roles by default. Keep private data behind server functions.
- The public course catalog (`subjects`, `courses`, `lessons`) is read-only for `anon` and `authenticated`; these are the only public-schema tables granted directly to client roles.
- Edge Functions that set `verify_jwt = false` perform their own authentication: Telegram Mini App HMAC validation, Telegram webhook secret validation, or a dedicated cron secret. Do not remove these checks.
- Premium activation is performed server-side and deduplicated by Telegram payment charge ID.
- AI tutor limits are persisted in Postgres: 12 requests per minute and 60 per UTC day per Telegram account. Voice synthesis has a separate short-window limiter.
- Friends API limits are persisted in Postgres: 60 actions per minute, 20 searches per minute, and 20 outgoing requests per UTC day per Telegram account.
- Service-role/secret keys, FlintBeam/OpenAI API keys, and Telegram tokens must remain in Supabase Edge Function Secrets. Never put them in `index.html`, GitHub, client bundles, screenshots, or chat messages.
- Edge Function source files and database migrations are versioned in this repository.

## Browser and API controls

- Telegram handles sign-in and account recovery. The mini app has no password database or reset links. Administrative actions in `learning-sync` require a verified Telegram identity and a current staff role read from the database before the privileged RPC. Payment support uses a separate staff check.
- GitHub Pages enforces HTTPS. The browser policy restricts script sources and data connections. The Supabase browser SDK has a fixed version and an integrity digest. Its publishable key is public by design. The Telegram SDK comes directly from Telegram.
- After editing the inline application script, run `node scripts/content-policy.mjs --write` and review the changed digest. Inline event handlers still require the attribute exception. Prefer textContent and DOM listeners for new UI. Continue escaping all dynamic HTML.
- The store accepts rescaled JPEG avatars up to 512 × 512 pixels and 1.5 MiB. The tutor accepts up to 7 MiB per recording, verifies supported MIME and container signatures, and assigns the filename. These checks do not decode entire media files.
- The sync, store, and tutor handlers cap the bytes read before parsing. Sync allows 180 calls per verified account per minute, the store allows 60, and avatar uploads allow 10. These additional burst counters apply per warm worker. Persistent tutor and social quotas remain separate.
- In Supabase Edge Function logs, filter for `edu_access_denied`. Events include status, minute and a sampled per-worker count. The first, fifth and every fiftieth denial are logged. A 401 can also mean an expired Telegram session. These events contain no raw Telegram data, IP addresses, message bodies or tokens.
- Deploy these three functions with `supabase/functions/_shared/guard.ts`. Check controls locally with `node scripts/check-security.mjs`, `node scripts/check-client-secrets.mjs` and `node scripts/content-policy.mjs`. For a history review, fetch all branches and run Gitleaks with `git --log-opts=--all --redact=100`. Classify public keys and non-secret storage labels before treating a match as a leaked credential.

## Required owner-side launch checklist

1. Enable MFA/passkeys on the GitHub and Supabase owner accounts.
2. Keep repository and Supabase organization membership limited to trusted people; do not grant production access to casual collaborators.
3. Keep `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `FLINTBEAM_API_KEY`, optional `OPENAI_API_KEY`, and Supabase secret/service-role keys only in Supabase Secrets.
4. Configure provider usage alerts and a hard spending limit for the dedicated EDU API key/account.
5. Confirm database backups are available on the current Supabase plan and perform a restore test before accepting paying users.
6. Review Supabase Security Advisor and function/database logs regularly.
7. If a secret is ever exposed, rotate it immediately in the provider and update Supabase Secrets. Do not just delete the leaked copy.

## Security limitations

No application can be guaranteed impossible to compromise. Telegram Mini App `initData` is a short-lived bearer credential; protect the user's device and avoid logging or sharing it. CORS is not authentication. Rate limits reduce abuse but do not replace provider-level billing limits, monitoring, backups, or account MFA. Battle duels are asynchronous: users may need to refresh the battle screen to see an opponent's latest progress.
