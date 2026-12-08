type Props = { className?: string; tone?: 'light' | 'dark'; withWordmark?: boolean }

/** Sky Bridge Labs mark: two pylons carrying a fan of cables over a single deck line. */
export function LogoMark({ className = 'h-8 w-8', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const fg = tone === 'light' ? '#F8F4F0' : '#350D20'
  const accent = tone === 'light' ? '#C47B94' : '#681D38'
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <rect x="0.5" y="0.5" width="47" height="47" rx="12" fill={tone === 'light' ? '#681D38' : '#F8F4F0'} stroke={tone === 'light' ? 'rgba(255,255,255,.14)' : 'rgba(53,13,32,.12)'} />
      <g stroke={accent} strokeWidth="1.25" strokeLinecap="round">
        <path d="M16 12 L7 31M16 12 L11 31M16 12 L21 31M16 12 L25 31" />
        <path d="M32 12 L23 31M32 12 L27 31M32 12 L37 31M32 12 L41 31" />
      </g>
      <g stroke={fg} strokeWidth="2.6" strokeLinecap="round">
        <path d="M16 9 V37M32 9 V37" />
        <path d="M5 31 H43" />
      </g>
    </svg>
  )
}

export default function Logo({ className = '', tone = 'light', withWordmark = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} />
      {withWordmark && (
        <span className={`font-display text-[1.28rem] leading-none tracking-[-0.02em] ${tone === 'light' ? 'text-ivory' : 'text-burgundy-deep'}`} style={{ fontVariationSettings: "'opsz' 36", fontWeight: 460 }}>
          Sky Bridge Labs
        </span>
      )}
    </span>
  )
}
