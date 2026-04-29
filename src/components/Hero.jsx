export default function Hero({ theme = 'light', imageSrc, desktopImageSrc, subtitle }) {
  const isDark = theme === 'dark';

  return (
    <section className="hero-height relative w-full">
      {/* Mobile image */}
      <img
        src={imageSrc}
        alt="Hero"
        className={`absolute inset-0 w-full h-full object-cover object-top ${desktopImageSrc ? 'lg:hidden' : ''}`}
      />
      {/* Desktop image */}
      {desktopImageSrc && (
        <img
          src={desktopImageSrc}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover object-center hidden lg:block"
        />
      )}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-t from-dark/90 via-dark/40 to-transparent'
            : 'bg-gradient-to-t from-dark/65 via-dark/15 to-transparent'
        }`}
      />

      <div className="absolute bottom-8 left-0 right-0 z-10 px-6 lg:px-16">
        <div className="lg:max-w-2xl">
          <h1
            className="text-light leading-tight font-light mb-3"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)', textShadow: '0 2px 16px rgba(0,0,0,0.35)' }}
          >
            Premium Russian Beauty.<br />Unbeatable Prices.
          </h1>

          {subtitle && (
            <p className="text-light/85 mb-7" style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}>
              {subtitle}
            </p>
          )}

          <a
            href="https://wa.me/971000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="active-scale block lg:inline-block text-center bg-gold text-dark tracking-wider py-4 font-medium w-full lg:w-auto lg:px-14"
            style={{ fontSize: '1rem' }}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
