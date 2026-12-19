export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface DiningVenue {
  name: string;
  timing: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  aspectClass: string;
  colSpanClass: string;
  objectPosition?: string;
}

export interface ReflectionItem {
  category: string;
  quote: string;
}

export interface MapLandmark {
  id: string;
  name: string;
  description: string;
}

export const OFFICIAL_URLS = {
  hotel: 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur',
  rooms: 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur/rooms-and-suites',
  dining: 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur/restaurants',
  instagram: 'https://www.instagram.com/tajlakepalace/',
} as const;

export const HOTEL_CONTACT = {
  name: 'Taj Lake Palace',
  fullTitle: 'Taj Lake Palace, Udaipur',
  tagline: 'The Palace That Floats',
  address: 'Lake Pichola, Pichola, Udaipur, Rajasthan 313004, India',
  phone: '+91 294 242 8800',
  phoneHref: 'tel:+912942428800',
  email: 'lakepalace.udaipur@tajhotels.com',
  emailHref: 'mailto:lakepalace.udaipur@tajhotels.com',
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
  operator: 'The Indian Hotels Company Limited',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'The Palace', href: '#the-palace', id: 'the-palace' },
  { label: 'Accommodation', href: '#accommodation', id: 'accommodation' },
  { label: 'Dining', href: '#dining', id: 'dining' },
  { label: 'Experiences', href: '#experiences', id: 'experiences' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ROOM_HIGHLIGHTS: string[] = [
  'Tranquil views of Lake Pichola, the Aravalli hills, or inner lily-pond courtyards',
  '24-hour in-room dining and attentive palace butler service',
  'Intricate Rajasthani craftsmanship paired with modern comfort',
];

export const DINING_VENUES: DiningVenue[] = [
  {
    name: 'Neel Kamal',
    timing: 'Dinner · 7:30 PM – 10:30 PM',
    description:
      "Authentic Indian, Rajasthani, and North-West Frontier fine dining overlooking the palace's tranquil lily-pond garden.",
  },
  {
    name: 'Bhairo',
    timing: 'Rooftop',
    description:
      'Contemporary European cuisine served in an open-air rooftop setting with panoramic views across Lake Pichola.',
  },
  {
    name: 'Jharokha',
    timing: 'All-Day Dining',
    description:
      'Multi-cuisine and world delicacies served beside the water, framed by carved marble windows.',
  },
  {
    name: 'Amrit Sagar',
    timing: '11:00 AM – 10:30 PM',
    description:
      'Indoor–outdoor bar bathed in dappled sunlight off the lake, offering signature cocktails and light fare.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sunset-panorama',
    src: '/images/hero-palace-sunset.png',
    title: 'Sunset Over Lake Pichola',
    caption: '18th-century white marble island silhouette with the Aravalli hills at dusk.',
    alt: 'Aerial sunset panorama of Taj Lake Palace on Lake Pichola',
    aspectClass: 'h-[320px] sm:h-[380px] lg:h-[440px]',
    colSpanClass: 'md:col-span-8',
    objectPosition: 'object-center',
  },
  {
    id: 'chhatri-arches',
    src: '/images/palace-chhatri-arches.png',
    title: 'Chhatri Dome & Poolside Arches',
    caption: 'Carved white marble chhatri pavilion, bougainvillea, and poolside colonnades.',
    alt: 'White marble chhatri dome, bougainvillea, and poolside colonnade',
    aspectClass: 'h-[320px] sm:h-[380px] lg:h-[440px]',
    colSpanClass: 'md:col-span-4',
    objectPosition: 'object-center',
  },
  {
    id: 'lily-pond-courtyard',
    src: '/images/palace-courtyard-lilypond.png',
    title: 'The Lily Pond Courtyard',
    caption: 'Scalloped Mughal arches and floral planters surrounding the tranquil inner court.',
    alt: 'Inner palace courtyard with lily pond, floral planters, and white marble colonnades',
    aspectClass: 'h-[320px]',
    colSpanClass: 'md:col-span-4',
    objectPosition: 'object-center',
  },
  {
    id: 'royal-suites',
    src: '/images/suite-royal-chamber.png',
    title: 'Rooms & Suites',
    caption: 'Restored royal chamber with carved marble jali headboard, silk upholstery, and gilded mirrors.',
    alt: 'Royal suite interior with carved headboard and chandelier',
    aspectClass: 'h-[320px]',
    colSpanClass: 'md:col-span-4',
    objectPosition: 'object-center',
  },
  {
    id: 'candlelit-dining',
    src: '/images/dining-candlelit-hall.png',
    title: 'Candlelit Palace Dining',
    caption: 'Gilded scalloped arches and mirrored ceiling illuminating an intimate royal dining hall.',
    alt: 'Candlelit royal dining hall with gilded arches',
    aspectClass: 'h-[320px]',
    colSpanClass: 'md:col-span-4',
    objectPosition: 'object-center',
  },
];

export const RESIDENT_REFLECTIONS: ReflectionItem[] = [
  {
    category: 'Hospitality & Personal Attention',
    quote:
      '“From the boat crossing at dusk to quiet morning tea beside the lily pond, every gesture feels deeply personal and unhurried.”',
  },
  {
    category: 'Architecture & Island Setting',
    quote:
      '“Surrounded on all sides by Lake Pichola, the carved white marble courtyards glow softly with every shift of daylight.”',
  },
  {
    category: 'Culinary Artistry',
    quote:
      '“Dinner at Neel Kamal and rooftop evenings at Bhairo turn each meal into an unforgettable chapter of the stay.”',
  },
];

export const MAP_LANDMARKS: MapLandmark[] = [
  {
    id: 'taj-lake-palace',
    name: 'TAJ LAKE PALACE',
    description: 'Taj Lake Palace — 18th-century white marble island palace in Lake Pichola.',
  },
  {
    id: 'lake-pichola',
    name: 'Lake Pichola',
    description: 'Lake Pichola — Tranquil freshwater lake framing the island palace.',
  },
  {
    id: 'city-palace',
    name: 'CITY PALACE',
    description: 'City Palace — Historic royal complex on the eastern shore of Lake Pichola.',
  },
];
