# Project Walkthrough: Project Pricing Calculator

I have successfully built and verified the Project Pricing Calculator app. Here is a summary of what was accomplished, how the components function, and how you can run and test it.

---

## What was Built

The application is structured as a clean, single-page, light-themed web wizard. It dynamically calculates project estimates based on agency pricing rules.

### Key Features Implemented:
1. **Interactive Step-by-Step Wizard**:
   - **Step 1**: Service Selection (Web Development, Mobile Development, Consulting).
   - **Step 2**: Complexity Level (Simple, Medium, Complex, Enterprise).
   - **Step 3**: Dynamic Feature Add-ons (changes depending on Step 1 selection).
   - **Step 4**: Included Revisions Counter (incremental controls with pricing calculations above standard limit).
   - **Step 5**: Timeline & Urgency modifier (+25% / +50% rates).
   - **Step 6**: Post-launch Maintenance plans ($99/mo or $299/mo).
2. **Real-time Live Quote Panel (Sticky)**:
   - Displays estimated price range (minimum/maximum bounds).
   - Dynamic timeline projection (weeks decrease for rush urgencies).
   - Breakdown details (Design: 20%, Dev: 50%, QA: 15%, PM: 15%).
   - Optional tax selector (toggle 7% tax on/off).
3. **URL Shareable Quote State**:
   - Save / Share button encodes all checkbox and selection states into query parameters.
   - Restores the entire calculator step selections when loading a shared link, auto-routing to the summary page.

---

## Directory Structure

```
pricing-calculator-app/
├── index.html            # Core structural markup
├── package.json          # Node configuration & dev-server runner script
├── css/
│   └── style.css         # Styling system (Professional light-theme, clean cards)
├── js/
│   ├── app.js            # Main wizard flow and controller
│   ├── pricing.js        # Engine containing pricing rules and math
│   └── share.js          # URL encoder/decoder for sharing states
└── assets/
    └── favicon.svg       # Elegant SVG favicon
```

---

## How to Run Locally

You can launch a local development server by executing these commands in the terminal:

1. **Start the local server**:
   ```bash
   npm run dev
   ```
2. **Access in browser**:
   Open [http://localhost:3000](http://localhost:3000)

---

## Verification & Manual Testing Guidelines

### 1. Step-by-Step Wizard Testing
- Click through Steps 1 to 6. Ensure the progress bar updates smoothly.
- In Step 3 (Features), choose multiple items. Observe the quote summary update in real-time.
- Go back to Step 1 and change the service (e.g., from Web Dev to Mobile Dev). Proceed to Step 3 and notice the feature choices have dynamically changed.

### 2. Revision Increments
- Go to Step 4. Increment the revisions value.
- Notice that once it exceeds **2**, the quote subtotal increases by **$150 per revision**.

### 3. Tax and Maintenance Toggles
- Switch the tax toggle on the right panel. Subtotal, Tax (7%), and Total rows will expand showing separate totals.
- Select "Basic SLA" on Step 6. A highlighted blue monthly cost banner will appear showing `$99 / month` for ongoing support.

### 4. URL Shareable Link Testing
1. Configure a custom project (e.g. Mobile Dev, Medium, with Social Login, 3 Revisions, Rush urgency).
2. Click **Share / Save Quote Link**. A message saying "Shareable link copied to clipboard!" will display.
3. Open a new browser tab, paste the link, and hit enter.
4. The calculator will load directly at Step 6, with all your options checked and pricing calculations completely restored!
