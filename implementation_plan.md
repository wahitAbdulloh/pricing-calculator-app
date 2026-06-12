# Freelancer / Agency Pricing Calculator App

A single-page web app that helps you calculate project prices for **Web Development**, **Mobile App Development**, and **Consulting** services. It serves two audiences: **you** (detailed internal pricing) and **your clients** (simplified public estimator).

## How It Works (Plain English)

The calculator is a **step-by-step form** (like a wizard) where the user picks:

1. **Service type** → Web Dev, Mobile Dev, or Consulting
2. **Project complexity** → Simple, Medium, Complex, or Enterprise
3. **Features & integrations** → Pick what the project needs (auth, payments, API, etc.)
4. **Revisions included** → How many rounds of changes
5. **Timeline / Urgency** → Standard, Accelerated, or Rush
6. **Maintenance plan** → None, Basic, or Premium

Then the app calculates and shows:
- 💰 **Price range** (e.g., $8,000 – $12,000)
- 📊 **Cost breakdown** (Design, Development, Testing, PM)
- 🗓️ **Estimated timeline** (e.g., 6–8 weeks)
- 🧾 **Tax** (configurable rate, added to total)
- 🔗 **Shareable link** (encodes all selections into a URL so you can send it to clients)

---

## Proposed File Structure

```
pricing-calculator-app/
├── index.html          ← Main HTML structure
├── css/
│   └── style.css       ← All styles (light, clean, professional theme)
├── js/
│   ├── app.js          ← Main app logic, step navigation, UI rendering
│   ├── pricing.js      ← Pricing engine (rates, multipliers, calculations)
│   └── share.js        ← URL encoding/decoding for shareable quotes
└── assets/
    └── favicon.svg     ← Simple favicon
```

---

## Proposed Changes

### Page Layout & Structure

#### [NEW] [index.html](file:///Users/wahit/Documents/pricing-calculator-app/index.html)

The main HTML page with:
- **Header** — App title, short tagline
- **Progress bar** — Shows which step you're on (1 of 6)
- **Step cards** — Each step is a card that slides in/out smoothly
- **Result panel** — Final summary with price range, breakdown, timeline
- **Footer** — Shareable link button, tax toggle

Uses Google Fonts (Inter) for clean typography. Fully semantic HTML5.

---

### Styling

#### [NEW] [style.css](file:///Users/wahit/Documents/pricing-calculator-app/css/style.css)

Light & clean professional theme:
- **Colors**: Soft whites, light grays, with a single accent color (blue-indigo) for CTAs
- **Typography**: Inter font, clear hierarchy
- **Cards**: Subtle shadows, rounded corners, clean borders
- **Buttons**: Smooth hover transitions, gentle scale effects
- **Responsive**: Mobile-first design, works on all screen sizes
- **Micro-animations**: Smooth step transitions, number counting animation for price

---

### Core Logic

#### [NEW] [app.js](file:///Users/wahit/Documents/pricing-calculator-app/js/app.js)

Main app controller:
- Step-by-step wizard navigation (Next / Back buttons)
- Renders each step's options as selectable cards
- Updates progress bar
- Triggers price calculation on each selection change
- Renders the final result panel with animated numbers

#### [NEW] [pricing.js](file:///Users/wahit/Documents/pricing-calculator-app/js/pricing.js)

The pricing engine — **this is where all your rates live** and is easy to edit:

```javascript
// Example structure (you'll customize these numbers)
const BASE_RATES = {
  webDev:    { simple: [3000, 5000],   medium: [5000, 10000],  complex: [10000, 20000], enterprise: [20000, 50000] },
  mobileDev: { simple: [5000, 8000],   medium: [8000, 15000],  complex: [15000, 30000], enterprise: [30000, 80000] },
  consulting:{ simple: [1000, 2000],   medium: [2000, 5000],   complex: [5000, 10000],  enterprise: [10000, 25000] },
};
```

**Multipliers** that adjust the price:
| Factor | Effect |
|---|---|
| Urgency: Rush (< 2 weeks) | ×1.5 |
| Urgency: Accelerated | ×1.25 |
| Each extra feature | + fixed amount per feature |
| Extra revisions (beyond 2) | + per-revision fee |
| Maintenance: Basic | + monthly fee shown separately |
| Maintenance: Premium | + higher monthly fee shown separately |

**Cost breakdown** splits the total into:
- Design (20%)
- Development (50%)
- Testing & QA (15%)
- Project Management (15%)

#### [NEW] [share.js](file:///Users/wahit/Documents/pricing-calculator-app/js/share.js)

Handles shareable quotes:
- Encodes all user selections into a URL query string (e.g., `?s=web&c=complex&u=rush&f=auth,pay&r=3&m=basic`)
- On page load, checks if URL has parameters and auto-fills the form
- Provides a "Copy Link" button that copies the shareable URL to clipboard
- No database needed — everything is in the URL

---

### Features List Per Service

Each service type will have its own set of selectable features:

**Web Development:**
- User Authentication (login/signup)
- Payment Integration (Stripe, etc.)
- CMS / Admin Panel
- API Integration
- SEO Optimization
- Multi-language Support
- Analytics Dashboard

**Mobile App Development:**
- Push Notifications
- In-App Purchases
- Social Login
- Offline Mode
- Maps / Location Services
- Camera / Media
- Chat / Messaging

**Consulting:**
- Market Research
- Technical Architecture
- Process Audit
- Growth Strategy
- Tech Stack Selection
- Team Training

---

### Tax Calculation

- A simple toggle to enable/disable tax
- Configurable tax rate (default: 7%)
- Shows subtotal, tax amount, and total separately in the result

---

## User Review Required

> [!IMPORTANT]
> **Base pricing numbers**: The plan includes placeholder prices (e.g., simple web dev = $3,000–$5,000). You'll want to review and adjust these to match your actual rates. They'll all be in one easy-to-edit section of `pricing.js`.

> [!IMPORTANT]
> **Tax rate**: Defaulting to 7%. Let me know if you need a different rate or region-specific tax.

> [!IMPORTANT]
> **Features list**: I've proposed common features for each service category. Let me know if you want to add, remove, or rename any.

## Open Questions

> [!NOTE]
> **Brand color**: I'm planning to use a blue-indigo accent color for the professional look. Do you have a specific brand color you'd prefer?

> [!NOTE]
> **Business name**: Should the app show your business/agency name in the header? If so, what is it?

---

## Verification Plan

### Manual Verification
- Open `index.html` directly in a browser (no server needed)
- Test all 3 service types with different complexity levels
- Verify price calculations match expected ranges
- Test shareable link: copy link → open in new tab → verify selections are restored
- Test on mobile viewport (Chrome DevTools responsive mode)
- Verify tax toggle adds/removes tax correctly
- Test all step navigation (next, back, progress bar)
