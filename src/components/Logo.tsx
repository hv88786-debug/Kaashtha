export function Emblem({ className = 'h-6 w-6', stroke = '#70452F', dots = '#102B25' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M18 30V16M18 30C15 30 12 31 9 32M18 30C21 30 24 31 27 32M18 19C14 15 10 14 7 13M18 18C22 14 26 13 29 12M18 16C15 11 13 7 12 5M18 16C21 11 23 7 24 5M18 16V4" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="18" cy="4" r="2" fill="#C6A46A" />
      <circle cx="12" cy="5" r="1.8" fill={dots} />
      <circle cx="24" cy="5" r="1.8" fill={dots} />
      <circle cx="7" cy="13" r="1.8" fill="#70452F" />
      <circle cx="29" cy="12" r="1.8" fill="#70452F" />
    </svg>
  );
}
