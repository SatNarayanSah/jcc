import type { PageSlug } from './site';

/**
 * The website as staff see it: pages, and the parts of each from top to bottom.
 * A field is `section.name`. In `pages.items[about].title` the brackets name one page; `[*]` means every page.
 * Every field the API describes must be in at least one part; e2e/content.spec.ts checks that.
 */
export interface WebsitePart { id: string; title: string; fields: string[]; hint?: string; link?: { href: string; label: string } }
export type WebsitePageId = 'home' | PageSlug | 'signin';
export interface WebsitePage { id: WebsitePageId; title: string; path: string; parts: WebsitePart[] }

const top = (slug: PageSlug): WebsitePart => ({
  id: 'top', title: 'Title at the top', fields: ['title', 'text', 'description'].map((name) => `pages.items[${slug}].${name}`),
});
const about: WebsitePart = {
  id: 'about', title: 'About the college', hint: 'Also on the homepage and the About page: a change shows on both.',
  fields: ['tag', 'title', 'text', 'points', 'note', 'button', 'photoTall', 'photoRound', 'photoWide', 'badge'].map((name) => `about.${name}`),
};
const facts: WebsitePart = { id: 'facts', title: 'Green band with short facts', hint: 'On the homepage and the About page.', fields: ['facts.items', 'facts.image'] };
const ask: WebsitePart = { id: 'ask', title: 'Orange box', hint: 'On the homepage and the About page.', fields: ['admission.panelTitle', 'admission.panelText', 'admission.panelImage'] };
const courses: WebsitePart = {
  id: 'courses', title: 'Heading above the courses', hint: 'To change a course itself, click its card in the preview.',
  fields: ['home.coursesTag', 'home.coursesTitle', 'home.coursesText'],
};

export const PAGES: WebsitePage[] = [
  {
    id: 'home', title: 'Homepage', path: '/', parts: [
      { id: 'hero', title: 'Large photo and welcome words', fields: ['heroTag', 'heroTitle', 'heroText', 'heroImage', 'coursesButton'].map((name) => `home.${name}`) },
      { id: 'notices', title: 'Notice board', fields: ['home.noticesTitle', 'home.noticesEmpty'], hint: 'Shows the newest notices by itself.', link: { href: '/admin/notices', label: 'Add or change notices' } },
      about, facts, courses,
      { id: 'steps', title: 'Admission steps', hint: 'The steps are also on the Admission page.', fields: ['stepsTag', 'stepsTitle', 'stepsText', 'steps', 'stepsImage'].map((name) => `admission.${name}`) },
      { id: 'photos', title: 'Heading above the gallery photos', fields: ['home.galleryTag', 'home.galleryTitle'], hint: 'This part appears once the gallery has photos.', link: { href: '/admin/gallery', label: 'Add or change photos' } },
      ask,
    ],
  },
  {
    id: 'courses', title: 'Courses', path: '/courses', parts: [
      { id: 'list', title: 'Courses', hint: 'Each course is one tab on the page. The first one opens first.', fields: ['courses.items', 'courses.askButton', 'courses.unknown'] },
      top('courses'),
    ],
  },
  {
    id: 'admissions', title: 'Admission', path: '/admissions', parts: [
      top('admissions'),
      { id: 'steps', title: 'Steps beside the form', hint: 'The steps are also on the homepage.', fields: ['admission.formTitle', 'admission.steps', 'admission.formNote'] },
    ],
  },
  { id: 'notices', title: 'Notices', path: '/notices', parts: [top('notices'), { id: 'list', title: 'The notices', fields: [], hint: 'Notices have their own page in the menu.', link: { href: '/admin/notices', label: 'Add or change notices' } }] },
  { id: 'gallery', title: 'Gallery', path: '/gallery', parts: [top('gallery'), { id: 'list', title: 'The photos', fields: [], hint: 'Photos have their own page in the menu.', link: { href: '/admin/gallery', label: 'Add or change photos' } }] },
  { id: 'about', title: 'About', path: '/about', parts: [top('about'), about, facts, courses, ask] },
  {
    id: 'faq', title: 'FAQ', path: '/faq', parts: [
      top('faq'),
      { id: 'questions', title: 'Questions and answers', fields: ['faq.items'] },
      { id: 'side', title: 'Words beside the questions', fields: ['faq.tag', 'faq.title', 'faq.text'] },
      { id: 'ask', title: 'Orange box', fields: ['faq.panelTitle', 'faq.panelText'] },
    ],
  },
  {
    id: 'contact', title: 'Contact', path: '/contact', parts: [
      top('contact'),
      { id: 'ways', title: 'Phone, email, address and hours', hint: 'Also at the top and bottom of every page. Anything left empty is not shown.', fields: ['address', 'directionsUrl', 'phone', 'email', 'officeHours', 'facebook'].map((name) => `college.${name}`) },
      { id: 'form', title: 'Heading and photo of the form', fields: ['contact.tag', 'contact.title', 'contact.image'] },
    ],
  },
  { id: 'signin', title: 'Staff sign-in', path: '/admin/login', parts: [{ id: 'signin', title: 'Photo and words', fields: ['pages.signInImage', 'pages.signInText'] }] },
];

/** Offered under every page, because they are on all of them. */
export const EVERYWHERE: WebsitePart[] = [
  { id: 'header', title: 'College name and logo', fields: ['college.name', 'college.logo', 'college.searchDescription'] },
  { id: 'menu', title: 'Menu and main button', fields: ['pages.items[*].menu', 'admission.button'] },
  { id: 'banner', title: 'Photo behind page titles', hint: 'On every page except the homepage.', fields: ['pages.banner'] },
  { id: 'footer', title: 'Bottom of the page', fields: ['college.description', 'college.footerNote'] },
];
