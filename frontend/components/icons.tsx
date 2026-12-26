import type { ReactNode } from 'react';
import type { IconName } from '@/lib/types';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor"
    strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const MenuIcon = () => <Icon><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
export const CloseIcon = () => <Icon><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const ChevronDown = () => <Icon><path d="M6 9l6 6 6-6" /></Icon>;
export const ArrowLeft = () => <Icon><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>;
export const ArrowRight = () => <Icon><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const PinIcon = () => <Icon><path d="M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6zM12 15v5" /></Icon>;
export const SearchIcon = () => <Icon><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></Icon>;
export const HomeIcon = () => <Icon><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;
export const NoticeIcon = () => <Icon><path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3" /></Icon>;
export const PencilIcon = () => <Icon><path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4" /></Icon>;
export const PhotoIcon = () => <Icon><path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4" /><circle cx="15.5" cy="8.5" r="1" /></Icon>;
export const InboxIcon = () => <Icon><path d="M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5" /></Icon>;
export const ExternalIcon = () => <Icon><path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9" /></Icon>;
export const SignOutIcon = () => <Icon><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" /></Icon>;
export const CheckIcon = () => <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>;
export const FacebookIcon = () => <Icon><path fill="currentColor" stroke="none" d="M13.6 22v-8.600h2.900l.5-3.500h-3.400V7.700c0-1 .5-1.900 2-1.900H17V2.800S15.700 2.500 14.400 2.500c-2.800 0-4.500 1.700-4.500 4.700v2.700H6.700v3.500h3.200V22z" /></Icon>;
export const EyeIcon = () => <Icon><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const EyeOffIcon = () => <Icon><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /><path d="M4 20L20 4" /></Icon>;
export const PdfIcon = () => <Icon><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4" /></Icon>;
export const DownloadIcon = () => <Icon><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></Icon>;
export const CodeIcon = () => <Icon><path d="M3 5h18v12H3zM9 21h6M12 17v4M10 9l-2 2 2 2M14 9l2 2-2 2" /></Icon>;
export const SproutIcon = () => <Icon><path d="M12 21v-9M12 14c0-4-2.5-6-8-6 0 4.5 2.5 6 8 6zM12 11c0-4 2.5-6.500 8-6.500 0 5-2.500 6.500-8 6.500zM7 21h10" /></Icon>;
export const PeopleIcon = () => <Icon><circle cx="9" cy="8" r="3.5" /><path d="M2.500 20c0-3.800 2.700-6 6.500-6s6.500 2.200 6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.700 3.500 5.500" /></Icon>;
export const BookIcon = () => <Icon><circle cx="12" cy="4.500" r="2.200" /><path d="M12 20V11C9.500 9.200 6.500 8.700 3 9v9c3.500-.3 6.500.2 9 2zM12 20V11c2.500-1.800 5.500-2.300 9-2v9c-3.500-.3-6.500.2-9 2z" /></Icon>;
export const CapIcon = () => <Icon><path d="M2 9.500L12 5l10 4.500L12 14zM6 11.500V16c1.500 1.500 3.500 2.200 6 2.200s4.500-.7 6-2.200v-4.500M22 9.500V15" /></Icon>;
export const CalendarIcon = () => <Icon><path d="M4 6h16v14H4zM4 10.500h16M8 3.500V8M16 3.500V8" /></Icon>;
export const ClockIcon = () => <Icon><circle cx="12" cy="12" r="8.500" /><path d="M12 7v5l3.500 2" /></Icon>;
export const PlaceIcon = () => <Icon><path d="M12 21c4.500-4.700 7-8.300 7-11.500a7 7 0 0 0-14 0C5 12.700 7.500 16.300 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></Icon>;
export const PhoneIcon = () => <Icon><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1.500 1.500 0 0 1-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5.500A1.500 1.500 0 0 1 5 4z" /></Icon>;
export const MailIcon = () => <Icon><path d="M3 6h18v13H3zM3.500 6.500L12 13l8.500-6.500" /></Icon>;
export const QuestionIcon = () => <Icon><path d="M8.500 9a3.500 3.500 0 1 1 5.500 2.900c-1.300.9-2 1.600-2 3.100M12 18.500v.1" /></Icon>;
export const NextIcon = () => <Icon><path d="M6 7l5 5-5 5M13 7l5 5-5 5" /></Icon>;
export const SendIcon = () => <Icon><path d="M21 3L3 10.500l7 3.500 3.500 7zM10 14L21 3" /></Icon>;

/** Icons staff can choose, by the name the API stores. */
const NAMED: Record<IconName, typeof BookIcon> = {
  book: BookIcon, cap: CapIcon, calendar: CalendarIcon, clock: ClockIcon, code: CodeIcon, mail: MailIcon, people: PeopleIcon,
  phone: PhoneIcon, place: PlaceIcon, question: QuestionIcon, send: SendIcon, sprout: SproutIcon,
};
export function NamedIcon({ name }: { name: IconName }) {
  const Chosen = NAMED[name] ?? BookIcon;
  return <Chosen />;
}
