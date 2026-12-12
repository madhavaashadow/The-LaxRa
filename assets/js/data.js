/* ============================================================
   FindWithLexRa — site data
   Public content reproduced from theamrkalsgroup.base44.app
   ============================================================ */

const SITE = {
  name: "FindWithLexRa",
  tagline: "Intelligent Professional Network",
  domain: "theamrkalsgroup.base44.app",
  location: "Basti, UP",
  copyright: "© 2026 FindWithLexRa. India-first, global-ready.",
  description:
    "Describe your need in your own words — English, Hindi, or Hinglish. Our AI understands, matches verified professionals near you, and explains every recommendation.",
  suggestions: [
    "I need a premium interior designer for…",
    "Mujhe aaj available electrician chahiy…",
    "I need a maths teacher for Class 10",
    "I need a lawyer for a property matter",
    "Someone to install marble flooring at …",
    "I need a doctor near me available this…",
  ],
};

const CATEGORIES = [
  { name: "Doctors & Healthcare", icon: "heart-pulse", description: "Verified doctors, clinics & pharmacists" },
  { name: "Interior & Design", icon: "sofa", description: "Designers, decorators & space stylists" },
  { name: "Home Services", icon: "wrench", description: "Electricians, plumbers & cleaners" },
  { name: "Legal Services", icon: "scale", description: "Advocates, notaries & documentation" },
  { name: "Education & Tutoring", icon: "graduation-cap", description: "Tutors, coaches & trainers" },
  { name: "Beauty & Wellness", icon: "sparkles", description: "Salons, spas & wellness experts" },
  { name: "Construction & Renovation", icon: "hard-hat", description: "Contractors, masons & painters" },
  { name: "Technology & Digital", icon: "laptop", description: "Developers, designers & IT support" },
];

const AVAILABILITY = {
  available_now: { label: "Available Now", dot: "dot-green" },
  available_today: { label: "Available Today", dot: "dot-amber" },
  accepting_enquiries: { label: "Accepting Enquiries", dot: "dot-sky" },
  offline: { label: "Offline", dot: "dot-grey" },
};

const VERIFICATION_LEVELS = [
  "Basic account",
  "Identity verified",
  "Qualification verified",
  "Business verified",
  "Elite trust — verified activity",
];

const PROFESSIONALS = [
  {
    id: "6a66d43f7bc4ca4872753efb",
    name: "Dr.vivek Chaudhary",
    slug: "drvivek-chaudhary",
    category: "Doctors & Healthcare",
    subcategory: "Pharmacist",
    bio: "Health Care problem solve",
    cover_image: "assets/img/cover-drvivek.png",
    photo: "assets/img/photo-drvivek.png",
    experience_years: 3,
    qualifications: [],
    certifications: [],
    languages: ["English"],
    skills: [],
    specializations: [],
    service_areas: ["Only in block saltauwa"],
    city: "Basti",
    area: "Block saltauwa",
    pincode: "272190",
    working_hours: "Mon–Sat, 9 AM – 7 PM",
    price_range: "200-500",
    availability_status: "accepting_enquiries",
    verification_level: 3,
    trust_score: 45,
    rating: 0,
    reviews_count: 0,
    completed_projects: 0,
    similar_work_count: 0,
    response_time_hours: 2,
    distance_miles: 0,
    subscription_tier: "free",
    is_featured: false,
    is_sponsored: false,
  },
  {
    id: "6b1976c1e2a01aae66999dd5",
    name: "ankur",
    slug: "ankur",
    category: "Education & Tutoring",
    subcategory: "teacher",
    bio: "best teacher",
    cover_image: "assets/img/cover-ankur.png",
    photo: "assets/img/photo-ankur.jpeg",
    experience_years: 1,
    qualifications: [],
    certifications: [],
    languages: [],
    skills: [],
    specializations: [],
    service_areas: ["uttar pradesh"],
    city: "basti",
    area: "block saltuwa",
    pincode: "272190",
    working_hours: "Mon–Sat, 9 AM – 7 PM",
    price_range: "500-1000",
    availability_status: "available_now",
    verification_level: 1,
    trust_score: 45,
    rating: 0,
    reviews_count: 0,
    completed_projects: 0,
    similar_work_count: 0,
    response_time_hours: 2,
    distance_miles: 0,
    subscription_tier: "free",
    is_featured: false,
    is_sponsored: false,
  },
];

const PRICING_PLANS = [
  {
    name: "Free",
    note: "Get discovered",
    price: "₹0",
    period: "/forever",
    current: true,
    features: [
      "Profile listing",
      "Receive enquiries",
      "Basic analytics",
      "5-level verification entry",
    ],
    cta: "Current plan",
  },
  {
    name: "Professional",
    note: "Grow faster",
    price: "₹299",
    period: "/mo",
    popular: true,
    features: [
      "Everything in Free",
      "AI growth insights",
      "Priority search ranking",
      "Unlimited enquiries",
      "Response tracking",
    ],
    cta: "Subscribe",
  },
  {
    name: "Elite",
    note: "Dominate your market",
    price: "₹999",
    period: "/mo",
    features: [
      "Everything in Professional",
      "Featured & sponsored badges",
      "Advanced business intelligence",
      "Instant match priority",
      "Dedicated support",
      "Verified elite trust badge",
    ],
    cta: "Subscribe",
  },
];

/* ---------- small helpers shared by the pages ---------- */
function formatRating(value) {
  return (Number(value) || 0).toFixed(1);
}

function formatDistance(miles) {
  return miles ? `${Number(miles).toFixed(1)} mi` : "Nearby";
}

function trustBand(score) {
  if (score >= 90) return { label: "Exceptional", color: "text-emerald" };
  if (score >= 75) return { label: "Excellent", color: "text-emerald" };
  if (score >= 60) return { label: "Strong", color: "text-amber" };
  if (score >= 45) return { label: "Building", color: "text-sky" };
  return { label: "New", color: "text-zinc" };
}

function availability(status) {
  return AVAILABILITY[status] || AVAILABILITY.accepting_enquiries;
}

function professionalBySlug(slug) {
  return PROFESSIONALS.find((p) => p.slug === slug) || null;
}

/* Local, keyword-based stand-in for the app's AI matching engine.
   It restates the need, detects a category/urgency and ranks professionals. */
function parseNeed(text) {
  const q = (text || "").toLowerCase();
  const rules = [
    { words: ["electrician", "plumber", "clean", "marble", "flooring", "carpenter", "paint"], category: "Home Services" },
    { words: ["interior", "designer", "decor", "furniture"], category: "Interior & Design" },
    { words: ["teacher", "tutor", "maths", "math", "class", "coach"], category: "Education & Tutoring" },
    { words: ["lawyer", "advocate", "legal", "property", "notary"], category: "Legal Services" },
    { words: ["doctor", "pharmacist", "clinic", "health", "medicine"], category: "Doctors & Healthcare" },
    { words: ["salon", "beauty", "spa", "hair", "makeup"], category: "Beauty & Wellness" },
    { words: ["construction", "renovation", "mason", "contractor"], category: "Construction & Renovation" },
    { words: ["developer", "website", "app", "it support", "software"], category: "Technology & Digital" },
  ];

  const hit = rules.find((r) => r.words.some((w) => q.includes(w)));
  const category = hit ? hit.category : "";
  const urgency = /today|aaj|urgent|now/.test(q) ? "today" : /week|kal/.test(q) ? "this_week" : "flexible";
  const urgencyLabel = { today: "today", this_week: "this week", flexible: "flexible timing" }[urgency];

  const matches = PROFESSIONALS.filter((p) => (category ? p.category === category : true)).map((p) => ({
    professional: p,
    score: Math.min(98, 72 + (p.verification_level * 6) + (category ? 8 : 0)),
    reasons: [
      category ? `Matches your ${category.toLowerCase()} need` : `Listed under ${p.category.toLowerCase()}`,
      `${p.experience_years} ${p.experience_years === 1 ? "year" : "years"} of experience`,
      availability(p.availability_status).label,
    ],
  }));

  const label = category || "professional services";
  return {
    understood: `You need ${label.toLowerCase()} help near ${SITE.location}, with ${urgencyLabel}.`,
    category,
    urgency,
    matches,
  };
}
