import { useState } from 'react'
import { motion } from 'motion/react'
import { Minus, Plus, X } from 'lucide-react'
import { ATELIER_CODE, DONT_DO } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'

export function AtelierCode() {
  const [expanded, setExpanded] = useState(false)
  const visibleRules = expanded ? ATELIER_CODE : ATELIER_CODE.slice(0, 4)

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="pointer-events-none absolute -left-16 bottom-10 select-none font-display text-[24rem] leading-none text-gold/5">
        06
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <FadeUp>
                <SectionLabel index="06">House rules</SectionLabel>
              </FadeUp>
              <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] text-espresso sm:text-6xl">
                <WordReveal text="Our house" />
                <span className="block">
                  <WordReveal text="rules." delay={0.08} />
                </span>
              </h2>
              <FadeUp delay={0.12} className="mt-6 max-w-md">
                <p className="text-[15px] font-light leading-[1.9] text-muted">
                  Seven small promises. They are not marketing — they are how
                  the salon runs, every day of the week.
                </p>
              </FadeUp>

              <FadeUp delay={0.2} className="mt-8">
                <div className="relative rotate-[-0.6deg] rounded-2xl border border-gold/35 bg-cream p-6 shadow-[0_20px_50px_-35px_rgba(30,23,18,0.45)]">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-gold-dark">
                    The short version
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-espresso">
                    What we don’t do
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {DONT_DO.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[13px] font-light leading-relaxed text-muted"
                      >
                        <X
                          size={13}
                          className="mt-1 shrink-0 text-gold-dark"
                          strokeWidth={2.2}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              <FadeUp delay={0.3} className="mt-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/50" />
                <p className="font-display text-base italic text-gold-dark">
                  Signed, the Zainab team
                </p>
              </FadeUp>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-gold/30">
              {visibleRules.map((rule, index) => (
                <motion.li
                  key={rule}
                  initial={index > 3 ? { opacity: 0, y: 14 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="group flex items-start gap-4 border-b border-gold/20 py-5 sm:gap-7 sm:py-6"
                >
                  <span className="w-10 shrink-0 pt-0.5 font-display text-2xl font-light text-gold-dark/55 transition-colors duration-500 group-hover:text-gold-dark sm:w-14 sm:text-3xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="max-w-xl font-display text-[1.35rem] font-light leading-snug text-espresso transition-colors duration-500 group-hover:text-gold-dark sm:text-[1.7rem]">
                    {rule}
                  </p>
                </motion.li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:bg-gold/10"
              aria-expanded={expanded}
            >
              {expanded ? <Minus size={13} /> : <Plus size={13} />}
              {expanded ? 'Close the list' : 'Read the remaining three'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
