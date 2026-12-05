import {
  Accessibility,
  ArrowUpRight,
  Clock3,
  HeartHandshake,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import { SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal } from './Reveal'

function StylisedMap() {
  return (
    <div className="relative h-[380px] overflow-hidden rounded-[1.5rem] border border-gold/35 bg-cream sm:h-[460px] lg:h-[520px]">
      <svg
        viewBox="0 0 620 520"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="620" height="520" fill="#efe6d8" />

        {/* City blocks */}
        <g fill="#e7dccb" stroke="#d8c8ae" strokeWidth="1">
          <rect x="48" y="42" width="96" height="66" rx="4" />
          <rect x="182" y="34" width="112" height="58" rx="4" />
          <rect x="330" y="44" width="120" height="72" rx="4" />
          <rect x="486" y="36" width="104" height="82" rx="4" />
          <rect x="54" y="156" width="112" height="82" rx="4" />
          <rect x="198" y="150" width="88" height="96" rx="4" />
          <rect x="324" y="160" width="132" height="74" rx="4" />
          <rect x="492" y="162" width="98" height="102" rx="4" />
          <rect x="48" y="304" width="104" height="88" rx="4" />
          <rect x="190" y="300" width="120" height="72" rx="4" />
          <rect x="348" y="292" width="104" height="90" rx="4" />
          <rect x="486" y="300" width="110" height="76" rx="4" />
          <rect x="210" y="410" width="128" height="64" rx="4" />
          <rect x="392" y="422" width="140" height="58" rx="4" />
        </g>

        {/* A small park / open lot */}
        <rect x="342" y="410" width="30" height="32" rx="4" fill="#dfe8dc" />

        {/* Roads */}
        <g fill="none" strokeLinecap="round">
          <path d="M-20 470 660 410" stroke="#faf6ee" strokeWidth="20" />
          <path d="M-20 470 660 410" stroke="#ceb992" strokeWidth="1" strokeDasharray="6 8" />
          <path d="M80 0 220 520" stroke="#faf6ee" strokeWidth="16" />
          <path d="M110 0 560 520" stroke="#faf6ee" strokeWidth="11" />
          <path d="M0 220 620 190" stroke="#faf6ee" strokeWidth="12" />
          <path d="M400 0 440 520" stroke="#faf6ee" strokeWidth="9" />
          <path d="M0 330 620 320" stroke="#faf6ee" strokeWidth="8" />
        </g>

        {/* Road labels */}
        <g fill="#8f7b60" fontSize="8" letterSpacing="1.5" fontFamily="Jost, sans-serif">
          <text x="352" y="446" transform="rotate(-5 352 446)">
            SHEIKH KHALIFA BIN ZAYED RD
          </text>
          <text x="238" y="390" transform="rotate(-75 238 390)">
            ABDULLAH IBN ABOUD ST
          </text>
          <text x="60" y="116" letterSpacing="2.4">
            AL RASHIDIYA 3
          </text>
          <text x="432" y="146" transform="rotate(-66 432 146)">
            AL ITTIHAD ST
          </text>
          <text x="92" y="300" transform="rotate(2 92 300)">
            AJMAN ONE TOWERS
          </text>
        </g>

        {/* Location rings */}
        <circle cx="330" cy="250" r="72" fill="none" stroke="#C6A15B" strokeOpacity="0.25" />
        <circle cx="330" cy="250" r="46" fill="none" stroke="#C6A15B" strokeOpacity="0.4" />
        <circle cx="330" cy="250" r="19" fill="#1E1712" />
        <circle cx="330" cy="250" r="5" fill="#E9D5AA" />
        <g fill="#8f7b60" fontSize="8" letterSpacing="1.4" fontFamily="Jost, sans-serif">
          <text x="360" y="256">BUKHARI RESTAURANT</text>
          <text x="360" y="268">AL SAWAN</text>
        </g>
      </svg>

      <div className="absolute left-4 top-4 flex flex-col items-start gap-2">
        <span className="rounded-full border border-gold/40 bg-ivory/90 px-3.5 py-1.5 text-[8px] font-medium uppercase tracking-[0.22em] text-gold-dark backdrop-blur">
          Al Rashidiya 3 · Ajman
        </span>
        <span className="rounded-full border border-white/40 bg-espresso/70 px-3.5 py-1.5 text-[8px] uppercase tracking-[0.2em] text-ivory backdrop-blur">
          Near Ajman One Towers
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-ivory/95 px-4 py-3 shadow-lg backdrop-blur sm:inset-x-5 sm:bottom-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso text-gold-light">
            <MapPin size={16} />
          </span>
          <div>
            <p className="font-display text-lg leading-tight text-espresso">
              ZAINAB — Al Rashidiya 3
            </p>
            <p className="text-[8px] uppercase tracking-[0.18em] text-muted">
              Opposite Bukhari Restaurant Al Sawan
            </p>
          </div>
        </div>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-dark"
        >
          Open in Maps
          <ArrowUpRight size={12} />
        </a>
      </div>
    </div>
  )
}

export function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <FadeUp>
              <SectionLabel index="11">Visit</SectionLabel>
            </FadeUp>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.95] text-espresso sm:text-6xl">
              <WordReveal text="Come by," />
              <span className="block italic text-gold-dark">
                <WordReveal text="say hello." delay={0.08} />
              </span>
            </h2>

            <FadeUp delay={0.12}>
              <p className="mt-5 max-w-md text-[15px] font-light leading-[1.9] text-muted">
                A women-owned salon on Abdullah Ibn Aboud Street, opposite
                Bukhari Restaurant Al Sawan. Look for the Zainab sign — near
                Ajman One Towers.
              </p>
            </FadeUp>

            <div className="mt-8 space-y-6">
              <FadeUp delay={0.16} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold-dark">
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                    Where
                  </p>
                  <p className="mt-1 max-w-xs text-[14px] font-light leading-relaxed text-espresso/80">
                    {SITE.address}
                    <span className="mt-1 block text-[11px] text-muted">
                      {SITE.landmark}
                    </span>
                  </p>
                </div>
              </FadeUp>

              <FadeUp delay={0.2} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold-dark">
                  <Clock3 size={17} />
                </span>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                    When
                  </p>
                  <div className="mt-1 space-y-1">
                    {SITE.hours.map((entry) => (
                      <p
                        key={entry.days}
                        className="flex flex-wrap gap-x-2 text-[13px] font-light text-espresso/75"
                      >
                        <span>{entry.days}</span>
                        <span className="text-gold-dark/60">·</span>
                        <span>{entry.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.24} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold-dark">
                  <Phone size={17} />
                </span>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                    Talk
                  </p>
                  <a
                    href={`tel:${SITE.phoneDial}`}
                    className="mt-1 block text-[14px] font-light text-espresso/80 transition-colors hover:text-gold-dark"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[11px] italic text-muted">
                    WhatsApp is fastest — message before you come.
                  </p>
                </div>
              </FadeUp>

              <FadeUp delay={0.28} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold-dark">
                  <HeartHandshake size={17} />
                </span>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                    Good to know
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-[13px] font-light leading-relaxed text-espresso/75">
                    <Accessibility size={13} className="shrink-0 text-gold-dark" />
                    Wheelchair-accessible seating
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    Women-owned · Open seven days · Walk in or message
                  </p>
                </div>
              </FadeUp>
            </div>

            <FadeUp delay={0.32} className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-espresso px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-dark"
              >
                <Navigation size={14} />
                Get directions
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-gold/10"
              >
                Chat on WhatsApp
              </a>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <StylisedMap />
            </FadeUp>
            <FadeUp delay={0.18} className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg font-light italic text-espresso/70">
                “Look for the Zainab sign — you’re in the right place.”
              </p>
              <p className="text-[8px] uppercase tracking-[0.22em] text-muted">
                {SITE.city} · United Arab Emirates
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
