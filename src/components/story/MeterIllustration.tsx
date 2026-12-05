import { copy } from '@/content/copy';
import { METER } from '@/content/demo';
import { formatMeterReading } from '@/lib/format';

export function MeterIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 680 520"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={copy.meter.illustrationAlt}
    >
      <defs>
        <linearGradient id="meter-wall" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#f5f5f5" />
          <stop offset="1" stopColor="#d8d8d8" />
        </linearGradient>
        <linearGradient id="meter-glass" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fff" stopOpacity=".94" />
          <stop offset="1" stopColor="#d5d5d5" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id="meter-body" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fafafa" />
          <stop offset="1" stopColor="#c7c7c7" />
        </linearGradient>
        <filter id="meter-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#000" floodOpacity=".18" />
        </filter>
      </defs>

      <rect width="680" height="520" fill="url(#meter-wall)" />
      <path d="M0 395h680M0 416h680" stroke="#0a0a0a" strokeOpacity=".08" strokeWidth="2" />
      <path d="M104 0v520M565 0v520" stroke="#fff" strokeOpacity=".26" strokeWidth="2" />
      <path d="M236 0v74m208-74v74" stroke="#8f8f8f" strokeWidth="12" />
      <rect x="228" y="70" width="224" height="38" rx="16" fill="#777" />

      <g filter="url(#meter-shadow)">
        <rect x="135" y="92" width="410" height="325" rx="48" fill="url(#meter-body)" stroke="#aaa" strokeWidth="4" />
        <rect x="163" y="120" width="354" height="268" rx="34" fill="url(#meter-glass)" stroke="#fff" strokeWidth="6" />
        <circle cx="194" cy="150" r="6" fill="#989898" />
        <circle cx="486" cy="150" r="6" fill="#989898" />
        <text x="340" y="176" textAnchor="middle" fill="#444" fontSize="16" fontWeight="500" style={{ fontFamily: 'var(--font-sans)' }}>
          {copy.meter.illustrationTitle}
        </text>
        <rect x="205" y="199" width="270" height="100" rx="13" fill="#e9edb8" stroke="#262626" strokeWidth="5" />
        <text
          x="340"
          y="265"
          textAnchor="middle"
          fill="#111"
          fontSize="58"
          fontFamily="ui-monospace, Menlo, monospace"
          fontWeight="700"
          letterSpacing="4"
        >
          {formatMeterReading(METER.current)}
        </text>
        <text x="447" y="284" fill="#333" fontSize="15" fontWeight="500" style={{ fontFamily: 'var(--font-sans)' }}>
          {copy.meter.unit}
        </text>
        <path d="M191 321h298" stroke="#bbb" strokeWidth="3" />
        <circle cx="257" cy="351" r="15" fill="#b8b8b8" stroke="#858585" strokeWidth="3" />
        <circle cx="340" cy="351" r="15" fill="#b8b8b8" stroke="#858585" strokeWidth="3" />
        <circle cx="423" cy="351" r="15" fill="#b8b8b8" stroke="#858585" strokeWidth="3" />
        <path d="M176 136 247 123l95 0-89 265-91 0z" fill="#fff" fillOpacity=".23" />
        <rect x="105" y="211" width="30" height="78" rx="12" fill="#838383" />
        <rect x="545" y="211" width="30" height="78" rx="12" fill="#838383" />
      </g>

      <path d="M121 251h-42m538 0h-42" stroke="#6f6f6f" strokeWidth="18" strokeLinecap="round" />
      <circle cx="72" cy="251" r="17" fill="#f9f900" stroke="#111" strokeWidth="5" />
      <circle cx="608" cy="251" r="17" fill="#f9f900" stroke="#111" strokeWidth="5" />
      <rect x="24" y="26" width="632" height="468" rx="20" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="2" />
    </svg>
  );
}
