export default function Logo({ light, iconOnly }) {
  return (
    <span className={'logo' + (light ? ' light' : '')}>
      <span className="logo-crest" aria-hidden="true">
        <svg width="44" height="44" viewBox="0 0 56 56" fill="none">
          <defs>
            <linearGradient id="kteaShield" x1="6" y1="4" x2="50" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="52%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="kteaSheen" x1="28" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="kteaGold" x1="28" y1="8" x2="42" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Outer emblem squircle */}
          <rect x="3" y="4" width="50" height="48" rx="16" fill="url(#kteaShield)" />
          <rect x="4.2" y="5.2" width="47.6" height="45.6" rx="15" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" />
          {/* Top glass sheen */}
          <path d="M9 19C9 10.7 15.7 6 28 6C40.3 6 47 10.7 47 19V22C40 18.5 34 17 28 17C22 17 16 18.5 9 22V19Z" fill="url(#kteaSheen)" />

          {/* Graduation cap mortarboard */}
          <path d="M28 8.5L44.5 14.8L28 21.1L11.5 14.8L28 8.5Z" fill="#0B1D3A" stroke="#93C5FD" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M20 18.5V22.5C20 22.5 23.6 24.8 28 24.8C32.4 24.8 36 22.5 36 22.5V18.5" fill="#0B1D3A" />
          <path d="M41.5 16.2V23.4" stroke="url(#kteaGold)" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="41.5" cy="24.6" r="2.1" fill="#FBBF24" />

          {/* Scholar Owl round glasses & open-book wings */}
          <circle cx="21" cy="31.5" r="7.4" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
          <circle cx="35" cy="31.5" r="7.4" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
          <path d="M27 30.8C27.5 29.8 28.5 29.8 29 30.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="21.8" cy="31.5" r="3.4" fill="#0B1D3A" />
          <circle cx="34.2" cy="31.5" r="3.4" fill="#0B1D3A" />
          <circle cx="22.9" cy="30.1" r="1.25" fill="#FFFFFF" />
          <circle cx="35.3" cy="30.1" r="1.25" fill="#FFFFFF" />

          {/* Golden beak & crimson bowtie */}
          <path d="M25.4 37.6H30.6L28 41.6L25.4 37.6Z" fill="url(#kteaGold)" />
          <path d="M22.2 44.2L28 46.2L33.8 44.2L32.4 48L28 46.6L23.6 48L22.2 44.2Z" fill="#EF4444" />
        </svg>
      </span>
      {!iconOnly && (
        <span className="logo-text">
          <b>KTEA <span className="logo-badge">HUB</span></b>
          <small>KTPL LEARNING HUB</small>
        </span>
      )}
    </span>
  )
}
