/**
 * What the website says before staff change anything. Stored in the database the first time the API starts;
 * after that only the database counts. Facts and their sources: frontend/docs/content.md.
 * `file` names a picture in initial-images/.
 */
const file = (name: string) => ({ file: name });
const ELIGIBILITY = '10+2 (NEB) or an equivalent qualification. Ask the college about required subjects and grades.';

export const INITIAL: Record<string, Record<string, unknown>> = {
  college: {
    name: 'Janakpur Community College', shortName: 'JCC', logo: file('logo.png'),
    description: 'Bachelor’s courses in information technology, agriculture and social work.',
    searchDescription: 'Compare bachelor’s courses, read college notices and ask about admission at Janakpur Community College.',
    address: 'Janakpur, Dhanusha, Nepal', directionsUrl: '', phone: '', email: '', officeHours: '',
    facebook: 'https://www.facebook.com/janakpurcollege',
    footerNote: 'Photos outside the gallery and notices are illustrations, not our campus.',
  },
  home: {
    heroTag: 'Welcome to JCC', heroTitle: 'Start your *bachelor’s* degree in Janakpur',
    heroText: 'Study information technology, agriculture or social work at Janakpur Community College.',
    heroImage: file('hero.webp'), coursesButton: 'See courses',
    noticesTitle: 'Notice board', noticesEmpty: 'No notices right now. New notices will appear here.',
    coursesTag: 'Our courses', coursesTitle: 'Three *courses* to choose from', coursesText: 'Open one to see what you study, how long it takes and who can apply.',
    galleryTag: 'Gallery', galleryTitle: 'Campus *photos*',
  },
  about: {
    tag: 'About us', title: 'A college in Janakpur for your *bachelor’s* degree',
    text: 'Janakpur Community College teaches information technology, agriculture and social work in Janakpur, Dhanusha, Nepal.',
    points: [
      { icon: 'book', title: 'Practical courses', text: 'Project work in IT, field and lab work in agriculture, and fieldwork in social work.' },
      { icon: 'people', title: 'Open to ask', text: 'Not sure which course fits? Send a question before you decide.' },
    ],
    note: 'You can join after 10+2 (NEB) or an equivalent qualification. Subjects and grades differ by course.', button: 'About the college',
    photoTall: file('students.webp'), photoRound: file('group.webp'), photoWide: file('classroom.webp'), badge: 'Founded in 2022',
  },
  facts: {
    items: [
      { icon: 'book', value: '3', label: 'Bachelor’s courses' },
      { icon: 'clock', value: '4 years', label: 'IT and Agriculture' },
      { icon: 'cap', value: '10+2', label: 'Needed to join' },
      { icon: 'calendar', value: '2022', label: 'Year founded' },
    ],
    image: file('library.webp'),
  },
  courses: {
    items: [
      {
        slug: 'information-technology', name: 'Bachelor of Information Technology', about: 'Software, networks and computer systems, with project work.',
        duration: '4 years', entry: 'After 10+2', eligibility: ELIGIBILITY, schedule: '', level: 'Bachelor’s', icon: 'code', image: file('information-technology.webp'),
      },
      {
        slug: 'agriculture', name: 'B.Sc. Agriculture', about: 'Crops, soil and farm management, with field and lab work.',
        duration: '4 years', entry: 'After 10+2', eligibility: ELIGIBILITY, schedule: '', level: 'Bachelor’s', icon: 'sprout', image: file('agriculture.webp'),
      },
      {
        slug: 'social-work', name: 'Bachelor of Social Work', about: 'Community development and social support, with fieldwork.',
        duration: '', entry: 'After 10+2', eligibility: ELIGIBILITY, schedule: '', level: 'Bachelor’s', icon: 'people', image: file('social-work.webp'),
      },
    ],
    askButton: 'Ask about this course', unknown: 'Ask the college', sharedTitle: 'The same for *every course*',
  },
  admission: {
    button: 'Ask about admission', stepsTag: 'Admission', stepsTitle: 'Ask first, then *decide*', stepsText: 'Three steps, with no account and no payment.', formTitle: 'How it *works*',
    steps: [
      { icon: 'book', title: 'Choose a course', text: 'Compare what each one covers. You can also stay undecided.' },
      { icon: 'send', title: 'Send your question', text: 'Ask about eligibility, documents, fees or dates.' },
      { icon: 'phone', title: 'Hear from the college', text: 'Staff use your details only to contact you about admission.' },
    ],
    formNote: 'This form is a request for follow-up. It does not enroll you or hold a place.', stepsImage: file('lecture.webp'),
    panelTitle: 'Questions about joining?', panelText: 'Send your question with a phone number and the college can contact you.', panelImage: file('library.webp'),
  },
  faq: {
    items: [
      ['Which courses can I study?', 'Information technology, agriculture and social work, all at bachelor’s level.', 'Compare the courses', '/courses'],
      ['What do I need to apply?', 'A 10+2 (NEB) or equivalent qualification. Required subjects and grades differ by course, so ask before you apply.', 'Ask the college', '/admissions'],
      ['When does admission open?', 'Dates are announced as notices.', 'See admission notices', '/notices?category=admission'],
      ['Which documents should I prepare?', 'Ask the college for the current list. Please do not send documents or ID numbers through this website.', '', ''],
      ['Does sending an inquiry enroll me?', 'No. It asks the college to contact you. It does not enroll you or hold a place.', '', ''],
      ['Are there scholarships, and what are the fees?', 'Ask the college for current details. You can include the question in your admission inquiry.', 'Send an inquiry', '/admissions'],
      ['Where are exam and event notices posted?', 'On the notices page, where you can search and filter by category.', 'Open notices', '/notices'],
    ].map(([question, answer, linkText, linkUrl]) => ({ question, answer, linkText, linkUrl })),
    tag: 'FAQ', title: 'Common *questions*', text: 'Short answers about courses, admission and notices.',
    panelTitle: 'Your question is not here?', panelText: 'Send it to the college with your phone number.',
  },
  contact: { tag: 'Get in touch', title: 'Ask about *admission*', image: file('students.webp') },
  pages: {
    banner: file('library.webp'), signInImage: file('lecture.webp'), signInText: 'Notices, photos and admission inquiries in one place.',
    items: [
      ['courses', 'Courses', 'Courses', 'See what each course covers, how long it takes and who can apply.', 'Compare the bachelor’s courses at Janakpur Community College by duration and eligibility.'],
      ['notices', 'Notices', 'Notices', 'Admission, exam, event and general notices from the college.', 'Search general, admission, exam and event notices from Janakpur Community College.'],
      ['gallery', 'Gallery', 'Gallery', 'Photos from the college.', 'Photos from Janakpur Community College.'],
      ['about', 'About', 'About the college', '', 'What Janakpur Community College teaches and how to reach it.'],
      ['faq', 'FAQ', 'Questions and answers', '', 'Short answers about courses, admission inquiries and notices.'],
      ['contact', 'Contact', 'Contact the college', '', 'How to reach Janakpur Community College.'],
      ['admissions', 'Admission', 'Ask about admission', 'Leave your details and the college can follow up with you.', 'Send a question about admission to Janakpur Community College and ask to be contacted.'],
    ].map(([slug, menu, title, text, description]) => ({ slug, menu, title, text, description })),
  },
};
