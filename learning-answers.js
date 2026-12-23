// Shared client/server answer semantics. Preserve meaningful accents, apostrophes and case tasks.
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  function normalize(value, caseSensitive = false) {
    const clean = String(value ?? '').normalize('NFKC')
      .replace(/[’‘ʼ＇]/g, "'").replace(/[^\p{L}\p{M}\p{N}']/gu, ' ')
      .replace(/\s+/g, ' ').trim()
      .replace(/(\p{Script=Han}) (?=\p{Script=Han})/gu, '$1');
    return caseSensitive ? clean : clean.toLowerCase();
  }
  function matches(exercise, response) {
    const key = value => normalize(value, !!exercise.caseSensitive);
    if (exercise.type === 'matching') {
      const pairs = exercise.pairs;
      return Array.isArray(pairs) && pairs.length > 0 && !!response &&
        typeof response === 'object' && !Array.isArray(response) &&
        Object.keys(response).length === pairs.length &&
        pairs.every(pair => Object.hasOwn(response, pair.left) &&
          typeof response[pair.left] === 'string' && key(response[pair.left]) === key(pair.right));
    }
    const value = exercise.type === 'word_order' && Array.isArray(response) ? response.join(' ') : response;
    const accepted = [exercise.answer, ...(Array.isArray(exercise.accept) ? exercise.accept : [])];
    return typeof value === 'string' && !!key(value) && accepted.some(answer => key(value) === key(answer));
  }
  function countText(text, language) {
    const han = String(text).match(/\p{Script=Han}/gu) || [];
    if (language === 'zh') return han.length;
    return (String(text).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
  }
  EDU.answers = { normalize, matches, countText };

})();
