const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const vm = require('node:vm');

const source = readFileSync(require('node:path').join(__dirname, '../academy/js/assess.js'), 'utf8');

function loadAssessment(globals = {}) {
  const context = vm.createContext(globals);
  vm.runInContext(source, context);
  return context;
}

test('Academy accepts equivalent arithmetic and its existing numeric formats', () => {
  const { numeric, sameAnswer } = loadAssessment();
  const answers = [
    ['(1 + 2)/4', 0.75], ['2 + 3 × 4', 14], ['(2 + 3)·4', 20],
    ['8 ÷ 4 / 2', 1], ['4 / -2', -2], ['-2^2', -4], ['2^3^2', 512],
    ['2^−2', 0.25], ['x = +3/4', 0.75], ['$1,234,567.25', 1234567.25],
    ['1,200 + 50', 1250], ['1,000/2', 500], ['–2 1⁄3', -7/3], ['−2½', -2.5],
    ['¼ + ⅓', 7/12], ['.25', 0.25], ['2.', 2], ['1.25E-2', 0.0125],
  ];
  for (const [answer, expected] of answers) {
    assert.ok(Math.abs(numeric(answer) - expected) < 1e-12, answer);
  }
  assert.equal(sameAnswer({ type: 'numeric', answer: 1/3 }, '0.333333'), true);
  assert.equal(sameAnswer({ type: 'numeric', answer: 1/3, tolerance: 1e-8 }, '0.333333'), false);
  assert.equal(sameAnswer({ type: 'numeric', answer: 0.75 }, '1/2'), false);
});

test('Academy accepts grouped whole parts in mixed fractions', () => {
  const { numeric, sameAnswer } = loadAssessment();
  assert.equal(numeric('1,000½'), 1000.5);
  assert.equal(numeric('−1,000⅓'), -(1000 + 1/3));
  assert.equal(numeric('1,000 ½'), 1000.5);
  assert.equal(numeric('12,345,678 3/4'), 12345678.75);
  assert.equal(numeric('2 × 1,000 1⁄2'), 2001);
  assert.equal(numeric('−1,000½^2'), -(1000.5 ** 2));
  assert.equal(sameAnswer({ type: 'numeric', answer: 7 }, '1,000½ - 993.5'), true);
});

test('Academy rejects malformed, oversized, and nonfinite numeric calculations', () => {
  const { numeric } = loadAssessment();
  const invalid = [
    '', 'x=', '2x', '1 + alert(1)', 'x = y = 1', '2(3)', '(2) 3', '½½', '2.5½',
    '12,34', '1,000,20', '1,00½', '1,000,20 1/2', '1,000.5½', '1,000 1/0',
    '1 +', '()', '((2)+3', '2^', '2 ** 3', '2 1/0',
    '1/0', '0/(1/0)', '(1e309)^0', '(1e308+1e308)^0', '(1e308*1e308)^0',
    '((-1)^0.5)^0', '1' + '+1'.repeat(64), '('.repeat(64) + '1' + ')'.repeat(64),
  ];
  for (const answer of invalid) assert.ok(Number.isNaN(numeric(answer)), answer);
});

function openAttempt(mode, answers, { at = 0, deadline = null, done = false, questionOverrides = [] } = {}) {
  const questions = answers.map((_, i) => ({
    id: `numeric-${i}`, type: 'numeric', answer: 7, topic: [0, 0],
    prompt: `Calculate ${i + 1}`, hint: 'Combine the terms.', steps: ['The sum is seven.'],
    ...questionOverrides[i],
  }));
  const bank = { count: questions.length, questions };
  const course = { id: 'course', title: 'Course', finalExam: bank,
    units: [{ title: 'Unit', lessons: [{ title: 'Lesson', questions }], practiceTest: bank, unitExam: bank }] };
  const key = mode + '.course' + (mode === 'final' ? '' : '.0') + (mode === 'check' ? '.0' : '');
  const attempt = {
    ids: questions.map(q => q.id), answers, at, deadline, done, seed: 1,
    checked: questions.map(() => false), ...(done ? { score: 80, correct: 4, passed: true } : {}),
  };
  const state = { attempts: { [key]: attempt }, scores: {}, certs: {} };
  let now = 0;
  let tick;
  let elements = new Map();
  const target = {
    isConnected: true,
    set innerHTML(html) { this.html = html; elements = new Map(); },
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, {
        style: {}, classList: { toggle() {} }, focus() {},
        addEventListener(event, handler) { this[event] = handler; },
      });
      return elements.get(selector);
    },
    querySelectorAll(selector) {
      if (selector !== '[data-jump]') return [];
      return questions.map((_, i) => {
        const element = this.querySelector(`[data-jump="${i}"]`);
        element.dataset = { jump: String(i) };
        return element;
      });
    },
  };
  const context = loadAssessment({
    state, save() {}, header() {}, esc: String, ico: () => '', button: () => '',
    testUrl: () => '', courseUrl: () => '', unitUrl: () => '', lessonUrl: () => '', firstUnpassedUnit: () => -1,
    Date: class extends Date { static now() { return now; } },
    setInterval(callback) { tick = callback; }, clearInterval() {},
  });
  context.mountAssessment(target, course, mode, 0, 0);
  return {
    target, attempt,
    enter(value) { target.querySelector('.text-answer').input({ target: { value } }); },
    advance() { target.querySelector('.forward').click(); },
    jump(index) { target.querySelector(`[data-jump="${index}"]`).onclick(); },
    expire() { now = deadline; tick(); },
  };
}

test('malformed responses stay editable in the lesson quiz and unit practice', () => {
  for (const mode of ['check', 'practice']) {
    const player = openAttempt(mode, Array(5).fill(null));
    player.enter('7/0');
    player.advance();
    assert.match(player.target.querySelector('.qa-note').textContent, /fraction like 3\/4/);
    assert.doesNotMatch(player.target.html, /Correct answer/);
    assert.equal(player.attempt.checked[0], false);

    player.enter('(12 + 2)/2');
    player.advance();
    assert.equal(player.attempt.checked[0], true);
    assert.match(player.target.html, /<b>Correct\.<\/b>/);
  }
});

test('numeric assessment help and format errors use the active question precision', () => {
  const questionOverrides = [{ decimalPlaces: 4, answer: 7 / 11, answerDisplay: '7/11 (about 0.6364)' }];
  const format = 'Use an exact fraction or a decimal rounded to 4 places.';
  const feedback = 'Check the format and arithmetic. ' + format;
  for (const mode of ['check', 'practice', 'exam', 'final']) {
    const practice = mode === 'check' || mode === 'practice';
    const player = openAttempt(mode, ['7/0', '7', '7', '7', '7'], { at: 4, questionOverrides });
    assert.match(player.target.html, /Use a number, a fraction like 3\/4/);
    if (practice) {
      player.jump(0);
      player.advance();
      assert.equal(player.target.querySelector('.qa-note').textContent, feedback);
      assert.equal(player.attempt.checked[0], false);
    } else {
      player.advance();
      assert.ok(player.target.html.includes(feedback));
      assert.equal(player.attempt.at, 0);
      assert.equal(player.attempt.done, false);
    }
    assert.match(player.target.html, /aria-describedby="([^"]+)"[^>]*><span id="\1" class="micro">Use an exact fraction or a decimal rounded to 4 places\.<\/span>/);
    assert.doesNotMatch(player.target.html, /7\/11|0\.6364|Correct answer/);
  }
});

test('manual exam submission returns to malformed responses and grades the repaired attempt', () => {
  const player = openAttempt('exam', ['7/0', '7', '7', '7', '7'], { at: 4 });
  player.advance();
  assert.equal(player.attempt.at, 0);
  assert.equal(player.attempt.done, false);
  assert.match(player.target.html, /4 answered/);
  assert.match(player.target.html, /Check the format and arithmetic/);
  assert.doesNotMatch(player.target.html, /Correct answer/);

  player.enter('3 + 4');
  player.jump(4);
  player.advance();
  assert.equal(player.attempt.done, true);
  assert.equal(player.attempt.score, 100);
  assert.match(player.target.html, /5 \/ 5/);
});

test('the exam timer submits unresolved entries as wrong', () => {
  const player = openAttempt('exam', ['7/0', '7', '7', '7', '7'], { deadline: 1_000 });
  player.expire();
  assert.equal(player.attempt.expired, true);
  assert.equal(player.attempt.score, 80);
  assert.match(player.target.html, /Timer ended/);
  assert.match(player.target.html, /4 \/ 5/);
});

test('completed attempts from earlier versions keep their original review grades', () => {
  const player = openAttempt('exam', ['3 + 4', '7', '7', '7', '7'], { done: true });
  assert.match(player.target.html, /4 of 5 correct/);
  assert.match(player.target.html, /4 \/ 5/);
  assert.match(player.target.html, /review-item wrong/);
});
