import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react'
import { Brand } from '@/components/Brand'

const options = ['Competitive exam preparation', 'NEET & JEE preparation', 'School syllabus support', 'Spoken English', 'Computer classes']

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; mobile?: string; course?: string }>({})
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next = {
      name: String(data.get('name') || '').trim() ? undefined : 'Please enter your name.',
      mobile: /^[+\d][\d\s()-]{7,16}$/.test(String(data.get('mobile') || '').trim()) ? undefined : 'Enter a valid mobile number.',
      course: data.get('course') ? undefined : 'Choose a course to enquire about.',
    }
    setErrors(next)
    if (!next.name && !next.mobile && !next.course) setSubmitted(true)
  }
  return <div className="min-h-dvh bg-secondary">
    <header className="border-b border-border bg-background"><nav className="mx-auto flex min-h-20 max-w-content items-center justify-between px-gutter" aria-label="Main navigation"><Link to="/" aria-label="Bodhayani Coaching Center home"><Brand /></Link><Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold"><ArrowLeft size={17} /> Home</Link></nav></header>
    <main className="mx-auto grid max-w-content gap-10 px-gutter py-12 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <section className="self-start lg:sticky lg:top-10"><p className="text-sm font-semibold tracking-wide text-muted-foreground">LET’S TALK ABOUT LEARNING</p><h1 className="mt-4 max-w-lg text-4xl sm:text-5xl">Start with a simple enquiry.</h1><p className="mt-5 max-w-md text-lg text-muted-foreground">Share your details and the course you’re interested in. The form will check your information, but it does not send or save it yet.</p><div className="mt-8 flex items-start gap-4 border-t border-border pt-6"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-background"><BookOpen size={21} /></span><div><h2 className="font-semibold">Courses available</h2><p className="mt-1 text-sm text-muted-foreground">Competitive exams, NEET & JEE, school support, Spoken English and Computer classes.</p></div></div></section>
      <section className="rounded-panel bg-background p-6 shadow-raised sm:p-9" aria-labelledby="form-title">
        {submitted ? <div className="py-8 text-center"><CheckCircle2 className="mx-auto size-12" /><h2 className="mt-5 text-2xl" id="form-title">Details checked</h2><p className="mx-auto mt-3 max-w-sm text-muted-foreground">Your enquiry has not been sent or saved. Please contact the coaching center directly to share these details.</p><button type="button" className="mt-7 min-h-12 rounded-full border border-border px-6 font-semibold hover:bg-secondary" onClick={() => setSubmitted(false)}>Edit my details</button></div> : <><h2 id="form-title" className="text-2xl">Enquire about a course</h2><p className="mt-2 text-sm text-muted-foreground">All fields are required.</p><form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
          <div><label htmlFor="candidate-name" className="mb-2 block text-sm font-semibold">Candidate name</label><input id="candidate-name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} className="min-h-12 w-full rounded-lg border border-input bg-background px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Your full name" onChange={() => errors.name && setErrors((old) => ({ ...old, name: undefined }))} />{errors.name && <p id="name-error" className="mt-1 text-sm text-destructive" role="alert">{errors.name}</p>}</div>
          <div><label htmlFor="candidate-mobile" className="mb-2 block text-sm font-semibold">Mobile number</label><input id="candidate-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'mobile-error' : undefined} className="min-h-12 w-full rounded-lg border border-input bg-background px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Your mobile number" onChange={() => errors.mobile && setErrors((old) => ({ ...old, mobile: undefined }))} />{errors.mobile && <p id="mobile-error" className="mt-1 text-sm text-destructive" role="alert">{errors.mobile}</p>}</div>
          <div><label htmlFor="candidate-course" className="mb-2 block text-sm font-semibold">Course you want</label><select id="candidate-course" name="course" defaultValue="" aria-invalid={Boolean(errors.course)} aria-describedby={errors.course ? 'course-error' : undefined} className="min-h-12 w-full rounded-lg border border-input bg-background px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring" onChange={() => errors.course && setErrors((old) => ({ ...old, course: undefined }))}><option value="" disabled>Select a course</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select>{errors.course && <p id="course-error" className="mt-1 text-sm text-destructive" role="alert">{errors.course}</p>}</div>
          <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Check enquiry details <ArrowRight size={17} /></button><p className="text-xs leading-relaxed text-muted-foreground">This form currently checks your details in this browser only. It does not send them to Google Sheets. To receive enquiries, use a Google Form linked to a Sheet, or connect the website to a secure backend.</p>
        </form></>}
      </section>
    </main>
    <footer className="px-gutter pb-8 text-center text-sm text-muted-foreground"><Link to="/" className="inline-flex min-h-11 items-center gap-2"><ArrowLeft size={15} /> Return to Bodhayani Coaching Center</Link></footer>
  </div>
}
