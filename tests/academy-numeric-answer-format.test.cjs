const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const academy = join(__dirname, '../academy');
const context = vm.createContext({ window: {} });
for (const file of ['js/assess.js', 'courses/algebra1.js', 'courses/algebra2.js', 'courses/geometry.js', 'courses/precalculus.js']) {
  vm.runInContext(readFileSync(join(academy, file), 'utf8'), context);
}
const { sameAnswer } = context;
const courses = vm.runInContext('window.axisCourses', context);

const numericQuestions = [];
const annotatedQuestions = [];
(function collect(node) {
  if (!node || typeof node !== 'object') return;
  if (Object.hasOwn(node, 'decimalPlaces')) annotatedQuestions.push(node);
  if (node.type === 'numeric' && typeof node.prompt === 'string') { numericQuestions.push(node); return; }
  for (const key in node) collect(node[key]);
})(courses);

const isRepeating = q => Math.abs(Math.round(q.answer * 1e4) - q.answer * 1e4) > 1e-3;
const repeating = numericQuestions.filter(isRepeating);

test('every non-terminating numeric answer states its format, tolerance and exact value', () => {
  assert.ok(repeating.length >= 23, 'expected the known non-terminating questions');
  for (const q of repeating) {
    assert.match(q.prompt, /exact fraction or a decimal rounded to 4 places/, q.id || q.prompt);
    assert.ok(q.tolerance > 0 && q.tolerance * Math.max(1, Math.abs(q.answer)) <= 5e-5 + 1e-12, q.id);
    assert.match(String(q.answerDisplay), /^-?\d+\/\d+ \(about -?\d+\.\d{4}\)$/, q.id);
    assert.ok(sameAnswer(q, String(q.answerDisplay).split(' ')[0]), q.id + ' exact fraction');
    assert.ok(sameAnswer(q, q.answer.toFixed(4)), q.id + ' rounded to 4 places');
  }
});

test('only the 23 fraction-or-rounded questions declare four-place guidance', () => {
  assert.equal(annotatedQuestions.length, 23);
  assert.deepEqual(annotatedQuestions, repeating);
  for (const q of annotatedQuestions) assert.equal(q.decimalPlaces, 4, q.id || q.prompt);
});

test('perpendicular slope and tan(2u) accept fractions and 4-place decimals only', () => {
  const slope = numericQuestions.find(q => q.id === 'geometry.9.2p12');
  for (const a of ['-1/6', '-0.1667', '-.1667', '−0.1667', '-0.16667', ' - 1/6 ']) assert.equal(sameAnswer(slope, a), true, a);
  for (const a of ['-0.17', '-0.167', '1/6', '-6', '0.1667', '-1/7']) assert.equal(sameAnswer(slope, a), false, a);
  const tan = numericQuestions.find(q => q.id === 'precalculus.5.pextra0.0.2');
  for (const a of ['24/7', '3.4286', '3 3/7']) assert.equal(sameAnswer(tan, a), true, a);
  for (const a of ['3.43', '3.428', '-24/7', '7/24']) assert.equal(sameAnswer(tan, a), false, a);
});

test('questions that were not changed keep the global tolerance', () => {
  const others = numericQuestions.filter(q => !isRepeating(q));
  assert.ok(others.length > 1000);
  assert.ok(others.every(q => q.tolerance === undefined));
  const q = { type: 'numeric', answer: 3.4285714286 };
  assert.equal(sameAnswer(q, '3.4286'), true);
  assert.equal(sameAnswer(q, '3.43'), false);
});

test('the angle-bisector activity describes its fraction entry and allows correction', () => {
  const format = 'Use an exact fraction or a decimal rounded to 4 places.';
  const state = { activities: {} };
  const activityContext = vm.createContext({ state, esc: String, lid: (course, unit, lesson) => `${course.id}.${unit}.${lesson}`, save() {} });
  for (const file of ['js/assess.js', 'js/activities.js']) {
    vm.runInContext(readFileSync(join(academy, file), 'utf8'), activityContext);
  }
  const inputs = [{ value: '2/0' }, { value: '21' }, { value: '35' }];
  const feedback = inputs.map(() => ({}));
  const buttons = feedback.map((status, i) => ({
    dataset: { verify: String(i) }, closest: () => ({ querySelector: () => status }),
  }));
  const target = {
    querySelector: selector => inputs[Number(selector.match(/\d+/)[0])],
    querySelectorAll: () => buttons,
  };
  activityContext.mountActivity(target, courses.geometry, 5, 2);
  const [, id] = target.innerHTML.match(/aria-describedby="([^"]+)"[^>]*data-value="0"/);
  assert.ok(target.innerHTML.includes(`<p id="${id}" class="micro">${format}</p>`));
  assert.equal(target.innerHTML.match(/aria-describedby=/g).length, 1);
  assert.doesNotMatch(target.innerHTML, /2\/3|0\.6667/);

  buttons[0].onclick();
  assert.equal(feedback[0].textContent, 'Check the format and arithmetic. ' + format);
  assert.equal(inputs[0].disabled, undefined);
  inputs[0].value = '0.6667';
  buttons[0].onclick();
  assert.match(feedback[0].textContent, /^Correct\./);
  buttons[1].onclick();
  buttons[2].onclick();
  assert.equal(state.activities['geometry.5.2'], true);
});
