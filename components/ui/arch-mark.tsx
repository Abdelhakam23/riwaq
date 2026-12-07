export function ArchMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M2 22.5V10.5a8 8 0 0 1 16 0v12"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M6.5 22.5v-11a3.5 3.5 0 0 1 7 0v11" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
    </svg>
  );
}
