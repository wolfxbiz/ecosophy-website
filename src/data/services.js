export const BOOK_LINK = 'https://wa.me/971000000000';

// Each look: { image, name, price, duration, video }
// video = YouTube embed URL or mp4 path; null = image lightbox fallback

export const womenServices = {
  lashes: {
    title: 'Lash Transformations',
    looks: [
      { image: '/Assets/image 38.png', name: 'Natural Lift & Tint.', price: 'AED 180.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 34.png', name: 'Classic Lash Set.', price: 'AED 200.', duration: '60 Minutes.', video: null },
      { image: '/Assets/image 23.png', name: 'Volume Extensions.', price: 'AED 250.', duration: '75 Minutes.', video: null },
      { image: '/Assets/image 36.png', name: 'Mega Volume Set.', price: 'AED 300.', duration: '90 Minutes.', video: null },
    ],
  },
  'hair-botox': {
    title: 'Hair Botox',
    looks: [
      { image: '/Assets/image 24.png', name: 'Deep Hydration Treatment.', price: 'AED 500.', duration: '90 Minutes.', video: null },
      { image: '/Assets/image 9.png',  name: 'Shine & Frizz Control.', price: 'AED 450.', duration: '75 Minutes.', video: null },
      { image: '/Assets/image 36.png', name: 'Keratin Botox Blend.', price: 'AED 550.', duration: '100 Minutes.', video: null },
    ],
  },
  brows: {
    title: 'Brow Styling',
    looks: [
      { image: '/Assets/image 67.png', name: 'Precision Brow Sculpt.', price: 'AED 65.', duration: '30 Minutes.', video: null },
      { image: '/Assets/Frame 47.png', name: 'Brow Lamination & Tint.', price: 'AED 90.', duration: '45 Minutes.', video: null },
      { image: '/Assets/Frame 48.png', name: 'Russian Mapping Brows.', price: 'AED 120.', duration: '60 Minutes.', video: null },
    ],
  },
  nails: {
    title: 'Nail Art',
    looks: [
      { image: '/Assets/image 25.png', name: 'French Gel Manicure.', price: 'AED 160.', duration: '60 Minutes.', video: null },
      { image: '/Assets/image 23.png', name: 'Gel Polish Set.', price: 'AED 120.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 36.png', name: 'Nail Art Extensions.', price: 'AED 220.', duration: '90 Minutes.', video: null },
    ],
  },
};

export const menServices = {
  haircuts: {
    title: 'Hair & Style',
    looks: [
      { image: '/Assets/image 41.png', name: 'Classic Cut & Style.', price: 'AED 100.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 51.png', name: 'Textured Fade.', price: 'AED 120.', duration: '50 Minutes.', video: null },
      { image: '/Assets/image 15.png', name: 'Full Restyle.', price: 'AED 150.', duration: '60 Minutes.', video: null },
    ],
  },
  beard: {
    title: 'Beard Grooming',
    looks: [
      { image: '/Assets/image 42.png', name: 'Beard Shape & Hot Towel.', price: 'AED 60.', duration: '30 Minutes.', video: null },
      { image: '/Assets/image 45.png', name: 'Executive Beard Design.', price: 'AED 80.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 47.png', name: 'Full Beard Sculpt.', price: 'AED 100.', duration: '60 Minutes.', video: null },
    ],
  },
  skin: {
    title: 'Skin & Facials',
    looks: [
      { image: '/Assets/image 51.png', name: 'Eyelash Lamination & Tint.', price: 'AED 180.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 43.png', name: 'Deep Cleanse Facial.', price: 'AED 250.', duration: '60 Minutes.', video: null },
      { image: '/Assets/image 52.png', name: 'Hydration Treatment.', price: 'AED 200.', duration: '50 Minutes.', video: null },
    ],
  },
  manicure: {
    title: 'Manicure & Pedicure',
    looks: [
      { image: '/Assets/image 44.png', name: 'Classic Manicure.', price: 'AED 150.', duration: '45 Minutes.', video: null },
      { image: '/Assets/image 48.png', name: 'Premium Pedicure.', price: 'AED 180.', duration: '60 Minutes.', video: null },
    ],
  },
};
