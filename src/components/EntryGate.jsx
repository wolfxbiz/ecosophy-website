import { useNavigate } from 'react-router-dom';

const LOGO_GREEN        = '/Assets/Ecosophy-Ecosophy-Option2-vertical 3.png';
const LOGO_GOLD         = '/Assets/Ecosophy-Option2-noCircleaestheticspa 3.png';
const IMG_MEN_MOBILE    = '/Assets/image 56.png';
const IMG_WOMEN_MOBILE  = '/Assets/image 17.png';
const IMG_MEN_DESKTOP   = '/Assets/image 63.png';
const IMG_WOMEN_DESKTOP = '/Assets/image 62.png';
const IMG_LEAVES        = '/Assets/image 46.png';

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function EntryGate() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen overflow-hidden font-serif">

      {/* ══ MOBILE layout (< lg) ══ */}
      <div className="flex flex-col h-full lg:hidden">

        {/* Top: green logo */}
        <div className="bg-light flex-shrink-0 flex items-center justify-center" style={{ flex: '0 0 22%' }}>
          <img src={LOGO_GREEN} alt="Ecosophy beauty lounge" className="w-auto object-contain" style={{ height: '80px' }} />
        </div>

        {/* Middle: portraits */}
        <div className="flex overflow-hidden" style={{ flex: '0 0 56%' }}>
          <button onClick={() => navigate('/men')} className="active-scale relative flex-1 overflow-hidden border-0 p-0 cursor-pointer" aria-label="Enter men's site">
            <img src={IMG_MEN_MOBILE} alt="Men" className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-dark/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 gap-3">
              <span className="text-light/90 text-[13px] tracking-[0.3em] uppercase font-light">Men</span>
              <span className="border border-light/70 text-light text-[10px] tracking-[0.25em] px-4 py-1.5 uppercase bg-dark/15 backdrop-blur-[2px]">Enter</span>
            </div>
          </button>
          <button onClick={() => navigate('/women')} className="active-scale relative flex-1 overflow-hidden border-0 p-0 cursor-pointer" aria-label="Enter women's site">
            <img src={IMG_WOMEN_MOBILE} alt="Women" className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-white/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 gap-3">
              <span className="text-dark/80 text-[13px] tracking-[0.3em] uppercase font-light">Women</span>
              <span className="border border-dark/60 text-dark text-[10px] tracking-[0.25em] px-4 py-1.5 uppercase bg-white/15 backdrop-blur-[2px]">Enter</span>
            </div>
          </button>
        </div>

        {/* Bottom: leaves + gold logo */}
        <div className="relative flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ flex: '0 0 22%' }}>
          <img src={IMG_LEAVES} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/50" />
          <img src={LOGO_GOLD} alt="Ecosophy aesthetic SPA" className="relative z-10 w-auto object-contain" style={{ height: '55px' }} />
        </div>
      </div>

      {/* ══ DESKTOP layout (lg+) ══ */}
      <div className="hidden lg:flex h-full">

        {/* LEFT — MEN */}
        <button
          onClick={() => navigate('/men')}
          className="group relative flex-1 border-0 p-0 cursor-pointer flex flex-col overflow-hidden"
          aria-label="Enter men's site"
        >
          {/* Photo area — top 65% */}
          <div className="relative overflow-hidden" style={{ flex: '0 0 65%' }}>
            <img
              src={IMG_MEN_DESKTOP}
              alt="Men"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-dark/30 group-hover:bg-dark/15 transition-colors duration-500" />

            {/* For Men button */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="flex items-center gap-4 border border-light/65 text-light px-10 py-4 bg-dark/15 backdrop-blur-[3px] group-hover:border-light group-hover:bg-dark/5 transition-all duration-300">
                <span className="text-[15px] tracking-[0.25em] font-light">For Men</span>
                <Arrow />
              </div>
            </div>
          </div>

          {/* Bottom strip — leaves + gold logo (35%) */}
          <div className="relative flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ flex: '0 0 35%' }}>
            <img src={IMG_LEAVES} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-dark/62" />
            <img src={LOGO_GOLD} alt="Ecosophy aesthetic Spa" className="relative z-10 w-auto object-contain" style={{ height: '88px' }} />
          </div>
        </button>

        {/* RIGHT — WOMEN */}
        <button
          onClick={() => navigate('/women')}
          className="group relative flex-1 border-0 p-0 cursor-pointer flex flex-col overflow-hidden"
          aria-label="Enter women's site"
        >
          {/* Top strip — white + green logo (28%) */}
          <div className="bg-light flex-shrink-0 flex items-center justify-center" style={{ flex: '0 0 28%' }}>
            <img src={LOGO_GREEN} alt="Ecosophy beauty lounge" className="w-auto object-contain" style={{ height: '95px' }} />
          </div>

          {/* Photo area — bottom 72% */}
          <div className="relative overflow-hidden" style={{ flex: '0 0 72%' }}>
            <img
              src={IMG_WOMEN_DESKTOP}
              alt="Women"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/5 transition-colors duration-500" />

            {/* For Women button */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="flex items-center gap-4 border border-dark/55 text-dark px-10 py-4 bg-light/15 backdrop-blur-[3px] group-hover:border-dark/80 group-hover:bg-light/35 transition-all duration-300">
                <span className="text-[15px] tracking-[0.25em] font-light">For Women</span>
                <Arrow />
              </div>
            </div>
          </div>
        </button>

      </div>
    </div>
  );
}
