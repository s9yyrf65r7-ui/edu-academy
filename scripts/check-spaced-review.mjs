import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const start = source.indexOf('/* EDU ACADEMY — lightweight spaced vocabulary review */');
const end = source.indexOf('/* EDU ACADEMY — browser-native listening practice */', start);
assert.ok(start >= 0 && end > start, 'Spaced vocabulary review module was not found');

const storage = new Map();
const localStorage = {
  getItem: key => storage.has(key) ? storage.get(key) : null,
  setItem: (key, value) => storage.set(key, String(value))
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
assert.ok(review, 'Spaced review API did not initialize');
review.seed(0, ['hello — привет', 'good morning — доброе утро'], 'de:A1');
review.seed(0, ['hello — привет', 'good morning — доброе утро'], 'de:A1');
assert.equal(review.getStats().totalWords, 2, 'Seeding must not create duplicate cards');
assert.equal(review.dueCount('DE_A1'), 2, 'Due count must be scoped to the selected language course');
assert.equal(review.dueCount('EN_A1'), 0, 'Cards from another language must not leak into this course');

const handlers = {};
const container = {
  innerHTML: '',
  querySelector(selector) {
    if (selector === '[data-review-reveal]') return { addEventListener: (_, fn) => { handlers.reveal = fn; } };
    if (selector === '[data-review-back]') return { addEventListener() {} };
    return null;
  },
  querySelectorAll(selector) {
    if (selector !== '[data-grade]') return [];
    return ['again', 'good', 'easy'].map(grade => ({
      dataset: { grade },
      addEventListener: (_, fn) => { handlers[grade] = fn; }
    }));
  }
};

const DAY = 86400000;
review.open(container, 'DE_A1');
assert.equal(typeof handlers.reveal, 'function', 'Review card must reveal its answer');
handlers.reveal();
assert.equal(typeof handlers.good, 'function', 'Review card must offer the Good rating');
handlers.good();
let cards = JSON.parse(localStorage.getItem('edu_review_cards_v1'));
assert.equal(cards[0].reps, 1, 'Good rating must increase successful repetitions');
assert.equal(cards[0].interval, 1, 'First successful review must schedule one day');
assert.ok(cards[0].dueAt >= Date.now() + DAY - 1000, 'Good rating must schedule the next review approximately one day later');

review.open(container, 'DE_A1');
handlers.reveal();
handlers.again();
cards = JSON.parse(localStorage.getItem('edu_review_cards_v1'));
assert.equal(cards[1].reps, 0, 'Again rating must reset the successful repetition streak');
assert.equal(cards[1].lapses, 1, 'Again rating must count a lapse');
assert.ok(cards[1].dueAt > Date.now() && cards[1].dueAt <= Date.now() + 11 * 60 * 1000, 'Again rating must schedule a short retry');

console.log('Spaced review OK: idempotent seeding, language isolation, one-day Good interval and 10-minute Again retry.');
