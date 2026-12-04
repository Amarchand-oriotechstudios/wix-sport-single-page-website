import {
  Activity,
  ClipboardCheck,
  Flag,
  GraduationCap,
  Handshake,
  Shield,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const VALUES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Zap,
    title: 'Confidence',
    description: 'Backing your ability, your decisions and your potential.',
  },
  {
    icon: Target,
    title: 'Discipline',
    description: 'Showing up prepared, focused and committed to the work.',
  },
  {
    icon: ClipboardCheck,
    title: 'Accountability',
    description: 'Owning your effort, your standards and your results.',
  },
  {
    icon: Flag,
    title: 'Leadership',
    description: 'Setting the standard for your team, on and off the field.',
  },
  {
    icon: Handshake,
    title: 'Respect',
    description: 'For teammates, coaches, officials and the game itself.',
  },
  {
    icon: Shield,
    title: 'Resilience',
    description: 'Rising through setbacks and coming back stronger.',
  },
  {
    icon: Activity,
    title: 'Athletic Development',
    description: 'Building speed, strength and skills the right way.',
  },
  {
    icon: GraduationCap,
    title: 'Positive Mentoring',
    description: 'Guidance from coaches who invest in every athlete.',
  },
]

export function Values() {
  return (
    <section id="why" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">
            Why Athlete Australia
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-white sm:text-4xl">
            We build more than athletes.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Success in sport begins with strong character. These eight values are
            coached into every session, every drill and every interaction.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 60} className="h-full">
              <div className="h-full rounded-xl border border-ink-line bg-ink-soft p-6 transition-colors hover:border-brand/50">
                <value.icon className="h-7 w-7 text-brand" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
