const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.0!2d55.453!3d25.406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDI0JzIyLjAiTiA1NcKwMjcnMTAuOCJF!5e0!3m2!1sen!2sae!4v1680000000000!5m2!1sen!2sae';

const MAPS_LINK =
  'https://maps.google.com/?q=9GRF+XW2+Hamidiya+Al+Rawda+1+Ajman+UAE';

export default function MapSection({ theme = 'light' }) {
  const isDark        = theme === 'dark';
  const bg            = isDark ? 'bg-dark'         : 'bg-light';
  const text          = isDark ? 'text-light'      : 'text-dark';
  const subText       = isDark ? 'text-light/65'   : 'text-dark/65';
  const btnBorder     = isDark ? 'border-light/60 text-light' : 'border-dark/50 text-dark';
  const whatsappColor = isDark ? 'text-gold border-gold'      : 'text-green border-green';

  return (
    <section id="map" className={`${bg} px-6 py-12 lg:py-20`}>
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2
          className={`${text} text-center font-light mb-3`}
          style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', letterSpacing: '0.01em' }}
        >
          Find Us
        </h2>

        {/* Address */}
        <p
          className={`${subText} font-normal text-center leading-relaxed mb-8 lg:mb-12`}
          style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}
        >
          Visit us in 9GRF+XW2 villa N 115 - Hamidiya - Al Rawda 1 - Ajman - United Arab Emirates
        </p>

        {/* Desktop 2-col: map left, info right */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start">

          {/* Map iframe */}
          <div className="w-full overflow-hidden mb-4 lg:mb-0 lg:row-span-3" style={{ height: 260 }}>
            <iframe
              title="Ecosophy location"
              src={MAP_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right column: actions */}
          <div className="flex flex-col gap-4">
            {/* Open in Google Maps */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="active-scale block w-full bg-green text-light text-center tracking-widest py-4"
              style={{ fontSize: '0.875rem' }}
            >
              Open in Google Maps
            </a>

            {/* Hours */}
            <p
              className={`${subText} text-center lg:text-left`}
              style={{ fontSize: '0.82rem' }}
            >
              Open Daily until{' '}
              <span className={isDark ? 'text-gold' : 'text-green'}>11 PM</span>
            </p>

            {/* Call / WhatsApp */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+971000000000"
                className={`active-scale border ${btnBorder} text-center tracking-widest py-3.5 uppercase`}
                style={{ fontSize: '0.75rem' }}
              >
                Call Us
              </a>
              <a
                href="https://wa.me/971000000000"
                target="_blank"
                rel="noopener noreferrer"
                className={`active-scale border ${whatsappColor} text-center tracking-widest py-3.5 uppercase`}
                style={{ fontSize: '0.75rem' }}
              >
                WhatsApp Us
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
