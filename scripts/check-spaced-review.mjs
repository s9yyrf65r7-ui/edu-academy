import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const start = source.indexOf('/* EDU ACADEMY — lightweight spaced vocabulary review */');
const end = source.indexOf('/* EDU ACADEMY — browser-native listening practice */', start);
assert.ok(start >= 0 && end > start, 'Spaced review module was not found');

const storage = new Map();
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
vm.runInNewContext(source.slice(start, end), context, { filename: 'education-engine.js:spaced-review' });

const review = window.EDU.reviewPractice;
assert.ok(review, 'Review API did not initialize');
review.seed(0, ['hello — привет', 'good morning — доброе утро'], 'de:A1');
review.seed(0, ['hello — привет', 'good morning — доброе утро'], 'de:A1');
assert.equal(review.getStats().totalWords, 2, 'Seeding must not create duplicates');
assert.equal(review.dueCount('DE_A1'), 2, 'Review queue must be scoped to the selected language');
assert.equal(review.dueCount('EN_A1'), 0, 'Cards from another language must not leak');

const DAY = 86400000;
review.open(container, 'DE_A1');
assert.match(container.innerHTML, /data-review-input/, 'Review must show an answer input');
assert.match(container.innerHTML, /data-review-check/, 'Review must show a Check button');
assert.doesNotMatch(container.innerHTML, /Показать ответ/, 'Review must not reveal the answer before checking');
inputValue = 'HELLO';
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
assert.match(container.innerHTML, /good morning/, 'Wrong answer must reveal the correct translation');
assert.equal(typeof handlers.again, 'function', 'Wrong answer must offer retry');
assert.doesNotMatch(container.innerHTML, /data-grade="good"/, 'Wrong answer must not be graded as known');
handlers.again();
cards = JSON.parse(localStorage.getItem('edu_review_cards_v1'));
assert.equal(cards[1].reps, 0, 'Again must reset successful repetitions');
assert.equal(cards[1].lapses, 1, 'Again must count a lapse');
assert.ok(cards[1].dueAt > Date.now() && cards[1].dueAt <= Date.now() + 11 * 60 * 1000);

console.log('Spaced review OK: typed answer, check feedback, wrong-answer correction, retry schedule and language isolation.');
