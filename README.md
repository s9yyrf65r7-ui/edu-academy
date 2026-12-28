# EDU Academy

Telegram Mini App for structured language learning and practice with friends.

[Учебная программа, принципы проверки и порядок выпуска](docs/learning-plan.md)

## Product scope

- Languages: English, German, Spanish, French, and Chinese.
- Levels: A0 foundations in all five languages, CEFR A1–C2 for European languages, and HSK 1–6 for Chinese.
- Lessons: authored explanations, vocabulary, dialogues, reading, choice, fill-in, translation, word-order, speaking, and listening tasks.
- Learning loop: short lessons, three stages per topic, progress tracking, and spaced review.
- Server validation: all authored language levels are checked against the server-side curriculum; passed stages award XP and update study streaks on the server, not on app opens.
- Social: Telegram-verified friend search and requests.
- Battles: asynchronous 1v1 challenges between confirmed friends. Both players receive the same server-selected set of 10 questions; answers are checked on the server and each correct answer is worth 100 points.
- AI tutor: server-side OpenAI integration with text and audio input.

OGE/EGE exam preparation is outside the product scope and its legacy course catalog entries have been removed.

## Architecture

- `index.html`: Telegram Mini App UI and client-side navigation.
- `multilingual-curriculum.js`: authored language curriculum.
- `english-a1-curriculum.js`: legacy English A1 source for compatibility.
- `case-studies.js` adds 100 scenarios at B1–C2 and HSK 3–6 to the 238 original units.
- `multilingual-lessons.js`, `multilingual-readings.js` and `multilingual-mastery.js` expand each of the four non-English routes to 122 topics, with 610 topics across all five languages.
- `study-model.js` and `study.js` handle lesson resumption, daily plans, weekly recall, role play and 120 practice exams.
- `education-engine.js`: lesson stages, progress, speech, review, and gamification.
- `supabase/functions/friends/`: Telegram initData verification, friend graph, and server-authoritative battles.
- `supabase/functions/ai-tutor/`: AI tutor and audio transcription.
- `supabase/functions/learning-sync/`: durable account state synchronization, server-side answer validation, XP, and streak recording.
- `supabase/migrations/`: database schema and security changes.

Battle question data is bundled server-side in `supabase/functions/friends/battle-curriculum.ts`. The client never supplies the answer key or determines correctness.

## Validation

Run:

```bash
node scripts/build-learning.mjs
node scripts/check-syntax.mjs
node scripts/check-curriculum.mjs
```

The validator checks JavaScript syntax, authored course coverage and exercise structure across 31 language-level courses, graded sessions for all 1,014 stages, and the 30 existing battle banks.

## Security notes

- Telegram identity is verified server-side from Web App initData.
- Battle and friendship tables are service-role only with RLS enabled.
- Battle answers and scoring are computed by the Edge Function.
- Never expose Supabase service-role/secret keys or the Telegram bot token in client code.
- See [SECURITY.md](SECURITY.md) for the current security checklist.
