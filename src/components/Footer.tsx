import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react'
import { NAV, SERVICES, SITE } from '../data/site'
import { Mashrabiya } from './Mashrabiya'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory">
      <div className="h-px w-full gold-line" />
      <Mashrabiya opacity={0.05} />
      <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[90px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 pb-8 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#top" className="inline-block">
              <p className="font-display text-4xl font-light tracking-[0.18em] text-ivory">
                {SITE.brand}
              </p>
            </a>
            <p className="mt-1 font-arabic text-xl text-gold/80" dir="rtl">
              {SITE.arabic}
            </p>
            <p className="mt-2 text-[8px] uppercase tracking-[0.32em] text-gold/70">
              {SITE.descriptor} · {SITE.city}, UAE
            </p>
            <p className="mt-5 max-w-xs text-[13px] font-light leading-[1.8] text-ivory/50">
              HydraFacials, hair, henna and honest prices in Al Rashidiya 3,
              Ajman. Women-owned, open seven days a week.
            </p>
            <p className="mt-5 font-display text-lg font-light italic text-gold-light/70">
              “Good treatments. Honest prices.”
            </p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-gold/25 text-gold-light/75 transition-colors hover:border-gold hover:text-gold-light"
                aria-label="Google reviews"
              >
                <Star size={14} />
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-gold/25 text-gold-light/75 transition-colors hover:border-gold hover:text-gold-light"
                aria-label="Google Maps"
              >
                <MapPin size={14} />
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-gold/25 text-gold-light/75 transition-colors hover:border-gold hover:text-gold-light"
                aria-label="WhatsApp"
              >
                <MessageCircle size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-gold/80">
              Wander
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[12px] font-light text-ivory/55 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-gold/80">
              On the price list
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.name}>
                  <a
                    href="#menu"
                    className="group flex items-baseline justify-between gap-3 text-[12px] font-light text-ivory/55 transition-colors hover:text-gold-light"
                  >
                    <span>{service.name}</span>
                    <span className="shrink-0 text-[10px] text-gold/60">
                      {service.price === null ? 'Ask' : `${service.price} AED`}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-gold/80">
              Find us
            </p>
            <ul className="mt-4 space-y-3 text-[12px] font-light text-ivory/55">
              <li className="flex gap-2.5">
                <MapPin size={13} className="mt-0.5 shrink-0 text-gold/70" />
                <span>
                  {SITE.address}
                  <span className="mt-1 block text-[10px] leading-relaxed text-ivory/35">
                    {SITE.landmark}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneDial}`}
                  className="flex gap-2.5 transition-colors hover:text-gold-light"
                >
                  <Phone size={13} className="mt-0.5 shrink-0 text-gold/70" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-gold-light"
                >
                  <MessageCircle size={13} className="mt-0.5 shrink-0 text-gold/70" />
                  WhatsApp the salon
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[11px] font-light leading-relaxed text-ivory/40">
              Open 7 days · 11 AM — 11 PM
              <br />
              Monday until 11:30 PM
              <br />
              Women-owned · Al Rashidiya 3
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[8px] uppercase tracking-[0.2em] text-ivory/35">
            © 2026 {SITE.brand} — {SITE.descriptor}, {SITE.city}, UAE
          </p>
          <p className="text-[8px] uppercase tracking-[0.18em] text-ivory/30">
            Demo experience · crafted for presentation
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] text-gold/70 transition-colors hover:text-gold-light"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-gold/25 transition-colors group-hover:border-gold/60">
              <ArrowUp size={11} />
            </span>
          </a>
        </div>

        <div className="mt-10 overflow-hidden">
          <p
            className="select-none whitespace-nowrap text-center font-display leading-[0.8] text-transparent"
            style={{
              fontSize: 'clamp(4rem, 17vw, 15rem)',
              WebkitTextStroke: '1px rgba(198,161,91,0.22)',
            }}
            aria-hidden="true"
          >
            {SITE.brand}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="text-[8px] uppercase tracking-[0.2em] text-ivory/25">
            Crafted by Stellars Digital · 2026
          </p>
          <a
            href="#book"
            className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.2em] text-gold/70 hover:text-gold-light"
          >
            Book an appointment <ArrowUpRight size={10} />
          </a>
        </div>
      </div>
    </footer>
  )
}
