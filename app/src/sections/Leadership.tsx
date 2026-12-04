import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/Reveal'

const CREDENTIALS = [
  'Programs led by Josh Hodgson — former NRL player and coach',
  'A team of experienced rugby league and athletic development coaches',
  'Coaching informed by elite-level playing and coaching experience',
  'A genuine commitment to athlete wellbeing, not just performance',
]

export function Leadership() {
  return (
    <section id="coaching" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <img
              src="/assets/coach-team.jpg"
              alt="A coach speaking with a junior sporting team"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-xl"
              loading="lazy"
            />
            <div className="absolute -right-5 -top-5 hidden rounded-lg bg-ink px-5 py-4 text-white shadow-lg sm:block">
              <p className="font-display text-2xl font-black text-brand">NRL</p>
              <p className="text-xs font-bold uppercase tracking-wider">
                Playing &amp; coaching experience
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Leadership &amp; Coaching
            </p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
              Coached by people who have been there.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Athlete Australia programs are led by Josh Hodgson, a former NRL
              player and coach, alongside a team of experienced rugby league and
              athletic development coaches. That elite experience shapes every
              session — the standards, the detail and the care behind the
              coaching.
            </p>
            <ul className="mt-6 space-y-3">
              {CREDENTIALS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base font-semibold text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 bg-brand px-8 text-base font-bold text-white hover:bg-brand-dark"
            >
              <a href="#register">Train With Our Team</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
