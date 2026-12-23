// ─────────────────────────────────────────────────────────────
// LIBURNIA: SITE CONTENT (SQ / EN)
// Facts come from the public Google Maps listing (researched Dec 2026).
// "Guest favourites" are the dishes most mentioned in public Google
// reviews, not a confirmed menu. No prices shown. Phone not listed
// publicly, so only Directions + Facebook are offered.
// ─────────────────────────────────────────────────────────────

export type Lang = 'sq' | 'en'

const q = (s: string) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s)

export const BUSINESS: {
  name: string; wordmark: string; subtitle: string; storageKey: string; address: string
  phoneDisplay?: string; phoneHref?: string; rating: string; reviews: string
  mapsReviews: string; mapsDirections: string; social?: { label: string; href: string }
} = {
  name: 'Liburnia',
  wordmark: 'LIBURNIA',
  subtitle: 'Restorant',
  storageKey: 'liburnia-lang',
  address: 'Meto Bajraktari 10, Prishtinë 10000, Kosovo',
  rating: '4.4', // Snapshot. Re-check before launch.
  reviews: '2,070',
  mapsReviews: q('Liburnia Restaurant Prishtinë'),
  mapsDirections: q('Liburnia, Meto Bajraktari 10, Prishtinë'),
  social: { label: 'Facebook', href: 'https://www.facebook.com/Liburnia' },
}

// Unsplash stock photos (Unsplash License). NOT the restaurant's own photos.
const u = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`

export const IMG = {
  hero: (w: number) => u('1414235077428-338989a2e8c0', w),
  heroPos: '60% center',
  about: u('1555396273-367ea4eb4db5', 1200, 1400),
  services: ['1558030006-450675393462', '1529042410759-befb1204b468', '1432139555190-58524dae6a55', '1512621776951-a57141f2eefd'].map((id) => u(id, 1000, 1250)),
  gallery: [
    { id: '1544025162-d76694265947', tall: true },
    { id: '1514933651103-005eec06c04b', tall: false },
    { id: '1600891964092-4316c288032e', tall: false },
    { id: '1424847651672-bf20a4b0982b', tall: true },
    { id: '1517248135467-4c7edcad34c4', tall: false },
    { id: '1551218808-94e220e084d2', tall: true },
    { id: '1590846406792-0adc7f938f1d', tall: false },
    { id: '1544148103-0773bf10d330', tall: false },
  ].map((g) => ({ thumb: u(g.id, 800, g.tall ? 1000 : 560), full: u(g.id, 1800), tall: g.tall })),
}

export const T = {
  sq: {
    meta: { title: 'Liburnia | Restorant tradicional në Prishtinë' },
    nav: { home: 'Ballina', services: 'Menyja', gallery: 'Galeria', about: 'Rreth Nesh', contact: 'Kontakti', cta: 'Na Vizitoni' },
    a11y: {
      skip: 'Kalo te përmbajtja', nav: 'Navigimi kryesor', menuOpen: 'Hap menynë', menuClose: 'Mbyll menynë', lang: 'Zgjidhni gjuhën',
      home: 'Liburnia, kthehu në fillim', scroll: 'Lëviz poshtë', close: 'Mbyll', prev: 'Fotografia e mëparshme', next: 'Fotografia e radhës',
      openImg: 'Hap fotografinë', stars: 'Vlerësim 4.4 nga 5 yje', newTab: '(hapet në skedë të re)',
    },
    hero: {
      loc: 'Prishtinë, Kosovë',
      title: ['Shijet tradicionale', 'të Kosovës.'],
      sub: 'Ushqim tradicional dhe vendor në Prishtinë. Ju presim çdo ditë, nga ora 08:00 deri në 23:00.',
      cta1: 'Na Vizitoni', cta2: 'Shihni Menynë', cta2Target: 'services',
      imgAlt: 'Tryezë restoranti me pjata dhe gota vere në dritë të ngrohtë',
    },
    about: {
      kicker: 'Rreth Nesh',
      title: 'Kuzhinë tradicionale, me shije shtëpie.',
      paras: [
        'Liburnia është restorant me ushqim tradicional në Prishtinë.',
        'Me mbi 2,000 vlerësime në Google, mysafirët e veçojnë ushqimin tradicional e vendor dhe pjatat me mish qengji.',
      ],
      imgAlt: 'Ambient i ngrohtë restoranti me tavolina druri',
      tags: ['Ushqim tradicional', 'Hapur çdo ditë', 'Prishtinë'],
    },
    services: {
      kicker: 'Menyja',
      title: 'Të preferuarat e mysafirëve.',
      intro: 'Pjatat që mysafirët i përmendin më shpesh në vlerësimet e tyre në Google.',
      items: [
        { t: 'Mish qengji', d: 'Pjata më e përmendur nga mysafirët, në mbi 70 vlerësime.', alt: 'Mish i pjekur i prerë në feta' },
        { t: 'Qofte', d: 'E përmendur në mbi 50 vlerësime si një nga të preferuarat.', alt: 'Qofte të servuara me sallatë' },
        { t: 'Tavë Elbasani', d: 'Klasike e kuzhinës shqiptare, e veçuar nga mysafirët në vlerësime.', alt: 'Pjatë me mish dhe perime' },
        { t: 'Sallata Liburnia', d: 'Sallata me emrin e restorantit, e përmendur shpesh nga mysafirët.', alt: 'Sallatë e freskët me perime' },
      ],
      more: 'Na vizitoni',
      note: 'Përzgjedhje e bazuar në vlerësimet publike në Google. Menyja e plotë dhe çmimet konfirmohen nga restoranti.',
    },
    gallery: {
      kicker: 'Galeria',
      title: 'Shija dhe atmosfera.',
      note: 'Fotografi ilustruese për këtë propozim. Do të zëvendësohen me fotografi të restorantit.',
      alts: ['Brinjë të pjekura në dërrasë druri', 'Bar me drita të ngrohta', 'Biftek me patate', 'Mysafirë duke ngrënë në tryezë', 'Sallë restoranti', 'Kuzhinier duke prerë perime', 'Restorant me ndriçim të ngrohtë', 'Tavolina pranë dritares'],
    },
    reviews: {
      kicker: 'Vlerësimet',
      label: 'vlerësime në Google',
      themes: ['Ushqim tradicional', 'Mish qengji', 'Qofte', 'Rakia'],
      note: 'Vlerësimi dhe temat më të përmendura sipas Google Maps, në kohën e hulumtimit.',
      cta: 'Lexoni Vlerësimet në Google',
    },
    contact: {
      kicker: 'Kontakti',
      title: 'Ju mirëpresim në Liburnia.',
      addr: 'Adresa', phone: 'Telefoni', hours: 'Orari',
      hoursRows: [['Çdo ditë', '08:00 – 23:00']],
      hoursNote: 'Na gjeni edhe në Facebook.',
      call: 'Telefononi Tani', dir: 'Merrni Udhëzimet',
    },
    footer: {
      rights: 'Të gjitha të drejtat e rezervuara.',
      demo: 'Koncept uebfaqeje i përgatitur si propozim. Informacionet e biznesit dhe përmbajtja vizuale i nënshtrohen miratimit të pronarit.',
    },
  },
  en: {
    meta: { title: 'Liburnia | Traditional Restaurant in Prishtina' },
    nav: { home: 'Home', services: 'Menu', gallery: 'Gallery', about: 'About', contact: 'Contact', cta: 'Visit Us' },
    a11y: {
      skip: 'Skip to content', nav: 'Main navigation', menuOpen: 'Open menu', menuClose: 'Close menu', lang: 'Choose language',
      home: 'Liburnia, back to top', scroll: 'Scroll down', close: 'Close', prev: 'Previous photo', next: 'Next photo',
      openImg: 'Open photo', stars: 'Rated 4.4 out of 5 stars', newTab: '(opens in a new tab)',
    },
    hero: {
      loc: 'Prishtina, Kosovo',
      title: ['Traditional flavours', 'of Kosovo.'],
      sub: 'Traditional, local food in Prishtina. Open every day from 08:00 to 23:00.',
      cta1: 'Visit Us', cta2: 'See the Menu', cta2Target: 'services',
      imgAlt: 'Restaurant table with plates and wine glasses in warm light',
    },
    about: {
      kicker: 'About',
      title: 'Traditional cooking that tastes like home.',
      paras: [
        'Liburnia is a traditional restaurant in Prishtina.',
        'With more than 2,000 Google reviews, guests highlight the traditional, local food and the lamb dishes.',
      ],
      imgAlt: 'Warm restaurant interior with wooden tables',
      tags: ['Traditional food', 'Open daily', 'Prishtina'],
    },
    services: {
      kicker: 'Menu',
      title: 'Guest favourites.',
      intro: 'The dishes guests mention most often in their Google reviews.',
      items: [
        { t: 'Lamb', d: 'The most-mentioned dish, appearing in more than 70 reviews.', alt: 'Sliced roast meat' },
        { t: 'Meatballs', d: 'Mentioned in more than 50 reviews as a favourite.', alt: 'Meatballs served with salad' },
        { t: 'Elbasan Tava', d: 'A classic of Albanian cuisine, singled out by guests in reviews.', alt: 'Meat and vegetable dish' },
        { t: 'Liburnia Salad', d: "The house salad, named after the restaurant and often praised by guests.", alt: 'Fresh vegetable salad' },
      ],
      more: 'Visit us',
      note: 'Selection based on public Google reviews. The full menu and prices are confirmed by the restaurant.',
    },
    gallery: {
      kicker: 'Gallery',
      title: 'Flavour and atmosphere.',
      note: "Illustrative photography for this proposal. To be replaced with the restaurant's own photos.",
      alts: ['Grilled ribs on a wooden board', 'Bar with warm lights', 'Steak with fries', 'Guests dining at a table', 'Restaurant dining room', 'Chef chopping vegetables', 'Restaurant with warm lighting', 'Tables by the window'],
    },
    reviews: {
      kicker: 'Reviews',
      label: 'Google reviews',
      themes: ['Traditional food', 'Lamb', 'Meatballs', 'Rakija'],
      note: 'Rating and most-mentioned topics from Google Maps at the time of research.',
      cta: 'Read Google Reviews',
    },
    contact: {
      kicker: 'Contact',
      title: 'Welcome to Liburnia.',
      addr: 'Address', phone: 'Phone', hours: 'Hours',
      hoursRows: [['Every day', '08:00 – 23:00']],
      hoursNote: 'You can also find us on Facebook.',
      call: 'Call Now', dir: 'Get Directions',
    },
    footer: {
      rights: 'All rights reserved.',
      demo: 'Website concept prepared as a proposal. Business information and visual content subject to owner approval.',
    },
  },
}
