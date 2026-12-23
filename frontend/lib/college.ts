/**
 * Facts shown on the public site. Sources and open questions: docs/content.md.
 * null means "not confirmed by the college yet" and hides the item everywhere.
 */
export interface Course {
  slug: string;
  name: string;
  about: string;
  duration: string | null;
  eligibility: string | null;
  schedule: string | null;
  /** Drawing in public/art and the colour behind it. */
  art: 'technology' | 'agriculture' | 'community';
}

export const college = {
  name: 'Janakpur Community College',
  shortName: 'JCC',
  founded: '2022' as string | null,
  facebook: 'https://www.facebook.com/janakpurcollege',
  phone: null as string | null,
  email: null as string | null,
  address: null as string | null,
  directionsUrl: null as string | null,
  officeHours: null as string | null,
};

const ELIGIBILITY = '10+2 (NEB) or an equivalent qualification. Ask the college about required subjects and grades.';

export const courses: Course[] = [
  {
    slug: 'information-technology',
    art: 'technology',
    name: 'Bachelor of Information Technology',
    about: 'Software, networks and computer systems, with project work.',
    duration: '4 years',
    eligibility: ELIGIBILITY,
    schedule: null,
  },
  {
    slug: 'agriculture',
    art: 'agriculture',
    name: 'B.Sc. Agriculture',
    about: 'Crops, soil and farm management, with field and lab work.',
    duration: '4 years',
    eligibility: ELIGIBILITY,
    schedule: null,
  },
  {
    slug: 'social-work',
    art: 'community',
    name: 'Bachelor of Social Work',
    about: 'Community development and social support, with fieldwork.',
    duration: null,
    eligibility: ELIGIBILITY,
    schedule: null,
  },
];
