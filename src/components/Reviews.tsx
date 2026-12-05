import { motion } from 'motion/react'
import { ArrowUpRight, Star } from 'lucide-react'
import { REVIEWS, SITE } from '../data/site'
import { FadeUp, SectionLabel, WordReveal, EASE } from './Reveal'

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(198,161,91,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <SectionLabel className="justify-center" index="09">
              Google reviews
            </SectionLabel>
          </FadeUp>
          <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] text-espresso sm:text-6xl">
            <WordReveal text="Real reviews." />
            <span className="block italic text-gold-dark">
              <WordReveal text="Real guests." delay={0.08} />
            </span>
          </h2>
          <FadeUp delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[14px] font-light leading-relaxed text-muted">
              Excerpts from public Google reviews. Names shortened. HydraFacial,
              hair colour and a lot of thank-yous.
            </p>
          </FadeUp>
          <FadeUp delay={0.18}>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-gold/35 bg-cream px-5 py-2.5">
              <span className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={12} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className="h-3 w-px bg-gold/40" />
              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-espresso/65">
                {SITE.rating} · {SITE.reviewCount} Google reviews
              </span>
            </div>
          </FadeUp>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: EASE }}
              className={`lift relative flex flex-col rounded-[1.5rem] border border-gold/30 bg-cream/70 p-6 sm:p-7 ${
                index === 1 ? 'md:-translate-y-3' : ''
              }`}
            >
              <span className="pointer-events-none absolute right-5 top-3 font-display text-7xl leading-none text-gold/20">
                “
              </span>

              <span className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} size={11} fill="currentColor" strokeWidth={0} />
                ))}
              </span>

              <blockquote className="mt-4 flex-1 font-display text-[1.15rem] font-light leading-[1.5] text-espresso/85 sm:text-[1.25rem]">
                “{review.text}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-gold/20 pt-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-espresso font-display text-base text-gold-light">
                  {review.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-[12px] font-medium text-espresso">
                    {review.name}
                  </span>
                  <span className="mt-0.5 block text-[8px] uppercase tracking-[0.18em] text-muted">
                    {review.area} · {review.occasion}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <FadeUp delay={0.1} className="mt-9 flex justify-center">
          <a
            href={SITE.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark"
          >
            Read all {SITE.reviewCount} reviews on Google
            <ArrowUpRight
              size={13}
              className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
