import { useState } from 'react'
import {
  ArrowRight, ArrowUpRight, ArrowDown, Sprout, Check, Plus,
  Newspaper, Scale, TrendingUp, Landmark, Sparkles, Search, BookOpen, Trophy
} from 'lucide-react'
import Owly, { MASCOT_SPRITES } from './Owly.jsx'
import { Reveal } from './ui.jsx'
import { STATS, CATEGORIES, GRADES, METHOD_LAYERS, FAQ_ITEMS, go } from '../data.js'

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()

export const StatsStrip = () => (
  <div id="stats" className="stats-strip">
    <div className="notch-wrap">
      <svg className="notch-svg" viewBox="0 0 1440 62" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C380 0 540 58 720 58C900 58 1060 0 1440 0V62H0Z" fill="#eef5ff" />
      </svg>
      <button className="scroll-hint" onClick={() => go('knowledge')}>
        <ArrowDown size={14} /> Khám phá 12 chuyên mục KTEA
      </button>
    </div>

    <div className="wrap">
      <Reveal className="stats-row">
        <div className="stats-motto">
          <b>Học chắc, Hiểu sâu</b>
          <span>Chinh phục KTPL cùng KTEA</span>
        </div>

        <div className="stats-numbers">
          {STATS.map(({ value, label, color, icon: Icon }) => (
            <div className="stat-item" key={label}>
              <i className={`stat-icon ${color}`}>
                <Icon size={22} />
              </i>
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-sprout" aria-hidden="true">
          <Sprout size={24} />
        </div>
      </Reveal>
      <p className="demo-note">Số liệu minh hoạ, sẽ cập nhật theo dữ liệu thực tế.</p>
    </div>
  </div>
)

export function EcosystemBento({ query, setQuery, onSelectTab }) {
  const list = CATEGORIES.map((c, i) => [i, ...c]).filter(([, , t, d, s]) =>
    norm([t, d, ...s].join(' ')).includes(norm(query.trim()))
  )

  return (
    <section id="knowledge">
      <div className="wrap">
        <Reveal className="shell-white">
          <div className="bento-head">
            <div>
              <div className="gift-tag">
                <span className="kicker blue"><Sparkles size={14} /> 12 Chuyên mục hoạt động thực tế</span>
                <span className="kicker cyan">Dễ hiểu & miễn phí cho học sinh THPT</span>
              </div>
              <h2>Tất cả kiến thức KTPL trong một không gian trực quan.</h2>
            </div>
            <p className="bento-sub">
              Bấm vào bất kỳ thẻ Bento hoặc chuyên mục nào bên dưới để mở thẳng không gian học tập tương tác riêng biệt.
            </p>
          </div>

          <div className="bento-grid">
            <button type="button" className="bento-card wide c-sky" onClick={() => onSelectTab('kienthuc')}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                <div>
                  <span className="bento-pill"><BookOpen size={15} /> Hệ thống kiến thức & Sơ đồ tư duy</span>
                  <div className="bento-chips">
                    <span>Lớp 10 • 11 • 12</span>
                    <span>Tóm tắt 3 phút</span>
                    <span>Theo dõi tiến độ</span>
                  </div>
                </div>
                <span className="bento-action">Mở Hệ thống kiến thức <ArrowUpRight size={16} /></span>
              </div>

              <div className="bento-preview" style={{ maxWidth: 320 }}>
                <div className="preview-top">
                  <span className="status-tag blue">Chuẩn GDPT 2018</span>
                  <b>Độ phủ 96/100</b>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-72)' }}>
                  “Hiểu bản chất Cung – Cầu, Ngân sách, Lạm phát & Hiến pháp qua sơ đồ trực quan.”
                </p>
                <div className="risk-bar" aria-hidden="true"><i style={{ width: '92%' }} /></div>
              </div>
            </button>

            <button type="button" className="bento-card c-aqua" onClick={() => onSelectTab('tudien')}>
              <span className="bento-pill"><Search size={14} /> Từ điển KTPL</span>
              <div className="bento-preview">
                <div className="preview-top">
                  <span className="status-tag blue">Phân biệt dễ nhầm</span>
                </div>
                <div style={{ padding: '7px 10px', borderRadius: 10, background: 'var(--ocean-bg)', fontSize: '0.8rem', border: '1px solid var(--ink-08)' }}>
                  🔍 GDP • Lạm phát • <b style={{ color: '#1d4ed8' }}>Hiến pháp</b>
                </div>
                <span className="bento-action">Mở Từ điển <ArrowUpRight size={15} /></span>
              </div>
            </button>

            <button type="button" className="bento-card c-sage" onClick={() => onSelectTab('luyentap')}>
              <span className="bento-pill"><Check size={14} /> Luyện tập trực tuyến</span>
              <div className="bento-preview">
                <div className="preview-top">
                  <span className="status-tag green">Chấm điểm tức thì</span>
                  <b>Có đồng hồ</b>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-72)' }}>
                  Làm trắc nghiệm theo chủ đề, xem bảng câu hỏi & giải thích chi tiết từng câu.
                </p>
                <span className="bento-action">Vào phòng thi <ArrowUpRight size={15} /></span>
              </div>
            </button>

            <button type="button" className="bento-card c-indigo" onClick={() => onSelectTab('hsg')}>
              <span className="bento-pill"><Trophy size={14} /> Góc HSG & Ngân hàng đề</span>
              <div className="bento-preview">
                <div className="preview-top">
                  <span className="status-tag red">Chuyên đề nâng cao</span>
                  <b>Dàn ý chuẩn</b>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-72)' }}>
                  Tuyển chọn đề thi thử THPT, chuyên đề bồi dưỡng & dàn ý HSG các cấp.
                </p>
                <span className="bento-action">Mở Góc HSG <ArrowUpRight size={15} /></span>
              </div>
            </button>

            <button type="button" className="bento-card c-mist" onClick={() => onSelectTab('thuctien')}>
              <span className="bento-pill light"><Newspaper size={14} /> Kiến thức thực tiễn</span>
              <div className="bento-preview">
                <div className="preview-top">
                  <span className="status-tag green">Gắn đời sống</span>
                  <b>Phân tích tình huống</b>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-72)' }}>
                  Tình huống pháp luật, tin kinh tế & chính sách xã hội gần gũi học sinh.
                </p>
                <span className="bento-action">Xem tình huống <ArrowRight size={15} /></span>
              </div>
            </button>
          </div>

          {/* Full 12 Categories Explorer */}
          <div id="docs" className="eco-divider">
            <h3>Trọn bộ 12 chuyên mục KTEA (bấm để mở tab chức năng)</h3>
            {query && (
              <div className="eco-filter-pill">
                <span>Kết quả cho “{query}”: <b>{list.length}</b> chuyên mục</span>
                <button onClick={() => setQuery('')}>Xoá lọc</button>
              </div>
            )}
          </div>

          <div className="cat-grid">
            {list.map(([i, Icon, title, desc, subs, tabId]) => (
              <button
                type="button"
                className="cat-card"
                key={title}
                onClick={() => (tabId === 'home' ? go('home') : onSelectTab(tabId))}
              >
                <div className="cat-head">
                  <span className="cat-icon"><Icon size={19} /></span>
                  <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
                <ul className="cat-tags">
                  {subs.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <span className="cat-link">
                  Mở chuyên mục <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>

          {!list.length && (
            <div className="center" style={{ padding: '28px 0' }}>
              <Owly mood="thinking" size={140} float={false} />
              <p style={{ color: 'var(--ink-72)', marginBottom: 12 }}>
                Bé Cú chưa tìm thấy chuyên mục khớp “{query}”. Bạn thử từ khoá khác nhé!
              </p>
              <button className="pill-btn ghost" onClick={() => setQuery('')}>Hiển thị tất cả 12 chuyên mục</button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

export const Grades = ({ onSelectTab }) => (
  <section id="grades">
    <div className="wrap">
      <Reveal className="guide-head">
        <div>
          <span className="kicker blue" style={{ marginBottom: 12 }}>Lộ trình THPT chuẩn hoá</span>
          <h2>3 khối lớp rõ ràng, ai cũng tự học được ngay.</h2>
        </div>
        <div className="guide-head-right">
          <p>
            Mỗi khối lớp được tổ chức theo đúng mạch kiến thức Giáo dục Kinh tế & Pháp luật — từ nền tảng lớp 10 đến bứt phá kỳ thi lớp 12.
          </p>
          <button className="pill-btn" onClick={() => onSelectTab('luyentap')}>
            Vào phòng luyện tập <ArrowUpRight size={16} />
          </button>
        </div>
      </Reveal>

      <div className="grade-grid">
        {GRADES.map((g, idx) => (
          <Reveal key={g.grade} delay={idx * 0.08}>
            <article className={`grade-card g${idx}`}>
              <div className="grade-top">
                <span className="step-badge">{g.badge}</span>
                <button className="cat-link" onClick={() => onSelectTab('sgk')}>
                  Mở SGK lớp {g.grade} <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="grade-mascot-box">
                <img src={MASCOT_SPRITES[g.pose]} alt={`Bé Cú đồng hành Lớp ${g.grade}`} draggable={false} />
              </div>

              <h3>{g.title}</h3>
              <p>{g.desc}</p>

              <div className="grade-foot">
                {g.tags.map((t) => (
                  <span className="dot-chip" key={t.label}>
                    <i className={t.dot} aria-hidden="true" />
                    {t.label}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export function LearningMethod() {
  const [active, setActive] = useState(0)
  const current = METHOD_LAYERS[active]

  return (
    <section id="method">
      <div className="wrap">
        <Reveal className="shell-white">
          <div className="method-grid">
            <div className="method-left">
              <span className="kicker green">Phương pháp KTEA • Học thông minh</span>
              <h2>
                Học <em>3 lớp khoa học</em>, hiểu bản chất & nhớ lâu ngay.
              </h2>
              <p>
                Thay vì học vẹt khô khan, KTEA kết hợp sơ đồ tư duy, luyện tập phản hồi tức thì và tình huống thực tế đời sống.
              </p>

              <div className="metric-chips">
                <span>Tóm tắt 3 phút/bài</span>
                <span>3 lớp tiếp thu song song</span>
                <span>Miễn phí không giới hạn</span>
              </div>

              <div className="method-mascot-stage">
                <img src={MASCOT_SPRITES[current.pose]} alt={`Minh hoạ ${current.title}`} draggable={false} />
                <div>
                  <b>Đang xem: Lớp {current.num} — {current.badge}</b>
                  <small>{current.points.join(' • ')}</small>
                </div>
              </div>
            </div>

            <div className="method-pipeline" role="tablist" aria-label="3 lớp phương pháp học KTEA">
              {METHOD_LAYERS.map((layer, idx) => (
                <button
                  key={layer.num}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={`method-layer ${active === idx ? 'is-active' : ''}`}
                  onClick={() => setActive(idx)}
                >
                  <div className="layer-top">
                    <div className="layer-id">
                      <span className="layer-num">{layer.num}</span>
                      <h3>{layer.title}</h3>
                    </div>
                    <span className="layer-pill">{layer.badge}</span>
                  </div>
                  <p>{layer.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export const PracticeShowcase = ({ onSelectTab, onStartQuiz }) => (
  <section id="practice">
    <div className="wrap">
      <Reveal className="dark-shell">
        <div className="dark-left">
          <h2>
            Luyện tập cùng KTEA.
            <span>Chấm điểm tức thì 24/7, tiến bộ mỗi ngày.</span>
          </h2>
          <p>
            Thử thách bản thân với câu hỏi trắc nghiệm khách quan, câu hỏi Đúng – Sai và tình huống thực tiễn ngay trên trình duyệt.
          </p>
          <ul className="dark-checks">
            {['Theo từng chủ đề', 'Đề kiểm tra tổng hợp', 'Giải thích đáp án', 'Đồng hồ bấm giờ'].map((t) => (
              <li key={t}><Check size={15} /> {t}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="pill-btn big white" onClick={() => onSelectTab('luyentap')}>
              Mở Phòng Luyện Tập <ArrowRight size={17} />
            </button>
            <button className="pill-btn big ghost" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }} onClick={onStartQuiz}>
              Quiz nhanh 60s
            </button>
          </div>
        </div>

        <div className="dark-right">
          <div className="globe-dots" aria-hidden="true">
            <span className="pulse-dot p1" />
            <span className="pulse-dot p2" />
            <span className="pulse-dot p3" />
          </div>
          <img
            src={MASCOT_SPRITES.laptop}
            alt="Bé Cú KTEA đang học trực tuyến trên laptop"
            className="dark-mascot"
            draggable={false}
          />
        </div>
      </Reveal>
    </div>
  </section>
)

export const News = ({ onSelectTab }) => (
  <section id="news">
    <div className="wrap">
      <Reveal className="bento-head">
        <div>
          <span className="kicker amber" style={{ marginBottom: 10 }}>Góc thực tiễn & Tài liệu</span>
          <h2>Kiến thức không chỉ nằm trên trang sách.</h2>
        </div>
        <p className="bento-sub">
          Phân tích tình huống pháp luật, tin kinh tế và chia sẻ kho tài liệu PDF phục vụ tự học hiệu quả.
        </p>
      </Reveal>

      <div className="news-grid">
        {[
          [Newspaper, 'Tin kinh tế', 'Vì sao giá nông sản biến động mạnh vào chính vụ?', 't0', 'thuctien'],
          [Scale, 'Tình huống pháp luật', 'Học sinh 16 tuổi tự ý bán xe máy điện giá trị lớn', 't1', 'thuctien'],
          [TrendingUp, 'Bí quyết làm bài', 'Mẹo xử lý câu hỏi Đúng – Sai chuẩn GDPT 2018', 't2', 'meo'],
          [Landmark, 'Kho tài liệu', 'Sổ tay 50 thuật ngữ KTPL cốt lõi (PDF)', 't3', 'tailieu'],
        ].map(([Icon, cat, title, thumbCls, targetTab], i) => (
          <Reveal key={title} className={i === 0 ? 'news-feature' : ''}>
            <article className="news-card">
              <div className={`news-thumb ${thumbCls}`} aria-hidden="true">
                <Icon size={i === 0 ? 74 : 34} strokeWidth={1.5} />
              </div>
              <div className="news-body">
                <small>{cat}</small>
                <h3>{title}</h3>
                <p>Xem phân tích chi tiết và ví dụ vận dụng thực tế ngay trong chuyên mục.</p>
                <button className="cat-link" onClick={() => onSelectTab(targetTab)}>
                  Mở chuyên mục <ArrowRight size={14} />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export function FAQ({ onSelectTab }) {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq">
      <div className="wrap">
        <div className="faq-grid">
          <Reveal className="faq-left">
            <span className="kicker lilac">Hỏi đáp nhanh</span>
            <h2>Giải đáp thắc mắc, rõ ràng & dễ hiểu.</h2>
            <p>
              Mọi câu hỏi thường gặp về 12 chuyên mục học tập, giao diện điện thoại và cách luyện tập trên KTEA Learning Hub.
            </p>
            <button className="pill-btn big" onClick={() => onSelectTab('gioithieu')}>
              Góp ý & Liên hệ KTEA <ArrowUpRight size={16} />
            </button>

            <div className="faq-owl-card">
              <img src={MASCOT_SPRITES.thinking} alt="Bé Cú KTEA đang suy nghĩ" draggable={false} />
              <div>
                <b style={{ display: 'block', fontSize: '0.92rem' }}>Cần hỗ trợ thêm?</b>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-72)' }}>Mở tab “Giới thiệu – Liên hệ” để gửi câu hỏi hoặc tài liệu cho tụi mình nhé!</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="faq-list" delay={0.08}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true"><Plus size={16} /></span>
                  </button>
                  <div className="faq-a-wrap">
                    <div className="faq-a">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
