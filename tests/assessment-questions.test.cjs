const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const scripts = [
  'js/shared.js', 'courses/shared.js', 'courses/algebra-1.js',
  'courses/geometry.js', 'courses/algebra-2.js', 'courses/precalculus.js',
  'js/assessments.js',
].map(file => readFileSync(join(__dirname, '..', file), 'utf8')).join('\n');

function setup() {
  const context = vm.createContext({});
  vm.runInContext(`
    let seed = 12453;
    Math.random = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  `, context);
  vm.runInContext(scripts, context);
  return source => vm.runInContext(source, context);
}

function assertPaper(questions, count) {
  assert.equal(questions.length, count);
  assert.equal(new Set(questions.map(q => q.q)).size, count, 'Repeated prompt');
}

function labelSources(run) {
  run(`
    for (const [key, course] of Object.entries(COURSES)) {
      course.units.forEach((unit, unitIndex) => {
        unit.L.forEach(lesson => lesson.g.forEach(id => {
          const generate = G[id];
          G[id] = () => ({...generate(), from: key + '.' + unitIndex});
        }));
      });
    }
  `);
}

test('all four courses generate full practice tests and unit exams', () => {
  const run = setup();
  const courses = run('COURSES');
  for (const [key, course] of Object.entries(courses)) {
    course.units.forEach((unit, i) => {
      for (const count of [12, 15]) {
        for (let attempt = 0; attempt < 100; attempt++) {
          const paper = run(`unitQuestions(COURSES['${key}'].units[${i}], ${count})`);
          assertPaper(paper, count);
        }
      }
    });
  }
});

test('every final has 40 distinct prompts and balanced coverage across units', () => {
  const run = setup();
  labelSources(run);
  for (const [key, {units}] of Object.entries(run('COURSES'))) {
    for (let attempt = 0; attempt < 100; attempt++) {
      const paper = run(`finalQuestions('${key}')`);
      assertPaper(paper, 40);
      for (const [i] of units.entries()) {
        const total = paper.filter(q => q.from === key + '.' + i).length;
        assert(total >= Math.floor(40/units.length) && total <= Math.ceil(40/units.length));
      }
    }
  }
});

test('unit sampling gives each lesson a turn before drawing another variant', () => {
  const run = setup();
  const paper = run(`
    let draws = 0;
    G.wide = () => ({q: 'Variant ' + draws++});
    G.smallA = () => ({q: 'Fixed A'});
    G.smallB = () => ({q: 'Fixed B'});
    unitQuestions({L: [{g:['wide']}, {g:['smallA']}, {g:['smallB']}]}, 3);
  `);
  assertPaper(paper, 3);
  assert(paper.some(q => q.q === 'Fixed A'));
  assert(paper.some(q => q.q === 'Fixed B'));
});

test('fixed generators terminate and never insert repeat prompts', () => {
  const run = setup();
  const paper = run(`
    G.fixedA = () => ({q: 'Same question', a: 3});
    G.fixedB = () => ({q: 'Same question', a: 3});
    mk(['fixedA', 'fixedB'], 5);
  `);
  assertPaper(paper, 1);
});

test('new trig generators produce answers consistent with the unit circle', () => {
  const run = setup();
  for (let i = 0; i < 300; i++) {
    const identity = run('G.pre_identity_signs()');
    const [, quadrant, numerator, divisor] = identity.q.match(/quadrant (I|II|III|IV), sin θ = (-?\d+)\/(\d+)/);
    const theta = Math.asin(Number(numerator)/Number(divisor));
    const angle = ['II','III'].includes(quadrant) ? Math.PI-theta : theta;
    assert(Math.abs(Math.cos(angle)-identity.a) < 1e-9);

    const doubleAngle = run('G.pre_double_angle_cosine()');
    const [, sine, base] = doubleAngle.q.match(/sin θ = (\d+)\/(\d+)/);
    assert(Math.abs(Math.cos(2*Math.asin(Number(sine)/Number(base)))-doubleAngle.a) < 1e-9);

    const interval = run('G.pre_sine_interval()');
    const [, which, value] = interval.q.match(/Find the (largest|smallest).*sin θ = ([-\d/]+)/);
    const [top, bottom = '1'] = value.split('/');
    const target = Number(top)/Number(bottom);
    const solutions = Array.from({length:360}, (_, angle)=>angle)
      .filter(angle=>Math.abs(Math.sin(angle*Math.PI/180)-target) < 1e-10);
    assert.equal(interval.a, which === 'largest' ? solutions.at(-1) : solutions[0]);
  }
});
