import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const LOGO_GREEN = '/Assets/Ecosophy-Ecosophy-Option2-vertical 3.png';
const LOGO_GOLD  = '/Assets/Ecosophy-Option2-noCircleaestheticspa 3.png';

const NAV_LINKS = [
  { label: 'Services',    id: 'services' },
  { label: 'Offers',      id: 'offer'    },
  { label: 'Our Clients', id: 'clients'  },
  { label: 'Find Us',     id: 'map'      },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function GenderBtn({ label, symbol, active, color, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={`Switch to ${label}`}
      className="active-scale flex items-center justify-center rounded-full border transition-all"
      style={{
        width: 28, height: 28, borderRadius: '50%', border: `1px solid ${color}`,
        background: active ? color : 'transparent',
        color: active ? '#101010' : color, fontSize: 13, fontWeight: 500,
      }}
    >
      {symbol}
    </button>
  );
}

export default function Navbar({ theme = 'light' }) {
  const [open, setOpen] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  const isDark      = theme === 'dark';
  const accentColor = isDark ? '#E0B575' : '#056839';
  const textClass   = isDark ? 'text-light' : 'text-dark';
  const bgClass     = isDark ? 'bg-dark'    : 'bg-light';
  const divider     = isDark ? 'border-white/10' : 'border-dark/10';

  const isWomen = location.pathname.startsWith('/women');
  const isMen   = location.pathname.startsWith('/men');

  const switchToWomen = () => { setOpen(false); navigate('/women'); };
  const switchToMen   = () => { setOpen(false); navigate('/men');   };

  return (
    <nav className={`fixed top-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full max-w-[430px] lg:max-w-none z-50 ${bgClass}`}>

      {/* ── Inner row ── */}
      <div className="w-full px-4 lg:px-12 flex items-center justify-between py-2 relative">

        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="active-scale flex-shrink-0"
          aria-label="Ecosophy home"
        >
          <img
            src={isDark ? LOGO_GOLD : LOGO_GREEN}
            alt="Ecosophy"
            className="h-11 w-auto object-contain"
          />
        </button>

        {/* Desktop center links */}
        <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={label}
              onClick={() => scrollToId(id)}
              className={`${textClass} text-sm tracking-[0.08em] hover:opacity-55 transition-opacity active-scale`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: gender switcher + desktop Book Now / mobile hamburger */}
        <div className="flex items-center gap-2 lg:gap-3">
          <GenderBtn label="women" symbol="♀" active={isWomen} color={accentColor} onClick={switchToWomen} />
          <GenderBtn label="men"   symbol="♂" active={isMen}   color={accentColor} onClick={switchToMen}   />

          <a
            href="https://wa.me/971000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block active-scale text-xs tracking-[0.18em] uppercase px-5 py-2 ml-2"
            style={{ background: accentColor, color: '#FCFEFF' }}
          >
            Book Now
          </a>

          <button
            onClick={() => setOpen(!open)}
            className={`${textClass} active-scale p-1 ml-0.5 lg:hidden`}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className={`lg:hidden absolute top-full left-0 w-full ${bgClass} ${divider} border-t py-7 px-7 flex flex-col gap-6`}>
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={label}
              onClick={() => { setOpen(false); scrollToId(id); }}
              className={`${textClass} text-left text-sm tracking-[0.25em] uppercase active-scale`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
