import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const PROGRAMS = [
  {
    title: 'Rugby League Development',
    image: '/assets/scrum.jpg',
    alt: 'Rugby league players bound together in a scrum',
    tag: 'Ages 10–17',
    description:
      'Structured rugby league training programs for male and female athletes aged 10–17, focused on core skills, game understanding and match-ready confidence.',
  },
  {
    title: 'Athletic Development',
    image: '/assets/sprint.jpg',
    alt: 'An athlete driving out of starting blocks on a running track',
    tag: 'Performance',
    description:
      'Speed, strength and conditioning delivered by experienced athletic development coaches, building the physical foundations every young rugby league athlete needs.',
  },
  {
    title: 'School Holiday Clinics',
    image: '/assets/kids-clinic.jpg',
    alt: 'Junior athletes training together on a grass field',
    tag: 'EOIs Open — Summer 2027',
    highlight: true,
    description:
      '2027 Summer Holiday Rugby League Performance Sessions are now open for expressions of interest, with limited places across male and female streams.',
  },
  {
    title: 'Mentoring & Leadership',
    image: '/assets/coach-mentor.jpg',
    alt: 'A coach encouraging a group of young athletes',
    tag: 'Character',
    description:
      'Positive mentoring that develops leadership, accountability and resilience — the qualities that carry athletes through sport and life beyond it.',
  },
]

export function Programs() {
  return (
    <section id="programs" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">
            Our Programs
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
            Dedicated rugby league training programs.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Every Athlete Australia program is designed to develop more than
            sporting ability — skill, athletic performance and character, together.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program, i) => (
            <Reveal key={program.title} delay={i * 80} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative">
                  <img
                    src={program.image}
                    alt={program.alt}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                      program.highlight
                        ? 'bg-gold text-ink'
                        : 'bg-ink/85 text-white'
                    }`}
                  >
                    {program.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {program.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                    {program.description}
                  </p>
                  <a
                    href="#register"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand transition-colors hover:text-brand-dark"
                  >
                    Register your interest
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
