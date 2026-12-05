import { motion } from 'motion/react'
import { Hand, HeartHandshake, Scissors, Sparkles, Star } from 'lucide-react'
import { HIGHLIGHTS, SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'

const ICONS = {
  sparkles: Sparkles,
  heart: HeartHandshake,
  scissors: Scissors,
  hand: Hand,
} as const

export function Highlights() {
  return (
    <section className="relative overflow-hidden border-y border-gold/20 bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div className="pointer-events-none absolute -right-20 bottom-0 select-none font-arabic text-[24vw] leading-none text-gold-dark/[0.04]" dir="rtl">
        زينب
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <FadeUp>
              <SectionLabel index="08">Loved for</SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] text-espresso sm:text-6xl">
              <WordReveal text="What guests" />
              <span className="block italic text-gold-dark">
                <WordReveal text="keep coming for." delay={0.08} />
              </span>
            </h2>
          </div>
          <FadeUp delay={0.15} className="max-w-xs lg:pb-2">
            <p className="text-[13px] font-light leading-relaxed text-muted">
              The words that show up most in 238 Google reviews. Not our
              copywriter — the guests.
            </p>
          </FadeUp>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Sparkles
            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ delay: index * 0.08, duration: 0.75, ease: EASE }}
                className="group lift relative overflow-hidden rounded-[1.5rem] border border-gold/30 bg-ivory p-6"
              >
                <span className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8rem] leading-none text-gold/10 transition-colors duration-700 group-hover:text-gold/15">
                  {item.label.charAt(0)}
                </span>

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.24em] text-gold-dark/70">
                      Mentions in reviews
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-gold-dark">
                      <Icon size={14} />
                    </span>
                  </div>

                  <p className="mt-5 font-display text-6xl font-light leading-none text-gold-dark">
                    {item.count}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-medium text-espresso">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-[13px] font-light leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>

        <FadeUp delay={0.1} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-3 border-t border-gold/25 pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-ivory text-gold-dark">
                <Star size={15} fill="currentColor" strokeWidth={0} />
              </span>
              <p className="font-display text-lg font-light text-espresso sm:text-xl">
                {SITE.rating}★ from {SITE.reviewCount} Google reviews
              </p>
            </div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-muted">
              Women-owned · Al Rashidiya 3 · Open 7 days
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
