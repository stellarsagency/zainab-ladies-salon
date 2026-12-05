import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SERVICES, type ServiceCategory } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'
import { Mashrabiya } from './Mashrabiya'

type ServicesProps = {
  onSelect: (name: string) => void
}

const CATEGORIES: { key: ServiceCategory; label: string }[] = [
  { key: 'Skin', label: 'Skin rituals' },
  { key: 'Hair', label: 'Hair atelier' },
  { key: 'Beauty', label: 'Beauty & henna' },
]

function priceText(price: number | null) {
  return price === null ? 'Ask us' : String(price)
}

export function Services({ onSelect }: ServicesProps) {
  const [category, setCategory] = useState<ServiceCategory>('Skin')
  const [active, setActive] = useState(0)

  const filtered = SERVICES.filter((service) => service.category === category)
  const service = filtered[active] ?? filtered[0]

  useEffect(() => {
    setActive(0)
  }, [category])

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-gold/20 bg-cream py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div
        className="pointer-events-none absolute -right-20 top-10 select-none font-arabic text-[22vw] leading-none text-gold-dark/[0.045]"
        dir="rtl"
      >
        القائمة
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <SectionLabel index="02">The price list</SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-none text-espresso sm:text-6xl xl:text-7xl">
              <WordReveal text="Real prices." />
              <span className="mt-1 block italic text-gold-dark">
                <WordReveal text="No fine print." delay={0.1} />
              </span>
            </h2>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] font-light leading-[1.9] text-muted">
              HydraFacials, hair, henna and beauty — with the salon’s current
              prices in one place. Tap a category, then reserve on WhatsApp.
            </p>
          </FadeUp>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const count = SERVICES.filter((serviceItem) => serviceItem.category === item.key).length
            const isActive = category === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[9px] font-medium uppercase tracking-[0.18em] transition-all duration-500 sm:px-5 sm:text-[10px] ${
                  isActive
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-gold/35 text-espresso/65 hover:border-gold hover:text-espresso'
                }`}
                aria-pressed={isActive}
              >
                {item.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[8px] ${
                    isActive ? 'bg-white/15 text-gold-light' : 'bg-gold/10 text-gold-dark'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="border-b border-gold/25"
              >
                {filtered.map((item, index) => {
                  const isActive = index === active
                  return (
                    <div
                      key={item.name}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      className={`group relative border-t border-gold/25 transition-colors duration-500 ${
                        isActive ? 'bg-ivory/70' : 'bg-transparent'
                      }`}
                    >
                      <span
                        className={`absolute inset-y-0 left-0 w-[2px] bg-gold transition-transform duration-500 ${
                          isActive ? 'scale-y-100' : 'scale-y-0'
                        }`}
                      />
                      <div className="flex gap-4 px-3 py-6 sm:gap-6 sm:px-5 sm:py-7">
                        <span className="pt-1 font-display text-base text-gold-dark/70 sm:text-lg">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-3">
                            <h3 className="font-display text-[1.55rem] font-medium leading-tight text-espresso transition-colors duration-500 group-hover:text-gold-dark sm:text-[2rem]">
                              {item.name}
                            </h3>
                            <span className="mb-1.5 hidden flex-1 border-b border-dotted border-gold/40 sm:block" />
                            <span className="shrink-0 text-right font-display text-lg text-espresso sm:text-xl">
                              {priceText(item.price)}
                              <span className="ml-1 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                                {item.price === null ? 'for a quote' : 'AED'}
                              </span>
                            </span>
                          </div>

                          <p className="mt-2 max-w-xl text-[13.5px] font-light leading-relaxed text-muted sm:text-sm">
                            {item.description}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[8px] font-medium uppercase tracking-[0.16em] text-espresso/55 sm:text-[9px]">
                            <span className="inline-flex items-start gap-1.5">
                              <Sparkles size={11} className="mt-0.5 shrink-0 text-gold-dark" />
                              {item.note}
                            </span>
                            {item.tag && (
                              <>
                                <span className="h-2.5 w-px bg-gold/40" />
                                <span className="text-gold-dark">{item.tag}</span>
                              </>
                            )}
                            <a
                              href="#book"
                              onClick={() => onSelect(item.name)}
                              className="ml-auto inline-flex items-center gap-1 text-espresso underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-dark"
                            >
                              Book this
                              <ArrowUpRight size={11} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </AnimatePresence>

            <FadeUp delay={0.1} className="mt-6">
              <div className="flex gap-3 rounded-2xl border border-gold/30 bg-ivory/70 p-4 sm:p-5">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <p className="text-[13px] font-light leading-relaxed text-muted">
                  <span className="font-medium text-espresso">Price honesty note:</span>{' '}
                  prices are from the salon’s current offer cards. Confirm
                  today’s price on WhatsApp before you come — offers can change.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.15} className="mt-4">
              <p className="text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                Also available: Moroccan bath, nail extensions and bridal henna
                — ask us for today’s price.
              </p>
            </FadeUp>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <FadeUp>
                <div className="relative">
                  <div className="pointer-events-none absolute -inset-2.5 arch border border-gold/25 sm:-inset-3" />

                  <div className="arch relative overflow-hidden border border-gold/30 bg-espresso shadow-[0_40px_90px_-50px_rgba(30,23,18,0.7)]">
                    <div className="relative h-[330px] sm:h-[430px] lg:h-[520px]">
                      <AnimatePresence mode="wait">
                        {service.image ? (
                          <motion.img
                            key={service.name}
                            src={service.image}
                            alt={`${service.focus} at Zainab Ladies Saloon, Ajman`}
                            className="absolute inset-0 h-full w-full object-cover object-center"
                            initial={{ opacity: 0, scale: 1.055 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.7, ease: EASE }}
                            loading="lazy"
                          />
                        ) : (
                          <motion.div
                            key={service.name}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="absolute inset-0 bg-espresso"
                          >
                            <Mashrabiya opacity={0.12} />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(198,161,91,0.24),transparent_62%)]" />
                            <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
                              <p className="gold-foil font-display text-8xl font-light leading-none">
                                Z
                              </p>
                              <p className="mt-3 text-[8px] uppercase tracking-[0.32em] text-gold/70">
                                {service.category} · Zainab
                              </p>
                              <p className="mt-3 font-display text-3xl font-light text-ivory">
                                {service.name}
                              </p>
                              <p className="mt-2 font-display text-2xl text-gold-light">
                                {priceText(service.price)}
                                <span className="ml-1 font-sans text-[8px] uppercase tracking-widest">
                                  {service.price === null ? '' : 'AED'}
                                </span>
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-espresso/20" />

                      <div className="absolute left-1/2 top-4 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-espresso/30 px-3.5 py-1.5 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        <span className="text-[8px] uppercase tracking-[0.24em] text-ivory sm:text-[9px]">
                          Current price list
                        </span>
                      </div>

                      <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                        <p className="text-[8px] uppercase tracking-[0.3em] text-gold-light/85 sm:text-[9px]">
                          Now showing
                        </p>
                        <h3 className="mt-1.5 font-display text-[1.7rem] font-light leading-tight text-ivory sm:text-3xl">
                          {service.name}
                        </h3>
                        <div className="mt-3 flex items-end justify-between gap-3 border-t border-white/20 pt-3">
                          <span className="text-[9px] uppercase tracking-[0.16em] text-ivory/65">
                            {service.note}
                          </span>
                          <span className="shrink-0 font-display text-2xl text-gold-light">
                            {priceText(service.price)}
                            <span className="ml-1 font-sans text-[8px] uppercase tracking-widest">
                              {service.price === null ? '' : 'AED'}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-5 -left-2 rotate-[2deg] rounded-xl border border-gold/40 bg-ivory px-4 py-2.5 shadow-lg sm:-left-5">
                    <p className="font-display text-base italic text-espresso sm:text-lg">
                      {service.price === null
                        ? 'Ask us for a quote.'
                        : `${service.name}, AED ${service.price}.`}
                    </p>
                    <p className="text-[7px] uppercase tracking-[0.22em] text-gold-dark">
                      As posted in-salon
                    </p>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.2} className="mt-9 hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/40 bg-cream">
                    <span className="font-display text-lg text-gold-dark">4.6</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted">
                    Rated 4.6 by 238 guests on Google. Known for HydraFacial,
                    keratin, hair colour and henna.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
