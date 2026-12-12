import { useState } from 'react'
import Owly from './Owly.jsx'
import { QUIZ } from '../data.js'

export default function Quiz() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)

  if (i === QUIZ.length) {
    return (
      <div className="center">
        <Owly mood={score === QUIZ.length ? 'celebrating' : 'cheering'} size={170} />
        <h3 style={{ marginTop: 8 }}>Bạn đúng {score}/{QUIZ.length} câu!</h3>
        <p style={{ color: 'var(--ink-72)', marginTop: 4 }}>
          {score === QUIZ.length ? 'Xuất sắc! Bé Cú KTEA rất tự hào về bạn!' : 'Rất tốt! Cùng thử lại để đạt điểm tối đa nhé.'}
        </p>
        <button className="pill-btn" onClick={() => { setI(0); setPick(null); setScore(0) }}>
          Làm lại Quiz
        </button>
      </div>
    )
  }

  const { q, a, c } = QUIZ[i]
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span className="kicker blue">Câu hỏi mẫu {i + 1}/{QUIZ.length}</span>
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--ink-56)' }}>Điểm: {score}</span>
      </div>
      <h3 style={{ fontSize: '1.15rem', marginBottom: 12 }}>{q}</h3>
      {a.map((t, k) => (
        <button
          key={t}
          disabled={pick !== null}
          className={'opt' + (pick !== null && k === c ? ' right' : pick === k ? ' wrong' : '')}
          onClick={() => {
            setPick(k)
            if (k === c) setScore((s) => s + 1)
          }}
        >
          {String.fromCharCode(65 + k)}. {t}
        </button>
      ))}
      {pick !== null && (
        <div className="between">
          <b role="status" style={{ color: pick === c ? '#15803d' : '#dc2626' }}>
            {pick === c ? 'Chính xác!' : 'Chưa đúng, đáp án đúng đã được tô xanh.'}
          </b>
          <button className="pill-btn" onClick={() => { setI(i + 1); setPick(null) }}>
            {i + 1 === QUIZ.length ? 'Xem kết quả' : 'Câu tiếp theo →'}
          </button>
        </div>
      )}
    </div>
  )
}
