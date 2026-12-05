-- Remove legacy OGE/EGE catalog entries after EDU Academy's pivot to language learning and friend battles.
-- Historical learning_lesson_attempts are intentionally retained for auditability.
BEGIN;

DELETE FROM public.lessons
WHERE course_id IN (
  SELECT id FROM public.courses
  WHERE lower(title) LIKE '%огэ%' OR lower(title) LIKE '%егэ%'
);

DELETE FROM public.courses
WHERE lower(title) LIKE '%огэ%' OR lower(title) LIKE '%егэ%';

COMMIT;
