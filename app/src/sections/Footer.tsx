const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Why Us', href: '#why' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Register', href: '#register' },
  { label: 'FAQ', href: '#faq' },
]

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <a href="#top" className="flex items-center gap-2" aria-label="Athlete Australia — back to top">
            <span className="inline-block h-6 w-2 -skew-x-12 bg-brand" aria-hidden="true" />
            <span className="font-display text-lg font-black tracking-wide">
              ATHLETE<span className="text-brand"> AUSTRALIA</span>
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            An Australian athlete development organisation, beginning with rugby
            league — developing sporting ability, confidence and character in the
            next generation.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Explore
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Contact
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            The fastest way to reach our team is through the{' '}
            <a href="#register" className="font-semibold text-brand underline-offset-2 hover:underline">
              registration and enquiry form
            </a>
            .
          </p>
          <a
            href="https://www.athleteaustralia.com.au/"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-white/75 transition-colors hover:text-white"
          >
            www.athleteaustralia.com.au
          </a>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Athlete Australia. All rights reserved.</p>
          <p>Develop the Athlete. Build the Person.</p>
        </div>
      </div>
    </footer>
  )
}
