// Static, per-phrase speech for the authored courses. EDU AI has its own player.
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  let current = null;

  // Stable asset names keep cached recordings valid as the lesson order changes.
  // The build checks that every path corresponds to exactly one phrase.
  function pathFor(text, locale) {
    const lang = String(locale).toLowerCase().split(/[-_]/)[0];
    if (!['en','de','es','fr','zh'].includes(lang)) return null;
    let key = String(text).normalize('NFC').replace(/\s+/g,' ').trim();
    if (lang === 'zh') key = key.replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (!key) return null;
    let hash = 2166136261;
    for (let i=0; i<key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
    const id = (hash >>> 0).toString(16).padStart(8,'0');
    return 'speech/v1/' + lang + '/' + id[0] + '/' + id + '-' + key.length + '.mp3';
  }

  function stop() {
    if (!current) return;
    const {audio, timer} = current;
    current = null;
    window.clearTimeout(timer);
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function play(phrase, locale, slow, fallback) {
    stop();
    const src = pathFor(phrase,locale);
    if (!src || typeof window.Audio !== 'function') return false;
    let audio;
    const fail = () => {
      // A cancelled play() can reject after the learner has changed questions.
      if (!current || current.audio !== audio) return;
      stop();
      fallback();
    };
    try {
      audio = new window.Audio();
      current = {audio, timer:window.setTimeout(fail,4000)};
      audio.onerror = fail;
      audio.onended = () => { if (current?.audio === audio) stop(); };
      audio.onplaying = () => {
        if (current?.audio === audio) window.clearTimeout(current.timer);
      };
      audio.src = src;
      if (slow) {
        audio.preservesPitch = true;
        audio.defaultPlaybackRate = audio.playbackRate = 0.8;
      }
      // Start inside the tap event so iOS WebViews allow playback.
      audio.play()?.catch(fail);
      return true;
    } catch {
      stop();
      return false;
    }
  }

  function controls() {
    const en = typeof eduInterfaceLanguage !== 'undefined' && eduInterfaceLanguage === 'en';
    return '<div class="lesson-listen">' +
      '<button type="button" class="edu-stage-button" data-play-audio>' +
      '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12"/></svg>' +
      (en?'Listen':'Прослушать') + '</button>' +
      '<button type="button" class="edu-stage-button" data-play-slow aria-label="' +
      (en?'Listen more slowly':'Прослушать медленнее') + '">' + (en?'0.8×':'0,8×') + '</button></div>' +
      '<small data-audio-status role="status"></small>';
  }

  function bind(root, phrase, locale) {
    const message = root.querySelector('[data-audio-status]');
    if (!message) return;
    const unavailable = () => {
      message.textContent = typeof eduInterfaceLanguage !== 'undefined' && eduInterfaceLanguage === 'en'
        ? 'Audio unavailable. Please try again.' : 'Звук недоступен. Попробуй ещё раз.';
    };
    for (const button of root.querySelectorAll('[data-play-audio],[data-play-slow]')) {
      button.onclick = () => {
        message.textContent = '';
        if (!EDU.lessonEngine.speak(phrase,locale,button.hasAttribute('data-play-slow'),unavailable)) unavailable();
      };
    }
  }

  EDU.lessonAudio = {pathFor, play, stop, controls, bind};
  window.addEventListener?.('pagehide', () => EDU.lessonEngine?.stopSpeaking());
})();
