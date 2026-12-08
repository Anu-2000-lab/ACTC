interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = 'w-9 h-9' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="#13224A" />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="7"
        stroke="#2563EB"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      {/* Precision geometric monogram inspired by circuit trace & academic crest */}
      <path
        d="M11 28L18.5 11H21.5L29 28H25.2L23.5 23.8H16.5L14.8 28H11ZM17.7 20.6H22.3L20 14.9L17.7 20.6Z"
        fill="#F8FAFC"
      />
      {/* Gold heritage node */}
      <circle cx="30" cy="11" r="2.6" fill="#F59E0B" />
      <path
        d="M9 32.5H31"
        stroke="#2563EB"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
