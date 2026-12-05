import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { SERVICES, SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'
import { Mashrabiya } from './Mashrabiya'

type BookingProps = {
  selectedService: string
  onServiceChange: (service: string) => void
}

const TIMES = [
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '4:00 PM',
  '6:00 PM',
  '8:00 PM',
  '9:30 PM',
]

function WhatsAppIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63zM12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0z" />
    </svg>
  )
}

export function Booking({ selectedService, onServiceChange }: BookingProps) {
  const today = new Date().toISOString().split('T')[0]

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: selectedService,
    date: '',
    time: '11:00 AM',
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const [message, setMessage] = useState('')
  const [lastUrl, setLastUrl] = useState('')

  useEffect(() => {
    setForm((current) => ({ ...current, service: selectedService }))
  }, [selectedService])

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (status === 'error') {
      setStatus('idle')
      setMessage('')
    }
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const digits = form.phone.replace(/\D/g, '')

    if (!form.name.trim() || digits.length < 7) {
      setStatus('error')
      setMessage('Please add your name and a valid WhatsApp number.')
      return
    }

    const text = [
      `Hello ZAINAB Ladies Saloon ✦`,
      '',
      'I would like to book an appointment.',
      '',
      `Name: ${form.name.trim()}`,
      `Service: ${form.service}`,
      `Preferred date: ${form.date || 'Flexible'}`,
      `Preferred time: ${form.time}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
      '',
      'Sent from the ZAINAB website',
    ]
      .filter(Boolean)
      .join('\n')

    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
    setLastUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('done')
    setMessage('')
  }

  const reset = () => {
    setForm({
      name: '',
      phone: '',
      service: selectedService,
      date: '',
      time: '11:00 AM',
      notes: '',
    })
    setStatus('idle')
    setMessage('')
    setLastUrl('')
  }

  return (
    <section
      id="book"
      className="relative overflow-hidden bg-cream py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="relative mx-auto max-w-[1420px] px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-[2rem] border border-gold/35 shadow-[0_50px_110px_-60px_rgba(30,23,18,0.75)] lg:grid lg:grid-cols-12">
          <div className="relative overflow-hidden bg-espresso p-7 text-ivory sm:p-10 lg:col-span-5 lg:p-11">
            <Mashrabiya opacity={0.07} />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-[70px]" />

            <div className="relative">
              <FadeUp>
                <SectionLabel index="10" light>
                  Reservations
                </SectionLabel>
              </FadeUp>

              <h2 className="mt-5 font-display text-[2.8rem] font-light leading-[0.95] sm:text-5xl">
                <WordReveal text="Book like" />
                <span className="block italic text-gold-light">
                  <WordReveal text="you mean it." delay={0.08} />
                </span>
              </h2>

              <FadeUp delay={0.12}>
                <p className="mt-5 max-w-sm text-[14px] font-light leading-[1.85] text-ivory/60">
                  Pick a service, drop your number. We confirm on WhatsApp and
                  answer any questions before you come — no guessing, no
                  surprise price at the counter.
                </p>
              </FadeUp>

              <div className="mt-8 space-y-4 border-y border-white/10 py-6">
                <div className="flex gap-3">
                  <Clock3 size={15} className="mt-0.5 shrink-0 text-gold-light" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                      Opening hours
                    </p>
                    <p className="mt-1 text-[13px] font-light text-ivory/80">
                      Daily 11 AM — 11 PM · Monday until 11:30 PM
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold-light" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                      Find us
                    </p>
                    <p className="mt-1 text-[13px] font-light text-ivory/80">
                      {SITE.address}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone size={15} className="mt-0.5 shrink-0 text-gold-light" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                      Prefer to talk?
                    </p>
                    <a
                      href={`tel:${SITE.phoneDial}`}
                      className="mt-1 block text-[13px] font-light text-ivory/80 transition-colors hover:text-gold-light"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/35 text-gold-light">
                  <ShieldCheck size={15} />
                </span>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/50">
                  Prices confirmed before we start
                </p>
              </div>

              <p className="mt-7 font-display text-lg font-light italic text-gold-light/80">
                “Walk in, or message first for the shortest wait.”
              </p>
            </div>
          </div>

          <div className="relative bg-ivory p-6 sm:p-9 lg:col-span-7 lg:p-11">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                  aria-live="polite"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-dark">
                    <Check size={26} />
                  </span>
                  <p className="mt-5 text-[9px] uppercase tracking-[0.3em] text-gold-dark">
                    Request prepared
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-light text-espresso">
                    Shukran, {form.name.split(' ')[0] || 'habibti'}.
                  </h3>
                  <p className="mt-4 max-w-sm text-[14px] font-light leading-relaxed text-muted">
                    Your WhatsApp should be open with the request ready. Send
                    it and we will confirm your appointment and today’s price.
                  </p>

                  <div className="mt-6 w-full max-w-sm rounded-xl border border-gold/30 bg-cream/70 p-4 text-left">
                    <div className="flex justify-between gap-3 border-b border-gold/20 pb-2 text-[11px]">
                      <span className="uppercase tracking-[0.14em] text-muted">Service</span>
                      <span className="text-right font-medium text-espresso">{form.service}</span>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-gold/20 py-2 text-[11px]">
                      <span className="uppercase tracking-[0.14em] text-muted">Date</span>
                      <span className="text-espresso">
                        {form.date
                          ? new Date(`${form.date}T00:00:00`).toLocaleDateString(
                              'en-GB',
                              { day: 'numeric', month: 'short', year: 'numeric' },
                            )
                          : 'Flexible'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 pt-2 text-[11px]">
                      <span className="uppercase tracking-[0.14em] text-muted">Time</span>
                      <span className="text-espresso">{form.time}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={lastUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-dark"
                    >
                      <WhatsAppIcon size={14} />
                      Open WhatsApp again
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="rounded-full border border-gold/40 px-5 py-3 text-[9px] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-gold/10"
                    >
                      New request
                    </button>
                  </div>
                  <p className="mt-5 text-[9px] uppercase tracking-[0.18em] text-muted">
                    Bookings are handled on WhatsApp · Zainab Ladies Saloon
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.3em] text-gold-dark">
                        A chair is waiting
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-light text-espresso">
                        Appointment request
                      </h3>
                    </div>
                    <span className="mt-1 grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold-dark">
                      <CalendarDays size={18} />
                    </span>
                  </div>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Your name
                      </span>
                      <input
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="e.g. Mariam S."
                        autoComplete="name"
                        className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/30 focus:border-gold focus:bg-white"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Phone / WhatsApp
                      </span>
                      <input
                        value={form.phone}
                        onChange={(event) => update('phone', event.target.value)}
                        placeholder="05x xxx xxxx"
                        inputMode="tel"
                        autoComplete="tel"
                        className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/30 focus:border-gold focus:bg-white"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Service
                      </span>
                      <select
                        value={form.service}
                        onChange={(event) => {
                          update('service', event.target.value)
                          onServiceChange(event.target.value)
                        }}
                        className="mt-1.5 w-full appearance-none rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors focus:border-gold focus:bg-white"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.name} value={service.name}>
                            {service.name}
                            {service.price === null
                              ? ' — ask us'
                              : ` — ${service.price} AED`}
                          </option>
                        ))}
                        <option value="Moroccan Bath">
                          Moroccan Bath — ask us
                        </option>
                        <option value="Nail Extensions">
                          Nail Extensions — ask us
                        </option>
                        <option value="Bridal Henna">
                          Bridal Henna — ask us
                        </option>
                        <option value="Other / consultation">
                          Other / consultation
                        </option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Preferred date
                      </span>
                      <input
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(event) => update('date', event.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors focus:border-gold focus:bg-white"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Preferred time
                      </span>
                      <select
                        value={form.time}
                        onChange={(event) => update('time', event.target.value)}
                        className="mt-1.5 w-full appearance-none rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors focus:border-gold focus:bg-white"
                      >
                        {TIMES.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
                        Anything we should know? <span className="normal-case tracking-normal text-espresso/35">(optional)</span>
                      </span>
                      <textarea
                        value={form.notes}
                        onChange={(event) => update('notes', event.target.value)}
                        placeholder="HydraFacial, keratin, henna, a big day…"
                        rows={3}
                        className="mt-1.5 w-full resize-none rounded-xl border border-gold/30 bg-white/60 px-4 py-3.5 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/30 focus:border-gold focus:bg-white"
                      />
                    </label>
                  </div>

                  {status === 'error' && (
                    <p
                      className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700"
                      role="alert"
                    >
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-wa px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-[#256345] hover:shadow-[0_20px_40px_-20px_rgba(47,122,88,0.8)] sm:text-[11px]"
                  >
                    <WhatsAppIcon size={17} />
                    Reserve on WhatsApp
                  </button>

                  <p className="mt-4 text-center text-[9px] leading-relaxed text-muted">
                    By sending a request you agree to be contacted on WhatsApp
                    for confirmation. No spam, promise.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <FadeUp delay={0.1} className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-[8px] uppercase tracking-[0.22em] text-muted">
            Women-owned · Open 7 days · Al Rashidiya 3
          </p>
          <a
            href="#gallery"
            className="group inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-gold-dark"
          >
            Planning a bridal look?
            <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
