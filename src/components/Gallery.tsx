import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Star, X } from 'lucide-react'
import { GALLERY, SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'

const LAYOUT = [
  'col-span-2 h-[320px] sm:h-[420px] lg:col-span-7 lg:h-[560px]',
  'col-span-1 h-[280px] sm:h-[380px] lg:col-span-5 lg:h-[560px]',
  'col-span-1 h-[240px] sm:h-[320px] lg:col-span-4 lg:h-[360px]',
  'col-span-1 h-[240px] sm:h-[320px] lg:col-span-4 lg:h-[360px]',
  'col-span-2 h-[260px] sm:h-[340px] lg:col-span-4 lg:h-[360px]',
  'col-span-2 h-[220px] sm:h-[300px] lg:col-span-12 lg:h-[320px]',
]

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)

  const close = useCallback(() => setSelected(null), [])
  const next = useCallback(
    () => setSelected((current) => (current === null ? null : (current + 1) % GALLERY.length)),
    [],
  )
  const previous = useCallback(
    () =>
      setSelected((current) =>
        current === null ? null : (current - 1 + GALLERY.length) % GALLERY.length,
      ),
    [],
  )

  useEffect(() => {
    if (selected === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') previous()
    }

    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [selected, close, next, previous])

  const current = selected === null ? null : GALLERY[selected]

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-ivory py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <FadeUp>
              <SectionLabel index="07">The work</SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] text-espresso sm:text-6xl">
              <WordReveal text="Real hair." />
              <span className="block italic text-gold-dark">
                <WordReveal text="Real henna." delay={0.08} />
              </span>
            </h2>
          </div>

          <FadeUp delay={0.15} className="max-w-xs">
            <p className="text-[13px] font-light leading-relaxed text-muted">
              A selection from 593 photos on the salon’s Google profile. Real
              guests, real colour, real henna — no stock models.
            </p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="link-arrow mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark"
            >
              <Star size={13} />
              {SITE.rating}★ · {SITE.reviewCount} Google reviews
            </a>
          </FadeUp>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {GALLERY.map((item, index) => (
            <motion.button
              key={`${item.src}-${index}`}
              type="button"
              onClick={() => setSelected(index)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.8, ease: EASE }}
              className={`group relative overflow-hidden rounded-[1.2rem] border border-gold/25 bg-cream text-left sm:rounded-[1.5rem] ${LAYOUT[index]}`}
              aria-label={`Open image: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="image-zoom h-full w-full object-cover"
                style={{ objectPosition: item.position }}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-espresso/30 px-3 py-1.5 text-[7px] uppercase tracking-[0.22em] text-ivory/90 backdrop-blur-md sm:left-4 sm:top-4 sm:text-[8px]">
                {item.meta}
              </span>

              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 sm:inset-x-4 sm:bottom-4">
                <p className="font-display text-lg font-light leading-tight text-ivory sm:text-xl">
                  {item.caption}
                </p>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-ivory opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <FadeUp delay={0.1} className="mt-5 flex items-center justify-between gap-3">
          <p className="text-[8px] uppercase tracking-[0.24em] text-muted sm:text-[9px]">
            Work from the salon’s Google profile · Al Rashidiya 3, Ajman
          </p>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 font-display text-base italic text-gold-dark sm:flex"
          >
            See all {SITE.photoCount} photos on Google
            <ArrowUpRight size={13} />
          </a>
        </FadeUp>
      </div>

      <AnimatePresence>
        {current && selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-espresso/95 p-4 backdrop-blur-xl sm:p-8"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
          >
            <div className="relative flex w-full max-w-5xl flex-1 items-center justify-center">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  previous()
                }}
                className="absolute left-0 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-espresso/50 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold-light"
                aria-label="Previous image"
              >
                <ArrowLeft size={17} />
              </button>

              <motion.figure
                key={selected}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="max-h-full w-full max-w-4xl overflow-hidden rounded-[1.5rem] border border-gold/30"
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[72vh] w-full object-contain bg-espresso-2"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-espresso px-5 py-4">
                  <span>
                    <span className="block font-display text-xl font-light text-ivory">
                      {current.caption}
                    </span>
                    <span className="mt-0.5 block text-[8px] uppercase tracking-[0.24em] text-gold/70">
                      {current.meta} · Zainab Ladies Saloon
                    </span>
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/40">
                    {selected + 1} / {GALLERY.length}
                  </span>
                </figcaption>
              </motion.figure>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  next()
                }}
                className="absolute right-0 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-espresso/50 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold-light"
                aria-label="Next image"
              >
                <ArrowRight size={17} />
              </button>
            </div>

            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-espresso/50 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold-light sm:right-8 sm:top-8"
              aria-label="Close image"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
