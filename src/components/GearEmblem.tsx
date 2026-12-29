interface GearEmblemProps {
  className?: string;
}

export function GearEmblem({ className = 'w-6 h-6' }: GearEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M27.2 6h9.6l1.5 6.4c1.9.6 3.7 1.3 5.4 2.3l5.7-3.4 6.8 6.8-3.4 5.7c1 1.7 1.7 3.5 2.3 5.4L61 30.7v9.6l-5.9 1.5c-.6 1.9-1.3 3.7-2.3 5.4l3.4 5.7-6.8 6.8-5.7-3.4c-1.7 1-3.5 1.7-5.4 2.3L36.8 65h-9.6l-1.5-6.4c-1.9-.6-3.7-1.3-5.4-2.3l-5.7 3.4-6.8-6.8 3.4-5.7c-1-1.7-1.7-3.5-2.3-5.4L3 40.3v-9.6l5.9-1.5c.6-1.9 1.3-3.7 2.3-5.4l-3.4-5.7 6.8-6.8 5.7 3.4c1.7-1 3.5-1.7 5.4-2.3L27.2 6Z"
        transform="translate(0 -3)"
        fill="currentColor"
      />
      <circle cx="32" cy="32.5" r="14" fill="#0C0909" />
      <rect x="28" y="29" width="22" height="7" rx="1.5" fill="currentColor" />
      <circle cx="32" cy="32.5" r="7" fill="#FAF8F7" fillOpacity="0.16" />
    </svg>
  );
}
