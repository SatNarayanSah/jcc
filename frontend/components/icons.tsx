import type { ReactNode } from 'react';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
export const PhotoIcon = () => <Icon><path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4" /><circle cx="15.5" cy="8.5" r="1" /></Icon>;
export const InboxIcon = () => <Icon><path d="M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5" /></Icon>;
export const ExternalIcon = () => <Icon><path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9" /></Icon>;
export const SignOutIcon = () => <Icon><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" /></Icon>;
export const CheckIcon = () => <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>;
export const FacebookIcon = () => <Icon><path d="M15 4h-1.5A3.5 3.5 0 0 0 10 7.5V21M6.5 12.5h7.5" /></Icon>;
export const EyeIcon = () => <Icon><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const EyeOffIcon = () => <Icon><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /><path d="M4 20L20 4" /></Icon>;
export const PdfIcon = () => <Icon><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4" /></Icon>;
export const DownloadIcon = () => <Icon><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></Icon>;
