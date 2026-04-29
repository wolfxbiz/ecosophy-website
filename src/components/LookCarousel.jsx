import { useRef } from 'react';

/**
 * Peek carousel — three images visible at once.
 * Center = current look (prominent, play button overlay).
 * Left/right = adjacent looks peeking in from each side.
 *
 * Layout: each item is 63% of parent width, marginLeft: -44.4%
 * shifts the track so the center item is visually centered.
 * Prev/next peek at ~80px each side. Scales proportionally.
 */
export default function LookCarousel({ looks, onPlay, currentIdx, onChangeLook }) {
  const n = looks.length;
  const prev = (currentIdx - 1 + n) % n;
  const next = (currentIdx + 1) % n;
  const touchStartX = useRef(null);

  const goPrev = () => onChangeLook((currentIdx - 1 + n) % n);
  const goNext = () => onChangeLook((currentIdx + 1) % n);

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) goNext();
    else if (diff < -40) goPrev();
    touchStartX.current = null;
  };

  return (
    <div
      className="overflow-hidden w-full select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex items-stretch"
        style={{ gap: '8px', marginLeft: '-44.4%' }}
      >
        {/* ── LEFT (prev) ── */}
        <button
          onClick={goPrev}
          aria-label="Previous look"
          className="flex-shrink-0 overflow-hidden p-0 border-0 cursor-pointer"
          style={{ width: '63%' }}
        >
          <img
            src={looks[prev].image}
            alt=""
            className="w-full object-cover opacity-50"
            style={{ aspectRatio: '3/4', display: 'block' }}
          />
        </button>

        {/* ── CENTER (current) ── */}
        <button
          onClick={() => onPlay(currentIdx)}
          aria-label={`Play ${looks[currentIdx].name}`}
          className="flex-shrink-0 relative overflow-hidden p-0 border-0 cursor-pointer"
          style={{ width: '63%' }}
        >
          <img
            src={looks[currentIdx].image}
            alt={looks[currentIdx].name}
            className="w-full object-cover"
            style={{ aspectRatio: '3/4', display: 'block' }}
          />
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-14 rounded-full bg-white/80 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4l10 6-10 6V4z" fill="#101010" />
              </svg>
            </div>
          </div>
        </button>

        {/* ── RIGHT (next) ── */}
        <button
          onClick={goNext}
          aria-label="Next look"
          className="flex-shrink-0 overflow-hidden p-0 border-0 cursor-pointer"
          style={{ width: '63%' }}
        >
          <img
            src={looks[next].image}
            alt=""
            className="w-full object-cover opacity-50"
            style={{ aspectRatio: '3/4', display: 'block' }}
          />
        </button>
      </div>
    </div>
  );
}
