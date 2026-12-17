import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
const Contact = lazy(() => import('@/pages/Contact'))
import { Meta } from '@/components/Meta'

// Routes are code-split so the first paint carries only the landing page.
const NotFound = lazy(() => import('@/pages/NotFound'))

/* No shell is decided here, and no landmark either: whether this site has a
   header, a nav or a footer is the first turn's decision, and the page owns its
   own `main` — one wrapped around every route would be a second one. */
export default function App() {
  return (
    <Suspense fallback={<div className="px-gutter py-24 text-sm text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route index element={<><Meta title="Bodhayani Coaching Center | Online & Offline Classes" description="Explore competitive exam, NEET and JEE preparation, school syllabus support, Spoken English and Computer classes at Bodhayani Coaching Center." /><Home /></>} />
        <Route path="contact" element={<><Meta title="Course Enquiry | Bodhayani Coaching Center" description="Enquire about competitive exam preparation, NEET and JEE, school support, Spoken English or Computer classes at Bodhayani Coaching Center." /><Contact /></>} />
        <Route path="courses" element={<><Meta title="Courses | Bodhayani Coaching Center" description="Explore competitive exam, NEET and JEE preparation, school syllabus support, Spoken English and Computer classes at Bodhayani Coaching Center." /><Home /></>} />
        <Route path="*" element={<><Meta title="Not found" description="This page does not exist." /><NotFound /></>} />
      </Routes>
    </Suspense>
  )
}
