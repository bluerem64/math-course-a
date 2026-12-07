const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const scripts = ['js/shared.js', 'js/assessments.js'].map(file => ({
  file,
  source: fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
}));

function loadAssessment(elements = {}) {
  const context = vm.createContext({
    document: { querySelector: selector => elements[selector] },
    window: {},
    clearInterval
  });
  for (const { file, source } of scripts) {
    vm.runInContext(source, context, { filename: file });
  }
  return context;
}

function numericQuestion(prompt, answer) {
  return { q: prompt, t: 'num', a: answer, sol: 'Worked solution', topic: 'Numbers' };
}

function renderQuiz(questions, answers, mode, onScore) {
  const elements = {
    '#fin': {},
    '#res': { scrollIntoView() {} }
  };
  questions.forEach((question, index) => {
    const input = { value: answers[index] };
    const checked = question.t === 'num' ? [] :
      answers[index].map(value => ({ value: String(value) }));
    elements['#q' + index] = {
      querySelector: selector => selector === 'input' ? input : checked[0],
      querySelectorAll: () => checked
    };
    elements['#fb' + index] = {};
  });
  const container = {};
  const assessment = loadAssessment(elements);
  assessment.quiz(container, questions, mode, onScore);
  return { assessment, container, elements };
}

test('reads decimals, fractions and closed arithmetic', () => {
  const { parseNumericAnswer } = loadAssessment();
  const valid = [
    ['0.75', 0.75],
    [' 6 / 8 ', 0.75],
    ['.75', 0.75],
    ['7.5e-1', 0.75],
    ['x = −3⁄4', -0.75],
    ['3∕4', 0.75],
    ['−½', -0.5],
    ['½ + ¼', 0.75],
    ['(1 + 2) ÷ 4', 0.75],
    ['2 + 3 × 4', 14],
    ['16 / 4 · 2', 8],
    ['2^3^2', 512],
    ['-2^2', -4],
    ['(-2)^2', 4],
    ['2^-2', 0.25]
  ];
  for (const [input, expected] of valid) {
    assert.equal(parseNumericAnswer(input), expected, input);
  }
});

test('distinguishes blank answers from malformed and nonfinite answers', () => {
  const { parseNumericAnswer } = loadAssessment();
  assert.equal(parseNumericAnswer('  '), null);
  const invalid = [
    '/4', '1/', '1/0', '0/0', '1/Infinity', '1/(1e309-1e309)',
    '(2/0)^0', '(1e308 * 2)^0', '2^1024', '0x10', '1e', '3 +',
    '()', '(2+3', '2(3)', '1½', '1 2', 'x =', '3x', '2**3',
    '2;3', 'Math.sqrt(4)', '('.repeat(64) + '1' + ')'.repeat(64)
  ];
  for (const input of invalid) {
    assert.ok(Number.isNaN(parseNumericAnswer(input)), input);
  }
});

test('lesson Check retains numeric tolerance and gives distinct feedback', () => {
  const { assessment, container, elements } = renderQuiz(
    [numericQuestion('Find the value.', 1 / 3)], [''], 'l'
  );
  assert.match(container.innerHTML, /placeholder="e\.g\. 3\/4 or \(1 \+ 2\)\/4"/);
  const input = elements['#q0'].querySelector('input');
  const feedback = elements['#fb0'];

  assessment.window.chk(0);
  assert.match(feedback.innerHTML, /enter or select an answer first/);

  input.value = '/3';
  assessment.window.chk(0);
  assert.match(feedback.innerHTML, /couldn’t read that answer/);
  assert.doesNotMatch(feedback.innerHTML, /Worked solution/);

  input.value = '.3333';
  assessment.window.chk(0);
  assert.match(feedback.innerHTML, /Not quite/);
  assert.match(feedback.innerHTML, /Worked solution/);

  for (const equivalent of ['.333333', '2/6', '(2 - 1) ÷ 3']) {
    input.value = equivalent;
    assessment.window.chk(0);
    assert.match(feedback.innerHTML, /Correct!/);
  }
});

test('exam submission grades equivalent answers and keeps choice scoring', () => {
  const questions = [
    numericQuestion('Find three quarters.', 0.75),
    numericQuestion('Find zero.', 0),
    { q: 'Pick one.', t: 'mc', a: 0, ch: ['a', 'b'], sol: 'Choose a.', topic: 'Choice' },
    { q: 'Pick two.', t: 'multi', a: [0, 1], ch: ['a', 'b', 'c'], sol: 'Choose a and b.', topic: 'Choice' },
    numericQuestion('Find one quarter.', 0.25)
  ];
  let score;
  const { elements } = renderQuiz(questions, ['(1+2)⁄4', '/4', [0], [1, 0], '¼'], 'x',
    percent => { score = percent; });
  elements['#fin'].onclick();
  assert.equal(score, 80);
  assert.equal(elements['#fin'].disabled, true);
  assert.match(elements['#res'].innerHTML, /4\/5 · 80%/);
  assert.match(elements['#res'].innerHTML, /Choice: 2\/2/);
  assert.match(elements['#res'].innerHTML, /Review:<\/b> Find zero\..*couldn’t read that answer/);
});
