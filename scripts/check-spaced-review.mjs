import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const start = source.indexOf('/* EDU ACADEMY — lightweight spaced vocabulary review */');
const end = source.indexOf('/* EDU ACADEMY — browser-native listening practice */', start);
assert.ok(start >= 0 && end > start, 'Spaced review module was not found');

const storage = new Map();
storage.set('edu_review_cards_v1', JSON.stringify([
  {id:'de-a1-u0-0',courseKey:'de:A1',prompt:'старое слово',answer:'old word',dueAt:0,interval:0,reps:0}
]));
const localStorage = {
  getItem: key => storage.has(key) ? storage.get(key) : null,
  setItem: (key, value) => storage.set(key, String(value))
};
const handlers = {};
let inputValue = '';
const container = {
  innerHTML: '',
  querySelector(selector) {
    if (selector === '[data-review-back]') return { addEventListener() {} };
    if (selector === '[data-review-input]') return {
      value: inputValue,
      addEventListener: (event, fn) => { handlers['input-' + event] = fn; },
      focus() {},
      setAttribute() {}
    };
    if (selector === '[data-review-check]') return { addEventListener: (_, fn) => { handlers.check = fn; } };
    return null;
  },
  querySelectorAll(selector) {
    if (selector !== '[data-grade]') return [];
    const grades = [...this.innerHTML.matchAll(/data-grade="([^"]+)"/g)].map(match => match[1]);
    return grades.map(grade => ({
      dataset: { grade },
      addEventListener: (_, fn) => { handlers[grade] = fn; }
    }));
  }
};
const document = {
  head: { appendChild() {} },
  getElementById() { return null; },
  createElement() { return { id: '', textContent: '' }; }
};
const window = { EDU: { courseUI: { renderOverview() {} } } };
const context = { window, localStorage, document, console, Date };
vm.runInNewContext(fs.readFileSync('learning-answers.js','utf8'),context);
vm.runInNewContext(source.slice(start, end), context, { filename: 'education-engine.js:spaced-review' });

const review = window.EDU.reviewPractice;
assert.ok(review, 'Review API did not initialize');
const firstMistake = review.captureMistakes(
  {id:'de-a1-match-1',type:'matching',pairs:[{left:'Hallo',right:'привет'},{left:'Danke',right:'спасибо'}]},
  {Hallo:'пока',Danke:'спасибо'},
  {courseKey:'de:A1',unitIndex:0}
);
review.captureMistakes(
  {id:'de-a1-match-1',type:'matching',pairs:[{left:'Hallo',right:'привет'},{left:'Danke',right:'спасибо'}]},
  {Hallo:'пока',Danke:'спасибо'},
  {courseKey:'de:A1',unitIndex:0}
);
review.captureMistakes(
  {id:'de-a1-match-2',type:'matching',pairs:[{left:'Guten Morgen',right:'доброе утро'}]},
  { 'Guten Morgen':'добрый вечер' },
  {courseKey:'de:A1',unitIndex:0}
);
assert.equal(firstMistake, 1, 'Only the incorrectly matched pair must enter review');
assert.equal(review.getStats().totalWords, 2, 'Repeated mistakes must not create duplicate review cards');
assert.equal(review.dueCount('DE_A1'), 2, 'Review queue must be scoped to the selected language');
assert.equal(review.dueCount('EN_A1'), 0, 'Cards from another language must not leak');
assert.equal(storage.get('edu_review_cards_v1').includes('старое слово'), false, 'Legacy auto-seeded vocabulary must be removed');

const DAY = 86400000;
review.open(container, 'DE_A1');
assert.match(container.innerHTML, /data-review-input/, 'Review must show an answer input');
assert.match(container.innerHTML, /data-review-check/, 'Review must show a Check button');
assert.doesNotMatch(container.innerHTML, /Показать ответ/, 'Review must not reveal the answer before checking');
inputValue = 'HALLO';
handlers.check();
assert.match(container.innerHTML, /Верно!/, 'Correct typed translation must be accepted');
assert.equal(typeof handlers.good, 'function', 'Correct answer must offer spaced-review ratings');
handlers.good();
let cards = JSON.parse(localStorage.getItem('edu_review_cards_v1'));
assert.equal(cards[0].reps, 1, 'Good rating must increase successful repetitions');
assert.equal(cards[0].interval, 1, 'First successful review schedules one day');
assert.ok(cards[0].dueAt >= Date.now() + DAY - 1000);

review.open(container, 'DE_A1');
inputValue = 'completely wrong';
handlers.check();
assert.match(container.innerHTML, /Пока неверно/, 'Wrong typed translation must show failure feedback');
assert.match(container.innerHTML, /Guten Morgen/, 'Wrong answer must reveal the correct translation');
assert.equal(typeof handlers.again, 'function', 'Wrong answer must offer retry');
assert.doesNotMatch(container.innerHTML, /data-grade="good"/, 'Wrong answer must not be graded as known');
handlers.again();
cards = JSON.parse(localStorage.getItem('edu_review_cards_v1'));
assert.equal(cards[1].reps, 0, 'Again must reset successful repetitions');
assert.equal(cards[1].lapses, 2, 'Repeated wrong matches and Again must both count lapses');
assert.ok(cards[1].dueAt > Date.now() && cards[1].dueAt <= Date.now() + 11 * 60 * 1000);

console.log('Spaced review OK: only missed matching pairs are queued, old bulk-seeded words are removed, typed answers and retry schedule work, and language isolation is preserved.');

review.captureMistakes({id:'zh-recall',type:'matching',pairs:[{left:'你好 (nǐ hǎo)',right:'привет'}]}, {}, {courseKey:'zh:HSK 1'});
review.open(container,'ZH_HSK1');
inputValue='你好';
handlers.check();
assert.match(container.innerHTML,/Верно!/, 'Hanzi without a pinyin annotation must be accepted');
