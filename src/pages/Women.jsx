import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Ratings from '../components/Ratings';
import Services from '../components/Services';
import Offer from '../components/Offer';
import Clients from '../components/Clients';
import MapSection from '../components/MapSection';

const BOOK_LINK = 'https://wa.me/971000000000';

const SERVICES = [
  {
    title: 'Lashes (Starting AED 180)',
    desc: 'High-precision Russian techniques for a flawless, weightless finish.',
    image: '/Assets/image 23.png',
    cta: 'View Styles',
    link: '/women/lashes',      // → ServiceDetail
  },
  {
    title: 'Hair Botox (AED 500)',
    desc: 'Deep hydration for silky, frizz-free hair.',
    image: '/Assets/image 24.png',
    cta: 'Learn More',
    link: '/women/hair-botox',
  },
  {
    title: 'Brows (Starting AED 65)',
    desc: 'Expertly sculpted and tinted to frame your face and enhance natural beauty.',
    image: '/Assets/image 67.png',
    cta: 'View Styles',
    link: '/women/brows',
  },
  {
    title: 'Nails (Starting AED 160)',
    desc: 'Smart manicures and long-lasting finishes for perfectly polished hands.',
    image: '/Assets/image 25.png',
    cta: 'Book Now',
    link: '/women/nails',
  },
];

const CLIENT_IMAGES = [
  '/Assets/image 64.png',
  '/Assets/image 62.png',
  '/Assets/image 65.png',
  '/Assets/image 27.png',
  '/Assets/image 66.png',
  '/Assets/image 33.png',
];

export default function Women() {
  return (
    <div className="min-h-screen bg-light font-serif">
      <Navbar theme="light" />
      <div className="h-[52px]" />

      <Hero
        theme="light"
        imageSrc="/Assets/image 9.png"
        desktopImageSrc="/Assets/desktop-wallpaper.png"
        subtitle="Ajman's specialists in hair, skin, and lashes."
      />

      <Ratings theme="light" />

      <Services theme="light" services={SERVICES} />

      <Offer
        theme="light"
        imageSrc="/Assets/image 26.png"
        title={'Endosphere Full Body (5 Sessions)\nOnly AED 1,000! Save AED 500.'}
        cta="Claim Offer"
        ctaLink={BOOK_LINK}
      />

      <Clients
        theme="light"
        images={CLIENT_IMAGES}
        testimonial="Ecosophy transformed my hair and skin with amazing treatments!"
      />

      <MapSection theme="light" />
    </div>
  );
}
