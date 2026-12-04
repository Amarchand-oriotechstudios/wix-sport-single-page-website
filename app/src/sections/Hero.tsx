import { ArrowRight, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center bg-ink">
      <img
        src="/assets/hero-tackle.jpg"
        alt="Rugby league players contesting a tackle on the field"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ink/60 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            2027 Summer Holiday Performance Sessions — Expressions of Interest Open
          </p>

          <h1 className="font-display text-4xl font-black leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Australia&apos;s Next Generation{' '}
            <span className="text-brand">Starts Here.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Elite rugby league development programs for boys and girls aged 10–17,
            led by former NRL player and coach Josh Hodgson and a team of
            experienced rugby league and athletic development coaches. We build
            sporting ability, confidence and character — on and off the field.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 bg-brand px-8 text-base font-bold text-white transition-transform hover:bg-brand-dark"
            >
              <a href="#register">
                Register Your Interest
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/40 px-8 text-base font-bold text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#programs">Explore Our Programs</a>
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-white/70">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Ages
              </dt>
              <dd className="font-display text-xl font-extrabold text-white">10–17</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Streams
              </dt>
              <dd className="font-display text-xl font-extrabold text-white">Male &amp; Female</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Led By
              </dt>
              <dd className="font-display text-xl font-extrabold text-white">NRL Experience</dd>
            </div>
          </dl>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to introduction"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/60 transition-colors hover:text-white md:block"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
