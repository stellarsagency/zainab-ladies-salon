import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SITE } from '../data/site'

const EASE = [0.76, 0, 0.24, 1] as const

export function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1650)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-espresso text-ivory"
          exit={{ y: '-100%' }}
          transition={{ duration: 1, ease: EASE }}
          aria-label="Loading ZAINAB"
        >
          <div className="pointer-events-none absolute inset-0 dark-grain opacity-40" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[90px]" />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="relative text-[9px] uppercase tracking-[0.5em] text-gold/80"
          >
            {SITE.city} · {SITE.country}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
            className="relative mt-4 font-display text-5xl font-light tracking-[0.24em] sm:text-7xl"
          >
            <span className="gold-foil">{SITE.brand}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative mt-3 font-arabic text-2xl text-gold-light/80"
            dir="rtl"
          >
            {SITE.arabic}
          </motion.p>

          <div className="relative mt-10 h-px w-44 overflow-hidden bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-full w-full origin-left bg-gold"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
