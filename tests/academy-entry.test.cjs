const assert = require('node:assert/strict');
const { readFileSync, statSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const root = join(__dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
const ids = ['algebra1', 'geometry', 'algebra2', 'precalculus'];

test('the Pages entry point loads the Academy courses and local design assets', () => {
  const html = read('index.html');
  assert.match(html, /<title>Axis Academy/);
  for (const id of ids) assert(html.includes('./academy/courses/' + id + '.js'));
  for (const [, file] of html.matchAll(/(?:src|href)="\.\/(academy\/[^"]+)"/g)) {
    assert(statSync(join(root, file)).isFile());
  }
  assert.match(read('mathwise.html'), /<script src="\.\/js\/app.js">/);
});

test('every Academy video ID comes from a Mathwise lesson', () => {
  const legacyFiles = ['js/shared.js', 'courses/shared.js', 'courses/algebra-1.js', 'courses/geometry.js',
    'courses/algebra-2.js', 'courses/precalculus.js'];
  const legacy = vm.runInNewContext(legacyFiles.map(read).join('\n') + '\nCOURSES');
  const permitted = new Set(Object.values(legacy).flatMap(course => course.units.flatMap(unit =>
    unit.L.filter(lesson => lesson.v).map(lesson => new URL(lesson.v).searchParams.get('v')))));

  const context = vm.createContext({window: {}});
  for (const id of ids) vm.runInContext(read('academy/courses/' + id + '.js'), context);
  const courses = Object.values(context.window.axisCourses);
  for (const course of courses) {
    const lessons = course.units.flatMap(unit => unit.lessons);
    assert(lessons.some(lesson => lesson.mathWise), course.title);
    for (const lesson of lessons) {
      assert.equal(lesson.videoUrl, undefined);
      if (lesson.mathWise) {
        assert.match(lesson.mathWise.id, /^[\w-]{11}$/);
        assert(permitted.has(lesson.mathWise.id), lesson.title);
      }
    }
  }
});
