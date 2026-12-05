import { ArrowUpRight, Sparkles } from 'lucide-react'
import { OFFERS, SITE } from '../data/site'
import { asset } from '../lib/asset'
import { FadeUp, SectionLabel, WordReveal } from './Reveal'

export function Offers() {
  const waLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    'Hello ZAINAB Ladies Saloon ✦ I would like to ask about the current offers.',
  )}`

  return (
    <section
      id="offers"
      className="relative overflow-hidden border-y border-gold/20 bg-cream py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div className="pointer-events-none absolute -left-24 bottom-0 select-none font-arabic text-[24vw] leading-none text-gold-dark/[0.04]" dir="rtl">
        العروض
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <SectionLabel index="04">Offers</SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] text-espresso sm:text-6xl">
              <WordReveal text="The offers," />
              <span className="block italic text-gold-dark">
                <WordReveal text="as posted." delay={0.08} />
              </span>
            </h2>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] font-light leading-[1.9] text-muted">
              The salon’s current offer cards — HydraFacial, hair and beauty.
              Real prices, confirmed before we start.
            </p>
          </FadeUp>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <FadeUp>
              <div className="relative mx-auto max-w-[380px]">
                <div className="pointer-events-none absolute -inset-3 rotate-[-2deg] rounded-[1.8rem] border border-gold/30" />
                <div className="relative rotate-[-1deg] rounded-[1.5rem] border border-gold/40 bg-ivory p-2 shadow-[0_35px_80px_-40px_rgba(30,23,18,0.6)]">
                  <img
                    src={asset('images/offers-national-day.webp')}
                    alt="Zainab Ladies Saloon National Day offer card with waxing, hair, nails and facial prices"
                    className="w-full rounded-[1.15rem]"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 left-4 rotate-[2deg] rounded-lg border border-gold/40 bg-espresso px-3.5 py-2 text-ivory shadow-lg sm:left-6">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-gold-light">
                    Eid Al Etihad · in-salon card
                  </p>
                </div>
              </div>
              <p className="mt-8 text-center text-[8px] uppercase tracking-[0.2em] text-muted">
                Offer card from the salon · prices valid while posted
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-4">
              {OFFERS.map((offer, index) => {
                const dark = index === 0
                return (
                  <FadeUp key={offer.category} delay={index * 0.08}>
                    <div
                      className={`lift rounded-[1.4rem] border p-6 sm:p-7 ${
                        dark
                          ? 'border-gold/50 bg-espresso text-ivory shadow-[0_35px_70px_-45px_rgba(30,23,18,0.8)]'
                          : 'border-gold/30 bg-ivory text-espresso'
                      }`}
                    >
                      <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <p
                            className={`text-[8px] uppercase tracking-[0.28em] ${
                              dark ? 'text-gold/80' : 'text-gold-dark'
                            }`}
                          >
                            {offer.category}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-medium sm:text-3xl">
                            {offer.title}
                          </h3>
                        </div>
                        <p
                          className={`font-display text-xl ${
                            dark ? 'text-gold-light' : 'text-gold-dark'
                          }`}
                        >
                          from <span className="text-3xl">{offer.from}</span>
                          <span className="ml-1 font-sans text-[8px] uppercase tracking-[0.16em]">
                            AED
                          </span>
                        </p>
                      </div>

                      <div className="mt-4 grid gap-x-7 gap-y-2 sm:grid-cols-2">
                        {offer.items.map((item) => (
                          <div
                            key={item.label}
                            className={`flex items-baseline justify-between gap-2 border-b pb-2 text-[12px] font-light ${
                              dark
                                ? 'border-white/10 text-ivory/65'
                                : 'border-gold/15 text-muted'
                            }`}
                          >
                            <span>{item.label}</span>
                            <span
                              className={`shrink-0 font-medium ${
                                dark ? 'text-gold-light' : 'text-espresso'
                              }`}
                            >
                              {item.price === 'Ask'
                                ? 'Ask us'
                                : `${item.price} AED`}
                            </span>
                          </div>
                        ))}
                      </div>

                      <a
                        href={offer.href}
                        className={`group mt-4 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] transition-colors ${
                          dark
                            ? 'text-gold-light hover:text-ivory'
                            : 'text-espresso hover:text-gold-dark'
                        }`}
                      >
                        {offer.cta}
                        <ArrowUpRight
                          size={12}
                          className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </div>
                  </FadeUp>
                )
              })}
            </div>

            <FadeUp delay={0.15} className="mt-6">
              <div className="flex flex-col gap-3 rounded-xl border border-gold/30 bg-ivory/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <p className="flex items-start gap-2 text-[11px] font-light leading-relaxed text-muted">
                  <Sparkles size={14} className="mt-0.5 shrink-0 text-gold-dark" />
                  Offers are from the salon’s current cards. Confirm today’s
                  price on WhatsApp — offers can change.
                </p>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-dark"
                  >
                    Ask on WhatsApp
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[8px] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-gold/10"
                  >
                    Full price list
                  </a>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
