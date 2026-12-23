# Migration from the previous website

The old frontend and Express backend remain in git history at `ebbc34e`. The old code was inspected for this record, and its production build was run to take the "before" screenshots.

## Routes

| Address | Before | Now |
| --- | --- | --- |
| `/` | Hero, features, about, statistics, courses, video banner, teachers, events, testimonials, call to action | Short introduction beside the notice board, course list, photos |
| `/about` | Story, values, timeline, statistics, leaders | Confirmed facts and courses |
| `/courses` | Cards, outcomes, features, steps | Comparison table; expandable list on phones |
| `/admissions` | Simulated application form | Real inquiry form saved to the database |
| `/faq` | Searchable accordion | Native expandable questions, answers limited to what is known |
| `/contact` | Simulated contact form | Direct contact links and a link to the inquiry form |
| `/notices`, `/notices/[slug]`, `/gallery` | Did not exist | New |
| `/admin` | Did not exist in the frontend | New |

All six original addresses still work.

## Broken or misleading behaviour removed

- Both forms waited 700 ms, showed success and discarded everything typed.
- The newsletter form had no action. The three social icons linked to `#`. The video play button did nothing.
- "Apply Now" and "Apply Today" led to an inquiry form. They now read "Ask about admission".
- The homepage scrolled sideways by 4px on a 390px phone.
- Build errors were hidden by `ignoreBuildErrors`.

## Components

Rendered before: `navigation`, `footer`, `cta-section`, and the page files. The homepage had its own hero in `app/page.tsx`. Never rendered: `hero-section`, `card-premium`, `feature-card`, `news-card`, `program-card`, `section-header`, `stat-card`, `statistics-counter`, `team-card`, `testimonial-card`, `theme-provider`, `timeline-item`.

Kept: the logo (cleaned up from `logo.jpeg`; `logo-t.png` has a glowing dark background and does not work on white), forest green `#15372A`, burnt orange `#C45A1A`, the paper background, routes, and usable course facts. Orange text uses the darker `#9A4310` because the original falls short of the 4.5:1 contrast rule.

Dropped: Radix UI, Framer Motion, GSAP, Lenis, Three.js, Lucide, Recharts, form and toast libraries, Google Fonts and Vercel Analytics. Runtime dependencies are now Next.js, React and one self-hosted font (Anek, open licence).

The Express backend covered a full college management system with several roles. Only what this website needs was rebuilt, with one ADMIN role.

## Visual design

Colours, buttons and the painted border are defined in `app/globals.css`. The drawings are original, made for this site by `scripts/make-art.mjs` and inspired by Mithila painting, the art tradition of the Janakpur region. Each course has its own drawing and colour (`components/course-art.tsx`). Only the homepage picture moves by itself, once, and not when the visitor asks for reduced motion.

## Page length at the same window size

| Page | Before, 390px | After, 390px | Before, 1366px | After, 1366px |
| --- | --- | --- | --- | --- |
| `/` | 6758px | 3581px | 3924px | 2888px |
| `/courses` | 5594px | 1420px | 2814px | 1408px |
| `/admissions` | 4954px | 2146px | 2939px | 1325px |

The homepage figure includes five demo notices and five demo photos.
