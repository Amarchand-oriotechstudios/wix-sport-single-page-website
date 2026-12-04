import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/Reveal'

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            Your Athlete Development Journey{' '}
            <span className="text-brand">Starts Here.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
            Limited places across male and female streams. Secure your
            athlete&apos;s opportunity today.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-14 bg-brand px-10 text-lg font-bold text-white hover:bg-brand-dark"
          >
            <a href="#register">
              Register Your Interest Today
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
