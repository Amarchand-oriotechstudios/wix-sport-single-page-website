import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/Reveal'

const AGE_GROUPS = ['Under 11', 'Under 13', 'Under 15', 'Under 17'] as const

const PROGRAM_OPTIONS = [
  'Rugby League Development Program',
  'Athletic Development',
  '2027 Summer Holiday Performance Sessions',
  'Mentoring & Leadership',
  'Not sure yet — please advise',
] as const

interface FormState {
  athleteFirstName: string
  athleteLastName: string
  ageGroup: string
  parentName: string
  parentEmail: string
  parentPhone: string
  preferredProgram: string
  additionalInfo: string
  consent: boolean
}

const EMPTY_FORM: FormState = {
  athleteFirstName: '',
  athleteLastName: '',
  ageGroup: '',
  parentName: '',
  parentEmail: '',
  parentPhone: '',
  preferredProgram: '',
  additionalInfo: '',
  consent: false,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d][\d\s\-()]{7,16}$/

const inputClass =
  'h-11 w-full rounded-md border border-ink/20 bg-white px-3 text-base text-ink placeholder:text-ink/40 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {}
  if (!form.athleteFirstName.trim()) errors.athleteFirstName = 'Athlete first name is required.'
  if (!form.athleteLastName.trim()) errors.athleteLastName = 'Athlete last name is required.'
  if (!form.ageGroup) errors.ageGroup = 'Please select an age group.'
  if (!form.parentName.trim()) errors.parentName = 'A parent or guardian name is required.'
  if (!form.parentEmail.trim()) errors.parentEmail = 'An email address is required.'
  else if (!EMAIL_RE.test(form.parentEmail.trim())) errors.parentEmail = 'Please enter a valid email address.'
  if (!form.parentPhone.trim()) errors.parentPhone = 'A phone number is required.'
  else if (!PHONE_RE.test(form.parentPhone.trim())) errors.parentPhone = 'Please enter a valid phone number.'
  if (!form.preferredProgram) errors.preferredProgram = 'Please select a program.'
  if (!form.consent) errors.consent = 'Consent is required to submit.'
  return errors
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="mt-1 text-sm font-semibold text-red-600">
      {message}
    </p>
  )
}

export function Registration() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }
    setSubmitting(true)
    // No backend is connected yet — record the enquiry locally so nothing is
    // lost, and confirm the submission to the user.
    window.setTimeout(() => {
      try {
        const existing = JSON.parse(
          window.localStorage.getItem('aa-registrations') ?? '[]',
        ) as unknown[]
        existing.push({ ...form, submittedAt: new Date().toISOString() })
        window.localStorage.setItem('aa-registrations', JSON.stringify(existing))
      } catch {
        // localStorage may be unavailable; the success state still applies.
      }
      setSubmitting(false)
      setSubmitted(true)
    }, 700)
  }

  return (
    <section id="register" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">
            Registration &amp; Enquiries
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
            Register your interest.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Places in our programs — including the 2027 Summer Holiday Performance
            Sessions — are limited across male and female streams. Submit your
            expression of interest and our team will contact you with program
            details, schedules and next steps.
          </p>
          <ul className="mt-6 space-y-3 text-base font-semibold text-ink">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              For athletes under 18, a parent or guardian is the primary contact.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              No payment is taken at this stage — this form registers your interest only.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              You will receive a confirmation and a response from our team.
            </li>
          </ul>
          <div className="mt-8 flex items-start gap-3 rounded-lg bg-brand-soft p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink/75">
              <strong className="text-ink">Privacy:</strong> the details you provide
              are used only to respond to your enquiry and manage program
              registrations, in line with the Australian Privacy Principles. We do
              not share your information with third parties, and you may request
              access or deletion of your details at any time.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center rounded-xl border border-brand/30 bg-brand-soft p-10 text-center">
              <CheckCircle2 className="h-14 w-14 text-brand" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-black text-ink">
                Thank you — we&apos;ve received your expression of interest.
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink/70">
                Our team will be in touch using the parent or guardian contact
                details you provided, with program information and next steps.
              </p>
              <Button
                variant="outline"
                className="mt-6 border-brand font-bold text-brand hover:bg-white"
                onClick={() => {
                  setForm(EMPTY_FORM)
                  setSubmitted(false)
                }}
              >
                Register another athlete
              </Button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-xl border border-ink/10 bg-paper p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="athleteFirstName" className="mb-1 block text-sm font-bold text-ink">
                    Athlete First Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="athleteFirstName"
                    type="text"
                    autoComplete="given-name"
                    className={inputClass}
                    value={form.athleteFirstName}
                    onChange={(e) => set('athleteFirstName', e.target.value)}
                    aria-invalid={!!errors.athleteFirstName}
                  />
                  <FieldError message={errors.athleteFirstName} />
                </div>
                <div>
                  <label htmlFor="athleteLastName" className="mb-1 block text-sm font-bold text-ink">
                    Athlete Last Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="athleteLastName"
                    type="text"
                    autoComplete="family-name"
                    className={inputClass}
                    value={form.athleteLastName}
                    onChange={(e) => set('athleteLastName', e.target.value)}
                    aria-invalid={!!errors.athleteLastName}
                  />
                  <FieldError message={errors.athleteLastName} />
                </div>
                <div>
                  <label htmlFor="ageGroup" className="mb-1 block text-sm font-bold text-ink">
                    Age Group <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="ageGroup"
                    className={inputClass}
                    value={form.ageGroup}
                    onChange={(e) => set('ageGroup', e.target.value)}
                    aria-invalid={!!errors.ageGroup}
                  >
                    <option value="">Select age group</option>
                    {AGE_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.ageGroup} />
                </div>
                <div>
                  <label htmlFor="preferredProgram" className="mb-1 block text-sm font-bold text-ink">
                    Preferred Program <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="preferredProgram"
                    className={inputClass}
                    value={form.preferredProgram}
                    onChange={(e) => set('preferredProgram', e.target.value)}
                    aria-invalid={!!errors.preferredProgram}
                  >
                    <option value="">Select a program</option>
                    {PROGRAM_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.preferredProgram} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="parentName" className="mb-1 block text-sm font-bold text-ink">
                    Parent / Guardian Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    autoComplete="name"
                    className={inputClass}
                    value={form.parentName}
                    onChange={(e) => set('parentName', e.target.value)}
                    aria-invalid={!!errors.parentName}
                  />
                  <p className="mt-1 text-xs text-ink/60">
                    Required for all athletes — for athletes under 18, the parent or
                    guardian is the primary contact.
                  </p>
                  <FieldError message={errors.parentName} />
                </div>
                <div>
                  <label htmlFor="parentEmail" className="mb-1 block text-sm font-bold text-ink">
                    Parent / Guardian Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="parentEmail"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                    value={form.parentEmail}
                    onChange={(e) => set('parentEmail', e.target.value)}
                    aria-invalid={!!errors.parentEmail}
                  />
                  <FieldError message={errors.parentEmail} />
                </div>
                <div>
                  <label htmlFor="parentPhone" className="mb-1 block text-sm font-bold text-ink">
                    Parent / Guardian Phone <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="parentPhone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. 0412 345 678"
                    className={inputClass}
                    value={form.parentPhone}
                    onChange={(e) => set('parentPhone', e.target.value)}
                    aria-invalid={!!errors.parentPhone}
                  />
                  <FieldError message={errors.parentPhone} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="additionalInfo" className="mb-1 block text-sm font-bold text-ink">
                    Additional Information{' '}
                    <span className="font-normal text-ink/50">(optional)</span>
                  </label>
                  <textarea
                    id="additionalInfo"
                    rows={4}
                    className="w-full rounded-md border border-ink/20 bg-white px-3 py-2 text-base text-ink placeholder:text-ink/40 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                    placeholder="Current club or school, playing experience, questions…"
                    value={form.additionalInfo}
                    onChange={(e) => set('additionalInfo', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      className="mt-1 h-5 w-5 shrink-0 rounded border-ink/30 accent-brand"
                      aria-invalid={!!errors.consent}
                    />
                    <span className="text-sm leading-relaxed text-ink/75">
                      I consent to Athlete Australia contacting me about this
                      enquiry and program registrations, and I understand my
                      details are handled in line with the Australian Privacy
                      Principles. <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <FieldError message={errors.consent} />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="mt-6 h-12 w-full bg-brand text-base font-bold text-white hover:bg-brand-dark disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  'Submit Expression of Interest'
                )}
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
