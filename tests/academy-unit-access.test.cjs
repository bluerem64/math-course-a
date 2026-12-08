const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const root = join(__dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
const ids = ['algebra1', 'geometry', 'algebra2', 'precalculus'];

function openAcademy() {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      textContent: '{}',
      addEventListener() {},
      classList: { remove() {} },
      querySelector() { return null; },
    });
    return elements.get(id);
  }
  const location = { hash: '#home', search: '', protocol: 'https:' };
  const context = vm.createContext({
    window: { addEventListener() {}, scrollTo() {} },
    document: {
      documentElement: { outerHTML: '' }, body: element('body'),
      getElementById: element, querySelector: element, addEventListener() {},
    },
    location,
    localStorage: { getItem() { return null; }, setItem() {} },
    clearLab: null, mountActivity() {}, URLSearchParams,
  });
  for (const file of [...ids.map(id => 'academy/courses/' + id + '.js'),
    ...['base', 'assess', 'views'].map(name => 'academy/js/' + name + '.js')]) {
    vm.runInContext(read(file), context);
  }
  const run = source => vm.runInContext(source, context);
  function visit(hash) {
    location.hash = hash;
    run('render()');
    const html = element('main').innerHTML;
    return html.includes('id="test-player"') ? html + element('test-player').innerHTML : html;
  }
  return { run, visit };
}

function finalCard(dashboard) {
  return dashboard.match(/<section class="panel"><h2>Course final<\/h2>.*?<\/section>/)?.[0] ?? '';
}

function remainingExamLinks(html) {
  const list = html.match(/<ul aria-label="Remaining unit exams">(.*?)<\/ul>/)?.[1] ?? '';
  return Array.from(list.matchAll(/href="([^"]+)"/g), ([, href]) => href);
}

test('fresh courses link to every unit assessment and lesson while keeping the final locked', () => {
  const { run, visit } = openAcademy();
  for (const { id, units } of run('courseList')) {
    const dashboard = visit('#course/' + id);
    for (const [i, unit] of units.entries()) {
      assert(dashboard.includes(`href="#practice/${id}/${i + 1}"`));
      assert(dashboard.includes(`href="#exam/${id}/${i + 1}"`));
      for (const j of unit.lessons.keys()) assert(dashboard.includes(`href="#lesson/${id}/${i + 1}/${j + 1}"`));
    }
    const lastUnit = id + '/' + units.length;
    assert.match(visit('#lesson/' + lastUnit + '/1'), /class="lesson-banner"/);
    assert.match(visit('#practice/' + lastUnit), /Start practice test/);
    assert.match(visit('#exam/' + lastUnit), /Start unit exam/);
    assert(!dashboard.includes(`href="#final/${id}"`));
    const lockedFinal = visit('#final/' + id);
    assert.match(lockedFinal, /Course final locked/);
    assert.match(lockedFinal, /Return to course/);
    for (const view of [finalCard(dashboard), lockedFinal]) {
      assert(view.includes(`0 of ${units.length} unit exams passed`));
      assert.deepEqual(remainingExamLinks(view), Array.from(units, (_, i) => `#exam/${id}/${i + 1}`));
    }
  }
});

test('out-of-order passes expand the first unpassed unit and offer the final only after every pass', () => {
  const { run, visit } = openAcademy();
  run(`
    const course = COURSES.algebra1;
    const last = course.units.length - 1;
    function recordPass(i) {
      const key = examKey(course,i);
      const bank = course.units[i].unitExam;
      state.scores[key] = { best: 100, last: 100 };
      state.attempts[key] = {
        ids: bank.questions.slice(0,bank.count).map(q=>q.id),
        answers: bank.questions.slice(0,bank.count).map(q=>q.answer),
        checked: [], done: true, passed: true, correct: bank.count, score: 100,
      };
    }
    recordPass(last);
  `);
  let dashboard = visit('#course/algebra1');
  assert.match(dashboard, /id="unit-1" open/);
  const lastResults = visit('#exam/algebra1/' + run('last + 1'));
  assert.match(lastResults, /href="#course\/algebra1\/1"[^>]*>.*Open unit 1/);
  assert.doesNotMatch(lastResults, /href="#final\/algebra1"/);

  run(`
    course.units.forEach((_,i)=>{state.scores[examKey(course,i)] = { best: 80, last: 75 }});
    state.scores[examKey(course,1)] = { best: 79.9, last: 79.9 };
  `);
  dashboard = visit('#course/algebra1');
  assert.match(dashboard, /id="unit-2" open/);
  assert.doesNotMatch(dashboard, /href="#final\/algebra1"/);
  const lockedFinal = visit('#final/algebra1');
  assert.match(lockedFinal, /Course final locked/);
  const unitCount = run('course.units.length');
  for (const view of [finalCard(dashboard), lockedFinal]) {
    assert(view.includes(`${unitCount - 1} of ${unitCount} unit exams passed`));
    assert.deepEqual(remainingExamLinks(view), ['#exam/algebra1/2']);
  }
  const lockedCertificate = visit('#certificate/algebra1');
  assert.match(lockedCertificate, /Certificate locked/);
  assert.doesNotMatch(lockedCertificate, /Remaining unit exams/);

  run('recordPass(1)');
  assert.match(visit('#exam/algebra1/2'), /href="#final\/algebra1"[^>]*>.*Open course final/);
  const ready = finalCard(visit('#course/algebra1'));
  assert.match(ready, /href="#final\/algebra1"/);
  assert(ready.includes(`${unitCount} of ${unitCount} unit exams passed`));
  assert.doesNotMatch(ready, /Remaining unit exams/);
  assert.match(visit('#final/algebra1'), /Start final exam/);
});
