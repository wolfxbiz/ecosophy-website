import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LookCarousel from '../components/LookCarousel';
import VideoModal from '../components/VideoModal';
import { womenServices, menServices, BOOK_LINK } from '../data/services';

export default function ServiceDetail({ gender }) {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const catalog = gender === 'women' ? womenServices : menServices;
  const service = catalog[serviceId];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [modal, setModal] = useState(null);

  if (!service) {
    navigate(`/${gender}`, { replace: true });
    return null;
  }

  const isDark  = gender === 'men';
  const bg      = isDark ? 'bg-dark'       : 'bg-light';
  const text    = isDark ? 'text-light'    : 'text-dark';
  const sub     = isDark ? 'text-light/55' : 'text-dark/55';
  const divider = isDark ? 'border-gold/25' : 'border-gold/40';
  const accent  = isDark ? 'text-gold'     : 'text-green';
  const dotOn   = isDark ? 'bg-gold'       : 'bg-green';
  const dotOff  = isDark ? 'bg-white/25'   : 'bg-dark/20';
  const thumbBorder = isDark ? 'border-gold' : 'border-green';

  const look = service.looks[currentIdx];
  const n    = service.looks.length;

  const openModal = (idx) => {
    const l = service.looks[idx];
    setModal({ src: l.image, videoUrl: l.video });
  };

  return (
    <div className={`min-h-screen ${bg} font-serif`}>
      <Navbar theme={isDark ? 'dark' : 'light'} />

      {/* Fixed navbar spacer */}
      <div className="h-[52px]" />

      {/* Back + Title — shared */}
      <div className="px-6 pt-6 pb-0 lg:px-16 lg:pt-10">
        <button
          onClick={() => navigate(`/${gender}`)}
          className={`${sub} flex items-center gap-1.5 text-sm mb-5 active-scale`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          Back
        </button>
        <h1 className={`${text} font-light leading-tight`} style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.4rem)' }}>
          {service.title}
        </h1>
      </div>
      <div className={`border-t ${divider} mx-0 mt-4 mb-8 lg:mx-16 lg:mb-10`} />

      {/* ══ MOBILE layout (< lg) ══ */}
      <div className="lg:hidden">
        <LookCarousel
          looks={service.looks}
          onPlay={openModal}
          currentIdx={currentIdx}
          onChangeLook={setCurrentIdx}
        />

        {n > 1 && (
          <div className="flex justify-center items-center gap-2 mt-6">
            {service.looks.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                aria-label={`Go to look ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === currentIdx ? `${dotOn} w-6 h-1.5` : `${dotOff} w-1.5 h-1.5`
                }`}
              />
            ))}
          </div>
        )}

        <div className={`border-t ${divider} mt-10 mb-10`} />

        <div className="px-6 text-center pb-16">
          <p className={`${text} font-light mb-3`} style={{ fontSize: 'clamp(1.2rem, 1.8vw, 1.6rem)' }}>
            {look.name}
          </p>
          <p className="mb-2" style={{ fontSize: '0.9rem' }}>
            <span className={sub}>Price: </span>
            <span className={`${accent} font-medium`}>{look.price}</span>
          </p>
          <p className={`${sub} mb-10`} style={{ fontSize: '0.9rem' }}>Duration: {look.duration}</p>
          <a
            href={BOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="active-scale block bg-gold text-dark text-sm tracking-widest py-4 w-full text-center"
          >
            Book This Look
          </a>
        </div>
      </div>

      {/* ══ DESKTOP layout (lg+) ══ */}
      <div className="hidden lg:flex gap-14 px-16 pb-24 items-start">

        {/* LEFT: main featured + thumbnail strip */}
        <div className="flex-1 min-w-0">

          {/* Main featured image */}
          <button
            onClick={() => openModal(currentIdx)}
            className="group relative w-full overflow-hidden block"
            style={{ height: '58vh' }}
            aria-label={`View ${look.name}`}
          >
            <img
              src={look.image}
              alt={look.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-dark/25 group-hover:bg-dark/15 transition-colors duration-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4l10 6-10 6V4z" fill="#101010" />
                </svg>
              </div>
            </div>
          </button>

          {/* Thumbnail strip */}
          {n > 1 && (
            <div className="flex gap-3 mt-4">
              {service.looks.map((l, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  aria-label={l.name}
                  className={`relative flex-shrink-0 overflow-hidden border-2 transition-all duration-300 ${
                    i === currentIdx
                      ? `${thumbBorder} opacity-100 scale-[1.03]`
                      : 'border-transparent opacity-45 hover:opacity-75 hover:scale-[1.02]'
                  }`}
                  style={{ width: '110px', aspectRatio: '3/4' }}
                >
                  <img
                    src={l.image}
                    alt={l.name}
                    className="w-full h-full object-cover object-top"
                  />
                  {i === currentIdx && (
                    <div className="absolute bottom-0 left-0 right-0 py-1.5 bg-dark/60">
                      <span className="block text-center text-light/90 text-[9px] tracking-wider uppercase truncate px-1">
                        {l.name.replace('.', '')}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: sticky info panel */}
        <div className="w-72 flex-shrink-0 sticky top-20">
          <p className={`${text} font-light leading-snug mb-5`} style={{ fontSize: 'clamp(1.3rem, 1.5vw, 1.8rem)' }}>
            {look.name}
          </p>

          <div className={`border-t ${divider} mb-6`} />

          <div className="space-y-3 mb-10">
            <p style={{ fontSize: '0.9rem' }}>
              <span className={sub}>Price&nbsp;&nbsp;</span>
              <span className={`${accent} font-medium`}>{look.price}</span>
            </p>
            <p className={sub} style={{ fontSize: '0.9rem' }}>
              Duration&nbsp;&nbsp;{look.duration}
            </p>
          </div>

          <a
            href={BOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="active-scale block bg-gold text-dark text-sm tracking-widest py-4 text-center w-full mb-6"
          >
            Book This Look
          </a>

          {/* All looks quick-nav */}
          {n > 1 && (
            <>
              <div className={`border-t ${divider} mb-5`} />
              <p className={`${sub} text-xs tracking-widest uppercase mb-4`}>All Looks</p>
              <div className="space-y-2">
                {service.looks.map((l, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    className={`w-full text-left flex items-center gap-3 py-2 transition-opacity duration-200 ${
                      i === currentIdx ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <span className={`text-xs tracking-widest ${i === currentIdx ? accent : sub}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`${text} text-sm font-light`}>{l.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {modal && (
        <VideoModal
          src={modal.src}
          videoUrl={modal.videoUrl}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
