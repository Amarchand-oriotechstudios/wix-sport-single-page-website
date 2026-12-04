import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from '@/components/Reveal'

const FAQS = [
  {
    question: 'Who can participate in Athlete Australia programs?',
    answer:
      'Our rugby league development programs are designed for boys and girls aged 10–17. Programs are offered across male and female streams, and places are limited to maintain coaching quality.',
  },
  {
    question: 'What age groups are supported?',
    answer:
      'We support junior athletes aged 10–17, typically grouped into Under 11, Under 13, Under 15 and Under 17 age groups. When you register your interest, tell us your athlete\u2019s age group and we\u2019ll advise the best fit.',
  },
  {
    question: 'What programs are available?',
    answer:
      'Programs include Rugby League Development, Athletic Development, School Holiday Clinics and Mentoring & Leadership. The 2027 Summer Holiday Rugby League Performance Sessions are currently open for expressions of interest, with limited places across male and female streams.',
  },
  {
    question: 'Who leads the coaching?',
    answer:
      'Programs are led by Josh Hodgson, a former NRL player and coach, together with a team of experienced rugby league and athletic development coaches.',
  },
  {
    question: 'How do parents register their interest?',
    answer:
      'Use the registration form on this page. For athletes under 18, a parent or guardian is the primary contact. Once submitted, our team will contact you with program details, schedules and next steps.',
  },
  {
    question: 'Where are sessions conducted?',
    answer:
      'Session locations are confirmed for each program intake and are shared with registered families before commencement, along with scheduling and what to bring.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
            Everything parents and athletes ask us.
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i}`}
                className="rounded-xl border border-ink/10 bg-white px-5"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-extrabold text-ink hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-ink/70">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
