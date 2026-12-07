# I made this for a school project. This is all open source, feel free to use this.

## Where to edit Mathwise

| To change | Open |
| --- | --- |
| Algebra 1 lessons, practice questions, and videos | `courses/algebra-1.js` |
| Geometry lessons, practice questions, and videos | `courses/geometry.js` |
| Algebra 2 lessons, practice questions, and videos | `courses/algebra-2.js` |
| Precalculus lessons, practice questions, and videos | `courses/precalculus.js` |
| Page layouts, lesson search, and links to walkthroughs | `js/views.js` |
| Quiz scoring, timed exams, and results | `js/assessments.js` |
| Certificate display, printing, and downloads | `js/certificates.js` |
| Interactive labs and lesson activities | `js/math-labs.js` and `js/activities.js` |
| Navigation, saved progress, and site controls | `js/app.js` and `js/shared.js` |
| Site styling and lab styling | `css/site.css` and `css/math-labs.css` |
| Header, footer, and the script load order | `index.html` |

For a focused AI edit, give the assistant the affected path and the lesson or feature name. For example, “In `courses/precalculus.js`, check the worked example in Radian measure and arc length.”

The site runs on GitHub Pages as static files. To preview locally, run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000`.
