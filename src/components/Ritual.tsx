import { ArrowUpRight, Heart, MessagesSquare, Scissors, Sparkles } from 'lucide-react'
import { RITUAL } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'
import { Mashrabiya } from './Mashrabiya'
import { motion } from 'motion/react'

const ICONS = [MessagesSquare, Sparkles, Scissors, Heart]

export function Ritual() {
  return (
    <section
      id="ritual"
      className="relative overflow-hidden bg-espresso py-20 text-ivory sm:py-28"
    >
      <Mashrabiya opacity={0.07} />
      <div className="pointer-events-none absolute inset-0 dark-grain opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.16),transparent_68%)]" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-[360px] w-[360px] rounded-full border border-gold/10" />
      <div className="pointer-events-none absolute -right-24 bottom-[-80px] h-[520px] w-[520px] rounded-full border border-gold/10" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <SectionLabel index="05" light>
                The Zainab way
              </SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[1.02] sm:text-6xl xl:text-7xl">
              <WordReveal text="Every visit." />
              <span className="mt-1 block italic text-gold-light">
                <WordReveal text="Every single time." delay={0.1} />
              </span>
            </h2>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-sm text-[15px] font-light leading-[1.9] text-ivory/60">
              Four simple steps. No rush, no upsell, no surprise price at the
              counter — whether you walk in or message first.
            </p>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {RITUAL.map((step, index) => {
            const Icon = ICONS[index] ?? Sparkles
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: EASE }}
                className="group relative border-t border-gold/30 pt-6"
              >
                <span className="absolute -top-px left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                <div className="flex items-start justify-between">
                  <span className="gold-foil font-display text-[4.4rem] font-light leading-none sm:text-[5rem]">
                    {step.number}
                  </span>
                  <span className="mt-2 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-gold-light/70 transition-colors duration-500 group-hover:border-gold/50 group-hover:text-gold-light">
                    <Icon size={16} />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-light text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 text-[13.5px] font-light leading-[1.85] text-ivory/55">
                  {step.text}
                </p>
              </motion.div>
            )
          })}
        </div>

        <FadeUp delay={0.15} className="mt-14">
          <div className="flex flex-col gap-6 border-t border-gold/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl font-display text-xl font-light italic leading-snug text-gold-light/85 sm:text-2xl">
              “No rush, no upsell, no surprise price at the counter.”
            </p>
            <a
              href="#book"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-gold/50 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light transition-colors duration-500 hover:bg-gold hover:text-espresso"
            >
              Book your visit
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
