type IconProps = { active?: boolean };

const common = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function HomeIcon({ active }: IconProps) {
  return (
    <svg {...common} stroke={active ? 'var(--orange)' : 'currentColor'}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9" />
    </svg>
  );
}

export function LeaguesIcon({ active }: IconProps) {
  return (
    <svg {...common} stroke={active ? 'var(--orange)' : 'currentColor'}>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" />
      <path d="M12 14v3M9 21h6M10 17h4v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-2Z" />
    </svg>
  );
}

export function LiveIcon({ active }: IconProps) {
  return (
    <svg {...common} stroke={active ? 'var(--orange)' : 'currentColor'}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v4l2.6 2.6" />
    </svg>
  );
}

export function StandingsIcon({ active }: IconProps) {
  return (
    <svg {...common} stroke={active ? 'var(--orange)' : 'currentColor'}>
      <path d="M5 19V10M12 19V5M19 19v-7" />
    </svg>
  );
}

export function NewsIcon({ active }: IconProps) {
  return (
    <svg {...common} stroke={active ? 'var(--orange)' : 'currentColor'}>
      <rect x="4" y="5" width="16" height="15" rx="1.5" />
      <path d="M8 9.5h8M8 13h8M8 16.5h5" />
    </svg>
  );
}
