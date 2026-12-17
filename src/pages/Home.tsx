import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowRight, BookOpenCheck, Brain, Computer, GraduationCap, Menu, MessageCircle, X } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { PhotoCredits } from '@/components/PhotoCredits'

const courses = [
  { icon: GraduationCap, title: 'Competitive exam preparation', detail: 'Structured support for a range of competitive exams, focused on building strong concepts and steady practice.' },
  { icon: Brain, title: 'NEET & JEE preparation', detail: 'Focused preparation for medical and engineering entrance exams, with concepts explained step by step.' },
  { icon: BookOpenCheck, title: 'School syllabus support', detail: 'Clear, attentive teaching for school-level subjects and syllabus learning.' },
  { icon: MessageCircle, title: 'Spoken English', detail: 'Build confidence in everyday English communication through guided learning.' },
  { icon: Computer, title: 'Computer classes', detail: 'Practical computer learning for students who want to develop useful digital skills.' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const revealRef = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const nodes = revealRef.current?.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!nodes?.length) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return (
    <div>
      <header className="relative z-20 border-b border-border bg-background/95">
        <nav className="mx-auto flex min-h-20 max-w-content items-center justify-between px-gutter" aria-label="Main navigation">
          <a href="#home" aria-label="Bodhayani Coaching Center home"><Brand /></a>
          <div className="hidden items-center gap-8 md:flex">
            <a className="text-sm hover:text-primary/70" href="#courses">Courses</a>
            <a className="text-sm hover:text-primary/70" href="#learning">How we teach</a>
            <Link className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5" to="/contact">Enquire now <ArrowRight size={16} /></Link>
          </div>
          <button type="button" className="grid size-11 place-items-center rounded-lg border border-border md:hidden" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </nav>
        {menuOpen && <div className="absolute inset-x-0 top-full border-b border-border bg-background px-gutter py-4 shadow-raised md:hidden"><a onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center" href="#courses">Courses</a><a onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center" href="#learning">How we teach</a><Link onClick={() => setMenuOpen(false)} className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-primary text-primary-foreground" to="/contact">Enquire now</Link></div>}
      </header>

      <main id="home" ref={revealRef}>
        <section className="overflow-hidden bg-secondary">
          <div className="mx-auto grid max-w-content items-center gap-6 px-gutter py-8 sm:gap-10 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:py-20">
            <div className="relative z-10">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold tracking-wide text-muted-foreground"><span className="size-2 rounded-full bg-primary" /> ONLINE & OFFLINE LEARNING</p>
              <h1 className="max-w-xl text-[length:var(--hero-mobile)] font-bold leading-[1.04] sm:text-[length:var(--hero-size)]">Strong foundations. <span className="text-primary">Brighter possibilities.</span></h1>
              <p className="mt-3 max-w-lg text-base text-muted-foreground sm:mt-5 sm:text-lg">From school syllabus support to NEET, JEE and beyond—learn with Bodhayani Coaching Center, online or in person.</p>
              <div className="mt-5 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center"><Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Ask about a course <ArrowRight size={17} /></Link><a href="#courses" className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold hover:bg-background sm:px-3">Explore courses <ArrowDown size={16} /></a></div>
              <p className="mt-6 text-base text-foreground">A learning path for every stage—from school to career goals.</p>
            </div>
            <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
              <div className="absolute -inset-4 rounded-[2rem] bg-background/80 sm:-inset-6" aria-hidden="true" />
              <img className="relative aspect-[4/3] w-full rounded-panel object-cover shadow-raised" src="./images/classroom-whiteboard.webp" width="1200" height="800" alt="A teacher works through mathematics on a classroom whiteboard with students nearby" />
              <div className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-panel bg-primary px-5 py-4 text-primary-foreground shadow-raised sm:bottom-6 sm:left-6 sm:px-6"><p className="text-xs font-semibold tracking-wide opacity-75">LEARN WITH PURPOSE</p><p className="mt-1 font-display text-lg font-semibold">Concepts first. Progress follows.</p></div>
            </div>
          </div>
        </section>

        <section id="courses" className="scroll-mt-8 bg-background px-gutter py-16 sm:py-24">
          <div className="mx-auto max-w-content">
            <div data-reveal className="scroll-reveal grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-end"><h2 className="max-w-lg text-3xl sm:text-4xl">Find the learning that fits your goal.</h2><p className="max-w-xl text-muted-foreground md:justify-self-end">Different goals need different support. Explore the areas Bodhayani teaches, then get in touch to discuss the right course for you.</p></div>
            <div className="mt-10 border-t border-border">
              {courses.map(({ icon: Icon, title, detail }) => <article data-reveal key={title} className="scroll-reveal group grid min-h-56 gap-3 border-b border-border py-6 sm:min-h-44 sm:grid-cols-[3rem_0.8fr_1.2fr_auto] sm:items-center sm:gap-5 sm:py-7"><span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"><Icon size={22} strokeWidth={2} /></span><h3 className="text-lg font-semibold sm:text-xl">{title}</h3><p className="max-w-xl text-sm text-muted-foreground sm:text-base">{detail}</p><Link aria-label={`Enquire about ${title}`} to="/contact" className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold sm:justify-self-end">Ask about {title} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link></article>)}
            </div>
          </div>
        </section>

        <section id="learning" className="scroll-mt-8 bg-primary px-gutter py-16 text-primary-foreground sm:py-24">
          <div data-reveal className="scroll-reveal mx-auto grid max-w-content gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <div><p className="text-sm font-semibold tracking-wide opacity-70">A WAY TO LEARN THAT WORKS FOR YOU</p><h2 className="mt-4 max-w-md text-3xl sm:text-4xl">Your classroom can be near or far.</h2></div>
            <div className="grid gap-8 sm:grid-cols-2"><div className="border-l border-primary-foreground/30 pl-5"><h3 className="text-xl font-semibold">Online classes</h3><p className="mt-2 text-primary-foreground/75">Learn from home with online teaching and guidance.</p></div><div className="border-l border-primary-foreground/30 pl-5"><h3 className="text-xl font-semibold">Offline classes</h3><p className="mt-2 text-primary-foreground/75">Join in-person learning at the coaching center.</p></div></div>
          </div>
        </section>

        <section className="bg-secondary px-gutter py-16 sm:py-20">
          <div data-reveal className="scroll-reveal mx-auto flex max-w-content flex-col gap-6 rounded-panel bg-background p-7 shadow-raised sm:flex-row sm:items-center sm:justify-between sm:p-10"><div><h2 className="text-2xl sm:text-3xl">Not sure which course to choose?</h2><p className="mt-2 text-muted-foreground">Tell us what you want to learn. We’ll help you take the next step.</p></div><Link to="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground">Send an enquiry <ArrowRight size={17} /></Link></div>
        </section>
      </main>
      <footer className="bg-background px-gutter py-8"><div className="mx-auto flex max-w-content flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between"><Brand /><p className="text-base text-foreground">Bodhayani Coaching Center · Online and offline learning</p><PhotoCredits /></div></footer>
    </div>
  )
}
