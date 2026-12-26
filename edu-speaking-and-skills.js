/* EDU Academy — dedicated speaking practice and learner skill dashboard. */
(function () {
  'use strict';
  const accountKey=window.eduAccountKey||((key)=>key);
  const SPEAK_KEY = 'speaking_history_v1';
  const SCENARIOS = [
    { id:'cafe', icon:'☕', title:'В кафе', description:'Закажи напиток и еду', prompt:'Ты работаешь официантом в уютном кафе. Помоги мне сделать заказ, уточни размер и дополнительные пожелания.' },
    { id:'travel', icon:'✈️', title:'В путешествии', description:'Аэропорт и дорога', prompt:'Ты сотрудник аэропорта. Помоги мне пройти регистрацию и найти нужный выход на посадку.' },
    { id:'hotel', icon:'🏨', title:'В отеле', description:'Заселение и вопросы', prompt:'Ты администратор отеля. Я хочу заселиться, уточнить детали бронирования и задать вопросы о проживании.' },
    { id:'meeting', icon:'🤝', title:'Знакомство', description:'Первый разговор', prompt:'Мы впервые встретились. Познакомься со мной, расскажи немного о себе и поддерживай естественный дружелюбный разговор.' },
    { id:'work', icon:'💼', title:'Собеседование', description:'Работа и карьера', prompt:'Ты проводишь собеседование на работу. Задавай вопросы по одному, как настоящий интервьюер.' },
    { id:'free', icon:'✦', title:'Свободный разговор', description:'Обсудим любую тему', prompt:'Начни естественный разговор на интересную повседневную тему и поддерживай его вопросами.' }
  ];
  const LANGUAGES = [
    { id:'en', name:'Английский', flag:'🇬🇧', locale:'en-US' },
    { id:'de', name:'Немецкий', flag:'🇩🇪', locale:'de-DE' },
    { id:'es', name:'Испанский', flag:'🇪🇸', locale:'es-ES' },
    { id:'fr', name:'Французский', flag:'🇫🇷', locale:'fr-FR' },
    { id:'zh', name:'Китайский', flag:'🇨🇳', locale:'zh-CN' }
  ];
  const SKILLS = [
    ['grammar','Грамматика','Правила и построение предложений'],
    ['vocabulary','Словарь','Знание и использование слов'],
    ['listening','Аудирование','Понимание речи на слух'],
    ['speaking','Разговорная речь','Умение поддерживать диалог'],
    ['reading','Чтение','Понимание письменных текстов'],
    ['writing','Письмо','Самостоятельное построение фраз']
  ];
  let activeScenario = null;
  let activeLanguage = ['en','de','es','fr','zh'].includes(localStorage.getItem(accountKey('edu_last_language'))) ? localStorage.getItem(accountKey('edu_last_language')) : 'en';
  let activeLevel = 'A1';
  let history = [];
  let busy = false;
  let recorder = null;
  let stream = null;
  let chunks = [];
  let speaking = false;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[ch]));
  }
  function selectedLevel(language) {
    try {
      const levels = JSON.parse(localStorage.getItem(accountKey('edu_language_levels')) || '{}');
      return String(levels[language] || (language === 'zh' ? 'HSK 1' : 'A1'));
    } catch (_) { return language === 'zh' ? 'HSK 1' : 'A1'; }
  }
  function courseKey(language, level) {
    if (language === 'en') return String(level).replace(/\s+/g,'');
    return language.toUpperCase() + '_' + String(level).replace(/\s+/g,'');
  }
  function saveHistory() {
    try {
      const all = JSON.parse(localStorage.getItem((typeof eduAccountKey==="function"?eduAccountKey(SPEAK_KEY):SPEAK_KEY)) || '{}');
      all[activeLanguage + ':' + activeScenario] = history.slice(-30);
      localStorage.setItem((typeof eduAccountKey==="function"?eduAccountKey(SPEAK_KEY):SPEAK_KEY), JSON.stringify(all));
    } catch (_) {}
  }
  function loadHistory() {
    try {
      const all = JSON.parse(localStorage.getItem((typeof eduAccountKey==="function"?eduAccountKey(SPEAK_KEY):SPEAK_KEY)) || '{}');
      const value = all[activeLanguage + ':' + activeScenario];
      return Array.isArray(value) ? value.slice(-30) : [];
    } catch (_) { return []; }
  }
  function chatRoot() { return document.getElementById('eduSpeakingChat'); }
  function addMessage(role, text, isError) {
    const chat = chatRoot();
    if (!chat) return;
    const item = document.createElement('article');
    item.className = 'edu-speaking-message ' + (role === 'user' ? 'user' : 'assistant') + (isError ? ' error' : '');
    const meta = document.createElement('span');
    meta.className = 'edu-speaking-meta';
    meta.textContent = role === 'user' ? 'Ты' : 'EDU · собеседник';
    const body = document.createElement('div');
    body.className = 'edu-speaking-body';
    body.textContent = text;
    item.append(meta, body);
    if (role === 'assistant' && !isError) {
      const play = document.createElement('button');
      play.type = 'button';
      play.className = 'edu-speaking-play';
      play.textContent = 'Прослушать';
      play.addEventListener('click', () => speakText(text));
      item.appendChild(play);
    }
    chat.appendChild(item);
    chat.scrollTop = chat.scrollHeight;
    return item;
  }
  function speakText(text) {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      setStatus('Озвучивание не поддерживается этим браузером.');
      return;
    }
    window.speechSynthesis.cancel();
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(String(text).slice(0,1600));
    const locale = (LANGUAGES.find(item => item.id === activeLanguage) || LANGUAGES[0]).locale;
    utterance.lang = locale;
    utterance.rate = activeLevel === 'A1' || activeLevel === 'HSK 1' ? 0.91 : 0.97;
    utterance.pitch = 1;
    utterance.volume = 1;
    const prefix = locale.toLowerCase().split('-')[0];
    const matching = (synth.getVoices?.() || []).filter(item => String(item.lang || '').toLowerCase().startsWith(prefix));
    const exact = matching.filter(item => String(item.lang || '').toLowerCase() === locale.toLowerCase());
    const candidates = exact.length ? exact : matching;
    const score = item => {
      const name = String(item.name || '').toLowerCase();
      return (String(item.lang || '').toLowerCase() === locale.toLowerCase() ? 30 : 10)
        + (/enhanced|premium|neural|natural|siri|ava|samantha|daniel|karen|moira|tessa|serena|oliver|ting-ting|mei-jia|sin-ji/.test(name) ? 40 : 0)
        - (/compact|novelty|whisper|robot/.test(name) ? 50 : 0)
        + (item.default ? 3 : 0);
    };
    const voice = candidates.slice().sort((a,b) => score(b)-score(a))[0];
    if (voice) utterance.voice = voice;
    synth.cancel();
    window.setTimeout(() => synth.speak(utterance), 120);
  }
  function setStatus(message) {
    const status = document.getElementById('eduSpeakingStatus');
    if (status) status.textContent = message || '';
  }
  function renderChat() {
    const chat = chatRoot();
    if (!chat) return;
    chat.innerHTML = '';
    if (!activeScenario) {
      addMessage('assistant','Выбери ситуацию выше — я начну диалог и буду задавать вопросы по одному.');
      return;
    }
    if (!history.length) {
      const scenario = SCENARIOS.find(item => item.id === activeScenario);
      addMessage('assistant','Сценарий: ' + scenario.title + '. Нажми «Начать разговор», и мы начнём практику.');
      return;
    }
    history.forEach(item => {
      if (item.role === 'user' || item.role === 'assistant') addMessage(item.role, item.display || item.content);
    });
  }
  function renderScenarios() {
    const root = document.getElementById('eduSpeakingScenarios');
    if (!root) return;
    root.innerHTML = SCENARIOS.map(item =>
      '<button type="button" class="edu-speaking-scenario ' + (activeScenario === item.id ? 'selected' : '') + '" data-speaking-scenario="' + item.id + '">' +
      '<span class="edu-speaking-scenario-icon">' + item.icon + '</span><span><b>' + esc(item.title) + '</b><small>' + esc(item.description) + '</small></span></button>'
    ).join('');
    root.querySelectorAll('[data-speaking-scenario]').forEach(button => button.addEventListener('click', () => {
      activeScenario = button.dataset.speakingScenario;
      history = loadHistory();
      renderScenarios();
      renderChat();
      setStatus('Ситуация выбрана. Можно начинать разговор.');
    }));
  }
  function setLanguage(language) {
    if (!LANGUAGES.some(item => item.id === language)) return;
    activeLanguage = language;
    activeLevel = selectedLevel(language);
    const select = document.getElementById('eduSpeakingLanguage');
    const level = document.getElementById('eduSpeakingLevel');
    if (select) select.value = language;
    if (level) level.textContent = 'Уровень ' + activeLevel;
    history = activeScenario ? loadHistory() : [];
    renderChat();
  }
  async function sendMessage(raw, options) {
    if (busy) return;
    const message = String(raw || '').trim();
    const audioBlob = options && options.audioBlob;
    if (!message && !audioBlob) return;
    const client = typeof supabaseClient !== 'undefined' ? supabaseClient : null;
    if (!window.Telegram?.WebApp?.initData || !client) {
      addMessage('assistant','Открой EDU Academy через Telegram, чтобы начать разговор с преподавателем.',true);
      return;
    }
    busy = true;
    const send = document.getElementById('eduSpeakingSend');
    const input = document.getElementById('eduSpeakingInput');
    if (send) send.disabled = true;
    if (input && !audioBlob) input.value = '';
    const displayText = audioBlob ? 'Голосовое сообщение' : String(options?.displayText || message);
    addMessage('user', displayText);
    if (!audioBlob) history.push({ role:'user', content:message, display:displayText });
    const chat = chatRoot();
    const typing = document.createElement('div');
    typing.className = 'edu-speaking-typing';
    typing.textContent = audioBlob ? 'Слушаю тебя…' : 'Собеседник отвечает…';
    chat?.appendChild(typing);
    if (chat) chat.scrollTop = chat.scrollHeight;
    try {
      const scenario = SCENARIOS.find(item => item.id === activeScenario) || SCENARIOS[5];
      const language = LANGUAGES.find(item => item.id === activeLanguage) || LANGUAGES[0];
      const level = activeLevel || selectedLevel(activeLanguage);
      let result;
      if (audioBlob) {
        const form = new FormData();
        form.append('initData', window.Telegram.WebApp.initData);
        form.append('context', JSON.stringify({ language:activeLanguage, level, mode:'speaking', scenario:scenario.title }));
        form.append('history', JSON.stringify(history.slice(-12).map(item => ({ role:item.role, content:item.content }))));
        form.append('audio', audioBlob, audioBlob.type.includes('mp4') ? 'speaking.m4a' : 'speaking.webm');
        result = await client.functions.invoke('ai-tutor', { body:form });
      } else {
        result = await client.functions.invoke('ai-tutor', {
          body:{
            initData:window.Telegram.WebApp.initData,
            context:{ language:activeLanguage, level, mode:'speaking', scenario:scenario.title },
            history:history.slice(-12).map(item => ({ role:item.role, content:item.content })),
            message
          }
        });
      }
      const data = result && result.data;
      if (result && result.error) {
        let detail = '';
        try { if (result.error.context?.json) detail = (await result.error.context.json())?.error || ''; } catch (_) {}
        throw new Error(detail || 'Не удалось связаться с EDU AI. Проверь интернет и попробуй ещё раз.');
      }
      if (!data?.success) throw new Error(data?.error || 'Собеседник временно недоступен.');
      if (audioBlob) {
        const transcript = String(data.transcript || '').trim();
        if (!transcript) throw new Error('Не удалось распознать речь. Попробуй говорить чуть медленнее.');
        history.push({ role:'user', content:transcript, display:'🎙 ' + transcript });
        const last = chat?.querySelector('.edu-speaking-message.user:last-of-type .edu-speaking-body');
        if (last) last.textContent = '🎙 ' + transcript;
      }
      const answer = String(data.reply || '').trim();
      if (!answer) throw new Error('Не удалось получить ответ. Попробуй ещё раз.');
      history.push({ role:'assistant', content:answer });
      addMessage('assistant',answer);
      saveHistory();
      const voiceToggle = document.getElementById('eduSpeakingVoice');
      if (voiceToggle?.checked) speakText(answer);
      setStatus(language.flag + ' ' + language.name + ' · ' + level + ' · Диалог сохраняется на этом устройстве.');
    } catch (error) {
      if (!audioBlob && history[history.length - 1]?.role === 'user') history.pop();
      addMessage('assistant',error?.message || 'Произошла ошибка. Попробуй ещё раз.',true);
    } finally {
      typing.remove();
      busy = false;
      if (send) send.disabled = false;
      input?.focus();
    }
  }
  async function toggleRecording() {
    const button = document.getElementById('eduSpeakingMic');
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('Запись голоса недоступна в этом браузере. Можно отвечать текстом.');
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true, autoGainControl:true } });
      const types = ['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm'];
      const mime = types.find(type => MediaRecorder.isTypeSupported?.(type));
      recorder = mime ? new MediaRecorder(stream,{mimeType:mime}) : new MediaRecorder(stream);
      chunks = [];
      recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
      recorder.onstop = async () => {
        const blob = new Blob(chunks,{type:recorder.mimeType || 'audio/webm'});
        stream?.getTracks().forEach(track => track.stop());
        stream = null;
        if (button) { button.classList.remove('recording'); button.textContent = '🎙'; }
        setStatus('Обрабатываю голосовое сообщение…');
        if (blob.size) await sendMessage('',{audioBlob:blob});
      };
      recorder.start();
      if (button) { button.classList.add('recording'); button.textContent = '■'; }
      setStatus('Запись идёт. Нажми ■, когда закончишь.');
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop());
      stream = null;
      setStatus(error?.name === 'NotAllowedError' ? 'Разреши доступ к микрофону в Telegram.' : 'Не удалось включить микрофон.');
    }
  }
  function startScenario() {
    if (!activeScenario) {
      setStatus('Сначала выбери ситуацию для разговора.');
      return;
    }
    history = [];
    renderChat();
    const scenario = SCENARIOS.find(item => item.id === activeScenario);
    const language = LANGUAGES.find(item => item.id === activeLanguage);
    const level = activeLevel || selectedLevel(activeLanguage);
    const instruction = 'Начни ролевой диалог на ' + language.name + ' (' + level + '). Сценарий: ' + scenario.prompt +
      ' Учитывай мой уровень: используй понятные фразы, задавай только один вопрос за раз, дождись моего ответа. Не превращай разговор в лекцию. Если я ошибаюсь, мягко исправляй важную ошибку, коротко объясняй её по-русски и продолжай диалог. Для начального уровня добавляй краткий перевод трудных фраз. Начни с первой реплики персонажа.';
    sendMessage(instruction,{displayText:'Начать разговор'});
  }
  function clearConversation() {
    history = [];
    saveHistory();
    renderChat();
    setStatus('История этого диалога очищена.');
  }
  function init() {
    const page = document.getElementById('speaking');
    if (!page || page.dataset.ready) return;
    page.dataset.ready = '1';
    const language = document.getElementById('eduSpeakingLanguage');
    if (language) {
      language.value = activeLanguage;
      language.addEventListener('change',() => setLanguage(language.value));
    }
    const form = document.getElementById('eduSpeakingForm');
    form?.addEventListener('submit',event => {
      event.preventDefault();
      if (speaking) return;
      sendMessage(document.getElementById('eduSpeakingInput')?.value);
    });
    document.getElementById('eduSpeakingMic')?.addEventListener('click',toggleRecording);
    document.getElementById('eduSpeakingStart')?.addEventListener('click',startScenario);
    document.getElementById('eduSpeakingClear')?.addEventListener('click',clearConversation);
    const input = document.getElementById('eduSpeakingInput');
    input?.addEventListener('keydown',event => {
      if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form?.requestSubmit(); }
    });
    renderScenarios();
    setLanguage(activeLanguage);
  }

  const SKILL_GAME_META = {
    grammar: { icon:'📘', color:'#83b8df', glow:'rgba(91,157,207,.24)', subtitle:'Строитель фраз' },
    vocabulary: { icon:'💎', color:'#b6a0f4', glow:'rgba(154,119,229,.24)', subtitle:'Коллекционер слов' },
    listening: { icon:'🎧', color:'#80c9c0', glow:'rgba(80,185,170,.22)', subtitle:'Слуховой радар' },
    speaking: { icon:'🗣️', color:'#efad83', glow:'rgba(222,143,98,.22)', subtitle:'Голос и диалог' },
    reading: { icon:'📖', color:'#d5b875', glow:'rgba(196,158,78,.22)', subtitle:'Исследователь текстов' },
    writing: { icon:'✍️', color:'#e69bb5', glow:'rgba(205,119,155,.22)', subtitle:'Создатель фраз' }
  };
  function skillRank(level) {
    if (level >= 10) return 'Легенда';
    if (level >= 7) return 'Мастер';
    if (level >= 5) return 'Эксперт';
    if (level >= 4) return 'Знаток';
    if (level >= 3) return 'Практик';
    if (level >= 2) return 'Ученик';
    return 'Новичок';
  }
  function renderSkillDashboard() {
    const root = document.getElementById('eduSkillDashboard');
    const languageSelect = document.getElementById('eduSkillLanguage');
    if (!root || !languageSelect) return;
    const language = languageSelect.value || 'en';
    const level = selectedLevel(language);
    const languageInfo = LANGUAGES.find(item => item.id === language) || LANGUAGES[0];
    const report = window.EDU?.quality?.report?.(courseKey(language,level));
    const entries = report?.skills || [];
    const used = entries.some(item => item.attempts > 0);
    const weak = (report?.weak || []);
    const latestMistakes = (report?.mistakes || []).slice(0,5);
    const dueMistakes = report?.dueMistakes || [];
    const latestExam = (report?.exams || [])[0] || null;
    const totalCorrect = entries.reduce((sum,item) => sum + (Number(item.correct) || 0),0);
    const totalAttempts = entries.reduce((sum,item) => sum + (Number(item.attempts) || 0),0);
    const overallLevel = Math.floor(totalCorrect / 10) + 1;
    const cards = entries.map(item => {
      const meta = SKILL_GAME_META[item.id] || { icon:'✦', color:'#9fc4d9', glow:'rgba(120,169,212,.2)', subtitle:'Тренировка навыка' };
      const correct = Math.max(0,Number(item.correct) || 0);
      const attempts = Math.max(0,Number(item.attempts) || 0);
      const accuracy = attempts ? Math.max(0,Math.min(100,Number(item.accuracy) || 0)) : 0;
      const skillLevel = Math.floor(correct / 5) + 1;
      const xp = correct % 5;
      const nodes = Array.from({length:5},(_,index) => '<i class="' + (index < xp ? 'filled' : '') + '"></i>').join('');
      return '<article class="edu-skill-game-card" style="--skill-color:' + meta.color + ';--skill-glow:' + meta.glow + '">' +
        '<div class="edu-skill-game-head"><span class="edu-skill-game-icon">' + meta.icon + '</span><span class="edu-skill-game-rank">' + esc(skillRank(skillLevel)) + '</span></div>' +
        '<h3>' + esc(item.label) + '</h3><p class="edu-skill-game-subtitle">' + esc(meta.subtitle) + '</p>' +
        '<div class="edu-skill-game-level"><b>Уровень ' + skillLevel + '</b><span>' + xp + ' / 5 XP</span></div>' +
        '<div class="edu-skill-game-xp" aria-label="' + xp + ' из 5 очков до следующего уровня">' + nodes + '</div>' +
        '<div class="edu-skill-game-foot"><span>' + (attempts ? correct + ' верно из ' + attempts : 'Начни тренироваться') + '</span>' +
        '<span class="edu-skill-game-accuracy" style="--accuracy:' + accuracy + '%">' + (attempts ? accuracy + '%' : '—') + '</span></div>' +
        '</article>';
    }).join('');
    const recommendation = weak.length
      ? 'Сейчас больше всего внимания требуют: ' + weak.slice(0,3).map(item => item.label).join(', ') + '.'
      : used ? 'Хорошая работа. Продолжай практику — по мере накопления ответов рекомендации станут точнее.'
      : 'Пока нет результатов. Пройди несколько упражнений — навыки начнут получать опыт и повышать уровень.';
    root.innerHTML = '<div class="edu-skill-game-overview">' +
      '<div class="edu-skill-game-overview-top"><span class="edu-skill-game-language">' + esc(languageInfo.flag) + ' ' + esc(languageInfo.name) + ' · ' + esc(level) + '</span><span class="edu-skill-game-total">✦ ' + totalCorrect + ' XP навыков</span></div>' +
      '<div class="edu-skill-game-player"><div class="edu-skill-game-player-emblem">◆</div><div><small>ОБЩИЙ УРОВЕНЬ НАВЫКОВ</small><strong>Уровень ' + overallLevel + '</strong><span>' + totalAttempts + ' тренировок · ' + totalCorrect + ' верных ответов</span></div></div>' +
      '</div><div class="edu-skill-game-section-title"><b>Навыки персонажа</b><span>+1 XP за верный ответ</span></div>' +
      '<div class="edu-skill-game-grid">' + cards + '</div>' +
      '<div class="edu-skill-recommendation"><b>Рекомендация EDU</b><p>' + esc(recommendation) + '</p></div>' +
      (latestExam ? '<div class="edu-skill-exam-result"><b>Последняя контрольная</b><span>' + Number(latestExam.score || 0) + '% · ' + (latestExam.passed ? 'зачтено' : 'нужно закрепить') + '</span></div>' : '') +
      '<button type="button" class="edu-speaking-start-practice edu-speaking-knowledge-check" data-skill-exam>Контрольная знаний · 10 вопросов</button>' +
      '<button type="button" class="edu-speaking-start-practice" data-skill-practice>Персональная тренировка · 5 вопросов</button>' +
      (dueMistakes.length ? '<button type="button" class="edu-speaking-start-practice edu-speaking-mistake-practice" data-skill-mistakes>Повторить ошибки по расписанию · ' + Math.min(10,dueMistakes.length) + '</button>' : '') +
      (latestMistakes.length ? '<div class="edu-skill-mistakes"><b>Последние ошибки</b>' + latestMistakes.map(item =>
        '<article><span>' + esc(item.topic) + '</span><p>' + esc(item.prompt) + '</p><small>Твой ответ: ' + esc(item.response) + '</small></article>'
      ).join('') + '</div>' : '') +
      '<p class="edu-skill-footnote">Опыт навыков начисляется за правильные ответы в упражнениях выбранного языка и уровня. Это отдельная игровая статистика, она не списывает и не меняет XP профиля.</p>';
    root.querySelector('[data-skill-exam]')?.addEventListener('click', () => {
      if (window.EDU?.quality?.startKnowledgeCheck) {
        window.EDU.quality.startKnowledgeCheck(root, courseKey(language,level));
      }
    });
    root.querySelector('[data-skill-practice]')?.addEventListener('click', () => {
      if (window.EDU?.quality?.startTargetedPractice) {
        window.EDU.quality.startTargetedPractice(root, courseKey(language,level));
      }
    });
    root.querySelector('[data-skill-mistakes]')?.addEventListener('click', () => {
      if (window.EDU?.quality?.startMistakeReview) {
        window.EDU.quality.startMistakeReview(root, courseKey(language,level));
      }
    });
  }
  function initSkills() {
    const select = document.getElementById('eduSkillLanguage');
    if (!select) return;
    if (!select.dataset.ready) {
      select.dataset.ready = '1';
      select.value = localStorage.getItem(accountKey('edu_last_language')) || 'en';
      select.addEventListener('change',renderSkillDashboard);
    }
    renderSkillDashboard();
  }

  window.initEduSpeaking = init;
  window.initEduSkills = initSkills;
  window.renderEduSkillDashboard = renderSkillDashboard;

  if (!document.getElementById('edu-speaking-styles')) {
    const style = document.createElement('style');
    style.id = 'edu-speaking-styles';
    style.textContent = [
      '.edu-speaking-intro{padding:18px;border:1px solid #34465b;border-radius:20px;background:linear-gradient(145deg,#17283a,#14202c);margin:12px 0 15px}',
      '.edu-speaking-mistake-practice{margin-top:8px;background:linear-gradient(135deg,#31264e,#211b3a)!important;border-color:#67569b!important}',
      '.edu-speaking-knowledge-check{margin-bottom:8px;background:linear-gradient(135deg,#302b5d,#211b3e)!important;border-color:#7467b8!important}',
      '.edu-skill-exam-result{display:flex;justify-content:space-between;gap:12px;margin:12px 0;padding:11px 13px;border:1px solid #3c4566;border-radius:12px;background:#171e34;color:#e5e9ff;font-size:12px}.edu-skill-exam-result span{color:#bdb5ff;font-weight:750}',
      '.edu-speaking-intro h2{margin:5px 0 7px;font-size:20px}.edu-speaking-intro p{margin:0;color:#aab8c5;font-size:12px;line-height:1.55}',
      '.edu-speaking-selects{display:flex;align-items:center;gap:10px;margin:12px 0}.edu-speaking-selects select{flex:1;min-width:0;background:#17232e;border:1px solid #34495a;border-radius:11px;color:#edf2f5;padding:11px;font-size:12px}',
      '.edu-speaking-level{font-size:11px;color:#9eacb8;white-space:nowrap}',
      '.edu-speaking-scenarios{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0 14px}',
      '.edu-speaking-scenario{display:flex;align-items:center;gap:10px;text-align:left;padding:12px;border:1px solid #2d4050;border-radius:14px;background:#151f29;min-width:0}',
      '.edu-speaking-scenario.selected{border-color:#78c6c2;background:#1a3037;box-shadow:0 0 0 1px #78c6c233}',
      '.edu-speaking-scenario-icon{width:34px;height:34px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:#263a48;font-size:17px}',
      '.edu-speaking-scenario b{display:block;font-size:12px}.edu-speaking-scenario small{display:block;color:#9eacb8;font-size:10px;margin-top:3px;line-height:1.3}',
      '.edu-speaking-actions{display:flex;gap:8px;margin:10px 0}.edu-speaking-actions button{flex:1;padding:11px;border:1px solid #3c5262;border-radius:11px;background:#1b2b37;color:#edf2f5;font-size:12px;font-weight:700}',
      '.edu-speaking-actions .primary{background:#78a9d4;color:#10202c;border-color:#78a9d4}',
      '.edu-speaking-chat{display:flex;flex-direction:column;gap:11px;min-height:210px;max-height:46vh;overflow-y:auto;padding:14px;border:1px solid #293b49;border-radius:17px;background:#101a23}',
      '.edu-speaking-message{max-width:92%;padding:11px 13px;border-radius:15px;font-size:13px;line-height:1.55;overflow-wrap:anywhere}',
      '.edu-speaking-message.assistant{align-self:flex-start;background:#1c2b36;border:1px solid #2d4050;color:#e9f0f3}',
      '.edu-speaking-message.user{align-self:flex-end;background:#263d4c;border:1px solid #3b586a;color:#f2f6f8}',
      '.edu-speaking-message.error{border-color:#8b4e5c;background:#3b252c}',
      '.edu-speaking-meta{display:block;margin-bottom:5px;color:#9fc4d9;font-size:9px;font-weight:800;letter-spacing:.7px;text-transform:uppercase}',
      '.edu-speaking-body{white-space:pre-wrap}.edu-speaking-play{margin-top:8px;padding:5px 9px;border:1px solid #ffffff20;border-radius:9px;background:#ffffff09;color:#c5d6e0;font-size:10px}',
      '.edu-speaking-typing{color:#aab8c5;font-size:11px;padding:6px}',
      '.edu-speaking-composer{display:flex;align-items:flex-end;gap:7px;margin:10px 0;padding:7px;border:1px solid #34495a;border-radius:18px;background:#182630}',
      '.edu-speaking-composer textarea{flex:1;min-width:0;min-height:40px;max-height:100px;resize:none;background:transparent;color:#edf2f5;padding:10px 7px;outline:0;font:inherit;font-size:13px}',
      '.edu-speaking-composer button{width:40px;height:40px;border:0;border-radius:50%;background:#78a9d4;color:#10202c;font-size:18px;font-weight:800}',
      '.edu-speaking-composer button.recording{background:#d77d88;color:#241418}',
      '.edu-speaking-status{min-height:15px;color:#9eacb8;font-size:10px;margin:7px 3px}',
      '.edu-speaking-voice{display:flex;align-items:center;gap:7px;color:#aab8c5;font-size:11px;margin:7px 2px}',
      '.edu-skill-summary{display:flex;justify-content:space-between;padding:13px 15px;margin:10px 0;border:1px solid #34495a;border-radius:13px;background:#172630;font-size:13px}',
      '.edu-speaking-start-practice{width:100%;margin-top:13px;padding:12px;border:1px solid #78a9d4;border-radius:12px;background:#1e3445;color:#e8f1f7;font-size:12px;font-weight:750}',
      '.edu-skill-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px;padding:15px;border:1px solid #2d4050;border-radius:16px;background:#151f29}',
      '.edu-skill-top{display:flex;justify-content:space-between;gap:8px;font-size:11px;margin-bottom:7px}.edu-skill-top b{color:#9fc4d9}',
      '.edu-skill-track{height:6px;border-radius:8px;background:#2c3b47;overflow:hidden}.edu-skill-track i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#78a9d4,#78c6c2)}',
      '.edu-skill-row small{display:block;margin-top:5px;color:#8e9da8;font-size:9px;line-height:1.4}',
      '.edu-skill-recommendation{margin:12px 0;padding:13px;border:1px solid #3c5262;border-radius:13px;background:#1a2a35}.edu-skill-recommendation b,.edu-skill-mistakes>b{font-size:12px}.edu-skill-recommendation p{margin:5px 0 0;color:#bdc9d1;font-size:12px;line-height:1.5}',
      '.edu-skill-mistakes{margin-top:15px}.edu-skill-mistakes article{padding:11px 0;border-bottom:1px solid #293b49}.edu-skill-mistakes article span{font-size:10px;color:#9fc4d9}.edu-skill-mistakes article p{margin:4px 0;font-size:12px}.edu-skill-mistakes article small{color:#9eacb8;font-size:10px}',
      '.edu-skill-footnote{margin-top:12px;color:#8495a2;font-size:10px;line-height:1.45}',

      '.edu-skill-game-overview{padding:14px;margin:10px 0 15px;border:1px solid #40556a;border-radius:20px;background:radial-gradient(circle at 90% 0,rgba(120,169,212,.2),transparent 42%),linear-gradient(145deg,#1d3040,#17232d 70%);box-shadow:0 12px 25px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.07)}',
      '.edu-skill-game-overview-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.edu-skill-game-language{font-size:11px;color:#b9cddd;font-weight:750}.edu-skill-game-total{font-size:10px;color:#e3c987;padding:6px 9px;border-radius:9px;background:rgba(229,194,123,.1);border:1px solid rgba(229,194,123,.2)}',
      '.edu-skill-game-player{display:flex;align-items:center;gap:12px;margin-top:16px}.edu-skill-game-player-emblem{width:53px;height:53px;display:grid;place-items:center;flex-shrink:0;clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);background:linear-gradient(145deg,#b9d6e8,#577e9c 60%,#29445a);color:#152633;text-shadow:0 1px rgba(255,255,255,.45);font-size:26px;filter:drop-shadow(0 5px 5px #0006)}.edu-skill-game-player>div:last-child{display:grid;gap:3px}.edu-skill-game-player small{font-size:9px;letter-spacing:1px;color:#9ebbd0}.edu-skill-game-player strong{font-size:22px}.edu-skill-game-player span{font-size:10px;color:#9eacb8}',
      '.edu-skill-game-section-title{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:18px 2px 10px}.edu-skill-game-section-title b{font-size:15px}.edu-skill-game-section-title span{font-size:9px;color:#91b8b2}',
      '.edu-skill-game-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
      '.edu-skill-game-card{position:relative;overflow:hidden;min-width:0;padding:13px 11px 11px;border:1px solid color-mix(in srgb,var(--skill-color) 35%,#263744);border-radius:17px;background:radial-gradient(circle at 100% 0,var(--skill-glow),transparent 52%),linear-gradient(150deg,#1d2b37,#151f29 78%);box-shadow:0 7px 14px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.06)}.edu-skill-game-card:after{content:"";position:absolute;right:-18px;bottom:-30px;width:75px;height:75px;border:1px solid color-mix(in srgb,var(--skill-color) 16%,transparent);transform:rotate(35deg);border-radius:18px;pointer-events:none}',
      '.edu-skill-game-head{display:flex;justify-content:space-between;align-items:center;gap:5px}.edu-skill-game-icon{width:39px;height:39px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(145deg,color-mix(in srgb,var(--skill-color) 32%,#263744),#17232d);border:1px solid color-mix(in srgb,var(--skill-color) 45%,#34495a);font-size:21px;box-shadow:0 4px 0 color-mix(in srgb,var(--skill-color) 18%,#101820),0 7px 12px #0005}.edu-skill-game-rank{font-size:9px;font-weight:800;color:var(--skill-color);padding:5px 7px;border-radius:8px;background:color-mix(in srgb,var(--skill-color) 11%,transparent);border:1px solid color-mix(in srgb,var(--skill-color) 22%,transparent)}',
      '.edu-skill-game-card h3{margin:11px 0 2px;font-size:13px;line-height:1.25}.edu-skill-game-subtitle{margin:0;color:#91a0ac;font-size:9px;line-height:1.35;min-height:24px}',
      '.edu-skill-game-level{display:flex;justify-content:space-between;align-items:center;gap:5px;margin-top:12px}.edu-skill-game-level b{font-size:11px}.edu-skill-game-level span{font-size:9px;color:var(--skill-color);font-weight:750}',
      '.edu-skill-game-xp{display:flex;gap:5px;margin-top:8px}.edu-skill-game-xp i{display:block;flex:1;height:6px;border-radius:5px;background:#34424c;border:1px solid #43515a}.edu-skill-game-xp i.filled{background:linear-gradient(180deg,color-mix(in srgb,var(--skill-color) 75%,white),var(--skill-color));border-color:color-mix(in srgb,var(--skill-color) 70%,white);box-shadow:0 0 7px var(--skill-glow)}',
      '.edu-skill-game-foot{display:flex;justify-content:space-between;align-items:center;gap:5px;margin-top:9px;color:#91a0ac;font-size:9px}.edu-skill-game-accuracy{display:grid;place-items:center;min-width:31px;height:31px;border-radius:50%;font-size:8px;font-weight:800;color:#dfe9ef;background:radial-gradient(circle at center,#1a2833 58%,transparent 60%),conic-gradient(var(--skill-color) var(--accuracy),#34424c 0)}',
      '.edu-skill-game-card .edu-skill-game-foot,.edu-skill-game-card .edu-skill-game-level,.edu-skill-game-card .edu-skill-game-xp{position:relative;z-index:1}',
      '@media(max-width:370px){.edu-skill-game-grid{grid-template-columns:1fr}.edu-skill-game-card{padding:14px}.edu-skill-game-card h3{font-size:14px}}',
      '@media(max-width:390px){.edu-speaking-scenarios{grid-template-columns:1fr 1fr;gap:6px}.edu-speaking-scenario{padding:9px 8px;gap:7px}.edu-speaking-scenario-icon{width:29px;height:29px}.edu-skill-grid{grid-template-columns:1fr}}'
    ].join('');
    document.head.appendChild(style);
  }
})();