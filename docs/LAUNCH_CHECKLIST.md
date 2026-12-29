# EDU Academy — launch checklist

## 1. Placement test
- [x] Direct click binding after the language card is rendered.
- [x] Visible error state if the test cannot start.
- [x] Exactly 10 questions for each supported language: 5 open answers and 5 multiple-choice.
- [x] Coverage across six difficulty bands.
- [x] Spanish C1 conditional answer accepts complete clauses.
- [x] Automated placement checks in GitHub Actions.
- [ ] Manual Telegram iOS test: start, answer all 10, finish, verify saved level.

## 2. Courses and learning engine
- [x] 35 language programs across English, German, Spanish, French and Chinese.
- [x] 610 units, 14,905 exercises and 2,470 listening prompts.
- [x] Automated checks for vocabulary, theory, dialogues, reading, exercise variety, listening text/translation alignment and duplicate content.
- [x] Server-side battle and lesson curriculum mirrors the browser curriculum.
- [x] Lesson completion and XP are validated by the server.
- [ ] Manual device test of a full lesson, retry, progression and cross-device progress restore.

## 3. AI tutor and voice
- [x] Language-aware speech locale detection.
- [x] Russian explanations are spoken in Russian; target-language phrases use the target locale.
- [x] Structured provider errors and quota refund when the provider request fails.
- [x] Automated speech and provider-error checks.
- [ ] Verify the current FlintBeam key/balance in Supabase Secrets and test real text and audio conversations on Telegram iOS.
- [ ] Validate transcription quality with Russian speech and mixed Russian/target-language speech.
- [ ] Test voice mode on a real iPhone for turn-taking, automatic playback, stopping and recovery after a failed TTS request.

## 4. Social system
- [x] Find students by public EDU ID.
- [x] Only accepted friends see the chosen nickname and study summary.
- [x] Remove friends.
- [x] Friend requests and battle invitations.
- [x] Server-finalized battles with idempotent XP rewards: 20 for a win, 10 for a loss, 15 for a draw.
- [x] Maximum five rewarded battles per user per day.
- [x] Automated social and battle reward checks.

## 5. Premium and monetization
- [x] Telegram Stars invoice validation and idempotent payment activation.
- [x] Atomic extension of one-time Premium periods; recurring subscription state is preserved.
- [x] No new Premium trials. Free lessons start with five lives and recover one per hour. Only the 30-day subscription renews automatically.
- [x] Payment support inbox via /paysupport, with owner/admin replies.
- [x] Payment and support checks in GitHub Actions.
- [x] XP-to-Stars exchange remains disabled; Telegram Bot API gifts sent by bots cannot be converted by recipients into Stars.
- [x] Owner has previously tested Stars payment and Premium access gating.
- [ ] Repeat a low-value purchase and cancellation from a fresh Telegram account on iPhone before scaling ads.
- [ ] Publish clear refund and renewal terms in the app.
- [ ] Verify Telegram webhook status and test delivery of a real successful-payment update.

## 6. Release and security
- [x] GitHub Actions syntax, curriculum, placement, AI voice, AI provider, payments, social and owner analytics checks.
- [x] Latest GitHub Pages build and deployment completed successfully.
- [x] RLS enabled on all 43 public tables.
- [x] Direct `anon`/`authenticated` table grants limited to read-only course catalog tables (`subjects`, `courses`, `lessons`).
- [x] Supabase security, performance and health checks completed with no warnings or higher findings.
- [x] Staff-only analytics and session telemetry are server-gated.
- [x] Sensitive RPC functions are restricted to `service_role`.
- [ ] Manual end-to-end testing on iPhone Telegram Mini App.
- [ ] Confirm avatar upload, friend requests, battle completion and Premium purchase with test accounts.
- [ ] Final review of privacy notice, terms, support and contact details.
- [x] Daily in-database snapshot scheduled. Checked snapshot expansion and synthetic restore.
- [ ] Verify independent backups and rehearse a full recovery in isolation.

## 7. Campaign reporting
- Use Профиль → Аналитика академии → Ещё → Результаты рекламы. Enter a different short tag per placement, e.g. english_today, and copy the generated Telegram link. Avoid personal information in tags. Numeric ref_ tags belong to referrals.
- A bot start requires the user to send /start. The first recorded start can be matched to an app open within seven days. Direct Mini App links can supply a signed start_param. Neither measures impressions or raw ad clicks. Untagged traffic cannot reliably be assigned to a channel.
- Обзор → Сегодня uses Moscow dates and counts new student profiles, successful stages, buyers and their gross Stars payments, including gifts. The separate bot counter can include returning students. Рост reports the last attempted stage in 30 days for learners inactive for at least 24 hours. They may return.
- Run node scripts/test-launch.mjs with @electric-sql/pglite (tested with 0.6.4) for a local simulation of attribution, quotas, snapshots and reports. The test uses synthetic rows and stubs the scheduler.

## Audit note
Automated checks cover browser flows and server rules. A real iPhone session is still needed to measure Telegram audio latency and verify live billing and support delivery.
