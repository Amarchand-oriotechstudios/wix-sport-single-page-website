import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Why Us', href: '#why' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/60 bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 text-white"
          aria-label="Athlete Australia — back to top"
        >
          <span className="inline-block h-6 w-2 -skew-x-12 bg-brand" aria-hidden="true" />
          <span className="font-display text-lg font-extrabold tracking-wide">
            ATHLETE<span className="text-brand"> AUSTRALIA</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <Button asChild className="bg-brand font-bold text-white hover:bg-brand-dark">
            <a href="#register">Register Your Interest</a>
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="border-ink-line bg-ink text-white">
            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-4 py-3 text-base font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <Button
                asChild
                className="mt-4 bg-brand font-bold text-white hover:bg-brand-dark"
              >
                <a href="#register" onClick={() => setOpen(false)}>
                  Register Your Interest
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
