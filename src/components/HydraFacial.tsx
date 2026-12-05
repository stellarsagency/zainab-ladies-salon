import { motion } from 'motion/react'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { SITE } from '../data/site'
import { asset } from '../lib/asset'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'
import { Mashrabiya } from './Mashrabiya'

type HydraFacialProps = {
  onSelect: (name: string) => void
}

const TREATMENTS: {
  name: string
  price: string
  steps: string
  tag?: string
}[] = [
  {
    name: 'Gold HydraFacial',
    price: '89',
    steps: 'Gold polish · deep cleansing · gold scrub · collagen gold mask',
    tag: 'Most loved',
  },
  {
    name: 'Korean HydraFacial',
    price: '99',
    steps: 'Korean polish · deep cleansing · Korean scrub · Korean collagen mask',
  },
  {
    name: 'Whitening HydraFacial',
    price: '150',
    steps:
      'Diamond polish · whitening deep cleansing · diamond scrub · collagen mask · face massage',
    tag: 'Event ready',
  },
]

export function HydraFacial({ onSelect }: HydraFacialProps) {
  const waLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    'Hello ZAINAB Ladies Saloon ✦ I would like to ask about a HydraFacial.',
  )}`

  return (
    <section
      id="hydrafacial"
      className="relative overflow-hidden bg-espresso py-20 text-ivory sm:py-28"
    >
      <Mashrabiya opacity={0.07} />
      <div className="pointer-events-none absolute inset-0 dark-grain opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.18),transparent_68%)]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full border border-gold/10" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <SectionLabel index="03" light>
                The HydraFacial bar
              </SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] sm:text-6xl xl:text-7xl">
              <WordReveal text="Three ways" />
              <span className="mt-1 block italic text-gold-light">
                <WordReveal text="to glow." delay={0.1} />
              </span>
            </h2>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-sm text-[15px] font-light leading-[1.9] text-ivory/60">
              Our most-asked-for treatment. Gold, Korean or Whitening — each
              with a proper cleanse, scrub and collagen mask. Honest prices, no
              upsell.
            </p>
          </FadeUp>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <FadeUp delay={0.1}>
              <div className="relative mx-auto max-w-[420px]">
                <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-gold/30" />
                <motion.div
                  initial={{ opacity: 0, y: 20, rotate: -2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -1 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="relative rounded-[1.6rem] border border-gold/40 bg-ivory p-2.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
                >
                  <img
                    src={asset('images/offers-hydrafacial.webp')}
                    alt="Zainab Ladies Saloon HydraFacial offer card with Gold, Korean and Whitening treatments"
                    className="w-full rounded-[1.2rem]"
                    loading="lazy"
                  />
                </motion.div>
                <div className="absolute -bottom-5 -right-3 hidden rotate-[3deg] rounded-xl border border-gold/40 bg-gold px-4 py-2.5 text-espresso shadow-xl sm:-right-6 sm:block">
                  <p className="font-display text-xl leading-none">
                    From AED 89
                  </p>
                  <p className="mt-1 text-[7px] uppercase tracking-[0.22em] text-espresso/65">
                    Gold · Korean · Whitening
                  </p>
                </div>
              </div>
              <p className="mt-8 text-center text-[8px] uppercase tracking-[0.24em] text-ivory/35">
                The current HydraFacial card · as posted in-salon
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-gold/30">
              {TREATMENTS.map((treatment, index) => (
                <motion.div
                  key={treatment.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ delay: 0.1 + index * 0.1, duration: 0.7, ease: EASE }}
                  className="group border-b border-gold/25 py-6"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3 className="font-display text-2xl font-light text-ivory sm:text-3xl">
                      {treatment.name}
                    </h3>
                    {treatment.tag && (
                      <span className="rounded-full border border-gold/40 px-2.5 py-1 text-[7px] uppercase tracking-[0.18em] text-gold-light">
                        {treatment.tag}
                      </span>
                    )}
                    <span className="ml-auto font-display text-2xl text-gold-light sm:text-3xl">
                      {treatment.price}
                      <span className="ml-1 font-sans text-[8px] uppercase tracking-[0.16em] text-ivory/50">
                        AED
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 max-w-lg text-[12px] font-light leading-relaxed text-ivory/55">
                    {treatment.steps}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.18em] text-ivory/35">
                      <Check size={11} className="text-gold/70" />
                      Includes cleanse, scrub &amp; mask
                    </span>
                    <a
                      href="#book"
                      onClick={() => onSelect(treatment.name)}
                      className="inline-flex items-center gap-1 text-[8px] font-medium uppercase tracking-[0.16em] text-gold-light underline decoration-gold/30 underline-offset-4 transition-colors hover:text-ivory"
                    >
                      Book this
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            <FadeUp delay={0.15} className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                onClick={() => onSelect('Gold HydraFacial')}
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso transition-all duration-500 hover:bg-gold-light sm:text-[11px]"
              >
                Book a HydraFacial
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-[9px] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold/10"
              >
                <Sparkles size={12} />
                Ask on WhatsApp
              </a>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p className="mt-9 border-t border-white/10 pt-5 font-display text-lg font-light italic leading-snug text-gold-light/80">
                {SITE.ownerNote}
                <span className="mt-2 block font-sans text-[8px] not-italic uppercase tracking-[0.22em] text-ivory/30">
                  Zainab · owner · Google
                </span>
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
