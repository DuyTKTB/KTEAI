import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, BookOpen, Lightbulb, Star, Scale } from 'lucide-react'
import { HERO_THEMES, SEARCH_MODES, go } from '../data.js'
import heroMascot from '../assets/mascot/hero.webp'

const FLOATS = [
  [Scale, 'o1'],
  [Lightbulb, 'o2'],
  [Star, 'o3'],
  [BookOpen, 'o4'],
]

export default function Hero({ themeIdx, onSearch, onSelectTab, onStartQuiz }) {
  const [modeIdx, setModeIdx] = useState(0)
  const [q, setQ] = useState('')
  const [poked, setPoked] = useState(false)
  const [pokeCount, setPokeCount] = useState(0)

  const theme = HERO_THEMES[themeIdx % HERO_THEMES.length]
  const mode = SEARCH_MODES[modeIdx]
  const ThemeIcon = theme.icon

  useEffect(() => {
    if (!poked) return
    const t = setTimeout(() => setPoked(false), 2400)
    return () => clearTimeout(t)
  }, [poked, pokeCount])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    onSearch(q.trim())
    if (mode.id === 'glossary') {
      onSelectTab('tudien')
    } else if (mode.id === 'practice') {
      onSelectTab('nganhangde')
    } else {
      go('knowledge')
    }
  }

  const pickSample = (sample) => {
    setQ(sample)
    onSearch(sample)
    go('knowledge')
  }

  const speechText = poked
    ? pokeCount % 2 === 0
      ? 'Á! Nhột quá đi mất~ Chúc bạn học thật tốt nhé!'
      : 'Learn smart. Live better! Cú KTEA luôn đồng hành cùng bạn!'
    : q.trim()
      ? `Tìm "${q.trim()}" ngay bên dưới nhé!`
      : theme.bubble

  return (
    <section
      id="home"
      className="hero-shell"
      style={{ background: `linear-gradient(180deg, ${theme.gradTop} 0%, ${theme.gradBot} 100%)` }}
    >
      <div
        className="hero-glow"
        style={{ background: `radial-gradient(60% 55% at 74% 38%, ${theme.glow}, transparent 70%)` }}
        aria-hidden="true"
      />
      <div className="hero-noise" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-left">
          <div className="hero-tag">
            <i aria-hidden="true" />
            <span>HỆ SINH THÁI HỌC TẬP KTPL THPT • 12 CHUYÊN MỤC</span>
          </div>

          <h1 className="hero-headline">
            <AnimatePresence mode="wait">
              <motion.span
                key={theme.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
                style={{ display: 'block' }}
              >
                <span className="accent-line">
                  <span className="hero-icon-badge" aria-hidden="true">
                    <ThemeIcon size={28} />
                  </span>
                  {theme.line1}
                </span>
                <br />
                {theme.line2}
              </motion.span>
            </AnimatePresence>
          </h1>

          <p className="hero-sub">
            Nền tảng học tập môn Giáo dục Kinh tế và Pháp luật dành cho học sinh lớp 10–12.
            Hệ thống hoá kiến thức trực quan, sơ đồ tư duy, từ điển thuật ngữ và luyện tập chấm điểm tức thì.
          </p>

          <div className="mode-tabs" role="tablist" aria-label="Chế độ tìm kiếm học tập">
            {SEARCH_MODES.map((m, i) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={modeIdx === i}
                className={`mode-tab ${modeIdx === i ? 'is-active' : ''}`}
                onClick={() => setModeIdx(i)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <form className="hero-search-form" onSubmit={handleSubmit}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label={mode.label}
              placeholder={mode.placeholder}
            />
            <button type="submit" className={`search-submit ${q.trim() ? 'ready' : ''}`}>
              Khám phá <ArrowRight size={16} />
            </button>
          </form>

          <div className="micro-steps" aria-label="Hướng dẫn nhanh">
            <span><b>1</b> Chọn chế độ</span>
            <span>→</span>
            <span><b>2</b> Nhập chủ đề hoặc bấm tab trên thanh menu</span>
            <span>→</span>
            <span><b>3</b> Học ngay</span>
          </div>

          <div className="sample-row">
            <span className="sample-label">Thử chọn mẫu có sẵn:</span>
            {mode.samples.map((s) => (
              <button key={s} type="button" className="sample-chip" onClick={() => pickSample(s)}>
                {s}
              </button>
            ))}
            <button type="button" className="sample-link" onClick={onStartQuiz}>
              Làm Quiz thử ngay →
            </button>
          </div>
        </div>

        <div className="hero-stage">
          <div className="mascot-aura" aria-hidden="true" />

          <motion.div
            key={speechText}
            className="mascot-speech"
            initial={{ opacity: 0, scale: 0.9, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {speechText}
          </motion.div>

          <motion.button
            type="button"
            className="hero-mascot-btn"
            aria-label="Chọc ghẹo linh vật KTEA"
            onClick={() => { setPoked(true); setPokeCount((c) => c + 1) }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94, rotate: -3 }}
            animate={poked ? { y: [0, -22, 0] } : { y: [0, -8, 0] }}
            transition={
              poked
                ? { duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }
                : { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
            }
          >
            <img
              src={heroMascot}
              alt="Linh vật Cú KTEA đội mũ tốt nghiệp cầm sách Kinh tế và Pháp luật"
              className="hero-mascot-img"
              draggable={false}
            />
          </motion.button>

          {FLOATS.map(([Icon, cls], idx) => (
            <motion.span
              key={cls}
              className={`float-orb ${cls}`}
              aria-hidden="true"
              animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4.8 + idx * 0.7, ease: 'easeInOut' }}
            >
              <Icon size={22} />
            </motion.span>
          ))}

          <div className="hero-palette-dots" aria-hidden="true">
            <i style={{ background: '#2563EB' }} />
            <i style={{ background: '#0284C7' }} />
            <i style={{ background: '#EF4444' }} />
            <i style={{ background: '#22C55E' }} />
            <span>Bấm vào bé Cú để tương tác</span>
          </div>
        </div>
      </div>
    </section>
  )
}
