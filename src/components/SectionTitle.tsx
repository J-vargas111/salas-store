import type { ReactNode } from 'react'

interface Props {
  kicker: string
  title: ReactNode
  light?: boolean
  action?: ReactNode
}

export default function SectionTitle({ kicker, title, light, action }: Props) {
  return (
    <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className={`mb-3 text-sm font-bold ${light ? 'text-blood' : 'text-blood'}`}>{kicker}</p>
        <h2 className={`font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl ${light ? 'text-bone' : 'text-ink'}`}>
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
