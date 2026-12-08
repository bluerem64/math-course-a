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

function openGeometryActivity(unit, lesson, values) {
  const state = { activities: {} };
  let focused;
  let saves = 0;
  const activityContext = vm.createContext({
    state, esc: String, lid: (course, u, l) => `${course.id}.${u}.${l}`, save() { saves++; },
  });
  for (const file of ['js/assess.js', 'js/activities.js']) {
    vm.runInContext(readFileSync(join(academy, file), 'utf8'), activityContext);
  }
  function focusable() {
    return {
      disabled: false,
      focus(options) {
        assert.equal(this.disabled, false);
        assert.equal(options.preventScroll, true);
        focused = this;
      },
      scrollIntoView(options) { assert.equal(options.block, 'nearest'); },
    };
  }
  const inputs = values.map(value => ({ ...focusable(), value }));
  const feedback = inputs.map(focusable);
  const buttons = feedback.map((status, i) => ({
    ...focusable(), dataset: { verify: String(i) }, closest: () => ({ querySelector: () => status }),
  }));
  const target = {
    querySelector: selector => inputs[Number(selector.match(/\d+/)[0])],
    querySelectorAll: () => buttons,
  };
  activityContext.mountActivity(target, courses.geometry, unit, lesson);
  return {
    target, state, inputs, feedback, buttons,
    get focused() { return focused; },
    get saves() { return saves; },
    check(i) { focused = buttons[i]; buttons[i].onclick(); },
  };
}

test('the angle-bisector activity describes its fraction entry and allows correction', () => {
  const format = 'Use an exact fraction or a decimal rounded to 4 places.';
  const activity = openGeometryActivity(5, 2, ['2/0', '21', '35']);
  const { target, state, inputs, feedback } = activity;
  const [, id] = target.innerHTML.match(/aria-describedby="([^"]+)"[^>]*data-value="0"/);
  assert.ok(target.innerHTML.includes(`<p id="${id}" class="micro">${format}</p>`));
  assert.equal(target.innerHTML.match(/aria-describedby=/g).length, 1);
  assert.doesNotMatch(target.innerHTML, /2\/3|0\.6667/);

  activity.check(0);
  assert.equal(feedback[0].textContent, 'Check the format and arithmetic. ' + format);
  assert.equal(inputs[0].disabled, false);
  assert.equal(activity.focused, inputs[0]);
  inputs[0].value = '0.6667';
  activity.check(0);
  assert.match(feedback[0].textContent, /^Correct\./);
  activity.check(1);
  activity.check(2);
  assert.equal(state.activities['geometry.5.2'], true);
});

test('stepped activities focus the next action after each check', () => {
  const activity = openGeometryActivity(0, 1, ['5', 'No', '6']);
  const { target, state, inputs, feedback, buttons } = activity;
  assert.match(target.innerHTML, /<button type="button"[^>]+data-verify="0">Check step<\/button>/);
  assert.match(target.innerHTML, /<select [^>]+data-value="1">/);
  assert.match(target.innerHTML, /class="feedback" role="status" tabindex="-1"/);

  activity.check(2);
  assert.equal(feedback[2].textContent, 'Finish the previous step first.');
  assert.equal(activity.focused, inputs[0]);

  activity.check(0);
  assert.equal(activity.focused, inputs[0]);
  assert.equal(buttons[0].disabled, false);
  inputs[0].value = '6';
  activity.check(0);
  assert.equal(inputs[0].disabled, true);
  assert.equal(buttons[0].disabled, true);
  assert.equal(activity.focused, inputs[1]);

  activity.check(2);
  assert.equal(activity.focused, inputs[1]);
  activity.check(1);
  assert.equal(activity.focused, inputs[1]);
  assert.equal(buttons[1].disabled, false);
  inputs[1].value = 'Yes';
  activity.check(1);
  assert.equal(activity.focused, inputs[2]);
  assert.equal(activity.saves, 0);

  activity.check(2);
  assert.equal(activity.focused, feedback[2]);
  assert.match(feedback[2].textContent, /^Correct\./);
  assert.equal(buttons[2].disabled, true);
  assert.equal(state.activities['geometry.0.1'], true);
  assert.equal(activity.saves, 1);
});
