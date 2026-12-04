import { Reveal } from '@/components/Reveal'

export function Intro() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Who We Are
            </p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
              A dedicated rugby league academy for Australia&apos;s young athletes.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Athlete Australia is an athlete development organisation with an
              initial focus on rugby league and a long-term vision of developing
              athletes across multiple sports. Our programs are built for boys and
              girls aged 10–17 — and for the parents, clubs and schools who support
              them.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              We believe success in sport begins with strong character. Every
              session is designed to develop more than sporting ability: we coach
              confidence, discipline and leadership so athletes grow on and off
              the field.
            </p>
            <ul className="mt-8 space-y-3 text-base font-semibold text-ink">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                Programs designed for boys and girls aged 10–17
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                Coaching led by former NRL player and coach Josh Hodgson
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                Development across skill, athletic performance, wellbeing and leadership
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <img
              src="/assets/girls-game.jpg"
              alt="Young athletes competing during a rugby league match"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-xl"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-lg bg-brand px-5 py-4 text-white shadow-lg sm:block">
              <p className="font-display text-2xl font-black">10–17</p>
              <p className="text-xs font-bold uppercase tracking-wider">
                Age groups supported
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
