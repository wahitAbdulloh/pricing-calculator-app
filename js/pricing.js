// Pricing Engine & Base Configurations
const BASE_RATES = {
  webDev: {
    simple: { range: [3000, 5000], weeks: [2, 4] },
    medium: { range: [5000, 10000], weeks: [4, 8] },
    complex: { range: [10000, 20000], weeks: [8, 12] },
    enterprise: { range: [20000, 50000], weeks: [12, 24] }
  },
  mobileDev: {
    simple: { range: [5000, 8000], weeks: [4, 6] },
    medium: { range: [8000, 15000], weeks: [6, 10] },
    complex: { range: [15000, 30000], weeks: [10, 16] },
    enterprise: { range: [30000, 80000], weeks: [16, 32] }
  },
  consulting: {
    simple: { range: [1000, 2500], weeks: [1, 2] },
    medium: { range: [2500, 6000], weeks: [2, 4] },
    complex: { range: [6000, 12000], weeks: [4, 8] },
    enterprise: { range: [12000, 25000], weeks: [8, 16] }
  }
};

const FEATURE_PRICES = {
  webDev: {
    auth: { label: "User Authentication", price: 800 },
    payment: { label: "Payment Integration", price: 1000 },
    cms: { label: "CMS / Admin Panel", price: 1200 },
    api: { label: "API Integration", price: 900 },
    seo: { label: "SEO Optimization", price: 500 },
    multilang: { label: "Multi-language Support", price: 700 },
    analytics: { label: "Analytics Dashboard", price: 600 }
  },
  mobileDev: {
    push: { label: "Push Notifications", price: 600 },
    iap: { label: "In-App Purchases", price: 1200 },
    social: { label: "Social Login", price: 500 },
    offline: { label: "Offline Mode", price: 1500 },
    maps: { label: "Maps & Location", price: 900 },
    media: { label: "Camera & Media", price: 800 },
    chat: { label: "Chat & Messaging", price: 1400 }
  },
  consulting: {
    market: { label: "Market Research", price: 1200 },
    arch: { label: "Technical Architecture", price: 1500 },
    audit: { label: "Process Audit", price: 1000 },
    growth: { label: "Growth Strategy", price: 1800 },
    techstack: { label: "Tech Stack Selection", price: 800 },
    training: { label: "Team Training", price: 1200 }
  }
};

const URGENCY_MULTIPLIERS = {
  standard: { factor: 1.0, label: "Standard Timeline" },
  accelerated: { factor: 1.25, label: "Accelerated (Save ~25% time)" },
  rush: { factor: 1.5, label: "Rush Job (Save ~50% time)" }
};

const MAINTENANCE_PLANS = {
  none: { label: "None", price: 0 },
  basic: { label: "Basic Plan", price: 99 },
  premium: { label: "Premium Support Plan", price: 299 }
};

const TAX_RATE = 0.07; // Default 7% tax
const BASE_REVISIONS = 2;
const EXTRA_REVISION_COST = 150; // Per revision above base

/**
 * Calculates the complete pricing details based on user options.
 * @param {Object} options Selection states
 * @returns {Object} Complete calculation results
 */
function calculatePricing(options) {
  const { service, complexity, features = [], revisions = 2, urgency = 'standard', maintenance = 'none', includeTax = false } = options;

  if (!service || !complexity) {
    return null;
  }

  // 1. Get base rate ranges
  const baseConf = BASE_RATES[service][complexity];
  let minPrice = baseConf.range[0];
  let maxPrice = baseConf.range[1];
  
  let minWeeks = baseConf.weeks[0];
  let maxWeeks = baseConf.weeks[1];

  // 2. Add features
  let featuresCost = 0;
  features.forEach(featKey => {
    const feat = FEATURE_PRICES[service][featKey];
    if (feat) {
      featuresCost += feat.price;
    }
  });

  minPrice += featuresCost;
  maxPrice += featuresCost;

  // 3. Add revisions
  let revisionsCost = 0;
  if (revisions > BASE_REVISIONS) {
    revisionsCost = (revisions - BASE_REVISIONS) * EXTRA_REVISION_COST;
  }

  minPrice += revisionsCost;
  maxPrice += revisionsCost;

  // 4. Apply urgency multiplier
  const urgencyConf = URGENCY_MULTIPLIERS[urgency] || URGENCY_MULTIPLIERS.standard;
  minPrice = Math.round(minPrice * urgencyConf.factor);
  maxPrice = Math.round(maxPrice * urgencyConf.factor);

  // Adjust timeline based on urgency multiplier
  // Standard factor is 1.0. Rush (1.5) means we speed it up, reducing weeks by ~40-50%
  let timelineMinWeeks = minWeeks;
  let timelineMaxWeeks = maxWeeks;
  if (urgency === 'accelerated') {
    timelineMinWeeks = Math.max(1, Math.round(minWeeks * 0.75));
    timelineMaxWeeks = Math.max(2, Math.round(maxWeeks * 0.75));
  } else if (urgency === 'rush') {
    timelineMinWeeks = Math.max(1, Math.round(minWeeks * 0.5));
    timelineMaxWeeks = Math.max(1, Math.round(maxWeeks * 0.5));
  }

  // 5. Cost Breakdown percentages (Design: 20%, Dev: 50%, QA: 15%, PM: 15%)
  const breakdown = {
    design: [Math.round(minPrice * 0.20), Math.round(maxPrice * 0.20)],
    dev: [Math.round(minPrice * 0.50), Math.round(maxPrice * 0.50)],
    qa: [Math.round(minPrice * 0.15), Math.round(maxPrice * 0.15)],
    pm: [Math.round(minPrice * 0.15), Math.round(maxPrice * 0.15)]
  };

  // 6. Tax calculation
  let subtotalMin = minPrice;
  let subtotalMax = maxPrice;
  let taxMin = 0;
  let taxMax = 0;

  if (includeTax) {
    taxMin = Math.round(subtotalMin * TAX_RATE);
    taxMax = Math.round(subtotalMax * TAX_RATE);
    minPrice = subtotalMin + taxMin;
    maxPrice = subtotalMax + taxMax;
  }

  // Monthly maintenance costs are reported separately
  const maintenanceCost = MAINTENANCE_PLANS[maintenance]?.price || 0;

  return {
    subtotal: [subtotalMin, subtotalMax],
    tax: [taxMin, taxMax],
    total: [minPrice, maxPrice],
    weeks: [timelineMinWeeks, timelineMaxWeeks],
    breakdown,
    maintenanceCost,
    revisionsCost,
    featuresCost
  };
}

// Export configurations and functions if environment supports ES6 modules, otherwise assign to window
if (typeof window !== 'undefined') {
  window.BASE_RATES = BASE_RATES;
  window.FEATURE_PRICES = FEATURE_PRICES;
  window.URGENCY_MULTIPLIERS = URGENCY_MULTIPLIERS;
  window.MAINTENANCE_PLANS = MAINTENANCE_PLANS;
  window.TAX_RATE = TAX_RATE;
  window.calculatePricing = calculatePricing;
}
