import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const start = source.indexOf('  function selectAdaptiveExercises(');
const end = source.indexOf('\n  function updateReview(', start);
assert.ok(start >= 0 && end > start, 'Adaptive exercise selector was not found');
const selectAdaptiveExercises = vm.runInNewContext('(' + source.slice(start, end).trim() + ')');

const bank = Array.from({ length: 8 }, (_, index) => ({
  id: 'q' + (index + 1),
  prompt: 'Question ' + (index + 1)
}));
const due = [
  { id: 'q6', mistakes: 1, due: 10 },
  { id: 'q2', mistakes: 4, due: 20 },
  { id: 'q4', mistakes: 2, due: 5 },
  { id: 'outside-this-unit', mistakes: 99, due: 1 }
];

const practice = selectAdaptiveExercises(bank, 'practice', due, 5);
assert.equal(practice.exercises.length, 5, 'Practice must contain five unique tasks');
assert.equal(JSON.stringify(practice.exercises.slice(0, 3).map(item => item.id)), JSON.stringify(['q2', 'q4', 'q6']),
  'Due mistakes must be prioritized by mistake count');
assert.equal(practice.reviewCount, 3, 'Only matching due mistakes count as personalized review');
assert.equal(new Set(practice.exercises.map(item => item.id)).size, 5,
  'Adaptive selection must not duplicate tasks');

const learn = selectAdaptiveExercises(bank, 'learn', [], 5);
assert.equal(JSON.stringify(learn.exercises.map(item => item.id)), JSON.stringify(['q1', 'q2', 'q3', 'q4', 'q5']),
  'Learn stage must retain its normal first-pass order');
assert.equal(learn.reviewCount, 0);

const challenge = selectAdaptiveExercises(bank, 'challenge', due, 5);
assert.equal(challenge.exercises[0].id, 'q2',
  'Challenge must also prioritize difficult due mistakes');
assert.equal(challenge.exercises.length, 5);
assert.equal(selectAdaptiveExercises(bank, 'unknown', due, 5).exercises.length, 0,
  'Unknown stage must not produce an exercise set');

const sessionStart = source.indexOf('  function createSession(lesson)');
const sessionEnd = source.indexOf('\n  let speechRequestId', sessionStart);
assert.ok(sessionStart >= 0 && sessionEnd > sessionStart, 'Lesson session factory was not found');
const updateCalls = [];
const sessionContext = {
  shuffle: items => items.slice().reverse(),
  checkExercise: () => ({ correct: true, expected: 'hello', explanation: '' }),
  updateReview: (id, correct) => updateCalls.push({ id, correct }),
  addToReview() {},
  EDU: {}
};
const createSession = vm.runInNewContext('(' + source.slice(sessionStart, sessionEnd).trim() + ')', sessionContext);
const session = createSession({
  id: 'adaptive-test',
  serverAuthoritative: true,
  exercises: [{ id: 'q2', type: 'fill', answer: 'hello' }]
});
session.submit('hello');
assert.equal(updateCalls.length, 1, 'Correctly recalled due item must update its review schedule');
assert.equal(updateCalls[0].id, 'q2');
assert.equal(updateCalls[0].correct, true);

console.log('Adaptive practice OK: due mistakes prioritized, unit-scoped, unique tasks, five-question limit, first-pass learning preserved and successful recall rescheduled.');
