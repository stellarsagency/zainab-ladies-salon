import { motion } from 'motion/react'
import { BadgeCheck, Clock3, HeartHandshake } from 'lucide-react'
import { SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'
import { Mashrabiya } from './Mashrabiya'

const PROMISES = [
  {
    icon: HeartHandshake,
    title: 'Women-owned',
    text: 'Women-run, every day of the week.',
  },
  {
    icon: BadgeCheck,
    title: 'Honest prices',
    text: 'The number on the price list is the number you pay.',
  },
  {
    icon: Clock3,
    title: 'Open 7 days',
    text: '11 AM — 11 PM. Monday until 11:30 PM.',
  },
] as const

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <FadeUp>
              <SectionLabel index="01">The salon</SectionLabel>
            </FadeUp>

            <h2 className="mt-6 font-display text-[2.7rem] font-light leading-[1.02] text-espresso sm:text-6xl xl:text-[4.7rem]">
              <span className="block">
                <WordReveal text="Not a chain." />
              </span>
              <span className="block italic text-gold-dark">
                <WordReveal text="Women-owned." delay={0.1} />
              </span>
              <span className="block">
                <WordReveal text="In Ajman." delay={0.2} />
              </span>
            </h2>

            <FadeUp delay={0.15} className="mt-8 max-w-2xl">
              <p className="text-[15px] font-light leading-[1.95] text-muted sm:text-base">
                Zainab Ladies Saloon is a women-owned beauty salon in Al
                Rashidiya 3, Ajman. Best known for HydraFacials, keratin, hair
                colour and henna — with a team guests describe as helpful,
                caring and professional.
              </p>
              <p className="mt-5 text-[15px] font-light leading-[1.95] text-muted sm:text-base">
                Walk in for a HydraFacial, a haircut, a colour change or henna
                for a big day. We are open seven days a week, 11 AM until
                11 PM — with honest, posted prices and no rush at the chair.
              </p>
              <div className="mt-7">
                <p className="font-display text-xl italic leading-snug text-gold-dark sm:text-2xl">
                  {SITE.ownerNote}
                </p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.24em] text-muted">
                  Zainab · owner · from the salon’s Google post
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2} className="mt-9 flex flex-wrap items-center gap-5">
              <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-espresso/55">
                <HeartHandshake size={14} className="text-gold-dark" />
                Women-owned
              </span>
              <span className="h-px w-8 bg-gold/40" />
              <span className="text-[9px] uppercase tracking-[0.22em] text-espresso/55">
                HydraFacial · Hair · Henna
              </span>
            </FadeUp>
          </div>

          <div className="relative lg:col-span-5">
            <FadeUp delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-espresso p-7 text-ivory shadow-[0_40px_90px_-50px_rgba(30,23,18,0.8)] sm:p-9">
                <Mashrabiya opacity={0.07} />
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-[60px]" />

                <div className="relative">
                  <p className="text-[9px] uppercase tracking-[0.34em] text-gold/85">
                    The Zainab promise
                  </p>
                  <p className="mt-4 font-display text-3xl font-light leading-tight sm:text-4xl">
                    Good treatments,
                    <br />
                    <span className="italic text-gold-light">honest prices.</span>
                  </p>
                  <div className="mt-7 h-px w-full bg-gradient-to-r from-gold/60 to-transparent" />

                  <div className="mt-6 space-y-6">
                    {PROMISES.map((promise, index) => (
                      <motion.div
                        key={promise.title}
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-10% 0px' }}
                        transition={{
                          delay: 0.15 + index * 0.1,
                          duration: 0.7,
                          ease: EASE,
                        }}
                        className="flex gap-4"
                      >
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-white/5">
                          <promise.icon size={15} className="text-gold-light" />
                        </span>
                        <span>
                          <span className="block text-[13px] font-medium uppercase tracking-[0.12em] text-ivory/90">
                            {promise.title}
                          </span>
                          <span className="mt-1 block text-sm font-light leading-relaxed text-ivory/55">
                            {promise.text}
                          </span>
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-display text-lg italic text-gold-light/85">
                      {SITE.rating}★ · {SITE.reviewCount} Google reviews
                    </span>
                    <span className="font-arabic text-xl text-gold/75" dir="rtl">
                      {SITE.arabic}
                    </span>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="absolute -bottom-6 -left-4 rotate-[-2deg] rounded-xl border border-gold/35 bg-cream px-4 py-3 shadow-lg sm:-left-8">
                <p className="text-[9px] uppercase tracking-[0.18em] text-gold-dark">
                  A small note
                </p>
                <p className="mt-1 font-display text-base italic text-espresso">
                  Prices as posted. No surprises.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
