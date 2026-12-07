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

const video = { mathWise: { id: 'nEkpsicPDGg', title: 'Rational and irrational numbers' } };

function loadVideoView(protocol, main, createElement) {
  const context = {
    // Take the legacy redirect path to skip rendering the rest of the application.
    location: { protocol, hash: '#/legacy', href: `${protocol}///index.html#/legacy`, replace() {} },
    document: {
      getElementById: () => ({ addEventListener() {} }),
      querySelector: () => ({}),
      createElement,
    },
    window: { addEventListener() {} },
    URL,
    URLSearchParams,
    main,
    ico: () => '',
    esc: value => value,
  };
  vm.runInNewContext(read('academy/js/views.js'), context);
  return context;
}

test('a lesson video loads on demand and closes back to the focused play button', () => {
  let focused;
  let embedsCreated = 0;
  const frame = { replaceChildren(child) { this.child = child; } };
  const cover = {
    parentElement: frame,
    dataset: { youtubeId: video.mathWise.id, clipTitle: video.mathWise.title },
    replaceWith: child => frame.replaceChildren(child),
    focus() { focused = this; },
  };
  frame.replaceChildren(cover);
  const close = { hidden: true };
  const controls = { '[data-youtube-id]': cover, '[data-close-video]': close };
  const views = loadVideoView('https:', { querySelector: selector => controls[selector] }, tag => {
    assert.equal(tag, 'iframe');
    embedsCreated++;
    return { focus() { focused = this; } };
  });

  const html = views.videoBlock(video);
  assert.match(html, /<button type="button"[^>]+data-close-video hidden>Close video<\/button>/);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=nEkpsicPDGg"[^>]*>Open on YouTube<\/a>/);
  assert.doesNotMatch(html, /<iframe|youtube-nocookie\.com/);
  views.mountLessonVideo();
  assert.equal(embedsCreated, 0);

  cover.onclick();
  assert.equal(embedsCreated, 1);
  const iframe = frame.child;
  assert.equal(iframe.src, 'https://www.youtube-nocookie.com/embed/nEkpsicPDGg?autoplay=1');
  assert.equal(iframe.title, 'Rational and irrational numbers video');
  assert.equal(close.hidden, false);
  assert.equal(focused, iframe);

  close.onclick();
  assert.equal(frame.child, cover);
  assert.equal(close.hidden, true);
  assert.equal(focused, cover);

  cover.onclick();
  assert.equal(embedsCreated, 2);
  assert.notEqual(frame.child, iframe);
  assert.equal(close.hidden, false);
});

test('a file URL shows the same Mathwise video as a direct YouTube link', () => {
  const views = loadVideoView('file:', { querySelector: () => null });
  const html = views.videoBlock(video);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=nEkpsicPDGg"[^>]*>.*Watch on YouTube/);
  assert.doesNotMatch(html, /<iframe|<button|youtube-nocookie\.com/);
  views.mountLessonVideo();
});
