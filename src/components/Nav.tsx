import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV, SITE } from '../data/site'
import { EASE } from './Reveal'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="relative z-40 bg-espresso text-gold-light">
        <div className="mx-auto flex max-w-[1500px] items-center justify-center gap-3 px-4 py-2.5 text-center text-[8px] font-medium uppercase tracking-[0.28em] sm:text-[10px]">
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
          <span>{SITE.announcement}</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? 'border-gold/20 bg-ivory/90 shadow-[0_18px_45px_-35px_rgba(30,23,18,0.65)] backdrop-blur-xl'
            : 'border-transparent bg-ivory/75 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <a href="#top" className="group shrink-0" aria-label="ZAINAB — back to top">
            <span className="block font-display text-[23px] font-medium leading-none tracking-[0.2em] text-espresso transition-colors group-hover:text-gold-dark sm:text-[26px]">
              {SITE.brand}
            </span>
            <span className="mt-1 block text-[7px] uppercase tracking-[0.34em] text-gold-dark sm:text-[8px]">
              {SITE.descriptor} · {SITE.city}
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-arrow text-[11px] font-medium uppercase tracking-[0.17em] text-espresso/80 transition-colors hover:text-gold-dark"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-gold/35 px-3.5 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-gold-dark xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Open 7 days
            </span>
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory transition-all duration-500 hover:bg-gold-dark sm:px-5 sm:text-[11px]"
            >
              <span className="hidden sm:inline">Reserve your chair</span>
              <span className="sm:hidden">Reserve</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-espresso transition-colors hover:border-gold hover:text-gold-dark lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[85] flex flex-col overflow-y-auto bg-espresso text-ivory lg:hidden"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="pointer-events-none absolute inset-0 dark-grain opacity-50" />
            <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[100px]" />

            <div className="relative flex items-center justify-between px-5 py-5">
              <div>
                <p className="font-display text-2xl tracking-[0.2em]">{SITE.brand}</p>
                <p className="mt-1 text-[7px] uppercase tracking-[0.34em] text-gold/80">
                  {SITE.descriptor} · {SITE.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold-light"
                aria-label="Close menu"
              >
                <X size={19} />
              </button>
            </div>

            <nav className="relative flex flex-1 flex-col justify-center px-6 py-8" aria-label="Mobile primary">
              {NAV.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.06, duration: 0.6, ease: EASE }}
                  className="group flex items-baseline justify-between border-b border-white/10 py-4"
                >
                  <span className="font-display text-4xl font-light tracking-wide text-ivory transition-colors group-hover:text-gold-light sm:text-5xl">
                    {item.label}
                  </span>
                  <span className="text-[9px] tracking-[0.3em] text-gold/60">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="relative px-6 pb-8">
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso"
              >
                Reserve your chair <ArrowUpRight size={15} />
              </a>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-ivory/50">
                <a href={`tel:${SITE.phoneDial}`} className="hover:text-gold-light">
                  {SITE.phoneDisplay}
                </a>
                <span>{SITE.addressShort}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
