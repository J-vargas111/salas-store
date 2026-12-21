import type { ReactNode } from 'react'
import type { ArtKind } from '../types'

/**
 * Ilustraciones vectoriales temporales para la demo.
 * Cuando el cliente entregue fotos, se usa `product.images` en su lugar.
 */
interface Props {
  kind: ArtKind
  color: string
  className?: string
}

const shade = 'rgba(0,0,0,.18)'
const light = 'rgba(255,255,255,.22)'
const line = 'rgba(0,0,0,.28)'

// Redondea a 2 decimales: Math.sin/cos pueden variar en el último decimal entre
// el servidor y el navegador, y eso rompe la hidratación de React.
const round = (n: number) => Math.round(n * 100) / 100

export default function ProductArt({ kind, color, className = '' }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true">
      <ellipse cx="100" cy="178" rx="62" ry="7" fill="rgba(0,0,0,.18)" />
      {shapes[kind](color)}
    </svg>
  )
}

const shapes: Record<ArtKind, (c: string) => ReactNode> = {
  tee: (c) => (
    <g>
      <path d="M70 34 L52 40 L22 66 L38 92 L56 80 L56 168 L144 168 L144 80 L162 92 L178 66 L148 40 L130 34 Q100 52 70 34 Z" fill={c} />
      <path d="M70 34 Q100 52 130 34 L124 32 Q100 46 76 32 Z" fill={shade} />
      <path d="M56 80 L56 168 L70 168 L70 80 Z" fill={light} />
      <path d="M38 92 L56 80 M162 92 L144 80" stroke={line} strokeWidth="2" />
      <rect x="86" y="88" width="28" height="6" rx="1" fill={light} />
    </g>
  ),
  hoodie: (c) => (
    <g>
      <path d="M72 40 L50 48 L26 120 L30 150 L48 150 L58 96 L58 168 L142 168 L142 96 L152 150 L170 150 L174 120 L150 48 L128 40 Z" fill={c} />
      <path d="M72 40 Q70 14 100 12 Q130 14 128 40 Q114 58 100 58 Q86 58 72 40 Z" fill={c} />
      <path d="M80 40 Q82 22 100 22 Q118 22 120 40 Q110 50 100 50 Q90 50 80 40 Z" fill={shade} />
      <path d="M94 58 L92 84 M106 58 L108 84" stroke={light} strokeWidth="3" strokeLinecap="round" />
      <path d="M74 128 L126 128 L132 154 L68 154 Z" fill={shade} />
      <rect x="58" y="160" width="84" height="8" fill={shade} />
      <rect x="30" y="144" width="18" height="6" fill={shade} />
      <rect x="152" y="144" width="18" height="6" fill={shade} />
    </g>
  ),
  jacket: (c) => (
    <g>
      <path d="M74 32 L48 42 L24 122 L28 152 L48 152 L58 98 L58 166 L142 166 L142 98 L152 152 L172 152 L176 122 L152 42 L126 32 Q100 44 74 32 Z" fill={c} />
      <path d="M74 32 Q100 44 126 32 L122 26 Q100 36 78 26 Z" fill="#111" opacity=".85" />
      <path d="M58 156 L142 156 L142 166 L58 166 Z M28 144 L48 144 L48 152 L28 152 Z M152 144 L172 144 L172 152 L152 152 Z" fill="#111" opacity=".8" />
      <path d="M100 40 L100 156" stroke="#d6c08a" strokeWidth="3" />
      <rect x="96" y="56" width="8" height="12" rx="2" fill="#d6c08a" />
      <path d="M70 100 L88 96 M130 96 L112 100" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M58 98 L58 156 L72 156 L72 60 Z" fill={light} />
      <rect x="112" y="60" width="14" height="10" rx="2" fill="#e3311d" />
    </g>
  ),
  jeans: (c) => (
    <g>
      <path d="M62 22 L138 22 L146 172 L110 172 L100 70 L90 172 L54 172 Z" fill={c} />
      <rect x="62" y="22" width="76" height="12" fill={shade} />
      <path d="M100 34 L100 70" stroke={line} strokeWidth="2" />
      <path d="M68 34 Q72 52 90 54 M132 34 Q128 52 110 54" stroke="#d6a95a" strokeWidth="2" fill="none" />
      <path d="M58 160 L90 160 M110 160 L144 160" stroke={light} strokeWidth="4" />
      <path d="M64 70 L66 150" stroke={light} strokeWidth="6" strokeLinecap="round" />
      <rect x="74" y="24" width="4" height="10" fill="#d6a95a" />
      <rect x="122" y="24" width="4" height="10" fill="#d6a95a" />
    </g>
  ),
  sneaker: (c) => (
    <g transform="translate(0 20)">
      <path d="M22 118 Q20 98 34 92 L74 80 Q92 60 104 58 L120 58 Q128 82 150 92 L176 102 Q186 108 184 124 L184 134 L22 134 Z" fill={c} />
      <path d="M20 128 L186 128 Q188 146 176 148 L30 148 Q18 146 20 128 Z" fill="#e3311d" />
      <path d="M20 138 L186 138" stroke="rgba(0,0,0,.25)" strokeWidth="2" />
      <path d="M58 108 Q92 98 120 114 Q140 124 166 120" stroke="#111" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M84 76 L96 90 M94 70 L106 86 M104 64 L114 80" stroke={line} strokeWidth="4" strokeLinecap="round" />
      <path d="M104 58 L120 58 Q118 48 110 46 Z" fill={shade} />
      <circle cx="160" cy="112" r="3" fill={line} />
    </g>
  ),
  boot: (c) => (
    <g>
      <path d="M62 24 L120 24 L122 118 Q150 120 172 136 Q184 146 182 160 L182 166 L40 166 L40 150 Q50 140 52 120 Z" fill={c} />
      <path d="M38 160 L184 160 L184 172 L38 172 Z" fill="#1a120c" />
      <path d="M84 30 L84 118 Q90 128 100 118 L100 30 Z" fill="#111" opacity=".65" />
      <path d="M62 24 L120 24 L120 34 L62 34 Z" fill={shade} />
      <path d="M58 60 L60 130" stroke={light} strokeWidth="6" strokeLinecap="round" />
      <path d="M124 128 Q150 132 168 146" stroke={light} strokeWidth="3" fill="none" />
      <rect x="112" y="10" width="10" height="20" rx="3" fill={c} />
    </g>
  ),
  watch: (c) => (
    <g>
      <rect x="78" y="12" width="44" height="60" rx="8" fill="#1b1b1b" />
      <rect x="78" y="128" width="44" height="52" rx="8" fill="#1b1b1b" />
      <path d="M84 20 L116 20 M84 30 L116 30 M84 40 L116 40 M84 150 L116 150 M84 160 L116 160" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
      <circle cx="100" cy="100" r="50" fill={c} />
      <circle cx="100" cy="100" r="42" fill="#0f0f0f" />
      <rect x="148" y="94" width="10" height="12" rx="2" fill={c} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <line
            key={i}
            x1={round(100 + Math.sin(a) * 34)}
            y1={round(100 - Math.cos(a) * 34)}
            x2={round(100 + Math.sin(a) * (i % 3 === 0 ? 26 : 30))}
            y2={round(100 - Math.cos(a) * (i % 3 === 0 ? 26 : 30))}
            stroke={c}
            strokeWidth={i % 3 === 0 ? 3 : 1.5}
          />
        )
      })}
      <circle cx="86" cy="108" r="8" fill="none" stroke="rgba(255,255,255,.25)" />
      <circle cx="114" cy="108" r="8" fill="none" stroke="rgba(255,255,255,.25)" />
      <line x1="100" y1="100" x2="100" y2="72" stroke="#f2ede4" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="100" x2="120" y2="92" stroke="#f2ede4" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="100" x2="84" y2="128" stroke="#e3311d" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="3.5" fill="#e3311d" />
      <path d="M70 80 Q80 64 100 60" stroke="rgba(255,255,255,.18)" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  ),
  perfume: (c) => (
    <g>
      <rect x="84" y="18" width="32" height="30" rx="3" fill="#c9a35a" />
      <rect x="84" y="18" width="10" height="30" fill="rgba(255,255,255,.25)" />
      <rect x="92" y="48" width="16" height="12" fill="#a8843f" />
      <rect x="48" y="60" width="104" height="112" rx="12" fill={c} />
      <rect x="56" y="68" width="88" height="96" rx="8" fill="rgba(255,255,255,.08)" />
      <rect x="58" y="70" width="14" height="90" rx="6" fill="rgba(255,255,255,.22)" />
      <rect x="70" y="100" width="60" height="38" fill="#f2ede4" />
      <text x="100" y="121" textAnchor="middle" style={{ fontFamily: 'var(--font-display)' }} fontSize="15" fill="#111">SALAS</text>
      <rect x="86" y="127" width="28" height="2" fill="#e3311d" />
    </g>
  ),
  cap: (c) => (
    <g transform="translate(0 16)">
      <path d="M36 112 Q36 44 104 40 Q166 44 166 112 Z" fill={c} />
      <path d="M100 40 Q96 70 98 112 M60 62 Q74 84 76 112 M146 62 Q130 84 128 112" stroke={line} strokeWidth="2" fill="none" />
      <path d="M30 112 L170 112 Q196 116 196 128 Q170 140 110 138 L30 128 Z" fill={c} />
      <path d="M30 112 L170 112 Q196 116 196 128 Q170 140 110 138 L30 128 Z" fill={shade} />
      <circle cx="104" cy="40" r="6" fill={c} />
      <rect x="84" y="74" width="40" height="22" rx="2" fill="#f2ede4" />
      <text x="104" y="91" textAnchor="middle" style={{ fontFamily: 'var(--font-display)' }} fontSize="15" fill="#111">S</text>
      <path d="M48 104 Q52 70 80 54" stroke={light} strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  ),
  glasses: (c) => (
    <g transform="translate(0 10)">
      <path d="M20 80 Q20 70 32 70 L84 70 Q94 72 92 84 Q88 124 58 126 Q22 126 20 80 Z" fill="#1b1b1b" stroke={c} strokeWidth="4" />
      <path d="M180 80 Q180 70 168 70 L116 70 Q106 72 108 84 Q112 124 142 126 Q178 126 180 80 Z" fill="#1b1b1b" stroke={c} strokeWidth="4" />
      <path d="M92 78 Q100 68 108 78" stroke={c} strokeWidth="4" fill="none" />
      <path d="M30 68 Q100 56 170 68" stroke={c} strokeWidth="3" fill="none" />
      <path d="M32 82 Q44 76 56 80 L40 108 Q30 98 32 82 Z" fill="rgba(255,255,255,.18)" />
      <path d="M120 82 Q132 76 144 80 L128 108 Q118 98 120 82 Z" fill="rgba(255,255,255,.18)" />
      <path d="M20 76 L4 70 M180 76 L196 70" stroke={c} strokeWidth="4" strokeLinecap="round" />
      <path d="M40 140 Q100 150 160 140" stroke="rgba(0,0,0,.0)" />
    </g>
  ),
}
