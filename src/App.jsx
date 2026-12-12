import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Quiz from './components/Quiz.jsx'
import TabWorkspace from './components/TabViews.jsx'
import { Modal } from './components/ui.jsx'
import { StatsStrip, EcosystemBento, Grades, LearningMethod, PracticeShowcase, News, FAQ } from './components/Sections.jsx'
import { HERO_THEMES, SECTION_RAIL, go } from './data.js'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null)
  const [themeIdx, setThemeIdx] = useState(0)
  const [activeSection, setActiveSection] = useState('home')

  const close = useCallback(() => setModal(null), [])
  const startQuiz = () => setModal({ quiz: true, title: 'Quiz nhanh 60 giây' })

  const selectTab = useCallback((tabId) => {
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Cycle hero headline copy every 5.2s while keeping fixed Ocean Blue theme
  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIdx((i) => (i + 1) % HERO_THEMES.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [])

  // Track active section for right-edge floating rail when on home tab
  useEffect(() => {
    if (activeTab !== 'home') return
    const els = SECTION_RAIL.map((s) => document.getElementById(s.id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.4] }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [activeTab])

  return (
    <>
      <Header activeTab={activeTab} onSelectTab={selectTab} onStartQuiz={startQuiz} />

      <main>
        {activeTab === 'home' ? (
          <>
            <Hero themeIdx={themeIdx} onSearch={setQuery} onSelectTab={selectTab} onStartQuiz={startQuiz} />
            <StatsStrip />
            <EcosystemBento query={query} setQuery={setQuery} onSelectTab={selectTab} />
            <Grades onSelectTab={selectTab} />
            <LearningMethod />
            <PracticeShowcase onSelectTab={selectTab} onStartQuiz={startQuiz} />
            <News onSelectTab={selectTab} />
            <FAQ onSelectTab={selectTab} />
          </>
        ) : (
          <TabWorkspace
            activeTab={activeTab}
            query={query}
            onBack={() => selectTab('home')}
            onSelectTab={selectTab}
          />
        )}
      </main>

      <Footer onSelectTab={selectTab} />

      {activeTab === 'home' && (
        <nav className="section-rail" aria-label="Điều hướng nhanh các phần">
          {SECTION_RAIL.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`rail-dot ${activeSection === s.id ? 'is-active' : ''}`}
              aria-label={s.label}
              title={s.label}
              onClick={() => go(s.id)}
            />
          ))}
        </nav>
      )}

      {modal && (
        <Modal onClose={close} label={modal.title}>
          <Quiz />
        </Modal>
      )}
    </>
  )
}
