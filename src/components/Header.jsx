import { useEffect, useState, useRef } from 'react'
import { Menu, X, ArrowRight, LayoutGrid, ChevronDown } from 'lucide-react'
import Logo from './Logo.jsx'
import { TABS, go } from '../data.js'

const QUICK_LINKS = [
  { id: 'home', label: 'Trang chủ', type: 'tab' },
  { id: 'kienthuc', label: 'Kiến thức', type: 'tab' },
  { id: 'mindmap', label: 'Sơ đồ tư duy', type: 'tab' },
  { id: 'nganhangde', label: 'Ngân hàng đề', type: 'tab' },
  { id: 'tudien', label: 'Từ điển', type: 'tab' },
]

export default function Header({ activeTab, onSelectTab, onStartQuiz }) {
  const [drawer, setDrawer] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setMenuOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('mousedown', onClick)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const pickTab = (id) => {
    setMenuOpen(false)
    setDrawer(false)
    onSelectTab(id)
  }

  return (
    <>
      <div className="nav-outer">
        <header className={`ktea-nav ${scrolled ? 'is-scrolled' : 'is-top'}`}>
          <div className="nav-bar">
            <button
              className="plain"
              onClick={() => { pickTab('home'); go('home') }}
              aria-label="Về trang chủ KTEA"
            >
              <Logo />
            </button>

            <nav className="nav-links" aria-label="Điều hướng chính">
              {QUICK_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={activeTab === item.id ? 'active' : ''}
                  onClick={() => pickTab(item.id)}
                >
                  {item.label}
                </button>
              ))}

              <div className="nav-drop" ref={dropRef}>
                <button
                  type="button"
                  className={`nav-drop-btn ${menuOpen ? 'active' : ''}`}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <LayoutGrid size={14} />
                  <span>12 Chuyên mục</span>
                  <ChevronDown size={14} style={{ transform: menuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>

                {menuOpen && (
                  <div className="nav-popover" role="menu" aria-label="Tất cả 12 chuyên mục KTEA">
                    {TABS.map((t, idx) => {
                      const Icon = t.icon
                      return (
                        <button
                          key={t.id}
                          type="button"
                          role="menuitem"
                          className={`nav-pop-item ${activeTab === t.id ? 'is-active' : ''}`}
                          onClick={() => pickTab(t.id)}
                        >
                          <span className="nav-pop-ico"><Icon size={15} /></span>
                          <span>
                            <b>{idx + 1}. {t.short}</b>
                            <small>{t.desc}</small>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="pill-btn nav-cta"
                onClick={() => pickTab('luyentap')}
              >
                Luyện tập ngay <ArrowRight size={15} />
              </button>
            </div>

            <button
              className="burger"
              onClick={() => setDrawer(true)}
              aria-label="Mở danh mục 12 chuyên mục"
            >
              <Menu size={19} />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Fixed Bottom App Navigation Bar */}
      <nav className="mobile-bottom-bar" aria-label="Thanh điều hướng nhanh di động">
        {[
          ['home', 'Trang chủ', TABS[0].icon],
          ['kienthuc', 'Kiến thức', TABS[2].icon],
          ['mindmap', 'Sơ đồ', TABS[3].icon],
          ['luyentap', 'Luyện tập', TABS[6].icon],
        ].map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            className={`m-nav-btn ${activeTab === id ? 'is-active' : ''}`}
            onClick={() => pickTab(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
        <button
          type="button"
          className={`m-nav-btn ${drawer ? 'is-active' : ''}`}
          onClick={() => setDrawer(true)}
        >
          <LayoutGrid size={18} />
          <span>12 Mục</span>
        </button>
      </nav>

      {/* Mobile Bottom-Sheet Drawer for All 12 Modules */}
      {drawer && (
        <div className="mobile-drawer" onClick={() => setDrawer(false)}>
          <div className="mobile-sheet" role="dialog" aria-label="Tất cả 12 chuyên mục KTEA" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <b style={{ fontSize: '1.08rem' }}>Hệ sinh thái 12 chuyên mục</b>
                <small style={{ display: 'block', color: 'var(--ink-56)', fontSize: '0.78rem' }}>Chọn chuyên mục để mở không gian học tập riêng</small>
              </div>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Đóng danh mục"
                style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--ocean-bg)', display: 'grid', placeItems: 'center' }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-sheet-grid">
              {TABS.map((t, idx) => {
                const Icon = t.icon
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`mobile-mod-tile ${activeTab === t.id ? 'is-active' : ''}`}
                    onClick={() => pickTab(t.id)}
                  >
                    <Icon size={17} style={{ flex: 'none' }} />
                    <span>{idx + 1}. {t.short}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="pill-btn big"
              style={{ width: '100%', marginTop: 14 }}
              onClick={() => { setDrawer(false); onStartQuiz() }}
            >
              Mở nhanh Quiz 60 giây →
            </button>
          </div>
        </div>
      )}
    </>
  )
}
