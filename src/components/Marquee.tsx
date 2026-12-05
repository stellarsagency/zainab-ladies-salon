import type { CSSProperties } from 'react'

type MarqueeProps = {
  items: string[]
  duration?: number
  className?: string
  itemClassName?: string
}

export function Marquee({
  items,
  duration = 46,
  className = '',
  itemClassName = '',
}: MarqueeProps) {
  return (
    <div
      className={`marquee-mask marquee-pause overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="flex w-max animate-marquee"
        style={
          {
            '--marquee-duration': `${duration}s`,
          } as CSSProperties
        }
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span
                key={`${copy}-${item}-${index}`}
                className={`flex shrink-0 items-center gap-5 px-5 font-display text-[13px] uppercase tracking-[0.28em] sm:text-sm ${itemClassName}`}
              >
                <span>{item}</span>
                <span className="text-[9px] text-gold/70">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
