/**
 * PLH design tokens — the approved visual identity, centralized.
 * Nothing here is sport- or league-specific. League/team colors live in
 * config/leagues.ts and are applied on top of this base theme.
 */

export const theme = {
  color: {
    ink: '#0A0A0A',       // canvas / background
    ink2: '#0D0D0D',      // alternate section background
    ink3: '#121212',      // card surface
    cream: '#F6F3EE',     // primary text on dark
    orange: '#FF7A00',    // brand primary
    orange2: '#FF9A2E',   // brand primary, lighter (gradients)
    gold: '#E8B44A',      // brand secondary / accent
    signal: '#FF3B2F',    // LIVE state only
  },
  font: {
    display: 'var(--font-anton)',       // big broadcast numerals/headlines
    heading: 'var(--font-barlow)',      // section titles, nav, team names
    mono: 'var(--font-plex-mono)',      // eyebrows, data, labels, stats
  },
  radius: {
    sm: '10px',
    md: '16px',
    lg: '22px',
    pill: '999px',
  },
  breakpoint: {
    sm: '480px',   // large phones
    md: '768px',   // tablets
    lg: '1024px',  // small desktop
    xl: '1280px',  // desktop
  },
} as const;

export type Theme = typeof theme;
