# Migration from the previous website

The old frontend and Express backend remain in git history at `ebbc34e`. The old code was inspected for this record, and its production build was run to take the "before" screenshots.

## Routes

| Address | Before | Now |
| --- | --- | --- |
| `/` | Hero, features, about, statistics, courses, video banner, teachers, events, testimonials, call to action | Photo banner, notice board, about, facts, course cards, admission steps, photos |
| `/about` | Story, values, timeline, statistics, leaders | Confirmed facts and courses |
| `/courses` | Cards, outcomes, features, steps | Photo cards with shared answers under them; expandable list on phones |
| `/admissions` | Simulated application form | Real inquiry form saved to the database |
| `/faq` | Searchable accordion | Native expandable questions, answers limited to what is known |
| `/contact` | Simulated contact form | Contact cards and the same inquiry form as `/admissions` |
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

Dropped: Radix UI, Framer Motion, GSAP, Lenis, Three.js, Lucide, Recharts, form and toast libraries, Google Fonts and Vercel Analytics. Runtime dependencies are now Next.js, React and two self-hosted fonts (Roboto and Yantramanav, open licence).

The Express backend covered a full college management system with several roles. Only what this website needs was rebuilt, with one ADMIN role.

## Visual design

The look follows the "Eduka" education theme, at the owner's request: a green and orange top bar, orange buttons, green sections, photo banners, and cards with three round corners and one square corner. It was rebuilt in this project's own components; no theme code, images or text are used. Spacing is tighter than in the theme. Colours, buttons and surfaces are defined in `app/globals.css`.

The only colours are those in the logo: green `#004E24`, orange `#DE600C` and white, plus the green mixed with white for lines, quiet text and pale backgrounds. White on this orange passes the contrast rule only at 19px bold or larger, so buttons use that size, and orange is never used for text on green.

Differences from the theme, on purpose: the four cards over the banner are the live notice board; and the student counts, prices, ratings, teachers and testimonials are left out because the college has not supplied any.

The first photos, stored from `backend/initial-images`, are free-licence pictures from Unsplash and do not show the college. The footer says so; change that note once real photos replace them. Nothing moves on its own; menus and the photo viewer animate when opened, and not when the visitor asks for reduced motion.

## Page length at the same window size

| Page | Before, 390px | After, 390px | Before, 1366px | After, 1366px |
| --- | --- | --- | --- | --- |
| `/` | 6758px | 4096px | 3924px | 3314px |
| `/courses` | 5594px | 1935px | 2814px | 1834px |
| `/admissions` | 4954px | 2661px | 2939px | 1751px |

The homepage figure includes five demo notices and five demo photos.
