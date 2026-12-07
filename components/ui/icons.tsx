type IconProps = { className?: string };

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.3" />
      <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path d="M3 6h14M3 13h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path
        d="M10 17s5.2-4.4 5.2-8.2A5.2 5.2 0 0 0 10 3.6a5.2 5.2 0 0 0-5.2 5.2C4.8 12.6 10 17 10 17Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="10" cy="8.8" r="1.7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path d="M15 10H5m0 0 4-4m-4 4 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
