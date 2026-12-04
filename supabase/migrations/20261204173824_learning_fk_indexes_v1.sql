CREATE INDEX IF NOT EXISTS courses_subject_id_idx ON public.courses (subject_id);
CREATE INDEX IF NOT EXISTS lessons_course_id_idx ON public.lessons (course_id);
CREATE INDEX IF NOT EXISTS progress_lesson_id_idx ON public.progress (lesson_id);