import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
// Tour pages are prerendered to static HTML, so they must be available synchronously on SSR.
import TourDetail from './pages/TourDetail'
// The Quick Answers page is prerendered for SEO/AI retrieval, so keep it synchronous on SSR.
import QuickAnswers from './pages/QuickAnswers'
import './App.css'

const Experiences = lazy(() => import('./pages/Experiences'))
const Inspiration = lazy(() => import('./pages/Inspiration'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Terms = lazy(() => import('./pages/Terms'))
const Cancellation = lazy(() => import('./pages/Cancellation'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    // Deep links resolve after lazy route chunks mount, so retry briefly.
    let frame = 0
    let attempts = 0
    const scrollToAnchor = () => {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
      if (attempts++ < 30) frame = requestAnimationFrame(scrollToAnchor)
    }
    frame = requestAnimationFrame(scrollToAnchor)

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-wp-cream text-sm uppercase tracking-[0.2em] text-wp-forest/70">
           Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Layout />}>
           <Route index element={<Home />} />
           <Route path="experiencias" element={<Navigate to="/tours" replace />} />
           <Route path="experiences" element={<Navigate to="/tours" replace />} />
           <Route path="tours" element={<Experiences />} />
           <Route path="tours/:slug" element={<TourDetail />} />
           <Route path="inspiracion" element={<Inspiration />} />
           <Route path="galeria" element={<Gallery />} />
           <Route path="blog" element={<Blog />} />
           <Route path="blog/:slug" element={<BlogPost />} />
           <Route path="quick-answers" element={<QuickAnswers />} />
           <Route path="nosotros" element={<About />} />
           <Route path="contacto" element={<Contact />} />
           <Route path="terminos" element={<Terms />} />
           <Route path="cancelacion" element={<Cancellation />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
