export default function Offer({ theme = 'light', imageSrc, desktopImageSrc, title, subtitle, cta, ctaLink }) {
  const isDark = theme === 'dark';
  const bg     = isDark ? 'bg-dark'    : 'bg-light';
  const text   = isDark ? 'text-light' : 'text-dark';

  return (
    <section id="offer" className={`w-full overflow-hidden ${bg}`}>

      {/* ── Scrolling marquee banner ── */}
      <div className="bg-green py-2 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[marquee_14s_linear_infinite]">
          {Array(8).fill('LIMITED TIME OFFER').map((t, i) => (
            <span key={i} className="text-gold text-[11px] tracking-[0.35em] mx-6">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Mobile: stacked | Desktop: side-by-side ── */}
      <div className="lg:flex lg:items-stretch">

        {/* Image */}
        <div className="lg:w-[55%] lg:flex-shrink-0 overflow-hidden">
          <img
            src={imageSrc}
            alt="Offer"
            className={`w-full object-cover ${desktopImageSrc ? 'lg:hidden' : 'lg:h-full'}`}
            style={{ aspectRatio: '4/3', display: 'block' }}
          />
          {desktopImageSrc && (
            <img
              src={desktopImageSrc}
              alt="Offer"
              className="hidden lg:block w-full h-full object-cover"
              style={{ minHeight: '420px' }}
            />
          )}
        </div>

        {/* Text + CTA */}
        <div className={`${bg} px-6 py-8 lg:flex-1 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-12 text-center lg:text-left`}>
          {title.split('\n').map((line, i) => (
            <p
              key={i}
              className={`${text} font-normal leading-snug`}
              style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.35rem)' }}
            >
              {line}
            </p>
          ))}

          {subtitle ? (
            <p className={`${text} opacity-60 mt-1 mb-6 lg:mb-8`} style={{ fontSize: 'clamp(0.82rem, 0.95vw, 0.9rem)' }}>
              {subtitle}
            </p>
          ) : (
            <div className="mb-6 lg:mb-8" />
          )}

          <a
            href={ctaLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="active-scale block lg:inline-block bg-gold text-dark tracking-wider py-4 lg:px-14 w-full lg:w-auto text-center"
            style={{ fontSize: '1rem' }}
          >
            {cta}
          </a>
        </div>

      </div>
    </section>
  );
}
