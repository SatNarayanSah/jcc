/**
 * Everything staff can change on the website, described once.
 * The API checks what is saved against this, and the staff area builds its forms from it.
 */
export const ICONS = [
  'book', 'cap', 'calendar', 'clock', 'code', 'mail', 'people', 'phone', 'place', 'question', 'send', 'sprout',
] as const;

export type FieldKind =
  | 'line' | 'text' | 'title' | 'email' | 'phone' | 'url' | 'link' | 'icon' | 'image' | 'list'
  /** Identifies a list item in addresses. Made from its name, kept when the name changes, never shown. */
  | 'key';

export interface ContentField {
  name: string;
  label: string;
  kind: FieldKind;
  hint?: string;
  /** Starts a new group of fields in the form. */
  group?: string;
  max?: number;
  required?: boolean;
  /** Lists only. */
  fields?: ContentField[];
  itemName?: string;
  maxItems?: number;
  /** Items can be edited but not added, removed or moved. */
  fixed?: boolean;
}
export interface ContentSection { key: string; title: string; description: string; path: string; fields: ContentField[] }

type Extra = Partial<ContentField>;
const line = (name: string, label: string, extra: Extra = {}): ContentField => ({ name, label, kind: 'line', max: 120, required: true, ...extra });
const text = (name: string, label: string, extra: Extra = {}): ContentField => ({ name, label, kind: 'text', max: 500, required: true, ...extra });
const title = (name: string, label: string, extra: Extra = {}): ContentField => ({
  name, label, kind: 'title', max: 120, required: true, hint: 'Put *stars* around a word to highlight it.', ...extra,
});
const image = (name: string, label: string, extra: Extra = {}): ContentField => ({ name, label, kind: 'image', ...extra });
const icon: ContentField = { name: 'icon', label: 'Icon', kind: 'icon', required: true };
const key: ContentField = { name: 'slug', label: 'Address', kind: 'key' };

export const SECTIONS: ContentSection[] = [
  {
    key: 'college', title: 'College details', path: '/contact',
    description: 'Name, logo, phone, email, address and Facebook. Used in the header, the footer and on the contact page.',
    fields: [
      line('name', 'College name', { group: 'Name and logo', max: 100 }),
      image('logo', 'Logo', { hint: 'PNG or WebP with a clear background works best. Also used as the browser tab icon.' }),
      text('description', 'Short description', { max: 200 }),
      text('searchDescription', 'Description in Google results', { max: 200, hint: 'Not on the page itself. Google shows it under the college name.' }),
      line('address', 'Address', { group: 'Contact details', max: 200 }),
      { name: 'directionsUrl', label: 'Map link', kind: 'url', max: 500, hint: 'For example a Google Maps link.' },
      { name: 'phone', label: 'Phone', kind: 'phone', max: 40, hint: 'Anything left empty here is not shown on the website.' },
      { name: 'email', label: 'Email', kind: 'email', max: 254 },
      line('officeHours', 'Office hours', { required: false }),
      { name: 'facebook', label: 'Facebook page', kind: 'url', max: 300 },
      text('footerNote', 'Small note at the bottom', { required: false, max: 200 }),
    ],
  },
  {
    key: 'home', title: 'Homepage', path: '/', description: 'The large photo and words at the top, and the headings further down.',
    fields: [
      line('heroTag', 'Small line above the heading', { group: 'Top of the page', max: 60 }),
      title('heroTitle', 'Heading', { max: 80 }),
      text('heroText', 'Text', { max: 250 }),
      image('heroImage', 'Large photo', { hint: 'A wide photo with the subject right of the middle works best.' }),
      line('coursesButton', 'Second button', { max: 40 }),
      line('noticesTitle', 'Notice board heading', { group: 'Notice board', max: 40 }),
      line('noticesEmpty', 'Text when there are no notices', { max: 150 }),
      line('coursesTag', 'Small line above the heading', { group: 'Courses', max: 60 }),
      title('coursesTitle', 'Heading'),
      text('coursesText', 'Text', { required: false, max: 250 }),
      line('galleryTag', 'Small line above the heading', { group: 'Photos from the gallery', max: 60 }),
      title('galleryTitle', 'Heading'),
    ],
  },
  {
    key: 'about', title: 'About the college', path: '/about', description: 'Shown on the homepage and on the About page.',
    fields: [
      line('tag', 'Small line above the heading', { group: 'Words', max: 60 }),
      title('title', 'Heading'),
      text('text', 'Text'),
      { name: 'points', label: 'Points', kind: 'list', itemName: 'Point', maxItems: 4, fields: [line('title', 'Title', { max: 60 }), icon, text('text', 'Text', { max: 250 })] },
      text('note', 'Note in the green box', { required: false, max: 250 }),
      line('button', 'Button on the homepage', { max: 40 }),
      image('photoTall', 'Tall photo', { group: 'Photos' }),
      image('photoRound', 'Round photo'),
      image('photoWide', 'Wide photo'),
      line('badge', 'Words in the orange box', { required: false, max: 40 }),
    ],
  },
  {
    key: 'facts', title: 'Facts band', path: '/about', description: 'The green band with short facts, such as the year the college was founded.',
    fields: [
      { name: 'items', label: 'Facts', kind: 'list', itemName: 'Fact', maxItems: 4, fields: [line('value', 'Fact', { max: 20, hint: 'Short, for example 2022.' }), line('label', 'What it means', { max: 40 }), icon] },
      image('image', 'Background photo'),
    ],
  },
  {
    key: 'courses', title: 'Courses', path: '/courses', description: 'Add, remove, reorder and change courses and their photos.',
    fields: [
      {
        name: 'items', label: 'Courses', kind: 'list', itemName: 'Course', maxItems: 12, fields: [
          key,
          line('name', 'Course name', { max: 100 }),
          text('about', 'Short description', { max: 300, hint: 'One or two sentences. Also on the course card on the homepage.' }),
          text('overview', 'Full description', { required: false, max: 3000, hint: 'Leave an empty line between paragraphs.' }),
          line('duration', 'Duration', { required: false, max: 40, hint: 'If empty, the site says to ask the college.' }),
          line('entry', 'Who can join, in short', { max: 40 }),
          text('eligibility', 'Eligibility', { required: false, max: 400 }),
          text('schedule', 'Schedule', { required: false, max: 300 }),
          line('affiliation', 'University', { required: false, max: 120, hint: 'This and the fields below are left out of the page while empty.' }),
          line('seats', 'Seats', { required: false, max: 40 }),
          text('fees', 'Fees', { required: false, max: 600 }),
          text('subjects', 'Subjects', { required: false, max: 3000, hint: 'One on each line.' }),
          text('careers', 'Work after the course', { required: false, max: 1500, hint: 'One on each line.' }),
          line('level', 'Label on the photo', { max: 24 }),
          icon,
          image('image', 'Photo'),
        ],
      },
      line('askButton', 'Button on each course', { group: 'Other words', max: 40 }),
      line('unknown', 'Text when something is not known', { max: 60 }),
    ],
  },
  {
    key: 'admission', title: 'Admission', path: '/admissions', description: 'The main button, the steps, and the orange box that invites questions.',
    fields: [
      line('button', 'Main button, used on every page', { group: 'Main button', max: 40 }),
      line('stepsTag', 'Small line above the heading', { group: 'Steps', max: 60 }),
      title('stepsTitle', 'Heading on the homepage'),
      text('stepsText', 'Text', { required: false, max: 250 }),
      title('formTitle', 'Heading beside the form'),
      { name: 'steps', label: 'Steps', kind: 'list', itemName: 'Step', maxItems: 6, fields: [line('title', 'Title', { max: 60 }), icon, text('text', 'Text', { max: 250 })] },
      text('formNote', 'Note under the steps', { max: 300 }),
      image('stepsImage', 'Photo beside the steps'),
      line('panelTitle', 'Heading', { group: 'Orange box', max: 80 }),
      text('panelText', 'Text', { max: 250 }),
      image('panelImage', 'Photo behind it'),
    ],
  },
  {
    key: 'faq', title: 'Questions and answers', path: '/faq', description: 'Add, remove, reorder and change the questions.',
    fields: [
      {
        name: 'items', label: 'Questions', kind: 'list', itemName: 'Question', maxItems: 40, fields: [
          line('question', 'Question', { max: 150 }),
          text('answer', 'Answer', { max: 1000 }),
          line('linkText', 'Link after the answer', { required: false, max: 60 }),
          { name: 'linkUrl', label: 'Link address', kind: 'link', max: 300, hint: 'A page here, such as /courses, or a full address.' },
        ],
      },
      line('tag', 'Small line above the heading', { group: 'Beside the questions', max: 60 }),
      title('title', 'Heading'),
      text('text', 'Text', { required: false, max: 250 }),
      line('panelTitle', 'Heading in the orange box', { max: 80 }),
      text('panelText', 'Text in the orange box', { max: 250 }),
    ],
  },
  {
    key: 'contact', title: 'Contact page', path: '/contact', description: 'The form and its photo. Phone, email and address are under College details.',
    fields: [
      line('tag', 'Small line above the heading', { max: 60 }),
      title('title', 'Heading'),
      image('image', 'Photo beside the form'),
    ],
  },
  {
    key: 'pages', title: 'Page titles and banner', path: '/courses', description: 'Menu names, page titles, the photo at the top of pages, and the sign-in page.',
    fields: [
      image('banner', 'Photo at the top of pages', { group: 'Photos' }),
      image('signInImage', 'Photo on the staff sign-in page'),
      text('signInText', 'Text on the staff sign-in page', { max: 200 }),
      {
        name: 'items', label: 'Pages', kind: 'list', itemName: 'Page', maxItems: 20, fixed: true, group: 'Titles', fields: [
          key,
          line('menu', 'Name in the menu', { max: 24 }),
          line('title', 'Page title', { max: 80 }),
          text('text', 'Text under the title', { required: false, max: 250 }),
          text('description', 'Description in Google results', { max: 200, hint: 'Not on the page itself.' }),
        ],
      },
    ],
  },
];
