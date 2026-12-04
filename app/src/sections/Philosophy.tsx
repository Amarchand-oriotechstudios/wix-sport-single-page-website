import { Reveal } from '@/components/Reveal'

export function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-ink py-24 sm:py-36">
      <img
        src="/assets/rugby-ball.jpg"
        alt="A rugby league ball resting on the field"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="lazy"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-widest text-gold">
            Our Philosophy
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight text-white sm:text-6xl">
            Develop the Athlete.
            <br />
            <span className="text-brand">Build the Person.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
            Excellence on and off the field. Our approach combines elite rugby
            league coaching with wellbeing, leadership and performance insight —
            empowering athletes to reach their full potential, fostering
            resilience and developing the leadership qualities essential for
            success in rugby league and beyond.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
