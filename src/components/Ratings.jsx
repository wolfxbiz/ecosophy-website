const pillars = [
  {
    label: 'Precision',
    desc: 'Authentic Russian techniques.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <circle cx="26" cy="26" r="20" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="26" cy="26" r="13" stroke="currentColor" strokeWidth="1" />
        <circle cx="26" cy="26" r="6"  stroke="currentColor" strokeWidth="1" />
        <circle cx="26" cy="26" r="2"  fill="currentColor" />
        <path d="M26 6v8M26 38v8M6 26h8M38 26h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Quality',
    desc: 'Premium products only.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <circle cx="26" cy="22" r="14" stroke="currentColor" strokeWidth="1.2" />
        <polygon points="26,15 28,20 34,20 29,24 31,30 26,26 21,30 23,24 18,20 24,20"
          stroke="currentColor" strokeWidth="1" fill="none" strokeLinejoin="round" />
        <path d="M20 34l-3 10M32 34l3 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M17 44h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Value',
    desc: 'Luxury results, budget-friendly prices.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <path d="M26 18c0-4.4 3.6-8 8-8s8 3.6 8 8c0 8-8 14-16 19C18 32 10 26 10 18c0-4.4 3.6-8 8-8 2.8 0 5.3 1.4 6.8 3.6"
          stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M16 40c0 0 2-3 10-3s10 3 10 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 44h32" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M8 38c2-1 4-2 8-2M44 38c-2-1-4-2-8-2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
];

function GoogleText() {
  const letters = [
    { char: 'G', color: '#4285F4' },
    { char: 'o', color: '#EA4335' },
    { char: 'o', color: '#FBBC05' },
    { char: 'g', color: '#4285F4' },
    { char: 'l', color: '#34A853' },
    { char: 'e', color: '#EA4335' },
  ];
  return (
    <span className="font-medium" style={{ fontSize: 'inherit' }}>
      {letters.map(({ char, color }, i) => (
        <span key={i} style={{ color }}>{char}</span>
      ))}
    </span>
  );
}

export default function Ratings({ theme = 'light' }) {
  const isDark  = theme === 'dark';
  const bg      = isDark ? 'bg-dark'       : 'bg-light';
  const text    = isDark ? 'text-light'    : 'text-dark';
  const subText = isDark ? 'text-light/60' : 'text-dark/60';

  return (
    <section className={`${bg} px-6 py-10 lg:py-16`}>
      <div className="max-w-4xl mx-auto">

        {/* Google rating */}
        <div className={`flex items-center justify-center gap-2 mb-9 lg:mb-12 flex-wrap ${text}`}
          style={{ fontSize: 'clamp(1rem, 1.4vw, 1.2rem)' }}>
          <span className="font-light">4.5</span>
          <span>⭐⭐⭐⭐⭐</span>
          <span className="font-light">on</span>
          <GoogleText />
          <span className="font-light">reviews</span>
        </div>

        {/* 3 pillars */}
        <div className="grid grid-cols-3 gap-4 lg:gap-16 text-center">
          {pillars.map(({ label, desc, icon }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className={`${text} opacity-75`}>{icon}</div>
              <p className={`${text} font-normal`} style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)' }}>{label}</p>
              <p className={`${subText} leading-snug`} style={{ fontSize: 'clamp(0.72rem, 0.9vw, 0.85rem)' }}>{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
