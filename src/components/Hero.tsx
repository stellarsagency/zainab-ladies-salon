import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { SITE, STATS } from '../data/site'
import { asset } from '../lib/asset'
import { EASE } from './Reveal'

function Headline() {
  const letters = Array.from(SITE.brand)

  return (
    <h1
      aria-label={SITE.brand}
      className="mt-5 font-display font-light leading-[0.82] tracking-[0.045em] text-espresso"
      style={{ fontSize: 'clamp(3.9rem, 9.2vw, 9.6rem)' }}
    >
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block transition-colors duration-500 hover:text-gold-dark"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              delay: 0.28 + index * 0.055,
              duration: 1,
              ease: EASE,
            }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </h1>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -55])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])

  const rotateX = useSpring(0, { stiffness: 90, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 90, damping: 18 })

  const handleTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(x * 7)
    rotateX.set(y * -7)
  }

  const resetTilt = () => {
    rotateY.set(0)
    rotateX.set(0)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory"
    >
      <div className="pointer-events-none absolute -right-24 -top-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.19),transparent_66%)]" />
      <div className="pointer-events-none absolute -left-40 top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(199,140,140,0.12),transparent_70%)]" />
      <div
        className="pointer-events-none absolute -left-10 top-24 select-none font-arabic text-[30vw] leading-none text-espresso/[0.032] lg:top-10"
        dir="rtl"
        aria-hidden="true"
      >
        لوميير
      </div>
      <div className="pointer-events-none absolute inset-0 grain opacity-70" />

      <div className="relative mx-auto max-w-[1500px] px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <motion.div
            className="relative z-10 lg:col-span-6"
            style={{ y: contentY, opacity: contentOpacity }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
              className="flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.34em] text-gold-dark sm:text-[10px]"
            >
              <span className="h-px w-10 bg-gold" />
              {SITE.descriptor} — {SITE.city}, UAE
            </motion.div>

            <Headline />

            <div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-2 sm:mt-4">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8, ease: EASE }}
                className="font-arabic text-3xl leading-none text-gold-dark sm:text-4xl"
                dir="rtl"
              >
                {SITE.arabic}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                className="text-[9px] uppercase tracking-[0.32em] text-espresso/45 sm:text-[10px]"
              >
                {SITE.locations}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.9, ease: EASE }}
              className="mt-7 max-w-[520px] text-[15px] font-light leading-[1.85] text-muted sm:text-base"
            >
              A women-owned ladies saloon in Al Rashidiya 3 — HydraFacials,
              hair, henna and honest prices, open seven days a week until
              11 PM.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#book"
                className="group inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-all duration-500 hover:bg-gold-dark hover:shadow-[0_18px_40px_-18px_rgba(150,115,58,0.8)] sm:text-[11px]"
              >
                Book an appointment
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full border border-gold/40 px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors duration-500 hover:border-gold hover:bg-gold/10 sm:text-[11px]"
              >
                See the price list
                <ArrowDown
                  size={14}
                  className="transition-transform duration-500 group-hover:translate-y-0.5"
                />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.9 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] uppercase tracking-[0.2em] text-espresso/50"
            >
              <span className="flex items-center gap-2">
                <Sparkles size={11} className="text-gold" /> Women-owned
              </span>
              <span className="hidden h-2.5 w-px bg-espresso/20 sm:block" />
              <span>Open 7 days</span>
              <span className="hidden h-2.5 w-px bg-espresso/20 sm:block" />
              <span>Al Rashidiya 3</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.9, ease: EASE }}
              className="mt-9 grid max-w-[520px] grid-cols-3 divide-x divide-gold/25 border-y border-gold/25 py-5"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                  <p className="font-display text-3xl font-medium leading-none text-gold-dark sm:text-4xl">
                    {stat.value}
                    {'star' in stat && stat.star && (
                      <span className="ml-0.5 align-top text-base text-gold">★</span>
                    )}
                  </p>
                  <p className="mt-2 text-[8px] uppercase tracking-[0.22em] text-espresso/50 sm:text-[9px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="relative lg:col-span-6">
            <motion.div style={{ y: imageY }} className="relative">
              <div className="relative mx-auto w-full max-w-[540px] lg:max-w-[570px]">
                <div className="pointer-events-none absolute -inset-3 arch border border-gold/25 sm:-inset-4" />

                <motion.div
                  initial={{ clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ clipPath: 'inset(0 0 0% 0)' }}
                  transition={{ delay: 0.4, duration: 1.25, ease: EASE }}
                  className="arch relative overflow-hidden border border-gold/30 shadow-[0_50px_100px_-45px_rgba(30,23,18,0.55)]"
                  onPointerMove={handleTilt}
                  onPointerLeave={resetTilt}
                  style={{
                    rotateX,
                    rotateY,
                    transformPerspective: 1200,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.img
                    src={asset('images/henna.webp')}
                    alt="Hand-drawn henna at Zainab Ladies Saloon, Al Rashidiya 3, Ajman"
                    className="h-[430px] w-full object-cover object-center sm:h-[560px] lg:h-[625px]"
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.8, delay: 0.4, ease: EASE }}
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-espresso/10" />

                  <div className="absolute inset-x-0 top-5 flex flex-col items-center gap-2 px-4 sm:top-7">
                    <span className="rounded-full border border-white/25 bg-espresso/35 px-3.5 py-1.5 text-[8px] uppercase tracking-[0.22em] text-ivory backdrop-blur-md sm:text-[9px]">
                      Al Rashidiya 3 · Ajman
                    </span>
                    <span className="rounded-full border border-gold/30 bg-ivory/90 px-3.5 py-1.5 text-[8px] uppercase tracking-[0.2em] text-gold-dark backdrop-blur-md sm:text-[9px]">
                      Women-owned · Open 7 days
                    </span>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                    <div>
                      <p className="font-display text-xl font-light italic text-ivory sm:text-2xl">
                        Henna, hand-drawn
                      </p>
                      <p className="mt-0.5 text-[8px] uppercase tracking-[0.28em] text-ivory/65 sm:text-[9px]">
                        Bridal · party · everyday
                      </p>
                    </div>
                    <span className="hidden rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-ivory backdrop-blur sm:block">
                      Walk in or message
                    </span>
                  </div>
                </motion.div>

                <div className="absolute -right-3 top-6 grid h-[104px] w-[104px] place-items-center sm:-right-8 sm:top-10 sm:h-[132px] sm:w-[132px]">
                  <div className="absolute inset-0 animate-spin-slow">
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      <defs>
                        <path
                          id="hero-orbit"
                          d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
                        />
                      </defs>
                      <text className="fill-espresso/70 text-[6.6px] uppercase tracking-[0.32em]">
                        <textPath href="#hero-orbit">
                          Zainab · Ladies Saloon · Ajman ·
                        </textPath>
                      </text>
                    </svg>
                  </div>
                  <span className="grid h-[68px] w-[68px] place-items-center rounded-full border border-gold/40 bg-ivory/90 backdrop-blur-md sm:h-[86px] sm:w-[86px]">
                    <Sparkles size={22} className="text-gold-dark" />
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.45, duration: 0.9, ease: EASE }}
                  className="absolute -bottom-7 -left-1 flex items-center gap-3 rounded-2xl border border-gold/30 bg-ivory/95 px-4 py-3 shadow-[0_24px_50px_-25px_rgba(30,23,18,0.5)] backdrop-blur-xl sm:-left-8"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso font-display text-lg text-gold-light">
                    4.6
                  </span>
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-espresso">
                      238 Google reviews
                    </span>
                    <span className="mt-0.5 block text-[8px] uppercase tracking-[0.18em] text-muted">
                      4.6 rating · women-owned
                    </span>
                  </span>
                </motion.div>
              </div>

            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-14 hidden items-center justify-between border-t border-gold/20 pt-5 text-[9px] uppercase tracking-[0.26em] text-espresso/45 lg:flex"
        >
          <span className="flex items-center gap-3">
            <span className="relative h-8 w-px overflow-hidden bg-gold/20">
              <span className="absolute inset-x-0 top-0 h-3 animate-[float-soft_2.4s_ease-in-out_infinite] bg-gold" />
            </span>
            Scroll to explore the salon
          </span>
          <span className="font-display text-sm italic tracking-normal text-gold-dark">
            HydraFacial · Hair · Henna · Nails
          </span>
          <span>Women-owned · Ajman, UAE</span>
        </motion.div>
      </div>
    </section>
  )
}
