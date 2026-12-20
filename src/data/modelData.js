/**
 * ============================================================================
 * MODEL PORTFOLIO & COMP CARD CONFIGURATION
 * ============================================================================
 * All photos are stored in `public/images/` and referenced with `/images/...`.
 * ============================================================================
 */

export const modelProfile = {
  fullName: "Medagamage Dilan Avishka",
  displayName: "Dilan Avishka",
  tagline: "Fashion & Commercial Model — Sri Lanka",
  bio: "Representing contemporary South Asian editorial presence with disciplined proportions, natural versatility, and camera-ready poise across high-fashion lookbooks, commercial campaigns, and runway. Currently a 3rd-year undergraduate at SLIIT.",
  age: "24",
  dob: "2002 / 04 / 21",
  homeCity: "Ambalantota, Sri Lanka",
  currentCity: "Malabe, Sri Lanka",
  education: {
    institution: "SLIIT",
    fullInstitution: "Sri Lanka Institute of Information Technology",
    year: "3rd Year Undergraduate",
    badge: "3rd Year Undergraduate · SLIIT",
  },
  availability:
    "Available for Runway, Editorial & Commercial Shoots — Malabe / Colombo & Worldwide",
  contact: {
    phoneRaw: "+94705390664",
    phoneDisplay: "070 5390 664",
    phoneInternational: "+94 70 539 0664",
    whatsappNumber: "94705390664",
    whatsappMessage:
      "Hi Dilan, I saw your modeling portfolio and would like to discuss a booking.",
    email: "dilanavishka070@gmail.com",
    instagram: "https://www.instagram.com/dilan_avishk/",
    instagramHandle: "@dilan_avishk",
  },
  measurements: [
    { label: "Height", value: "6'2\"", subValue: "188 cm" },
    { label: "Chest", value: "38\"", subValue: "96.5 cm" },
    { label: "Waist", value: "34\" – 36\"", subValue: "86 – 91 cm" },
    { label: "Shoulders", value: "18.5\"", subValue: "47 cm" },
  ],
  compCardSpecs: [
    { label: "Full Name", value: "Medagamage Dilan Avishka" },
    { label: "Age", value: "24" },
    { label: "Date of Birth", value: "2002 / 04 / 21" },
    { label: "Home City", value: "Ambalantota, Sri Lanka" },
    { label: "Current City", value: "Malabe, Sri Lanka" },
    { label: "Education", value: "3rd Year Undergraduate — SLIIT" },
  ],
};

export const heroImage = {
  src: "/images/aurudu-kumara-hero.jpg",
  alt: "Dilan Avishka — Wasantha Muwadora 2026 Aurudu Kumara",
};

export const heroLiveVideo = {
  src: "/videos/hero-live.mp4",
  poster: "/images/aurudu-kumara-hero.jpg",
  label: "Live Motion Reel",
};

export const compCardImage = {
  src: "/images/comp-card-portrait.jpg",
  alt: "Dilan Avishka — Agency Comp Card Portrait",
};

export const showreelVideos = [
  {
    id: "reel-aurudu",
    src: "/videos/aurudu-kumara.mp4",
    poster: "/images/aurudu-kumara-hero.jpg",
    eyebrow: "Runway & Motion Reel · 01",
    tabLabel: "01 · Runway Showcase",
    title: "Wasantha Muwadora 2026",
    subtitle: "Aurudu Kumara Stage Showcase",
    category: "Runway & Cultural Pageant",
    location: "Colombo, Sri Lanka",
    description:
      "Capturing live stage presence, confident runway walk, and traditional ceremonial poise at the Wasantha Muwadora 2026 showcase in Colombo.",
  },
  {
    id: "reel-mirror",
    src: "/videos/mirror-reel.mov",
    poster: "/images/digital-01.jpg",
    eyebrow: "Studio & Fit Reel · 02",
    tabLabel: "02 · Studio Mirror Check",
    title: "Studio Mirror & Silhouette",
    subtitle: "Natural Proportions & Fit Reel",
    category: "Digitals & Commercial Fit",
    location: "Colombo, Sri Lanka",
    description:
      "Unfiltered studio mirror motion check showcasing natural posture, proportions, and casual styling readiness for commercial and editorial fittings.",
  },
  {
    id: "reel-live-editorial",
    src: "/videos/hero-live.mp4",
    poster: "/images/aurudu-kumara-hero.jpg",
    eyebrow: "Live Intro Reel · 03",
    tabLabel: "03 · Live Intro Reel",
    title: "Editorial Motion & Presence",
    subtitle: "Live Portfolio Opening Reel",
    category: "Editorial & Commercial Motion",
    location: "Malabe · Colombo, Sri Lanka",
    description:
      "Dynamic opening motion reel capturing natural confidence, camera presence, and contemporary editorial style.",
  },
  {
    id: "reel-showcase-04",
    src: "/videos/showcase-04.mp4",
    poster: "/images/hero-portrait.jpg",
    eyebrow: "Motion Reel · 04",
    tabLabel: "04 · Editorial Motion",
    title: "Contemporary Lookbook Reel",
    subtitle: "Campaign & Style Motion",
    category: "Commercial & Editorial",
    location: "Colombo, Sri Lanka",
    description:
      "Crisp motion showcase highlighting sharp facial angles, modern styling, and effortless camera poise for commercial and fashion bookings.",
  },
  {
    id: "reel-showcase-05",
    src: "/videos/showcase-05.mp4",
    poster: "/images/editorial-01.jpg",
    eyebrow: "Motion Reel · 05",
    tabLabel: "05 · Feature Reel",
    title: "Signature Runway & Lifestyle",
    subtitle: "Full Motion Feature Reel",
    category: "Runway & Commercial",
    location: "Colombo, Sri Lanka",
    description:
      "Extended motion feature capturing confident movement, natural expression, and versatile commercial and editorial presence.",
  },
];

export const portfolioCategories = [
  "All",
  "Editorial",
  "Commercial",
  "Streetwear",
  "Portraits",
];

export const galleryImages = [
  {
    id: "look-00",
    src: "/images/aurudu-kumara-hero.jpg",
    title: "Wasantha Muwadora 2026 — Aurudu Kumara",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Official Aurudu Kumara 2026 title portrait — Photography by nXsmedia.lk",
    aspectRatio: "4/5",
  },
  {
    id: "look-01",
    src: "/images/hero-portrait.jpg",
    title: "Sharp Profile & Shades",
    category: "Portraits",
    year: "2026",
    location: "Malabe, Sri Lanka",
    caption: "Mandarin collar white linen with flat-top eyewear — Editorial close-up",
    aspectRatio: "3/4",
  },
  {
    id: "look-02",
    src: "/images/comp-card-portrait.jpg",
    title: "Natural Front Portrait",
    category: "Portraits",
    year: "2026",
    location: "Colombo",
    caption: "Clean front-facing agency casting portrait — Natural lighting",
    aspectRatio: "3/4",
  },
  {
    id: "look-03",
    src: "/images/editorial-01.jpg",
    title: "Heritage Linen & Sarong",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Seated outdoor editorial — Crisp white shirt & olive sarong",
    aspectRatio: "3/4",
  },
  {
    id: "look-04",
    src: "/images/commercial-01.jpg",
    title: "Coastal Resort Campaign",
    category: "Commercial",
    year: "2026",
    location: "Southern Coast, Sri Lanka",
    caption: "Patterned resort shirt & eyewear — Summer coastal lookbook",
    aspectRatio: "3/4",
  },
  {
    id: "look-05",
    src: "/images/runway-stage-01.jpg",
    title: "Wasantha Muwadora Stage Lineup",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Aurudu Kumara 2026 stage presentation — Contestant #12",
    aspectRatio: "16/9",
  },
  {
    id: "look-06",
    src: "/images/streetwear-01.jpg",
    title: "Highland Drive",
    category: "Streetwear",
    year: "2026",
    location: "Sri Lanka",
    caption: "Casual coral polo & classic car — Lifestyle outdoor series",
    aspectRatio: "3/4",
  },
  {
    id: "look-07",
    src: "/images/portrait-01.jpg",
    title: "Cafe Candid & Timepiece",
    category: "Commercial",
    year: "2026",
    location: "Colombo",
    caption: "Striped smart-casual shirt & gold watch — Commercial lifestyle",
    aspectRatio: "3/4",
  },
  {
    id: "look-08",
    src: "/images/editorial-02.jpg",
    title: "Traditional Teal Ensemble",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Full-length traditional ceremonial look — Wasantha Muwadora 2026",
    aspectRatio: "3/4",
  },
  {
    id: "look-09",
    src: "/images/commercial-02.jpg",
    title: "Rainforest Athleisure",
    category: "Commercial",
    year: "2026",
    location: "Sri Lanka",
    caption: "Activewear pullover — Outdoor nature campaign",
    aspectRatio: "3/4",
  },
  {
    id: "look-10",
    src: "/images/editorial-03.jpg",
    title: "Heritage Action — Tug of War",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Dynamic movement & athletic form in traditional attire",
    aspectRatio: "3/4",
  },
  {
    id: "look-11",
    src: "/images/portrait-02.jpg",
    title: "Ayubowan Greeting",
    category: "Portraits",
    year: "2026",
    location: "Sri Lanka",
    caption: "Traditional welcome portrait in white mandarin shirt",
    aspectRatio: "3/4",
  },
  {
    id: "look-12",
    src: "/images/digital-01.jpg",
    title: "Studio Mirror Fit Check",
    category: "Streetwear",
    year: "2026",
    location: "Colombo",
    caption: "Minimalist grey long-sleeve & dark denim — Clean studio silhouette",
    aspectRatio: "3/4",
  },
  {
    id: "look-13",
    src: "/images/editorial-04.jpg",
    title: "Wasantha Muwadora Duo",
    category: "Editorial",
    year: "2026",
    location: "Colombo",
    caption: "Cultural pageant showcase — Photography by Hirusha Pathiraja",
    aspectRatio: "3/4",
  },
];
