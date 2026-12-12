import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Globe, Mail, BookOpen } from 'lucide-react'
import Logo from './Logo.jsx'
import { MASCOT_SPRITES } from './Owly.jsx'
import { FOOTER_MASCOTS, go } from '../data.js'

const COLS = {
  'KHÁM PHÁ': [
    ['Trang chủ', 'home'],
    ['Thư viện SGK', 'sgk'],
    ['Hệ thống kiến thức', 'kienthuc'],
    ['Sơ đồ tư duy', 'mindmap'],
    ['Bí quyết làm bài', 'meo'],
  ],
  'LUYỆN TẬP & TÀI LIỆU': [
    ['Ngân hàng đề ôn tập', 'nganhangde'],
    ['Luyện tập trực tuyến', 'luyentap'],
    ['Góc học sinh giỏi', 'hsg'],
    ['Từ điển KTPL', 'tudien'],
    ['Kho tài liệu chia sẻ', 'tailieu'],
  ],
}

export default function Footer({ onSelectTab }) {
  const [dropKey, setDropKey] = useState(0)
  const [pokedIdx, setPokedIdx] = useState(0)

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-card">
          <div className="footer-cols">
            <div className="footer-brand">
              <Logo />
              <p>
                Những chú Cú KTEA luôn đồng hành miễn phí giúp học sinh THPT học Kinh tế & Pháp luật thông minh, nhẹ nhàng hơn mỗi ngày.
              </p>
              <button
                type="button"
                className="replay-btn"
                onClick={() => { setDropKey((k) => k + 1); setPokedIdx(Math.floor(Math.random() * FOOTER_MASCOTS.length)) }}
              >
                <RotateCcw size={14} /> Gọi các bé Cú lại nào!
              </button>
            </div>

            {Object.entries(COLS).map(([heading, items]) => (
              <div className="footer-col" key={heading}>
                <h4>{heading}</h4>
                {items.map(([label, tabId]) => (
                  <button key={label} onClick={() => onSelectTab(tabId)}>
                    {label}
                  </button>
                ))}
              </div>
            ))}

            <div className="footer-col">
              <h4>KẾT NỐI & HỖ TRỢ</h4>
              <button onClick={() => onSelectTab('thuctien')}>Kiến thức thực tiễn</button>
              <button onClick={() => onSelectTab('gioithieu')}>Giới thiệu – Liên hệ</button>
              <button onClick={() => onSelectTab('gioithieu')}>Đóng góp ý kiến</button>
              <div className="social-row">
                <button className="social-btn" aria-label="Trang chủ KTEA" onClick={() => { onSelectTab('home'); go('home') }}><Globe size={16} /></button>
                <button className="social-btn" aria-label="Thư viện KTEA" onClick={() => onSelectTab('sgk')}><BookOpen size={16} /></button>
                <button className="social-btn" aria-label="Liên hệ KTEA" onClick={() => onSelectTab('gioithieu')}><Mail size={16} /></button>
              </div>
            </div>
          </div>

          <div className="critter-stage" key={dropKey}>
            <div className="watermark" aria-hidden="true">KTEA HUB</div>
            {FOOTER_MASCOTS.map((m, idx) => (
              <motion.button
                key={m.name}
                type="button"
                className="critter-btn"
                aria-label={`${m.name}: ${m.bubble}`}
                initial={{ y: -180, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.65,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                whileTap={{ y: -22, scale: 1.12 }}
                onClick={() => setPokedIdx(idx)}
              >
                <AnimatePresence>
                  {pokedIdx === idx && (
                    <motion.span
                      className="critter-bubble"
                      initial={{ opacity: 0, y: 8, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                    >
                      {m.bubble}
                    </motion.span>
                  )}
                </AnimatePresence>
                <img src={MASCOT_SPRITES[m.pose]} alt={m.name} draggable={false} />
              </motion.button>
            ))}
          </div>

          <div className="footer-bottom">
            <span>© 2026 KTEA Learning Hub. Learn smart. Live better.</span>
            <span>Bấm vào từng bé Cú KTEA để xem lời nhắn nhé!</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
