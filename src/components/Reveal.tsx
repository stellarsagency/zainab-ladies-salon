import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export function FadeUp({
  children,
  className = '',
  delay = 0,
  y = 30,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

type WordRevealProps = {
  text: string
  className?: string
  delay?: number
}

/** Editorial word-by-word rise-in for headlines. */
export function WordReveal({ text, className = '', delay = 0 }: WordRevealProps) {
  const words = text.split(' ')

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-8% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: 0.055 } },
      }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.85, ease: EASE },
              },
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

type LabelProps = {
  index?: string
  children: ReactNode
  className?: string
  light?: boolean
}

export function SectionLabel({
  index,
  children,
  className = '',
  light = false,
}: LabelProps) {
  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] ${
        light ? 'text-gold-light' : 'text-gold-dark'
      } ${className}`}
    >
      {index && <span>{index}</span>}
      <span className={`h-px w-8 ${light ? 'bg-gold/60' : 'bg-gold-dark/50'}`} />
      <span>{children}</span>
    </div>
  )
}
