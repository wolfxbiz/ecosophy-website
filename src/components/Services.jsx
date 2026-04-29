import { Link } from 'react-router-dom';

export default function Services({ theme = 'light', services }) {
  const isDark  = theme === 'dark';
  const bg      = isDark ? 'bg-dark'       : 'bg-light';
  const text    = isDark ? 'text-light'    : 'text-dark';
  const subText = isDark ? 'text-light/60' : 'text-dark/60';
  const btnBdr  = isDark ? 'border-gold text-gold' : 'border-green text-green';

  return (
    <section id="services" className={`${bg} px-6 py-12 lg:py-20`}>
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <h2
          className={`${text} text-center font-light mb-2`}
          style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', letterSpacing: '0.01em' }}
        >
          Our Services
        </h2>
        <div className="w-8 h-px bg-gold mx-auto mb-8 lg:mb-12" />

        {/* 2-col mobile → 4-col desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 lg:gap-x-8 gap-y-8 lg:gap-y-12">
          {services.map((svc) => (
            <div key={svc.title} className="flex flex-col">
              {/* Portrait image — 4:5 ratio */}
              <div className="overflow-hidden mb-3" style={{ aspectRatio: '4/5' }}>
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <p
                className={`${text} font-normal leading-snug mb-1.5`}
                style={{ fontSize: 'clamp(0.875rem, 1vw, 0.95rem)' }}
              >
                {svc.title}
              </p>

              <p
                className={`${subText} font-normal leading-snug mb-4`}
                style={{ fontSize: 'clamp(0.75rem, 0.85vw, 0.82rem)' }}
              >
                {svc.desc}
              </p>

              <Link
                to={svc.link}
                className={`active-scale border ${btnBdr} text-center tracking-widest py-2.5 mt-auto uppercase`}
                style={{ fontSize: '0.7rem' }}
              >
                {svc.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
