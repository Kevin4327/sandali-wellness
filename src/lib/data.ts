import { Treatment, Review, GalleryItem, BlogPost, BusinessHours } from "@/types";

export const TREATMENTS_DATA: Treatment[] = [
  {
    id: "tr-01",
    name: "Traditional Ayurvedic Full Body Massage (Abhyanga)",
    slug: "full-body-ayurvedic-massage",
    short_description: "A restorative, rhythmic whole-body therapy using warm herbalized Ayurvedic oils tailored to your dosha.",
    full_description: "Abhyanga is the cornerstone of traditional Ayurvedic rejuvenation. Warm herbal oils, customized according to your body's constitutional balance (Vata, Pitta, or Kapha), are rhythmically massaged into the body. This treatment deeply nourishes the tissues, improves blood and lymphatic circulation, eases muscular tension, and promotes profound calmness of the nervous system.",
    benefits: [
      "Relieves deep muscular tightness and stiffness",
      "Stimulates lymphatic drainage and natural detoxification",
      "Hydrates and rejuvenates dry or tired skin",
      "Induces sound sleep and reduces mental fatigue"
    ],
    ideal_for: "Travellers seeking deep relaxation after long flights, surfing, or touring Sri Lanka.",
    price: 7500, // LKR (~25 USD)
    duration_minutes: 60,
    image_url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: true,
    sort_order: 1,
  },
  {
    id: "tr-02",
    name: "Shirodhara & Head Therapy",
    slug: "shirodhara-head-massage",
    short_description: "A continuous, gentle stream of warm medicated herbal oil poured over the third-eye chakra to calm the mind.",
    full_description: "Shirodhara is one of Ayurveda’s most revered therapies. After an initial relaxing head, shoulder, and neck massage, a continuous, soothing stream of specially prepared warm medicated oil is gently poured across the forehead. This induces an alpha brainwave state of deep mental stillness, releasing accumulated stress and anxiety.",
    benefits: [
      "Profound relief from chronic stress, anxiety, and mental exhaustion",
      "Improves sleep quality and helps resolve insomnia",
      "Alleviates tension headaches and migraines",
      "Nourishes hair roots and scalp health"
    ],
    ideal_for: "Anyone with persistent stress, sleep disturbances, or sensory overload.",
    price: 9500,
    duration_minutes: 75,
    image_url: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: true,
    sort_order: 2,
  },
  {
    id: "tr-03",
    name: "Ayurvedic Herbal Steam Bath & Body Polish",
    slug: "herbal-steam-bath-body-polish",
    short_description: "Traditional herbal steam box therapy with native Sri Lankan leaves and spices for deep purification.",
    full_description: "Known in Ayurveda as Swedana, this ritual follows a gentle oil application. You sit comfortably inside a handcrafted medicinal herbal wooden steam chamber while aromatic vapor infused with fresh lemongrass, cinnamon bark, and wild mint purifies the pores, flushes toxins, and warms deep joint tissues.",
    benefits: [
      "Eliminates environmental toxins through natural perspiration",
      "Relieves stiffness in hips, back, and shoulders",
      "Clarifies skin complexion and enhances natural glow",
      "Lightens heavy or sluggish bodily feelings"
    ],
    ideal_for: "Post-sun or ocean detox, body purification, and joint flexibility.",
    price: 6500,
    duration_minutes: 45,
    image_url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: true,
    sort_order: 3,
  },
  {
    id: "tr-04",
    name: "Traditional Ayurvedic Foot & Leg Massage (Padabhyanga)",
    slug: "padabhyanga-foot-massage",
    short_description: "Targeted marma-point stimulation on the soles, ankles, and calves to revitalise tired legs and balance vital energy.",
    full_description: "In Ayurvedic wisdom, key energy intersections (marma points) on the feet directly correspond to vital organs throughout the body. Using medicated ghee or cooling herbal oils, your therapist applies focused pressure and soothing strokes to melt away walking fatigue and ground excess tension.",
    benefits: [
      "Instant relief for tired, swollen, or aching traveller feet",
      "Improves peripheral circulation in the lower extremities",
      "Stimulates internal organ reflex zones",
      "Fosters a deeply grounded sense of peace"
    ],
    ideal_for: "Beach walkers, hikers, and surfers with leg fatigue.",
    price: 4500,
    duration_minutes: 45,
    image_url: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: false,
    sort_order: 4,
  },
  {
    id: "tr-05",
    name: "Ayurvedic Herbal Facial & Mukhabhyanga",
    slug: "herbal-facial-mukhabhyanga",
    short_description: "Gentle facial acupressure massage using sandalwood, turmeric, aloe, and natural botanicals.",
    full_description: "A pure botanical treatment free from harsh synthetic chemicals. Begins with gentle cleansing using organic rose water and herbal infusions, followed by face, neck, and shoulder massage using precious saffron or almond oils. A freshly prepared mask of wild turmeric, sandalwood, and cooling aloe vera restores skin vitality.",
    benefits: [
      "Soothes sun-kissed tropical skin and redness",
      "Restores elasticity and natural radiance",
      "Eases jaw tension and subtle facial fatigue",
      "100% natural, preservative-free ingredients"
    ],
    ideal_for: "Rehydrating delicate facial skin after tropical sun and ocean salt.",
    price: 6000,
    duration_minutes: 50,
    image_url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: false,
    sort_order: 5,
  },
  {
    id: "tr-06",
    name: "Pinda Sweda (Warm Herbal Bolus Therapy)",
    slug: "pinda-sweda-herbal-bolus",
    short_description: "Warm linen bags packed with medicinal herbs, sesame seeds, and therapeutic leaves massaged over painful joints.",
    full_description: "Pinda Sweda (or Kizhi) is an intensive warming treatment where medicinal herbs are bundled in unbleached cotton pouches, dipped in hot herbal oils, and rhythmically pressed along the spine, joints, and muscular knots. The thermal action drives the medicinal oils deep into tissue layers.",
    benefits: [
      "Superb for lower back pain, sciatica, and neck spasms",
      "Relieves sports injuries and surfing stiffness",
      "Improves mobility in joints and connective tissue",
      "Calms aggravated Vata dosha"
    ],
    ideal_for: "Sports enthusiasts, surfers, or those experiencing chronic back or neck stiffness.",
    price: 8500,
    duration_minutes: 60,
    image_url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1200",
    is_active: true,
    is_featured: true,
    sort_order: 6,
  }
];

export const BUSINESS_HOURS_DATA: BusinessHours[] = [
  { id: 0, day_of_week: 0, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 1, day_of_week: 1, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 2, day_of_week: 2, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 3, day_of_week: 3, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 4, day_of_week: 4, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 5, day_of_week: 5, opening_time: "09:00", closing_time: "19:00", is_open: true },
  { id: 6, day_of_week: 6, opening_time: "09:00", closing_time: "19:00", is_open: true },
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-01",
    author_name: "Elena Rostova",
    rating: 5,
    text: "The most authentic Ayurvedic massage in Hikkaduwa! The therapist took time to understand my sore shoulders from surfing, and the warm herbal oil treatment followed by steam was heavenly. Peaceful atmosphere away from the noisy road.",
    relative_time: "2 weeks ago",
    source: "tripadvisor",
    verified: true,
  },
  {
    id: "rev-02",
    author_name: "David Miller",
    rating: 5,
    text: "Sandali was recommended to us by our villa host. We booked Shirodhara and full body massage for two. Extremely clean, professional, and courteous staff. Genuine oils that smell wonderful.",
    relative_time: "1 month ago",
    source: "google",
    verified: true,
  },
  {
    id: "rev-03",
    author_name: "Anouk Van Dijk",
    rating: 5,
    text: "A truly restorative sanctuary. I suffered from travel fatigue and headaches, and after the Shirodhara and herbal facial I felt completely renewed. Can highly recommend to any traveller in Southern Sri Lanka.",
    relative_time: "2 months ago",
    source: "google",
    verified: true,
  },
  {
    id: "rev-04",
    author_name: "Markus Schneider",
    rating: 5,
    text: "Authentic Ayurvedic wisdom, honest pricing, and gentle therapists. You feel respected and cared for. Booking via WhatsApp was smooth and prompt.",
    relative_time: "3 months ago",
    source: "tripadvisor",
    verified: true,
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    image_url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
    title: "Ayurvedic Herbal Oil Treatment",
    alt_text: "Traditional massage therapy with warm Ayurvedic oils",
    category: "treatment",
    sort_order: 1,
  },
  {
    id: "gal-2",
    image_url: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1200",
    title: "Shirodhara Therapy Room",
    alt_text: "Shirodhara bronze vessel and therapy bed",
    category: "treatment",
    sort_order: 2,
  },
  {
    id: "gal-3",
    image_url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200",
    title: "Quiet Treatment Sanctuary",
    alt_text: "Serene spa interior with natural bamboo and warm lighting",
    category: "atmosphere",
    sort_order: 3,
  },
  {
    id: "gal-4",
    image_url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1200",
    title: "Warm Herbal Boluses (Kizhi)",
    alt_text: "Freshly prepared herbal pouches for Pinda Sweda",
    category: "herbs",
    sort_order: 4,
  },
  {
    id: "gal-5",
    image_url: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=1200",
    title: "Foot Reflexology & Marma Care",
    alt_text: "Ayurvedic foot massage Padabhyanga",
    category: "treatment",
    sort_order: 5,
  },
  {
    id: "gal-6",
    image_url: "https://images.unsplash.com/photo-1512290900672-1f55b9e59595?auto=format&fit=crop&q=80&w=1200",
    title: "Natural Sri Lankan Botanicals",
    alt_text: "Medicinal herbs, roots, and spices used in oil preparation",
    category: "herbs",
    sort_order: 6,
  }
];

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    slug: "what-is-ayurveda-guide-to-traditional-wellness",
    title: "What Is Ayurveda? A Guide to Traditional Ayurvedic Wellness in Sri Lanka",
    excerpt: "Discover the 5,000-year-old healing tradition of Ayurveda and how it balances body, mind, and spirit through nature.",
    date: "November 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
    category: "Ayurveda 101",
    content: `Ayurveda, translated from Sanskrit as 'the science of longevity' (Ayu = life, Veda = knowledge), is the world's oldest holistic healthcare philosophy. In Sri Lanka, Ayurveda carries an unbroken royal heritage blending classical Indian Vedic texts with indigenous Sri Lankan botanical wisdom (Deshiya Chikitsa).\n\nUnlike modern approaches that focus purely on symptom relief, Ayurveda addresses root causes by identifying individual body constitutions (Prakriti) and current imbalances (Vikriti) across three biological humours known as doshas: Vata (air/ether), Pitta (fire/water), and Kapha (earth/water).\n\nWhen visiting Sandali Ayurvedic Wellness Centre in Hikkaduwa, every treatment—from the choice of herbal oil to pressure and temperature—is mindfully aligned with balancing your unique energetic state.`
  },
  {
    slug: "what-to-expect-during-an-ayurvedic-massage",
    title: "What to Expect During Your First Ayurvedic Massage in Hikkaduwa",
    excerpt: "A practical guide for travellers: preparation, attire, herbal oils, and the aftercare ritual to maximize your wellness benefit.",
    date: "October 2026",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1200",
    category: "Treatment Guides",
    content: `If you have only experienced Western Swedish or Thai massage, your first authentic Ayurvedic session will be a revelatory sensory journey.\n\nHere are helpful notes before you arrive:\n\n1. Timing: Avoid heavy meals at least 90 minutes before your appointment.\n2. Herbal Oils: Generous amounts of warm, herb-infused oil will be applied to your skin, scalp, and joints. We provide disposable garments and towels.\n3. The Pace: Movements in Abhyanga follow circular strokes at joint junctions and long strokes along energy channels.\n4. Post-Treatment: It is customary to let the medicinal oils soak into the skin for 20-30 minutes before a warm herbal shower or steam bath.\n5. Hydration: Drink plenty of warm water or ginger tea after the session to support gentle detoxification.`
  },
  {
    slug: "full-body-massage-vs-shirodhara",
    title: "Full Body Massage vs. Shirodhara: Which Ayurvedic Therapy Is Right for You?",
    excerpt: "Compare the physical relief of Abhyanga with the profound mental clarity and nervous system reset of Shirodhara.",
    date: "September 2026",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1200",
    category: "Ayurvedic Health",
    content: `Many guests visiting Sandali ask which treatment best addresses their current needs.\n\nChoose Traditional Full Body Abhyanga if you:\n- Have muscle soreness from surfing, swimming, or long flights\n- Experience dry skin from the tropical sun and sea breeze\n- Need overall circulation stimulation and physical vitality\n\nChoose Shirodhara if you:\n- Experience mental chatter, high stress, or burnout\n- Suffer from insomnia, light sleeping, or jet lag\n- Suffer from headaches or mental tension\n\nFor the ultimate rejuvenation, we often recommend pairing both: starting with a 60-minute Abhyanga followed by 30-45 minutes of Shirodhara.`
  }
];

export const BUSINESS_CONFIG = {
  name: "Sandali Ayurvedic Wellness Centre",
  shortName: "Sandali Wellness",
  tagline: "Reconnect With Nature. Restore Your Wellbeing.",
  address: "Galle Road, Narigama, Hikkaduwa, Southern Province, Sri Lanka",
  phone: "+94 77 123 4567",
  phoneRaw: "+94771234567",
  whatsappNumber: "94771234567",
  whatsappMessage: "Hello Sandali Wellness, I would like to enquire about an Ayurvedic treatment booking.",
  email: "info@sandaliwellness.com",
  openingHoursFormatted: "Daily 9:00 AM – 7:00 PM",
  tripadvisorUrl: "https://www.tripadvisor.com/Attraction_Review-g304134-d12072378-Reviews-Sandali_Ayurvedic_Spa-Hikkaduwa_Galle_District_Southern_Province.html",
  googleReviewUrl: "https://maps.google.com/?q=Sandali+Ayurvedic+Spa+Hikkaduwa",
  googleMapsDirections: "https://maps.google.com/?q=Sandali+Ayurvedic+Spa+Hikkaduwa",
  currency: "LKR",
  currencySymbol: "Rs.",
  timeZone: "Asia/Colombo",
};
