# EDU Academy security notes

## Current server-side controls

- All 33 tables in the `public` schema have Row Level Security enabled.
- Personal profiles, learning progress, Premium subscriptions, payment records, trial claims, friend graph, learning memory, support tickets, broadcasts, and rate-limit counters are server-only. Direct table grants to `anon` and `authenticated` are absent for these tables.
- Nine private tables currently have no RLS policies; this is intentional fail-closed configuration because client roles have no table privileges. Other private tables use explicit deny-all policies.
- The public course catalog (`subjects`, `courses`, `lessons`) is read-only for `anon` and `authenticated`; these are the only public-schema tables granted directly to client roles.
- Edge Functions that set `verify_jwt = false` perform their own authentication: Telegram Mini App HMAC validation, Telegram webhook secret validation, or a dedicated cron secret. Do not remove these checks.
- Premium activation is performed server-side and deduplicated by Telegram payment charge ID.
- AI tutor limits are persisted in Postgres: 12 requests per minute and 60 per UTC day per Telegram account. Voice synthesis has a separate short-window limiter.
- Friends API limits are persisted in Postgres: 60 actions per minute, 20 searches per minute, and 20 outgoing requests per UTC day per Telegram account.
- Service-role/secret keys, FlintBeam/OpenAI API keys, and Telegram tokens must remain in Supabase Edge Function Secrets. Never put them in `index.html`, GitHub, client bundles, screenshots, or chat messages.
- Edge Function source files and database migrations are versioned in this repository.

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
