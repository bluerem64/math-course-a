# Axis Academy · Mathwise video library

The GitHub Pages entry point, `index.html`, uses the Axis Academy design and curriculum. The optional lesson videos are YouTube selections from the original Mathwise course files. Notes, worked examples, activities, and tests work without video playback.

| To change | Open |
| --- | --- |
| Academy course content and Mathwise video selections | `academy/courses/` |
| Academy layouts and navigation | `academy/js/base.js` and `academy/js/views.js` |
| Quiz and exam behavior | `academy/js/assess.js` |
| Interactive activities and math labs | `academy/js/activities.js` and `academy/js/labs.js` |
| Academy styles | `academy/css/` |
| Standalone HTML download | `academy/js/download.js` |

Serve this directory with a static HTTP server to test the GitHub Pages entry point. The Academy's Download HTML screen packages the local assets for offline study. Video links need an internet connection.

## Original Mathwise site

`mathwise.html` preserves the original study interface and its own saved progress. Old Mathwise lesson links redirect there because the two curricula use different lesson numbers. Axis Academy stores its progress separately.

### Original Mathwise files

| To change | Open |
| --- | --- |
| Algebra 1 lessons, practice questions, and videos | `courses/algebra-1.js` |
| Geometry lessons, practice questions, and videos | `courses/geometry.js` |
| Algebra 2 lessons, practice questions, and videos | `courses/algebra-2.js` |
| Precalculus lessons, practice questions, and videos | `courses/precalculus.js` |
| Page layouts and lesson search | `js/views.js` |
| Quiz scoring, timed exams, and results | `js/assessments.js` |
| Certificate display, printing, and downloads | `js/certificates.js` |
| Interactive labs and lesson activities | `js/math-labs.js` and `js/activities.js` |
| Navigation, saved progress, and site controls | `js/app.js` and `js/shared.js` |
| Site styling and lab styling | `css/site.css` and `css/math-labs.css` |
| Header, footer, and the script load order | `index.html` |


