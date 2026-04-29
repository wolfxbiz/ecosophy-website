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
    title: 'Haircuts & Styling (Starting AED 100)',
    desc: 'Sharp fades and classic cuts tailored to your face shape by master barbers.',
    image: '/Assets/image 41.png',
    cta: 'View Styles',
    link: '/men/haircuts',      // → ServiceDetail
  },
  {
    title: 'Beard Grooming (Starting AED 60)',
    desc: 'Precise beard shaping and hot towel shaves for a clean, professional finish.',
    image: '/Assets/image 42.png',
    cta: 'Learn More',
    link: '/men/beard',
  },
  {
    title: 'Skin & Facials (AED 250)',
    desc: "Deep cleansing and hydration treatments designed specifically for men's skin.",
    image: '/Assets/image 43.png',
    cta: 'View Styles',
    link: '/men/skin',
  },
  {
    title: 'Manicure & Pedicure (AED 150)',
    desc: 'Essential grooming for hands and feet to maintain a clean, polished look.',
    image: '/Assets/image 44.png',
    cta: 'Book Now',
    link: '/men/manicure',
  },
];

const CLIENT_IMAGES = [
  '/Assets/image 50.png',
  '/Assets/image 47.png',
  '/Assets/image 48.png',
];

export default function Men() {
  return (
    <div className="min-h-screen bg-dark font-serif">
      <Navbar theme="dark" />
      <div className="h-[52px]" />

      <Hero
        theme="dark"
        imageSrc="/Assets/image 15.png"
        desktopImageSrc="/wallpaper-men-desktop.png"
        subtitle="Ajman's specialists in hair, skin, and lashes."
      />

      <Ratings theme="dark" />

      <Services theme="dark" services={SERVICES} />

      <Offer
        theme="dark"
        imageSrc="/Assets/image 45.png"
        title="THE EXECUTIVE GROOMING PACKAGE"
        subtitle="Haircut + Beard Trim + Express Facial for only AED 350! Save AED 150."
        cta="Claim Offer"
        ctaLink={BOOK_LINK}
      />

      <Clients
        theme="dark"
        images={CLIENT_IMAGES}
        testimonial="Ecosophy transformed my hair and skin with amazing treatments!"
      />

      <MapSection theme="dark" />
    </div>
  );
}
