/* EDU Academy — adaptive learning quality layer.
   Adds skill analytics, adaptive recommendations, unit-wide knowledge checks,
   and contextual AI explanations without replacing existing learning/payment flows. */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const KEY = 'edu_learning_quality_v1';
  const LABELS = {
    grammar: 'Грамматика',
    vocabulary: 'Словарь',
    listening: 'Аудирование',
    speaking: 'Речь',
    writing: 'Письмо',
    reading: 'Чтение'
  };
  const SKILLS = Object.keys(LABELS);
  let activeLevel = 'EN_A1';
  let lastMistake = null;

  function read() {
    try {
      const value = JSON.parse(localStorage.getItem((typeof eduAccountKey==="function"?eduAccountKey(KEY):KEY)) || '{}');
      return value && typeof value === 'object' ? value : {};
    } catch (_) { return {}; }
  }
  function write(value) {
    try { localStorage.setItem((typeof eduAccountKey==="function"?eduAccountKey(KEY):KEY), JSON.stringify(value)); } catch (_) {}
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[ch]));
  }
  function normalizeLevel(value) {
    return String(value || activeLevel || 'EN_A1').toUpperCase().replace('-', '_');
  }
  function contextFor(level) {
    const match = normalizeLevel(level).match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-6])$/);
    if (!match) return { language: 'en', level: 'A1', locale: 'en-US' };
    return {
      language: match[1].toLowerCase(),
      level: match[2].startsWith('HSK') ? 'HSK ' + match[2].slice(3) : match[2],
      locale: ({en:'en-US',de:'de-DE',es:'es-ES',fr:'fr-FR',zh:'zh-CN'})[match[1].toLowerCase()] || 'en-US'
    };
  }
  function skillFor(exercise) {
    if (exercise && SKILLS.includes(String(exercise.skill || '').toLowerCase())) {
      return String(exercise.skill).toLowerCase();
    }
    const type = String(exercise && exercise.type || '').toLowerCase();
    if (type === 'listening') return 'listening';
    if (type === 'speaking') return 'speaking';
    if (type === 'translate' || type === 'writing') return 'writing';
    if (type === 'reading' || type === 'comprehension') return 'reading';
    if (type === 'matching' || type === 'vocabulary') return 'vocabulary';
    return 'grammar';
  }
  function courseCode(level) {
    const ctx = contextFor(level);
    const key = ctx.language + ':' + ctx.level;
    return EDU.masteryCourseKey?.(key) || key;
  }
  function questionKey(exercise) {
    const prompt = String(exercise?.prompt || '').slice(0,400).toLowerCase().replace(/\s+/g,' ').trim();
    if (exercise?.type==='listening' || exercise?.type==='matching' || exercise?.skill==='reading') {
      return prompt+'|'+(exercise.id || exercise.audioText || '');
    }
    return prompt;
  }
  function record(level, lesson, exercise, result, response) {
    const state = read();
    const key = normalizeLevel(level);
    const course = state[key] || (state[key] = { skills: {}, mistakes: [], exams: [], attemptHistory: [] });
    const skill = skillFor(exercise);
    const stats = course.skills[skill] || (course.skills[skill] = { attempts: 0, correct: 0, wrong: 0 });
    const isCorrect = Boolean(result && result.correct);
    stats.attempts++;
    if (isCorrect) stats.correct++;
    else stats.wrong++;
    stats.lastAt = new Date().toISOString();

    course.attemptHistory = Array.isArray(course.attemptHistory) ? course.attemptHistory : [];
    const prompt = String(exercise && exercise.prompt || '').slice(0, 400);
    const topic = String(exercise && exercise.topic || lesson && (lesson.title || lesson.topic) || 'Текущая тема');
    const promptKey = questionKey(exercise);
    const sameExercise = item => item.id && exercise.id ? item.id === exercise.id :
      item.promptKey === promptKey && item.skill === skill;
    course.attemptHistory.unshift({
      id: String(exercise && exercise.id || Date.now()),
      skill, topic, promptKey, correct: isCorrect, assisted: !!result.assisted, at: Date.now()
    });
    course.attemptHistory = course.attemptHistory.slice(0, 160);

    if (!isCorrect) {
      const describe = value => {
        if (Array.isArray(value)) return value.map(item=>item?.left ? item.left+' — '+item.right : item).join(' ');
        if (value && typeof value==='object') return Object.entries(value).map(([k,v])=>k+' — '+v).join(', ');
        return String(value ?? '');
      };
      course.mistakes = Array.isArray(course.mistakes) ? course.mistakes : [];
      const existing = course.mistakes.find(sameExercise);
      const mistake = existing || {
        id: String(exercise && exercise.id || Date.now()),
        skill, type: String(exercise && exercise.type || ''),
        topic, prompt, promptKey, occurrences: 0, firstAt: Date.now()
      };
      mistake.occurrences = (Number(mistake.occurrences) || 0) + 1;
      mistake.response = describe(response).slice(0, 300);
      mistake.expected = describe(result.expected ?? exercise?.answer).slice(0, 300);
      mistake.explanation = String(result && result.explanation || exercise && exercise.explanation || '').slice(0, 500);
      mistake.at = Date.now();
      mistake.repetitions = 0;
      mistake.intervalDays = 0;
      mistake.mastered = false;
      mistake.dueAt = result.review.due;
      mistake.lastCorrectAt = null;
      mistake.lapses = (Number(mistake.lapses) || 0) + 1;
      if (!existing) course.mistakes.unshift(mistake);
      course.mistakes = course.mistakes.slice(0, 100);
      lastMistake = {
        level: key, language: contextFor(key).language, topic, prompt,
        response: mistake.response, expected: mistake.expected, explanation: mistake.explanation
      };
    } else {
      const resolved = (course.mistakes || []).find(sameExercise);
      if (resolved) {
        const next = result.review || EDU.lessonEngine.nextReview({
          due:resolved.dueAt, repetitions:resolved.repetitions, interval:resolved.intervalDays
        },true,result.assisted);
        if (!result.assisted && next.repetitions > (Number(resolved.repetitions)||0)) {
          resolved.lastCorrectAt = next.updatedAt;
        }
        resolved.repetitions = Number(next.repetitions)||0;
        resolved.intervalDays = next.interval;
        resolved.dueAt = next.due;
        resolved.mastered = resolved.repetitions >= 3;
      }
    }
    course.updatedAt = Date.now();
    write(state);
  }
  function report(level) {
    const course = read()[normalizeLevel(level)] || {};
    const history = Array.isArray(course.attemptHistory) ? course.attemptHistory : [];
    const skills = SKILLS.map(skill => {
      const item = course.skills && course.skills[skill] || { attempts: 0, correct: 0, wrong: 0 };
      const attempts = Number(item.attempts) || 0;
      const correct = Number(item.correct) || 0;
      const events = history.filter(event => event.skill === skill).slice(0, 20);
      const recentAttempts = events.length;
      const recentCorrect = events.filter(event => event.correct).length;
      const independent = events.filter(event => event.correct && !event.assisted).length;
      const independentAccuracy = recentAttempts ? Math.round(independent / recentAttempts * 100) : null;
      const recentAccuracy = recentAttempts ? Math.round(recentCorrect / recentAttempts * 100) : null;
      const totalAccuracy = attempts ? Math.round(correct / attempts * 100) : 0;
      const accuracy = recentAccuracy === null
        ? totalAccuracy
        : Math.round(totalAccuracy * 0.4 + recentAccuracy * 0.6);
      return {
        id: skill, label: LABELS[skill], attempts, correct,
        wrong: Number(item.wrong) || 0, accuracy, totalAccuracy,
        recentAccuracy, recentAttempts, independentAccuracy
      };
    });
    const weak = skills.filter(item => {
      if (item.attempts < 3) return false;
      return item.accuracy < 75 || (item.recentAttempts >= 3 && item.independentAccuracy < 70);
    }).sort((a,b) => (a.independentAccuracy ?? a.accuracy) - (b.independentAccuracy ?? b.accuracy));
    const mistakes = Array.isArray(course.mistakes) ? course.mistakes.slice().sort((a,b) => (b.at || 0) - (a.at || 0)) : [];
    // Older versions kept two separate deadlines. Use the same one as the lesson queue.
    if (mistakes.length) {
      const schedule = new Map(EDU.lessonEngine.getReviewSchedule().map(item => [item.id,item.due]));
      for (const item of mistakes) item.dueAt = schedule.get(item.id) ?? item.dueAt;
    }
    return {
      skills, weak, mistakes, recentIds:history.slice(0,20).map(item=>item.id),
      dueMistakes: mistakes.filter(item => Number(item.dueAt || 0) <= Date.now()),
      exams: Array.isArray(course.exams) ? course.exams : []
    };
  }

  if (EDU.lessonEngine && typeof EDU.lessonEngine.createSession === 'function' && !EDU.lessonEngine.__qualityWrapped) {
    const originalCreateSession = EDU.lessonEngine.createSession;
    EDU.lessonEngine.createSession = function (lesson) {
      const session = originalCreateSession.apply(this, arguments);
      if (!session || typeof session.submit !== 'function') return session;
      const originalSubmit = session.submit;
      session.submit = function (response) {
        const exercise = typeof session.current === 'function' ? session.current() : null;
        const result = originalSubmit.apply(this, arguments);
        if (!result || result.error) return result;
        if (lesson.correction) lastMistake=null;
        else record(activeLevel, lesson, exercise || {}, result, response);
        return result;
      };
      return session;
    };
    EDU.lessonEngine.__qualityWrapped = true;
  }

  function collectQuestions(level) {
    const ctx = contextFor(level);
    const overview = EDU.learningProgress && EDU.learningProgress.getFullCourseOverview(level);
    if (!overview || !EDU.authoredCurriculum || typeof EDU.authoredCurriculum.getLesson !== 'function') return [];
    const units = (overview.units || []).filter(unit => unit.unlocked);
    const pool = [];
    const seen = new Set();
    units.forEach(unit => {
      const lesson = EDU.authoredCurriculum.getLesson(ctx.language, ctx.level, unit.unitIndex);
      (lesson && Array.isArray(lesson.exercises) ? lesson.exercises : []).forEach(exercise => {
        if (!exercise || !exercise.prompt || !exercise.answer) return;
        const identity = exercise.id || String(exercise.type) + '|' + questionKey(exercise);
        if (seen.has(identity)) return;
        seen.add(identity);
        pool.push({
          ...exercise,
          unitIndex: unit.unitIndex,
          topic: String(unit.title || lesson.title || 'Тема')
        });
      });
    });
    return pool;
  }
  function mistakeFilter(mistakes) {
    const ids = new Set(mistakes.filter(item => item.id).map(item => item.id));
    const prompts = new Set(mistakes.filter(item => !item.id).map(item => item.promptKey || questionKey(item)));
    return item => ids.has(item.id) || prompts.has(questionKey(item));
  }
  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function startKnowledgeCheck(container, level) {
    const pool = collectQuestions(level);
    if (pool.length < 5) {
      const panel = container.querySelector('[data-edu-quality-message]');
      if (panel) panel.textContent = 'Для контрольной нужно открыть больше учебных материалов. Продолжи первые уроки.';
      return;
    }
    const shuffledPool = shuffle(pool);
    const weakSkills = report(level).weak.map(item => item.id);
    const selected = [];
    weakSkills.forEach(skill => {
      shuffledPool.filter(item => skillFor(item) === skill && !selected.includes(item))
        .slice(0, 3).forEach(item => selected.push(item));
    });
    shuffledPool.forEach(item => {
      if (selected.length < Math.min(10, pool.length) && !selected.includes(item)) selected.push(item);
    });
    const questions = shuffle(selected).slice(0, Math.min(10, pool.length));
    const lesson = {
      id: 'quality_check_' + normalizeLevel(level) + '_' + Date.now(),
      courseKey: courseCode(level),
      title: 'Контрольная работа',
      exercises: questions,
      passPercent: 80,
      deferXP: true
    };
    activeLevel = normalizeLevel(level);
    const session = EDU.lessonEngine.createSession(lesson);
    function drawResult(result) {
      const state = read();
      const course = state[activeLevel] || (state[activeLevel] = { skills: {}, mistakes: [], exams: [] });
      course.exams = Array.isArray(course.exams) ? course.exams : [];
      course.exams.unshift({ at: Date.now(), score: result.percent, correct: result.correctCount, total: result.total, passed: result.passed });
      course.exams = course.exams.slice(0, 20);
      write(state);
      const currentReport = report(activeLevel);
      const weak = currentReport.weak.length
        ? '<p>Зоны для работы: ' + currentReport.weak.map(item => esc(item.label)).join(', ') + '.</p>'
        : '<p>Продолжай заниматься: данных пока недостаточно, чтобы определить слабые навыки.</p>';
      container.innerHTML = '<section class="edu-quality-result"><div class="edu-quality-kicker">EDU · ПРОВЕРКА ЗНАНИЙ</div><h2>' +
        (result.passed ? 'Отличный результат!' : 'Есть что закрепить') +
        '</h2><div class="edu-quality-score">' + result.percent + '%</div><p>Правильных ответов: ' +
        result.correctCount + ' из ' + result.total + '</p>' + weak +
        '<p class="edu-quality-note">' + (result.passed ? 'Ты показал уверенное понимание изученных тем.' : 'Ошибки уже добавлены в повторение. Вернись к сложным темам и попробуй ещё раз.') + '</p>' +
        '<button type="button" class="edu-quality-primary" data-quality-back>Вернуться к курсу</button></section>';
      container.querySelector('[data-quality-back]')?.addEventListener('click', () => {
        if (container.id === 'eduSkillDashboard') {
          if (typeof window.renderEduSkillDashboard === 'function') window.renderEduSkillDashboard();
        } else {
          EDU.courseUI.renderOverview(container, level);
        }
      });
    }
    function onFinish(result) { drawResult(result); }
    const first = session.current();
    EDU.courseUI.renderExercise(first, session, container, { language: ctx.locale, onFinish });
  }

  function startTargetedPractice(container, level) {
    const pool = collectQuestions(level);
    if (!pool.length) {
      const message = container.querySelector('[data-edu-quality-message]');
      if (message) message.textContent = 'Сначала открой несколько тем курса, чтобы собрать задания для тренировки.';
      return;
    }
    const data = report(level);
    const weakSkills = data.weak.map(item => item.id);
    const due = mistakeFilter(data.dueMistakes);
    const waiting = mistakeFilter(data.mistakes);
    const rank = item => due(item) ? 0 : waiting(item) ? 3 : weakSkills.includes(skillFor(item)) ? 1 : 2;
    const questions = shuffle(pool).sort((a,b) => rank(a) - rank(b)).slice(0,5);
    const lesson = {
      id: 'quality_targeted_' + normalizeLevel(level) + '_' + Date.now(),
      courseKey: courseCode(level),
      title: 'Персональная тренировка',
      exercises: questions,
      passPercent: 80,
      deferXP: true
    };
    activeLevel = normalizeLevel(level);
    const session = EDU.lessonEngine.createSession(lesson);
    EDU.courseUI.renderExercise(session.current(), session, container, {
      language: contextFor(level).locale,
      onFinish: result => {
        container.innerHTML = '<section class="edu-quality-result"><div class="edu-quality-kicker">EDU · ПЕРСОНАЛЬНАЯ ПРАКТИКА</div>' +
          '<h2>' + (result.passed ? 'Хорошая работа!' : 'Закрепим ещё раз') + '</h2>' +
          '<div class="edu-quality-score">' + result.percent + '%</div>' +
          '<p>Правильных ответов: ' + result.correctCount + ' из ' + result.total + '</p>' +
          '<p>В тренировку включены твои недавние ошибки и навыки, которым нужно больше внимания.</p>' +
          '<button type="button" class="edu-quality-primary" data-quality-return>Вернуться к навыкам</button></section>';
        container.querySelector('[data-quality-return]')?.addEventListener('click', () => {
          if (container.id === 'eduSkillDashboard') {
            if (typeof window.renderEduSkillDashboard === 'function') window.renderEduSkillDashboard();
          } else {
            EDU.courseUI.renderOverview(container, level);
          }
        });
      }
    });
  }

  function startMistakeReview(container, level) {
    const pool = collectQuestions(level);
    const data = report(level);
    const questions = shuffle(pool.filter(mistakeFilter(data.dueMistakes))).slice(0,10);
    if (!questions.length) {
      const message = container.querySelector('[data-edu-quality-message]');
      if (message) message.textContent = 'Ошибок для повторения пока нет. Продолжай занятия — EDU будет собирать сложные задания здесь.';
      return;
    }
    activeLevel = normalizeLevel(level);
    const lesson = {
      id: 'quality_mistakes_' + activeLevel + '_' + Date.now(),
      courseKey: courseCode(level),
      title: 'Повторение сложных заданий',
      exercises: questions,
      passPercent: 80,
      deferXP: true
    };
    const session = EDU.lessonEngine.createSession(lesson);
    EDU.courseUI.renderExercise(session.current(), session, container, {
      language: contextFor(level).locale,
      onFinish: result => {
        container.innerHTML = '<section class="edu-quality-result"><div class="edu-quality-kicker">EDU · РАБОТА НАД ОШИБКАМИ</div>' +
          '<h2>' + (result.passed ? 'Ошибки стали реже' : 'Эти темы нужно закрепить') + '</h2>' +
          '<div class="edu-quality-score">' + result.percent + '%</div>' +
          '<p>Правильных ответов: ' + result.correctCount + ' из ' + result.total + '</p>' +
          '<p>EDU снова проверил задания, в которых раньше возникали трудности.</p>' +
          '<button type="button" class="edu-quality-primary" data-quality-return>Вернуться к навыкам</button></section>';
        container.querySelector('[data-quality-return]')?.addEventListener('click', () => {
          if (typeof window.renderEduSkillDashboard === 'function') window.renderEduSkillDashboard();
        });
      }
    });
  }

  function renderPanel(container, level) {
    const host = container.querySelector('.edu-course-header');
    if (!host || container.querySelector('.edu-quality-panel')) return;
    const data = report(level);
    const skillRows = data.skills.map(item => {
      const value = item.attempts ? item.accuracy : 0;
      const label = item.attempts ? value + '%' : 'Пока нет данных';
      return '<div class="edu-quality-skill"><div><span>' + esc(item.label) + '</span><b>' + label + '</b></div><i><em style="width:' + value + '%"></em></i></div>';
    }).join('');
    const recommendation = data.weak.length
      ? 'Сейчас стоит уделить внимание: ' + data.weak.slice(0,2).map(item => item.label).join(' и ') + '.'
      : 'Выполни контрольную, чтобы EDU определил навыки, которым нужно больше практики.';
    const latest = data.exams[0];
    const examText = latest ? 'Последняя контрольная: ' + latest.score + '% · ' + (latest.passed ? 'пройдена' : 'нужно повторить') : 'Контрольная проверяет темы из уже открытых разделов.';
    const isAdmin = typeof publicStudentRole !== 'undefined' && ['owner','admin'].includes(String(publicStudentRole));
    const auditMarkup = isAdmin
      ? '<button type="button" class="edu-quality-audit" data-quality-audit>Проверить качество программы</button><div class="edu-quality-audit-results" data-quality-audit-results></div>'
      : '';
    host.insertAdjacentHTML('afterend',
      '<section class="edu-quality-panel">' +
      '<div class="edu-quality-heading"><div><span class="edu-quality-kicker">ТВОЁ ОБУЧЕНИЕ</span><h3>Карта навыков</h3></div><span class="edu-quality-badge">EDU</span></div>' +
      '<div class="edu-quality-skills">' + skillRows + '</div>' +
      '<p class="edu-quality-recommendation">' + esc(recommendation) + '</p>' +
      '<p class="edu-quality-exam-meta">' + esc(examText) + '</p>' +
      '<button type="button" class="edu-quality-primary" data-quality-exam>Пройти контрольную · 10 вопросов</button>' +
      '<button type="button" class="edu-quality-secondary" data-quality-practice>Тренировать слабые навыки · 5 вопросов</button>' +
      '<p class="edu-quality-message" data-edu-quality-message aria-live="polite"></p>' +
      auditMarkup +
      '</section>');
    container.querySelector('[data-quality-exam]')?.addEventListener('click', () => startKnowledgeCheck(container, level));
    container.querySelector('[data-quality-practice]')?.addEventListener('click', () => startTargetedPractice(container, level));
    container.querySelector('[data-quality-audit]')?.addEventListener('click', () => {
      const ctx = contextFor(level);
      const result = auditCurriculum(ctx.language, ctx.level);
      const target = container.querySelector('[data-quality-audit-results]');
      if (!target) return;
      if (!result.success) {
        target.textContent = result.error || 'Не удалось проверить программу.';
        return;
      }
      const details = result.issues.slice(0, 15).map(item =>
        '<li><b>' + esc(item.title) + ':</b> ' + esc(item.issue) + '</li>'
      ).join('');
      target.innerHTML = '<div class="edu-quality-audit-summary">Проверено тем: ' + result.units +
        '. Замечаний: ' + result.issueCount + '.</div>' +
        (details ? '<ul>' + details + '</ul>' : '<p>По автоматическим проверкам замечаний не найдено.</p>') +
        (result.issueCount > 15 ? '<small>Показаны первые 15 замечаний.</small>' : '');
    });
  }

  if (EDU.courseUI && typeof EDU.courseUI.renderOverview === 'function' && !EDU.courseUI.__qualityWrapped) {
    const originalOverview = EDU.courseUI.renderOverview;
    EDU.courseUI.renderOverview = function (container, level) {
      activeLevel = normalizeLevel(level);
      const result = originalOverview.apply(this, arguments);
      const target = typeof container === 'string' ? document.querySelector(container) : container;
      // Карта навыков открывается отдельно из профиля; не вставляем большую панель в учебный маршрут.
      return result;
    };
    EDU.courseUI.__qualityWrapped = true;
  }

  function attachAiExplainButton(root) {
    if (!lastMistake || !root || !root.querySelectorAll) return;
    root.querySelectorAll('.edu-feedback.incorrect').forEach(feedback => {
      if (feedback.querySelector('[data-edu-ai-explain]')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'edu-quality-explain';
      button.dataset.eduAiExplain = '1';
      button.textContent = 'Объяснить ошибку с EDU AI';
      button.addEventListener('click', () => {
        const mistake = lastMistake;
        const prompt = 'Я ошибся в упражнении по ' + mistake.topic + '. Задание: ' + mistake.prompt +
          '. Мой ответ: ' + mistake.response + '. Правильный ответ: ' + mistake.expected +
          '. Объяснение из урока: ' + mistake.explanation +
          '. Объясни по-русски простыми словами, какое правило здесь работает, почему мой ответ не подходит, приведи два новых примера и задай один короткий вопрос для проверки понимания. Не выдавай ответ на проверочный вопрос заранее.';
        if (typeof window.showPage === 'function') window.showPage('ai');
        if (typeof window.eduAiSend === 'function') window.eduAiSend(prompt);
        else {
          const input = document.getElementById('aiInput');
          if (input) input.value = prompt;
        }
      });
      feedback.appendChild(button);
    });
  }
  if (typeof MutationObserver !== 'undefined' && document.body) {
    const observer = new MutationObserver(() => attachAiExplainButton(document));
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (!document.getElementById('edu-quality-styles')) {
    const style = document.createElement('style');
    style.id = 'edu-quality-styles';
    style.textContent = [
      '.edu-quality-panel{margin:14px 0 18px;padding:16px;border:1px solid #39466d;border-radius:18px;background:linear-gradient(145deg,#172342,#111a31);color:#eef0ff}',
      '.edu-quality-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}',
      '.edu-quality-heading h3{margin:4px 0 0;font-size:17px}',
      '.edu-quality-kicker{font-size:9px;letter-spacing:1.3px;color:#a99aff;font-weight:800}',
      '.edu-quality-badge{padding:5px 8px;border-radius:8px;background:#302d60;color:#d9d3ff;font-size:10px;font-weight:800}',
      '.edu-quality-skills{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}',
      '.edu-quality-skill>div{display:flex;justify-content:space-between;gap:6px;font-size:11px;margin-bottom:5px;color:#d9def4}',
      '.edu-quality-skill b{font-size:10px;color:#b8c2e8}',
      '.edu-quality-skill>i{display:block;height:5px;background:#303b60;border-radius:9px;overflow:hidden}',
      '.edu-quality-skill em{display:block;height:100%;background:linear-gradient(90deg,#9d91ff,#77d7d0);border-radius:9px}',
      '.edu-quality-recommendation{font-size:12px;line-height:1.45;color:#d4d8ec;margin:13px 0 5px}',
      '.edu-quality-exam-meta,.edu-quality-message{font-size:10px;color:#aab5d5;margin:5px 0 10px}',
      '.edu-quality-primary{width:100%;border:1px solid #9287e9;border-radius:12px;padding:12px;background:#343568;color:#f5f3ff;font:inherit;font-weight:750}',
      '.edu-quality-primary:active{transform:scale(.99)}',
      '.edu-quality-secondary{width:100%;margin-top:8px;border:1px solid #53618a;border-radius:12px;padding:11px;background:#202c4c;color:#e4e8ff;font:inherit;font-size:12px;font-weight:700}',
      '.edu-quality-result{padding:24px 18px;border:1px solid #46558a;border-radius:20px;background:linear-gradient(145deg,#172342,#111a31);text-align:center;color:#f0f2ff}',
      '.edu-quality-result h2{margin:12px 0 5px}',
      '.edu-quality-score{font-size:48px;font-weight:850;color:#bdb5ff;letter-spacing:-2px}',
      '.edu-quality-result p{font-size:13px;color:#c0c8e5;line-height:1.5}',
      '.edu-quality-note{margin:16px 0!important}',
      '.edu-quality-explain{display:block;margin-top:10px;width:100%;padding:10px 12px;border:1px solid #7168b4;border-radius:10px;background:#292f5b;color:#e8e5ff;font:inherit;font-size:12px;font-weight:700}',
      '.edu-quality-audit{width:100%;margin-top:9px;padding:9px 10px;border:1px solid #475477;border-radius:10px;background:#202b4a;color:#cbd4f5;font:inherit;font-size:11px;font-weight:650}',
      '.edu-quality-audit-results{margin-top:8px;font-size:10px;color:#c6cde7;line-height:1.5}',
      '.edu-quality-audit-results ul{padding-left:17px}',
      '@media(max-width:360px){.edu-quality-skills{grid-template-columns:1fr}}'
    ].join('');
    document.head.appendChild(style);
  }

  function auditCurriculum(language, level) {
    const units = EDU.authoredCurriculum && EDU.authoredCurriculum.getCourse
      ? EDU.authoredCurriculum.getCourse(String(language || 'en').toLowerCase(), String(level || 'A1').toUpperCase()) : null;
    if (!Array.isArray(units)) return { success: false, error: 'Курс не найден.', issues: [] };
    const issues = [];
    let checkedExercises = 0;
    units.forEach((unit, unitIndex) => {
      const title = String(unit.title || 'Тема ' + (unitIndex + 1));
      const exercises = Array.isArray(unit.exercises) ? unit.exercises : [];
      if (String(unit.theory || '').trim().length < 40) issues.push({ unit: unitIndex, title, issue: 'Недостаточно подробная теория' });
      if (!Array.isArray(unit.vocab) || unit.vocab.length < 4) issues.push({ unit: unitIndex, title, issue: 'Мало слов для изучения' });
      if (exercises.length < 5) issues.push({ unit: unitIndex, title, issue: 'Меньше пяти упражнений' });
      if (!exercises.some(exercise => exercise.skill === 'reading' || exercise.type === 'reading' || exercise.type === 'comprehension')) {
        issues.push({ unit: unitIndex, title, issue: 'Нет задания на понимание прочитанного' });
      }
      if (!exercises.some(exercise => exercise.type === 'listening')) {
        issues.push({ unit: unitIndex, title, issue: 'Нет практики аудирования' });
      }
      if (!exercises.some(exercise => exercise.type === 'speaking')) {
        issues.push({ unit: unitIndex, title, issue: 'Нет задания на разговорную речь' });
      }
      const types = new Set();
      const prompts = new Set();
      let productionTasks = 0;
      exercises.forEach((exercise, exerciseIndex) => {
        checkedExercises++;
        const prefix = 'Задание ' + (exerciseIndex + 1) + ': ';
        const type = String(exercise && exercise.type || '').toLowerCase();
        if (type) types.add(type);
        if (['translate','writing','word_order','speaking'].includes(type)) productionTasks++;
        if (!exercise.prompt || !String(exercise.prompt).trim()) issues.push({ unit: unitIndex, title, issue: prefix + 'нет формулировки' });
        if (type !== 'matching' && (exercise.answer == null || String(exercise.answer).trim() === '')) issues.push({ unit: unitIndex, title, issue: prefix + 'нет правильного ответа' });
        if (String(exercise.explanation || '').trim().length < 12) issues.push({ unit: unitIndex, title, issue: prefix + 'объяснение слишком короткое или отсутствует' });
        if (type === 'choice') {
          if (!Array.isArray(exercise.options) || !exercise.options.includes(exercise.answer)) {
            issues.push({ unit: unitIndex, title, issue: prefix + 'правильного ответа нет среди вариантов' });
          } else if (new Set(exercise.options.map(option => String(option).trim().toLowerCase())).size !== exercise.options.length) {
            issues.push({ unit: unitIndex, title, issue: prefix + 'есть повторяющиеся варианты ответа' });
          }
        }
        if (type === 'word_order' && (!Array.isArray(exercise.words) || exercise.words.length < 2)) {
          issues.push({ unit: unitIndex, title, issue: prefix + 'неверный набор слов' });
        }
        if (type === 'listening' && !String(exercise.audioText || '').trim()) {
          issues.push({ unit: unitIndex, title, issue: prefix + 'нет отдельного аудиотекста' });
        }
        if (Array.isArray(exercise.accept) && exercise.answer != null &&
            !exercise.accept.some(answer => String(answer).trim().toLowerCase() === String(exercise.answer).trim().toLowerCase())) {
          issues.push({ unit: unitIndex, title, issue: prefix + 'основной ответ отсутствует в списке допустимых ответов' });
        }
        const promptKey = String(exercise.prompt || '').toLowerCase().trim() +
          (type === 'listening' ? '|' + String(exercise.audioText || '').toLowerCase().trim() : '');
        if (promptKey && prompts.has(promptKey)) issues.push({ unit: unitIndex, title, issue: prefix + 'повторяется формулировка задания' });
        if (promptKey) prompts.add(promptKey);
      });
      if (types.size < 3) issues.push({ unit: unitIndex, title, issue: 'Мало разнообразия форматов упражнений' });
      if (exercises.length >= 5 && productionTasks === 0) {
        issues.push({ unit: unitIndex, title, issue: 'Нет задания на самостоятельное построение фразы' });
      }
    });
    const issueCount = issues.length;
    return {
      success: true, language, level, units: units.length,
      checkedExercises, issueCount, issues
    };
  }

  function setContext(level) {
    activeLevel = normalizeLevel(level);
    return activeLevel;
  }

  EDU.quality = {
    setContext,
    skillFor,
    report,
    startKnowledgeCheck,
    startTargetedPractice,
    startMistakeReview,
    auditCurriculum,
    getLastMistake: () => lastMistake
  };
})();
