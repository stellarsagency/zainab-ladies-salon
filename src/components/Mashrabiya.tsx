import { useId } from 'react'

type MashrabiyaProps = {
  className?: string
  opacity?: number
  color?: string
}

/** Subtle Islamic geometric screen used behind dark sections. */
export function Mashrabiya({
  className = '',
  opacity = 0.08,
  color = '#C6A15B',
}: MashrabiyaProps) {
  const rawId = useId()
  const id = `mash-${rawId.replace(/:/g, '')}`

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={id}
          width="76"
          height="76"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)"
        >
          <g fill="none" stroke={color} strokeWidth="0.8">
            <path d="M38 3 73 38 38 73 3 38Z" />
            <path d="M38 15 61 38 38 61 15 38Z" />
            <circle cx="38" cy="38" r="4.5" />
            <path d="M0 0 13 0 0 13ZM76 0 63 0 76 13ZM0 76 13 76 0 63ZM76 76 63 76 76 63Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
