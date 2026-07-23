import type { CSSProperties } from 'react'

/*
  DARK PREMIUM — strict 4-color palette from brand brief.
    #0F3040  deep teal   — primary surface family
    #464858  slate       — muted family
    #A56F63  rose taupe  — warm accent
    #D99B7F  warm sand   — highlight / CTA
  All background tones are tints/shades of #0F3040. Text uses a warm cream
  derived from the sand color so it stays inside the brand feel.
*/
export const editableRootStyle = {
  '--slot4-page-bg': '#0B2532',
  '--slot4-page-text': '#F0E4D8',
  '--slot4-panel-bg': '#0F3040',
  '--slot4-surface-bg': '#143C52',
  '--slot4-raised-bg': '#1D4A62',
  '--slot4-muted-text': 'rgba(240,228,216,0.66)',
  '--slot4-soft-muted-text': 'rgba(240,228,216,0.44)',
  '--slot4-accent': '#D99B7F',
  '--slot4-accent-fill': '#D99B7F',
  '--slot4-accent-soft': 'rgba(217,155,127,0.14)',
  '--slot4-on-accent': '#0F3040',
  '--slot4-warm-accent': '#A56F63',
  '--slot4-sand': '#D99B7F',
  '--slot4-slate': '#464858',
  '--slot4-dark-bg': '#071822',
  '--slot4-deep-bg': '#081E29',
  '--slot4-dark-text': '#F0E4D8',
  '--slot4-media-bg': '#143C52',
  '--slot4-cream': '#143C52',
  '--slot4-warm': '#0F3040',
  '--slot4-lavender': '#0B2532',
  '--slot4-gray': '#182F3D',
  '--slot4-body-gradient':
    'radial-gradient(120% 80% at 100% 0%, rgba(217,155,127,0.08), transparent 55%), radial-gradient(80% 60% at 0% 100%, rgba(165,111,99,0.08), transparent 60%)',
  '--editable-page-bg': '#0B2532',
  '--editable-page-text': '#F0E4D8',
  '--editable-container': '1440px',
  '--editable-border': 'rgba(217,155,127,0.18)',
  '--editable-hairline': 'rgba(217,155,127,0.14)',
  '--editable-nav-bg': '#0F3040',
  '--editable-nav-text': '#F0E4D8',
  '--editable-nav-active': '#D99B7F',
  '--editable-nav-active-text': '#0F3040',
  '--editable-cta-bg': '#D99B7F',
  '--editable-cta-text': '#0F3040',
  '--editable-search-bg': '#143C52',
  '--editable-footer-bg': '#071822',
  '--editable-footer-text': '#F0E4D8',
} as CSSProperties

export const editablePalette = {
  pageBg: 'bg-[var(--slot4-page-bg)]',
  pageText: 'text-[var(--slot4-page-text)]',
  panelBg: 'bg-[var(--slot4-panel-bg)]',
  panelText: 'text-[var(--slot4-page-text)]',
  surfaceBg: 'bg-[var(--slot4-surface-bg)]',
  surfaceText: 'text-[var(--slot4-page-text)]',
  mutedText: 'text-[var(--slot4-muted-text)]',
  softMutedText: 'text-[var(--slot4-soft-muted-text)]',
  accentText: 'text-[var(--slot4-accent)]',
  accentBg: 'bg-[var(--slot4-accent-fill)]',
  accentSoftBg: 'bg-[var(--slot4-accent-soft)]',
  accentSoftText: 'text-[var(--slot4-sand)]',
  onAccentText: 'text-[var(--slot4-on-accent)]',
  darkBg: 'bg-[var(--slot4-dark-bg)]',
  darkText: 'text-[var(--slot4-dark-text)]',
  mediaBg: 'bg-[var(--slot4-media-bg)]',
  creamBg: 'bg-[var(--slot4-cream)]',
  warmBg: 'bg-[var(--slot4-warm)]',
  lavenderBg: 'bg-[var(--slot4-lavender)]',
  grayBg: 'bg-[var(--slot4-gray)]',
  border: 'border-[var(--editable-border)]',
  darkBorder: 'border-white/8',
  shadow: 'shadow-[0_4px_24px_rgba(0,0,0,0.35)]',
  shadowStrong: 'shadow-[0_24px_60px_rgba(0,0,0,0.55)]',
  overlay: 'bg-[linear-gradient(180deg,rgba(7,24,34,0.15),rgba(7,24,34,0.85))]',
} as const

export const editableDesignContract = {
  shell: {
    page: `min-h-screen ${editablePalette.pageBg} ${editablePalette.pageText}`,
    section: 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14',
    sectionY: 'py-16 sm:py-20 lg:py-28',
  },
  layout: {
    safeGrid: 'grid gap-8 md:grid-cols-2 xl:grid-cols-3',
    featureGrid: 'grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center',
    rail: 'flex snap-x gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    minRailCard: 'w-[260px] shrink-0 snap-start sm:w-[300px]',
  },
  type: {
    eyebrow: 'text-[11px] font-medium uppercase tracking-[0.34em] text-[var(--slot4-warm-accent)]',
    heroTitle: 'text-[2.75rem] font-black leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-[6.5rem]',
    sectionTitle: 'text-4xl font-bold tracking-[-0.03em] sm:text-5xl',
    body: 'text-base leading-relaxed',
  },
  surface: {
    card: `rounded-none border ${editablePalette.border} ${editablePalette.surfaceBg} ${editablePalette.shadow}`,
    soft: `rounded-none border ${editablePalette.border} ${editablePalette.panelBg}`,
    dark: `${editablePalette.darkBg} ${editablePalette.darkText} ${editablePalette.shadowStrong}`,
  },
  button: {
    primary: `inline-flex items-center justify-center gap-2 rounded-none bg-[var(--slot4-accent-fill)] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-on-accent)] transition duration-300 hover:bg-[var(--slot4-warm-accent)] hover:text-[var(--slot4-page-text)] active:scale-[0.98]`,
    secondary: `inline-flex items-center justify-center gap-2 rounded-none border border-[var(--slot4-accent)] bg-transparent px-8 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-accent)] transition duration-300 hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-on-accent)] active:scale-[0.98]`,
    accent: `inline-flex items-center justify-center gap-2 rounded-none bg-[var(--slot4-warm-accent)] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--slot4-page-text)] transition duration-300 hover:bg-[var(--slot4-sand)] hover:text-[var(--slot4-on-accent)] active:scale-[0.98]`,
  },
  media: {
    frame: `relative overflow-hidden ${editablePalette.mediaBg}`,
    ratio: 'aspect-[4/5]',
  },
  motion: {
    lift: 'transition duration-500 hover:-translate-y-1',
    fade: 'transition duration-500 hover:opacity-85',
  },
} as const

export const aiLayoutRules = [
  'Strict 4-color palette: #0F3040, #464858, #A56F63, #D99B7F. Only tints/shades of these + warm cream text.',
  'Dark premium base — all backgrounds derive from #0F3040.',
  'Use CSS variables so palette changes propagate site-wide.',
  'Keep post fetching intact; do not replace posts with mock arrays.',
  'Use postHref() for all post links so task-specific routes keep working.',
] as const
