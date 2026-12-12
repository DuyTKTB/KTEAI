import { useState, useEffect } from 'react'
import {
  ArrowLeft, ArrowRight, Bookmark, Check, Search, Clock, Sparkles,
  Eye, Send, BookOpen, CheckCircle2, AlertTriangle, ChevronRight, Home
} from 'lucide-react'
import { MASCOT_SPRITES } from './Owly.jsx'
import {
  TABS, SGK_LIBRARY, KNOWLEDGE_LESSONS, MINDMAPS, EXAM_TIPS,
  EXAM_BANK, QUIZ, TRUE_FALSE_SAMPLE, HSG_TOPICS, REAL_CASES, GLOSSARY_TERMS, SHARED_DOCS
} from '../data.js'

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()

function WorkspaceBanner({ tab, onBack, onSelectTab }) {
  const idx = TABS.findIndex((t) => t.id === tab.id)
  const prevTab = idx > 1 ? TABS[idx - 1] : null
  const nextTab = idx < TABS.length - 1 ? TABS[idx + 1] : null

  return (
    <>
      <div className="ws-crumb-bar">
        <div className="ws-crumb">
          <button type="button" onClick={onBack}><Home size={14} /> Trang chủ</button>
          <span>/</span>
          <b>{idx + 1}. {tab.title}</b>
        </div>
        <div className="ws-nav-arrows">
          {prevTab && (
            <button type="button" className="ws-step-btn" onClick={() => onSelectTab(prevTab.id)}>
              <ArrowLeft size={14} /> {prevTab.short}
            </button>
          )}
          {nextTab && (
            <button type="button" className="ws-step-btn" onClick={() => onSelectTab(nextTab.id)}>
              {nextTab.short} <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="workspace-header">
        <div className="workspace-header-left">
          <img src={MASCOT_SPRITES[tab.mood]} alt={tab.title} draggable={false} />
          <div>
            <span className="kicker" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              KTEA • CHUYÊN MỤC {String(idx + 1).padStart(2, '0')}
            </span>
            <h1>{tab.title}</h1>
            <p>{tab.desc}</p>
          </div>
        </div>
        <button type="button" className="back-home-btn" onClick={onBack}>
          <ArrowLeft size={16} /> Về Trang chủ
        </button>
      </div>
    </>
  )
}

function SgkView({ initialQuery }) {
  const [grade, setGrade] = useState('all')
  const [saved, setSaved] = useState([])
  const [openId, setOpenId] = useState('sgk10')

  const list = SGK_LIBRARY.filter((b) =>
    (grade === 'all' || String(b.grade) === grade) &&
    (!initialQuery || norm(b.title + b.goal + b.modules.map((m) => m.detail).join(' ')).includes(norm(initialQuery)))
  )

  const toggleSave = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {[['all', 'Tất cả khối'], ['10', 'Khối 10'], ['11', 'Khối 11'], ['12', 'Khối 12']].map(([k, l]) => (
            <button key={k} className={`seg-btn ${grade === k ? 'is-active' : ''}`} onClick={() => setGrade(k)}>{l}</button>
          ))}
        </div>
        <span className="kicker blue"><Bookmark size={14} /> Đã lưu: {saved.length} đầu sách</span>
      </div>

      <div className="ws-grid-3">
        {list.map((book) => {
          const isSaved = saved.includes(book.id)
          const expanded = openId === book.id
          return (
            <article className="ws-card" key={book.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="kicker blue">Khối {book.grade}</span>
                <button
                  type="button"
                  onClick={() => toggleSave(book.id)}
                  aria-label="Lưu sách"
                  style={{ color: isSaved ? 'var(--nav-accent)' : 'var(--ink-56)' }}
                >
                  <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h3>{book.title}</h3>
              <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--nav-accent)' }}>{book.series}</p>
              <p>{book.goal}</p>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-56)' }}>
                {book.chapters} chủ đề • {book.lessons} bài học trọng tâm
              </div>
              {expanded && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {book.modules.map((m) => (
                    <div key={m.name} style={{ background: '#fff', padding: 12, borderRadius: 14, border: '1px solid var(--ink-08)' }}>
                      <b style={{ fontSize: '0.82rem', display: 'block', color: 'var(--nav-accent)', marginBottom: 4 }}>{m.name}</b>
                      <p style={{ fontSize: '0.81rem' }}>{m.detail}</p>
                    </div>
                  ))}
                </div>
              )}
              <button className="pill-btn ghost" style={{ marginTop: 'auto' }} onClick={() => setOpenId(expanded ? null : book.id)}>
                <BookOpen size={15} /> {expanded ? 'Thu gọn chương trình' : 'Xem cấu trúc chương trình'}
              </button>
            </article>
          )
        })}
      </div>
    </>
  )
}

function KnowledgeView({ initialQuery }) {
  const [grade, setGrade] = useState('all')
  const [domain, setDomain] = useState('all')
  const [q, setQ] = useState(initialQuery || '')
  const [mastered, setMastered] = useState(['k1'])

  const list = KNOWLEDGE_LESSONS.filter((l) =>
    (grade === 'all' || String(l.grade) === grade) &&
    (domain === 'all' || l.domain === domain) &&
    norm(l.title + l.concept + l.keyPoints.join(' ')).includes(norm(q.trim()))
  )

  const toggleMaster = (id) => setMastered((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]))
  const pct = Math.round((mastered.length / KNOWLEDGE_LESSONS.length) * 100)

  return (
    <>
      <div className="filter-bar">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div className="seg-group">
            {[['all', 'Tất cả'], ['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12']].map(([k, l]) => (
              <button key={k} className={`seg-btn ${grade === k ? 'is-active' : ''}`} onClick={() => setGrade(k)}>{l}</button>
            ))}
          </div>
          <div className="seg-group">
            {[['all', 'Kinh tế & Pháp luật'], ['Kinh tế', 'Kinh tế'], ['Pháp luật', 'Pháp luật']].map(([k, l]) => (
              <button key={k} className={`seg-btn ${domain === k ? 'is-active' : ''}`} onClick={() => setDomain(k)}>{l}</button>
            ))}
          </div>
        </div>
        <label className="ws-input">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Lọc bài học trọng tâm..." />
        </label>
      </div>

      <div className="progress-banner">
        <b style={{ fontSize: '0.88rem' }}>Tiến độ nắm vững kiến thức: {mastered.length}/{KNOWLEDGE_LESSONS.length} bài ({pct}%)</b>
        <div className="risk-bar" style={{ flex: 1, minWidth: 160, maxWidth: 340 }}><i style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="ws-grid-2">
        {list.map((lesson) => {
          const done = mastered.includes(lesson.id)
          return (
            <article className="ws-card" key={lesson.id} style={done ? { borderColor: '#16a34a', background: '#f6fef9' } : undefined}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className="kicker blue">Lớp {lesson.grade}</span>
                  <span className={`kicker ${lesson.domain === 'Kinh tế' ? 'cyan' : 'amber'}`}>{lesson.domain}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMaster(lesson.id)}
                  className="kicker"
                  style={{
                    background: done ? '#dcfce7' : '#fff',
                    color: done ? '#15803d' : 'var(--ink-56)',
                    border: '1px solid var(--ink-12)',
                  }}
                >
                  <Check size={14} /> {done ? 'Đã nắm vững' : 'Đánh dấu đã học'}
                </button>
              </div>
              <h3>{lesson.title}</h3>
              <p><b>Khái niệm cốt lõi:</b> {lesson.concept}</p>
              <ul className="ws-bullets">
                {lesson.keyPoints.map((kp) => <li key={kp}>{kp}</li>)}
              </ul>
              <div className="ws-callout">
                <b>Ví dụ thực tế:</b> {lesson.example}
              </div>
              <div className="ws-trap">
                <b>⚠ Bẫy thường gặp:</b> {lesson.trap}
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

function MindmapView() {
  const [mapIdx, setMapIdx] = useState(0)
  const [branchIdx, setBranchIdx] = useState(0)
  const currentMap = MINDMAPS[mapIdx]
  const currentBranch = currentMap.branches[branchIdx] || currentMap.branches[0]

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {MINDMAPS.map((m, i) => (
            <button
              key={m.id}
              className={`seg-btn ${mapIdx === i ? 'is-active' : ''}`}
              onClick={() => { setMapIdx(i); setBranchIdx(0) }}
            >
              {m.title}
            </button>
          ))}
        </div>
        <span className="kicker blue">{currentMap.grade}</span>
      </div>

      <div className="mindmap-shell">
        <div>
          <div className="mindmap-root-node">
            <small style={{ display: 'block', opacity: 0.85, fontSize: '0.75rem' }}>CHỦ ĐỀ TRUNG TÂM</small>
            {currentMap.title}
          </div>
          <div className="mindmap-branches">
            {currentMap.branches.map((b, i) => (
              <button
                key={b.name}
                type="button"
                className={`mindmap-node ${branchIdx === i ? 'is-active' : ''}`}
                onClick={() => setBranchIdx(i)}
              >
                <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: b.color, marginRight: 8 }} />
                <b style={{ fontSize: '0.92rem' }}>{b.name}</b>
                <small style={{ display: 'block', color: 'var(--ink-56)', marginTop: 4 }}>{b.items.length} ý trọng tâm →</small>
              </button>
            ))}
          </div>
          <div className="ws-callout" style={{ marginTop: 14 }}>
            <b>💡 Ghi nhớ nhanh:</b> {currentMap.takeaway}
          </div>
        </div>

        <div className="ws-card" style={{ background: '#fff', borderColor: currentBranch.color }}>
          <span className="kicker" style={{ background: `${currentBranch.color}20`, color: currentBranch.color, width: 'fit-content' }}>
            Nhánh đang chọn
          </span>
          <h3 style={{ fontSize: '1.35rem' }}>{currentBranch.name}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            {currentBranch.items.map((item, idx) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'var(--paper)', border: '1px solid var(--ink-08)' }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, background: currentBranch.color, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.8rem', flex: 'none' }}>
                  {idx + 1}
                </span>
                <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function TipsView() {
  const [idx, setIdx] = useState(0)
  const [drillPick, setDrillPick] = useState(null)
  const tip = EXAM_TIPS[idx]

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {EXAM_TIPS.map((t, i) => (
            <button key={t.id} className={`seg-btn ${idx === i ? 'is-active' : ''}`} onClick={() => { setIdx(i); setDrillPick(null) }}>
              {t.tab}
            </button>
          ))}
        </div>
        <span className="kicker amber">{tip.badge}</span>
      </div>

      <div className="ws-grid-3">
        {tip.steps.map((st, i) => (
          <article className="ws-card" key={st.title}>
            <span className="kicker blue" style={{ width: 'fit-content' }}>Bước 0{i + 1}</span>
            <h3>{st.title}</h3>
            <p>{st.desc}</p>
          </article>
        ))}
      </div>

      <div className="ws-trap" style={{ marginTop: 18, padding: '16px 20px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <AlertTriangle size={22} color="#b45309" style={{ flex: 'none' }} />
        <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{tip.trap}</p>
      </div>

      {/* Mini interactive trap drill */}
      <div className="ws-card" style={{ marginTop: 18, background: '#fff' }}>
        <span className="kicker green" style={{ width: 'fit-content' }}>Thực hành nhận diện bẫy ngay</span>
        <h3>{tip.drill.q}</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {tip.drill.options.map((opt, k) => (
            <button
              key={opt}
              type="button"
              disabled={drillPick !== null}
              className={'opt' + (drillPick !== null && k === tip.drill.correct ? ' right' : drillPick === k ? ' wrong' : '')}
              style={{ flex: 1, minWidth: 220, marginTop: 4 }}
              onClick={() => setDrillPick(k)}
            >
              {opt}
            </button>
          ))}
        </div>
        {drillPick !== null && (
          <div className="ws-callout" style={{ marginTop: 8 }}>
            <b>{drillPick === tip.drill.correct ? '✓ Chuẩn xác! ' : '✗ Bị bẫy rồi! '}</b>
            {tip.drill.why}
          </div>
        )}
      </div>
    </>
  )
}

function ExamBankView({ onGoPractice }) {
  const [grade, setGrade] = useState('all')
  const [hintId, setHintId] = useState('e4')

  const list = EXAM_BANK.filter((e) => grade === 'all' || String(e.grade) === grade)

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {[['all', 'Tất cả khối'], ['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12']].map(([k, l]) => (
            <button key={k} className={`seg-btn ${grade === k ? 'is-active' : ''}`} onClick={() => setGrade(k)}>{l}</button>
          ))}
        </div>
        <span className="kicker green">{list.length} đề khả dụng</span>
      </div>

      <div className="ws-grid-3">
        {list.map((exam) => (
          <article className="ws-card" key={exam.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
              <span className="kicker blue">Lớp {exam.grade} • {exam.type}</span>
              <span className="kicker cyan">{exam.level}</span>
            </div>
            <h3>{exam.title}</h3>
            <p style={{ fontSize: '0.84rem' }}>⏱ {exam.time} • 📝 {exam.count} câu hỏi • Chủ đề: {exam.topic}</p>
            {hintId === exam.id && (
              <div className="ws-callout">
                <b>Ma trận & Trọng tâm đáp án:</b> {exam.answerHint}
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 'auto', flexWrap: 'wrap' }}>
              <button className="pill-btn ghost" style={{ flex: 1 }} onClick={() => setHintId(hintId === exam.id ? null : exam.id)}>
                <Eye size={15} /> {hintId === exam.id ? 'Ẩn trọng tâm' : 'Xem trọng tâm'}
              </button>
              <button className="pill-btn" style={{ flex: 1 }} onClick={onGoPractice}>
                Làm bài →
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function PracticeArenaView() {
  const [mode, setMode] = useState('mcq') // 'mcq' | 'tf'
  const [topic, setTopic] = useState('all')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [tfPicks, setTfPicks] = useState({})
  const [sec, setSec] = useState(0)
  const [done, setDone] = useState(false)

  const pool = QUIZ.filter((q) => topic === 'all' || q.topic === topic)
  const current = pool[idx] || pool[0]

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [done])

  const reset = (newTopic = topic) => {
    setTopic(newTopic)
    setIdx(0)
    setAnswers({})
    setSec(0)
    setDone(false)
  }

  const pickOption = (optIdx) => {
    if (answers[idx] !== undefined) return
    setAnswers((a) => ({ ...a, [idx]: optIdx }))
  }

  const score = pool.reduce((acc, q, i) => acc + (answers[i] === q.c ? 1 : 0), 0)
  const mm = String(Math.floor(sec / 60)).padStart(2, '0')
  const ss = String(sec % 60).padStart(2, '0')

  return (
    <>
      <div className="filter-bar">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div className="seg-group">
            <button className={`seg-btn ${mode === 'mcq' ? 'is-active' : ''}`} onClick={() => setMode('mcq')}>Trắc nghiệm 4 lựa chọn ({QUIZ.length} câu)</button>
            <button className={`seg-btn ${mode === 'tf' ? 'is-active' : ''}`} onClick={() => setMode('tf')}>Câu hỏi Đúng – Sai (GDPT 2018)</button>
          </div>
          {mode === 'mcq' && (
            <div className="seg-group">
              {[['all', 'Tổng hợp'], ['Kinh tế', 'Kinh tế'], ['Pháp luật', 'Pháp luật']].map(([k, l]) => (
                <button key={k} className={`seg-btn ${topic === k ? 'is-active' : ''}`} onClick={() => reset(k)}>{l}</button>
              ))}
            </div>
          )}
        </div>
        <span className="kicker blue"><Clock size={14} /> Thời gian: {mm}:{ss}</span>
      </div>

      {mode === 'tf' ? (
        <div className="ws-card" style={{ background: '#fff' }}>
          <span className="kicker blue" style={{ width: 'fit-content' }}>Dạng II • Thí điểm câu hỏi Đúng – Sai 4 mệnh đề</span>
          <p style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--ink)' }}>{TRUE_FALSE_SAMPLE.stem}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
            {TRUE_FALSE_SAMPLE.statements.map((st) => {
              const pick = tfPicks[st.id]
              const isPicked = pick !== undefined
              return (
                <div key={st.id} style={{ padding: 14, borderRadius: 16, background: 'var(--paper)', border: '1px solid var(--ink-08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 500, flex: 1 }}><b>{st.id})</b> {st.text}</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[true, false].map((val) => {
                        const cls = isPicked && val === st.ans ? 'right' : isPicked && pick === val ? 'wrong' : ''
                        return (
                          <button
                            key={String(val)}
                            type="button"
                            disabled={isPicked}
                            className={`seg-btn ${cls}`}
                            style={{
                              border: '1px solid var(--ink-12)',
                              background: cls === 'right' ? '#dcfce7' : cls === 'wrong' ? '#fee2e2' : '#fff',
                              color: cls === 'right' ? '#15803d' : cls === 'wrong' ? '#b91c1c' : 'var(--ink)',
                            }}
                            onClick={() => setTfPicks((p) => ({ ...p, [st.id]: val }))}
                          >
                            {val ? 'Đúng' : 'Sai'}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  {isPicked && (
                    <p style={{ marginTop: 8, fontSize: '0.84rem', color: pick === st.ans ? '#15803d' : '#b91c1c', fontWeight: 600 }}>
                      {st.exp}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          {Object.keys(tfPicks).length > 0 && (
            <button className="pill-btn ghost" style={{ width: 'fit-content' }} onClick={() => setTfPicks({})}>Làm lại câu Đúng – Sai</button>
          )}
        </div>
      ) : done ? (
        <div className="center" style={{ padding: '24px 0' }}>
          <img src={MASCOT_SPRITES[score === pool.length ? 'celebrating' : 'cheering']} alt="Kết quả luyện tập" style={{ width: 170 }} />
          <h2 style={{ marginTop: 10 }}>Hoàn thành! Bạn đúng {score}/{pool.length} câu</h2>
          <p style={{ color: 'var(--ink-72)', marginTop: 6 }}>Thời gian làm bài: {mm}:{ss}</p>
          <button className="pill-btn big" onClick={() => reset(topic)}>Làm lại bộ câu hỏi</button>
        </div>
      ) : (
        <div className="quiz-arena">
          <div className="ws-card" style={{ background: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kicker cyan">{current.topic} • Câu {idx + 1}/{pool.length}</span>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--green)' }}>Đúng: {score}</span>
            </div>
            <h3 style={{ fontSize: '1.22rem', margin: '6px 0' }}>{current.q}</h3>
            <div>
              {current.a.map((opt, k) => (
                <button
                  key={opt}
                  type="button"
                  disabled={answers[idx] !== undefined}
                  className={'opt' + (answers[idx] !== undefined && k === current.c ? ' right' : answers[idx] === k ? ' wrong' : '')}
                  onClick={() => pickOption(k)}
                >
                  {String.fromCharCode(65 + k)}. {opt}
                </button>
              ))}
            </div>

            {answers[idx] !== undefined && (
              <div className="ws-callout" style={{ marginTop: 12 }}>
                <b style={{ color: answers[idx] === current.c ? '#15803d' : '#dc2626' }}>
                  {answers[idx] === current.c ? '✓ Chính xác! ' : '✗ Chưa chính xác. '}
                </b>
                {current.exp}
              </div>
            )}

            <div className="between">
              <button className="pill-btn ghost" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>← Câu trước</button>
              {idx + 1 < pool.length ? (
                <button className="pill-btn" onClick={() => setIdx((i) => i + 1)}>Câu tiếp theo →</button>
              ) : (
                <button className="pill-btn" onClick={() => setDone(true)}>Nộp bài & Xem điểm</button>
              )}
            </div>
          </div>

          <div className="ws-card">
            <h4>Bảng câu hỏi</h4>
            <div className="q-palette">
              {pool.map((q, i) => {
                const ans = answers[i]
                const cls = i === idx ? 'current' : ans === undefined ? '' : ans === q.c ? 'ok' : 'bad'
                return (
                  <button key={q.q} type="button" className={`q-dot ${cls}`} onClick={() => setIdx(i)}>
                    {i + 1}
                  </button>
                )
              })}
            </div>
            <p style={{ fontSize: '0.8rem', marginTop: 8 }}>Chọn số câu để chuyển nhanh hoặc xem lại đáp án.</p>
          </div>
        </div>
      )}
    </>
  )
}

function HsgView() {
  const [openId, setOpenId] = useState('hsg1')
  return (
    <div className="ws-grid-2">
      {HSG_TOPICS.map((t) => {
        const isOpen = openId === t.id
        return (
          <article className="ws-card" key={t.id}>
            <span className="kicker lilac" style={{ width: 'fit-content' }}>{t.level}</span>
            <h3>{t.title}</h3>
            <p><b>Đề bài phân tích:</b> {t.question}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {t.keywords.map((kw) => (
                <span key={kw} className="kicker blue" style={{ fontSize: '0.72rem', padding: '4px 9px' }}>#{kw}</span>
              ))}
            </div>
            {isOpen && (
              <div style={{ padding: 14, borderRadius: 16, background: '#fff', border: '1px solid var(--ink-08)' }}>
                <b style={{ fontSize: '0.84rem', display: 'block', marginBottom: 6, color: 'var(--nav-accent)' }}>Khung lập luận 3 bước chuẩn:</b>
                <ul className="ws-bullets">
                  {t.outline.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
            )}
            <button className="pill-btn ghost" style={{ marginTop: 'auto' }} onClick={() => setOpenId(isOpen ? null : t.id)}>
              {isOpen ? 'Ẩn khung lập luận' : 'Xem khung lập luận chuẩn'} <ChevronRight size={15} />
            </button>
          </article>
        )
      })}
    </div>
  )
}

function RealWorldView() {
  const [cat, setCat] = useState('all')
  const [picks, setPicks] = useState({})
  const list = REAL_CASES.filter((c) => cat === 'all' || c.category === cat)

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {[['all', 'Tất cả'], ['Tình huống pháp luật', 'Pháp luật'], ['Tin kinh tế', 'Kinh tế'], ['Chính sách & xã hội', 'Chính sách']].map(([k, l]) => (
            <button key={k} className={`seg-btn ${cat === k ? 'is-active' : ''}`} onClick={() => setCat(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="ws-grid-2">
        {list.map((item) => {
          const picked = picks[item.id]
          const isPicked = picked !== undefined
          return (
            <article className="ws-card" key={item.id}>
              <span className="kicker amber" style={{ width: 'fit-content' }}>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div style={{ padding: 12, borderRadius: 14, background: '#fff', border: '1px solid var(--ink-08)' }}>
                <b style={{ fontSize: '0.85rem', display: 'block', marginBottom: 8 }}>{item.question}</b>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {item.choices.map((ch, k) => (
                    <button
                      key={ch}
                      type="button"
                      disabled={isPicked}
                      className={'opt' + (isPicked && k === item.correct ? ' right' : isPicked && picked === k ? ' wrong' : '')}
                      style={{ marginTop: 0, padding: '10px 12px', fontSize: '0.84rem' }}
                      onClick={() => setPicks((p) => ({ ...p, [item.id]: k }))}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
              {isPicked && (
                <div className="ws-callout">
                  <p style={{ marginBottom: 6 }}><b>Phân tích KTPL:</b> {item.analysis}</p>
                  <p style={{ color: 'var(--nav-accent)', fontWeight: 600 }}>💡 Bài học: {item.lesson}</p>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </>
  )
}

function GlossaryView({ initialQuery }) {
  const [q, setQ] = useState(initialQuery || '')
  const [cat, setCat] = useState('all')

  const list = GLOSSARY_TERMS.filter((t) =>
    (cat === 'all' || t.cat === cat) &&
    norm(t.term + t.def + t.vs).includes(norm(q.trim()))
  )

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {[['all', 'Tất cả thuật ngữ'], ['Kinh tế', 'Kinh tế'], ['Pháp luật', 'Pháp luật']].map(([k, l]) => (
            <button key={k} className={`seg-btn ${cat === k ? 'is-active' : ''}`} onClick={() => setCat(k)}>{l}</button>
          ))}
        </div>
        <label className="ws-input">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tra thuật ngữ: Hiến pháp, GDP, Lạm phát..." />
        </label>
      </div>

      <div className="ws-grid-2">
        {list.map((t) => (
          <article className="ws-card" key={t.term}>
            <span className={`kicker ${t.cat === 'Kinh tế' ? 'blue' : 'amber'}`} style={{ width: 'fit-content' }}>{t.cat}</span>
            <h3>{t.term}</h3>
            <p>{t.def}</p>
            <div style={{ marginTop: 'auto', padding: '10px 12px', borderRadius: 12, background: '#fff', border: '1px dashed var(--nav-accent)', fontSize: '0.82rem', color: 'var(--ink)' }}>
              <b>Phân biệt dễ nhầm lẫn:</b> {t.vs}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function DocsView() {
  const [type, setType] = useState('all')
  const [previewDoc, setPreviewDoc] = useState(SHARED_DOCS[0])
  const list = SHARED_DOCS.filter((d) => type === 'all' || d.type === type)

  return (
    <>
      <div className="filter-bar">
        <div className="seg-group">
          {[['all', 'Tất cả'], ['PDF Tóm tắt', 'PDF Tóm tắt'], ['Phiếu học tập', 'Phiếu học tập'], ['Đề cương ôn tập', 'Đề cương'], ['Slide bài giảng', 'Slide']].map(([k, l]) => (
            <button key={k} className={`seg-btn ${type === k ? 'is-active' : ''}`} onClick={() => setType(k)}>{l}</button>
          ))}
        </div>
      </div>

      {previewDoc && (
        <div className="ws-callout" style={{ marginBottom: 18, padding: 18, borderRadius: 20, border: '1.5px solid var(--nav-accent)' }}>
          <div className="between" style={{ marginTop: 0, marginBottom: 8 }}>
            <h3>📄 Trích đoạn nhanh: {previewDoc.title}</h3>
            <button className="pill-btn ghost" onClick={() => setPreviewDoc(null)}>Thu gọn</button>
          </div>
          <p style={{ fontSize: '0.88rem', marginBottom: 8 }}>{previewDoc.preview}</p>
          <div style={{ padding: '10px 12px', borderRadius: 12, background: '#fff', fontSize: '0.84rem', fontWeight: 600, color: 'var(--nav-accent)' }}>
            {previewDoc.sampleBox}
          </div>
        </div>
      )}

      <div className="ws-grid-3">
        {list.map((doc) => (
          <article className="ws-card" key={doc.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
              <span className="kicker blue">{doc.type}</span>
              <span className="kicker cyan">{doc.grade}</span>
            </div>
            <h3>{doc.title}</h3>
            <p>{doc.preview}</p>
            <div className="between" style={{ marginTop: 'auto' }}>
              <small style={{ color: 'var(--ink-56)', fontWeight: 600 }}>{doc.pages} • {doc.downloads}</small>
              <button className="pill-btn" onClick={() => setPreviewDoc(doc)}>
                <Eye size={15} /> Xem trích đoạn
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function AboutContactView() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !msg.trim()) return
    setSent(true)
    setName('')
    setMsg('')
  }

  return (
    <div className="ws-grid-2">
      <div className="ws-card" style={{ background: '#fff' }}>
        <span className="kicker blue" style={{ width: 'fit-content' }}><Sparkles size={14} /> Sứ mệnh KTEA</span>
        <h3>Learn Smart. Live Better.</h3>
        <p>
          KTEA (KTPL Learning Hub) được xây dựng để biến môn Giáo dục Kinh tế và Pháp luật trở nên trực quan, gần gũi, dễ nhớ và gắn chặt với cuộc sống thực tế của học sinh THPT.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
          <span className="kicker blue">Xanh biển: Tri thức & Niềm tin</span>
          <span className="kicker green">Xanh lá: Thực tiễn bền vững</span>
          <span className="kicker red">Đỏ: Nhiệt huyết học tập</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: 14, borderRadius: 18, background: 'var(--ocean-bg)' }}>
          <img src={MASCOT_SPRITES.love} alt="Cú KTEA" style={{ width: 76 }} />
          <div>
            <b>Đội ngũ Cú KTEA</b>
            <p style={{ fontSize: '0.84rem' }}>Luôn lắng nghe góp ý từ thầy cô và các bạn học sinh lớp 10, 11, 12 trên cả nước.</p>
          </div>
        </div>
      </div>

      <form className="ws-card" style={{ background: '#fff' }} onSubmit={submit}>
        <h3>Đóng góp ý kiến & Chia sẻ tài liệu</h3>
        <p>Gửi đề xuất chuyên đề, sửa lỗi câu hỏi hoặc chia sẻ tài liệu hay cho cộng đồng KTEA.</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ tên hoặc trường THPT của bạn"
          style={{ padding: '12px 14px', borderRadius: 14, border: '1px solid var(--ink-12)', background: 'var(--paper)' }}
        />
        <textarea
          rows={4}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Nội dung góp ý hoặc tài liệu bạn muốn đề xuất..."
          style={{ padding: '12px 14px', borderRadius: 14, border: '1px solid var(--ink-12)', background: 'var(--paper)', resize: 'vertical' }}
        />
        <button type="submit" className="pill-btn big">
          <Send size={16} /> Gửi góp ý cho KTEA
        </button>
        {sent && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#15803d', fontWeight: 600, fontSize: '0.88rem' }}>
            <CheckCircle2 size={18} /> Cảm ơn bạn! Bé Cú KTEA đã ghi nhận góp ý của bạn.
          </div>
        )}
      </form>
    </div>
  )
}

export default function TabWorkspace({ activeTab, query, onBack, onSelectTab }) {
  const tab = TABS.find((t) => t.id === activeTab) || TABS[1]

  return (
    <section className="workspace-page" style={{ paddingTop: 18 }}>
      <div className="wrap">
        <WorkspaceBanner tab={tab} onBack={onBack} onSelectTab={onSelectTab} />
        <div className="shell-white">
          {activeTab === 'sgk' && <SgkView initialQuery={query} />}
          {activeTab === 'kienthuc' && <KnowledgeView initialQuery={query} />}
          {activeTab === 'mindmap' && <MindmapView />}
          {activeTab === 'meo' && <TipsView />}
          {activeTab === 'nganhangde' && <ExamBankView onGoPractice={() => onSelectTab('luyentap')} />}
          {activeTab === 'luyentap' && <PracticeArenaView />}
          {activeTab === 'hsg' && <HsgView />}
          {activeTab === 'thuctien' && <RealWorldView />}
          {activeTab === 'tudien' && <GlossaryView initialQuery={query} />}
          {activeTab === 'tailieu' && <DocsView />}
          {activeTab === 'gioithieu' && <AboutContactView />}
        </div>
      </div>
    </section>
  )
}
