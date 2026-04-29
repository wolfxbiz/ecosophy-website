export default function Clients({ theme = 'light', images, testimonial }) {
  const isDark  = theme === 'dark';
  const bg      = isDark ? 'bg-dark'       : 'bg-light';
  const text    = isDark ? 'text-light'    : 'text-dark';
  const subText = isDark ? 'text-light/65' : 'text-dark/65';

  return (
    <section id="clients" className={`${bg} pt-12 lg:pt-20 overflow-hidden`}>

      {/* Heading + divider — contained */}
      <div className="max-w-5xl mx-auto px-6 lg:px-16">
        <h2
          className={`${text} text-center font-light mb-5 lg:mb-8`}
          style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', letterSpacing: '0.01em' }}
        >
          Our Clients
        </h2>
        <div className={`border-t ${isDark ? 'border-gold/25' : 'border-gold/40'} mb-8 lg:mb-10`} />
      </div>

      {/* Mobile: 3-col grid with padding */}
      <div className="grid grid-cols-3 gap-2 px-6 mb-7 lg:hidden">
        {images.slice(0, 3).map((src, i) => (
          <div key={i} className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
            <img src={src} alt={`Client ${i + 1}`} className="w-full h-full object-cover object-top" />
          </div>
        ))}
      </div>

      {/* Desktop: 6-col full-bleed strip */}
      <div className="hidden lg:grid lg:grid-cols-6 mb-12" style={{ height: '54vh' }}>
        {images.map((src, i) => (
          <div key={i} className="overflow-hidden">
            <img
              src={src}
              alt={`Client ${i + 1}`}
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Stars + testimonial + divider — contained */}
      <div className="max-w-5xl mx-auto px-6 lg:px-16 pb-12 lg:pb-20">
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-gold" style={{ fontSize: '1.15rem' }}>★</span>
          ))}
        </div>

        <p
          className={`${subText} font-normal text-center leading-relaxed lg:max-w-2xl lg:mx-auto`}
          style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}
        >
          "{testimonial}"
        </p>

        <div className={`border-t ${isDark ? 'border-gold/25' : 'border-gold/40'} mt-10 lg:mt-14`} />
      </div>

    </section>
  );
}
