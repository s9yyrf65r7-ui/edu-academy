import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const starts = [...source.matchAll(/\(function \(\) \{/g)].map(match => match.index);
assert.ok(starts.length >= 3, 'Lesson engine IIFE was not found');

const engineSource = source.slice(starts[1], starts[2]);
const deterministicMath = Object.create(Math);
// Simulate the worst case: Fisher-Yates returns the original order every time.
deterministicMath.random = () => 0.999999;
const sandbox = { window: {}, Math: deterministicMath, console };
vm.runInNewContext(fs.readFileSync('learning-answers.js','utf8'),sandbox);
vm.runInNewContext(engineSource, sandbox, { filename: 'education-engine.js:lesson-engine' });

const engine = sandbox.window.EDU?.lessonEngine;
assert.ok(engine, 'Lesson engine did not initialize');

const words = ['I', 'really', 'like', 'learning', 'English'];
const session = engine.createSession({
  id: 'word-order-regression',
  exercises: [{ type: 'word_order', words, answer: 'I really like learning English' }]
});
const current = session.current();
assert.notDeepEqual(Array.from(current.words), words, 'Word-order bank must never remain in its authored order');
assert.deepEqual([...current.words].sort(), [...words].sort(), 'Shuffling must preserve every token');
assert.equal(session.submit('I really like learning English').correct, true, 'Correct sentence must still be accepted');

const repeated = ['We', 'like', 'like', 'music'];
const built = engine.buildWordOrderExercise({ words: repeated, answer: 'We like like music' });
assert.notDeepEqual(Array.from(built.words), repeated, 'Repeated-word banks must also be shuffled');
assert.deepEqual([...built.words].sort(), [...repeated].sort(), 'Repeated tokens must not be lost or duplicated');

console.log('Word-order regression OK: session-level shuffle, no unchanged order, token preservation and answer validation.');
