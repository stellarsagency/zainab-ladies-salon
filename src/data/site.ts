import { asset } from '../lib/asset'

export const SITE = {
  brand: 'ZAINAB',
  arabic: 'صالون زينب',
  descriptor: 'Ladies Saloon',
  city: 'Ajman',
  country: 'UAE',
  locations: 'Al Rashidiya 3 · Ajman',
  phoneDisplay: '055 639 9912',
  phoneDial: '+971556399912',
  whatsapp: '971556399912',
  address: '6 Abdullah Ibn Aboud St, Al Rashidiya 3 — Ajman',
  addressShort: 'Al Rashidiya 3, Ajman',
  landmark: 'Opposite Bukhari Restaurant Al Sawan · near Ajman One Towers',
  mapsUrl:
    'https://www.google.com/maps/place/Zainab+ladies+saloon+ajman+Rashidiya3+Ajman/@25.3949703,55.4336841,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f594ec724e5d3:0x5d2f345f1d9822da!8m2!3d25.3949703!4d55.4336841!16s%2Fg%2F11tp9z6zz0?entry=ttu',
  googleReviewsUrl:
    'https://search.google.com/local/reviews?placeid=ChIJ0-Ukx05ZXz4R2iKYHV80L10',
  rating: '4.6',
  reviewCount: 238,
  photoCount: 593,
  announcement: 'HydraFacial from AED 89 · Offers from AED 15',
  ownerNote:
    '“We are providing best hydrafacial on very minimum prices with unique way.”',
  hours: [
    { days: 'Saturday — Sunday', time: '11 AM — 11 PM' },
    { days: 'Monday', time: '11 AM — 11:30 PM' },
    { days: 'Tuesday — Friday', time: '11 AM — 11 PM' },
  ],
} as const;

export type ServiceCategory = 'Skin' | 'Hair' | 'Beauty';

export type Service = {
  name: string;
  price: number | null;
  note: string;
  description: string;
  tag?: string;
  image?: string;
  focus: string;
  category: ServiceCategory;
};

export const SERVICES: Service[] = [
  {
    name: 'Gold HydraFacial',
    price: 89,
    note: 'Gold polish · deep cleansing · gold scrub · collagen gold mask',
    description:
      'The treatment most guests mention by name. A proper cleanse, gold polish and a collagen gold mask — finished with a slow facial massage.',
    tag: 'Most loved',
    image: asset('images/offers-hydrafacial.webp'),
    focus: 'Gold HydraFacial',
    category: 'Skin',
  },
  {
    name: 'Korean HydraFacial',
    price: 99,
    note: 'Korean polish · deep cleansing · Korean scrub · collagen mask',
    description:
      'A Korean-inspired glow ritual for skin that feels tired, textured or dull. Gentle, thorough and bright — without the redness.',
    image: asset('images/offers-hydrafacial.webp'),
    focus: 'Korean HydraFacial',
    category: 'Skin',
  },
  {
    name: 'Whitening HydraFacial',
    price: 150,
    note: 'Diamond polish · whitening cleanse · diamond scrub · face massage',
    description:
      'Our most complete brightening facial. Diamond polish, a whitening deep cleanse and a collagen mask for event-ready skin.',
    tag: 'Event ready',
    image: asset('images/offers-hydrafacial.webp'),
    focus: 'Whitening HydraFacial',
    category: 'Skin',
  },
  {
    name: 'Signature Facial',
    price: 55,
    note: 'Cleanse · exfoliate · massage · mask',
    description:
      'A straightforward, properly done facial matched to your skin type. No upsell, no fuss — just the basics done well.',
    focus: 'Signature Facial',
    category: 'Skin',
  },
  {
    name: 'Protein Treatment',
    price: 155,
    note: 'For shoulder-length hair',
    description:
      'A smoothing protein ritual for hair that has had enough of the heat. Softer, stronger and easier to manage in Ajman humidity.',
    tag: 'Review favourite',
    image: asset('images/work-hair-highlights.webp'),
    focus: 'Protein treatment',
    category: 'Hair',
  },
  {
    name: 'Haircut + Blowdry',
    price: 55,
    note: 'Small & medium length hair',
    description:
      'A proper consultation, a cut that suits your face and a finished blowdry — not a rushed trim.',
    image: asset('images/work-bob.webp'),
    focus: 'Haircut and blowdry',
    category: 'Hair',
  },
  {
    name: 'Blow Dry',
    price: 45,
    note: 'Small & medium length hair',
    description:
      'Smooth, bouncy or sleek. Washed, dried and finished for the day ahead.',
    image: asset('images/work-hair-red.webp'),
    focus: 'Blow dry',
    category: 'Hair',
  },
  {
    name: 'Hair Colour',
    price: null,
    note: 'Global colour · highlights · creative shades',
    description:
      'From a rich global colour to a bold streak. Consultation first, price confirmed before we start.',
    tag: 'Seen in reviews',
    image: asset('images/work-hair-teal.webp'),
    focus: 'Hair colour',
    category: 'Hair',
  },
  {
    name: 'Manicure + Nail Colour',
    price: 25,
    note: 'Shape · cuticle care · polish',
    description:
      'A tidy, unhurried manicure with the colour of your choice.',
    tag: 'National Day offer',
    focus: 'Manicure',
    category: 'Beauty',
  },
  {
    name: 'Pedicure + Nail Colour',
    price: 35,
    note: 'Soak · scrub · shape · polish',
    description:
      'A proper soak and scrub, finished with polish. Sandal-ready.',
    focus: 'Pedicure',
    category: 'Beauty',
  },
  {
    name: 'Waxing Package',
    price: 55,
    note: 'Full leg · full arm · back · stomach',
    description:
      'The full waxing package, done quickly and privately. Warm wax, fresh strips, no double-dipping.',
    tag: 'Package price',
    focus: 'Waxing',
    category: 'Beauty',
  },
  {
    name: 'Eyebrow + Upper Lip',
    price: 15,
    note: 'Threading or wax — your preference',
    description:
      'A quick, precise clean-up. Walk in, walk out, look like yourself again.',
    focus: 'Threading',
    category: 'Beauty',
  },
  {
    name: 'Henna',
    price: null,
    note: 'Bridal · party · simple designs',
    description:
      'Traditional and modern henna, hand-drawn to your design. Ask us for a quote based on the pattern.',
    tag: 'Bridal & party',
    image: asset('images/henna.webp'),
    focus: 'Henna artistry',
    category: 'Beauty',
  },
];

export const STATS = [
  { value: '4.6', label: 'Google rating', star: true },
  { value: '238', label: 'Guest reviews' },
  { value: '593', label: 'Salon photos' },
] as const;

export const RITUAL = [
  {
    number: '01',
    title: 'Walk in or message',
    text: 'Open seven days from 11 AM. Message us on WhatsApp and we will tell you the wait, the price and the best time to come.',
  },
  {
    number: '02',
    title: 'Tell us what you want',
    text: 'Hair, skin, henna or a full reset. We confirm the price before we start — the number on the card is the number you pay.',
  },
  {
    number: '03',
    title: 'The treatment',
    text: 'One artist, your chair, the time you booked. No rushing, no upselling, no “just one more thing” at the counter.',
  },
  {
    number: '04',
    title: 'Leave with a plan',
    text: 'Aftercare, the next appointment if you want one, and a price that matches what we quoted. Simple.',
  },
] as const;

export const ATELIER_CODE = [
  'Women-owned, women-run — every day of the week.',
  'Prices are posted. We confirm them before we start.',
  'Open seven days a week, 11 AM until 11 PM.',
  'HydraFacial first if your skin needs it. We will tell you honestly.',
  'No copied looks. We work with your hair, your face and your comfort.',
  'Clean tools, fresh linen, no shortcuts.',
  'If something is not right, tell us before you leave. We will fix it.',
] as const;

export const DONT_DO = [
  'No surprise prices at the counter.',
  'No rushed treatments or double-booked chairs.',
  'No “one style fits all” haircuts.',
  'No judgement — come as you are.',
] as const;

export const REVIEWS = [
  {
    name: 'Jackie D.',
    area: 'Google review',
    text: 'I am very satisfied with the staff and the whole service. Thank you so much, Zainab Ladies Salon — I will be back.',
    occasion: 'Salon visit',
  },
  {
    name: 'Azlan A.',
    area: 'Google review',
    text: 'My stylist did an amazing job with my hair colour. It looks healthy and feels great. The salon is clean and very welcoming.',
    occasion: 'Hair colour',
  },
  {
    name: 'Taimoor K.',
    area: 'Google review',
    text: 'Staff members are so helpful, caring and professional. The whole procedure was simple and up to the mark.',
    occasion: 'Family visit',
  },
] as const;

export const HIGHLIGHTS = [
  {
    label: 'HydraFacial',
    count: 42,
    text: 'The reason most guests find us.',
    icon: 'sparkles',
  },
  {
    label: 'Polite staff',
    count: 16,
    text: 'The reason they come back.',
    icon: 'heart',
  },
  {
    label: 'Keratin',
    count: 12,
    text: 'Smooth hair through Ajman humidity.',
    icon: 'scissors',
  },
  {
    label: 'Henna',
    count: 9,
    text: 'Bridal, party and everyday designs.',
    icon: 'hand',
  },
] as const;

export const OFFERS = [
  {
    category: 'Skin',
    from: '89',
    title: 'HydraFacial glow',
    items: [
      { label: 'Gold HydraFacial', price: '89' },
      { label: 'Korean HydraFacial', price: '99' },
      { label: 'Whitening HydraFacial', price: '150' },
      { label: 'Signature Facial', price: '55' },
    ],
    href: '#hydrafacial',
    cta: 'See the HydraFacial menu',
  },
  {
    category: 'Hair',
    from: '45',
    title: 'The hair reset',
    items: [
      { label: 'Blow Dry', price: '45' },
      { label: 'Haircut + Blowdry', price: '55' },
      { label: 'Protein Treatment', price: '155' },
      { label: 'Hair Colour', price: 'Ask' },
    ],
    href: '#menu',
    cta: 'See the hair menu',
  },
  {
    category: 'Beauty',
    from: '15',
    title: 'The beauty edit',
    items: [
      { label: 'Eyebrow + Upper Lip', price: '15' },
      { label: 'Manicure + Nail Colour', price: '25' },
      { label: 'Pedicure + Nail Colour', price: '35' },
      { label: 'Full waxing package', price: '55' },
    ],
    href: '#menu',
    cta: 'See the beauty menu',
  },
] as const;

export const GALLERY = [
  {
    src: asset('images/work-hair-highlights.webp'),
    alt: 'Red and violet highlights by Zainab Ladies Saloon Ajman',
    caption: 'Cherry, violet, done in one sitting',
    meta: 'Hair colour',
    position: 'center',
  },
  {
    src: asset('images/henna.webp'),
    alt: 'Hand-drawn henna at Zainab Ladies Saloon Ajman',
    caption: 'Henna, hand-drawn',
    meta: 'Henna artistry',
    position: 'center',
  },
  {
    src: asset('images/work-hair-teal.webp'),
    alt: 'Teal highlights on dark hair at Zainab Ladies Saloon',
    caption: 'Teal on dark',
    meta: 'Creative colour',
    position: 'center',
  },
  {
    src: asset('images/work-bob.webp'),
    alt: 'Blunt bob haircut at Zainab Ladies Saloon',
    caption: 'The blunt bob',
    meta: 'Haircut',
    position: 'center',
  },
  {
    src: asset('images/work-hair-red.webp'),
    alt: 'Red hair colour at Zainab Ladies Saloon',
    caption: 'Red, without the regret',
    meta: 'Hair colour',
    position: 'center',
  },
  {
    src: asset('images/work-hair-cut.webp'),
    alt: 'Hair styling chair at Zainab Ladies Saloon',
    caption: 'Salon chair, Saturday',
    meta: 'The salon',
    position: 'center',
  },
] as const;

export const NAV = [
  { label: 'Price List', href: '#menu' },
  { label: 'HydraFacial', href: '#hydrafacial' },
  { label: 'Offers', href: '#offers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
] as const;
