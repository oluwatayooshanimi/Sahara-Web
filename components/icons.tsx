type IconProps = {
  className?: string;
};

const iconClass = "h-4 w-4";

export function ArrowDownIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M12 4v14m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function ArrowRightIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M4 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function ChevronDownIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="m7 9 5 5 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function CloseIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>;
}

export function EnvelopeIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M4 6.5h16v11H4z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /><path d="m5 7 7 6 7-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function GlobeIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M4.5 12h15M12 4c2 2.2 3 4.9 3 8s-1 5.8-3 8c-2-2.2-3-4.9-3-8s1-5.8 3-8Z" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export function HomeIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="m4 11 8-7 8 7v8H4z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /><path d="M9.5 19v-5h5v5" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function MapPinIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11Z" stroke="currentColor" strokeWidth="1.5" /><circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export function MenuIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>;
}

export function PhoneIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M8.4 4.5 6.3 6.1c-.8.6-.9 1.7-.5 2.5 2 4.2 5.4 7.6 9.6 9.6.9.4 1.9.3 2.5-.5l1.6-2.1-3.9-2.3-1.4 1.4c-2.1-1.1-3.8-2.8-4.9-4.9l1.4-1.4-2.3-3.9Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function PlayIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="m9 7 8 5-8 5z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

export function SearchIcon({ className = iconClass }: IconProps) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5" stroke="currentColor" strokeWidth="1.5" /><path d="m15 15 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>;
}
