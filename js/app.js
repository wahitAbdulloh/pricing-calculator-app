// App Controller & State Management

document.addEventListener('DOMContentLoaded', () => {
  // App State
  const state = {
    service: 'webDev',
    complexity: 'simple',
    features: [],
    revisions: 2,
    urgency: 'standard',
    maintenance: 'none',
    includeTax: false
  };

  let currentStep = 1;
  const totalSteps = 6;

  // DOM Elements
  const stepNumberText = document.getElementById('step-number-text');
  const stepNameText = document.getElementById('step-name-text');
  const progressFill = document.getElementById('progress-fill');
  const btnBack = document.getElementById('btn-back');
  const btnNext = document.getElementById('btn-next');
  
  const revisionsDisplay = document.getElementById('revisions-display');
  const revDecrement = document.getElementById('rev-decrement');
  const revIncrement = document.getElementById('rev-increment');
  
  const taxToggle = document.getElementById('tax-toggle');
  const taxRow = document.getElementById('tax-row');
  const maintenanceRow = document.getElementById('maintenance-row');
  
  const priceRangeDisplay = document.getElementById('price-range-display');
  const timelineDisplay = document.getElementById('timeline-display');
  const badgeServiceName = document.getElementById('badge-service-name');
  
  const displaySubtotal = document.getElementById('display-subtotal');
  const displayTax = document.getElementById('display-tax');
  const displayMaintenance = document.getElementById('display-maintenance');
  
  const breakdownDesign = document.getElementById('breakdown-design');
  const breakdownDev = document.getElementById('breakdown-dev');
  const breakdownQa = document.getElementById('breakdown-qa');
  const breakdownPm = document.getElementById('breakdown-pm');
  
  const btnShare = document.getElementById('btn-share-link');
  const shareToast = document.getElementById('share-toast');
  const featuresGrid = document.getElementById('features-grid');

  const stepNames = {
    1: 'Service Type',
    2: 'Project Complexity',
    3: 'Additional Features',
    4: 'Included Revisions',
    5: 'Urgency & Timeline',
    6: 'Maintenance & Support'
  };

  // Service Name mapping for Badge
  const serviceBadges = {
    webDev: 'Web Development',
    mobileDev: 'Mobile Apps',
    consulting: 'Consulting'
  };

  // --- Step Navigation ---
  function updateStepUI() {
    // Show/hide step panels
    for (let i = 1; i <= totalSteps; i++) {
      const stepEl = document.getElementById(`step-${i}`);
      if (i === currentStep) {
        stepEl.classList.add('active');
      } else {
        stepEl.classList.remove('active');
      }
    }

    // Progress Bar
    const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressFill.style.width = `${progressPercent}%`;
    stepNumberText.textContent = `Step ${currentStep} of ${totalSteps}`;
    stepNameText.textContent = stepNames[currentStep];

    // Navigation Buttons
    btnBack.disabled = (currentStep === 1);
    
    if (currentStep === totalSteps) {
      btnNext.textContent = 'Restart Wizard';
      btnNext.classList.add('btn-secondary');
      btnNext.classList.remove('btn-primary');
    } else {
      btnNext.textContent = 'Next';
      btnNext.classList.add('btn-primary');
      btnNext.classList.remove('btn-secondary');
    }
  }

  // --- Dynamic Features Step (Step 3) ---
  function renderFeatures() {
    const service = state.service;
    const featuresList = window.FEATURE_PRICES[service];
    featuresGrid.innerHTML = '';

    if (!featuresList) return;

    Object.entries(featuresList).forEach(([key, feat]) => {
      const isChecked = state.features.includes(key);

      const label = document.createElement('label');
      label.className = `option-card ${isChecked ? 'selected' : ''}`;
      label.htmlFor = `feat-${key}`;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `feat-${key}`;
      checkbox.name = 'features';
      checkbox.value = key;
      checkbox.checked = isChecked;

      // Card Content
      const titleDiv = document.createElement('div');
      titleDiv.className = 'option-label';
      titleDiv.textContent = feat.label;

      const descDiv = document.createElement('div');
      descDiv.className = 'option-desc';
      descDiv.textContent = `Adds extra capabilities to project scope.`;

      const priceDiv = document.createElement('div');
      priceDiv.className = 'option-price-tag';
      priceDiv.textContent = `+$${feat.price}`;

      label.appendChild(checkbox);
      label.appendChild(titleDiv);
      label.appendChild(descDiv);
      label.appendChild(priceDiv);
      featuresGrid.appendChild(label);

      // Event Listener
      checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
          if (!state.features.includes(key)) {
            state.features.push(key);
          }
          label.classList.add('selected');
        } else {
          state.features = state.features.filter(f => f !== key);
          label.classList.remove('selected');
        }
        calculateAndUpdate();
      });
    });
  }

  // --- UI Selections Sync ---
  function syncFormSelections() {
    // 1. Service Type
    document.querySelectorAll('input[name="service"]').forEach(radio => {
      if (radio.value === state.service) {
        radio.checked = true;
        radio.closest('.option-card').classList.add('selected');
      } else {
        radio.closest('.option-card').classList.remove('selected');
      }
    });

    // 2. Complexity
    document.querySelectorAll('input[name="complexity"]').forEach(radio => {
      if (radio.value === state.complexity) {
        radio.checked = true;
        radio.closest('.option-card').classList.add('selected');
      } else {
        radio.closest('.option-card').classList.remove('selected');
      }
    });

    // 3. Revisions
    revisionsDisplay.textContent = state.revisions;

    // 4. Urgency
    document.querySelectorAll('input[name="urgency"]').forEach(radio => {
      if (radio.value === state.urgency) {
        radio.checked = true;
        radio.closest('.option-card').classList.add('selected');
      } else {
        radio.closest('.option-card').classList.remove('selected');
      }
    });

    // 5. Maintenance
    document.querySelectorAll('input[name="maintenance"]').forEach(radio => {
      if (radio.value === state.maintenance) {
        radio.checked = true;
        radio.closest('.option-card').classList.add('selected');
      } else {
        radio.closest('.option-card').classList.remove('selected');
      }
    });

    // 6. Tax
    taxToggle.checked = state.includeTax;
  }

  // Set card styling on radio buttons change
  function setupRadioOptionCardListeners() {
    const radioNames = ['service', 'complexity', 'urgency', 'maintenance'];
    radioNames.forEach(name => {
      document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
        radio.addEventListener('change', (e) => {
          // Unselect all other cards in the same group
          document.querySelectorAll(`input[name="${name}"]`).forEach(r => {
            r.closest('.option-card').classList.remove('selected');
          });
          
          if (e.target.checked) {
            e.target.closest('.option-card').classList.add('selected');
            state[name] = e.target.value;

            // Special handling if service changes: update dynamic features list
            if (name === 'service') {
              state.features = []; // Clear features as they don't apply to new service
              renderFeatures();
            }
          }
          calculateAndUpdate();
        });
      });
    });
  }

  // --- Calculations and UI Updates ---
  function formatUSD(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function formatUSDRange(min, max) {
    return `${formatUSD(min)} - ${formatUSD(max)}`;
  }

  function calculateAndUpdate() {
    const result = window.calculatePricing(state);
    if (!result) return;

    // Badge
    badgeServiceName.textContent = serviceBadges[state.service] || 'Web Development';

    // Pricing Header
    priceRangeDisplay.textContent = formatUSDRange(result.total[0], result.total[1]);
    
    // Timeline
    timelineDisplay.textContent = `Estimated Timeline: ${result.weeks[0]} - ${result.weeks[1]} weeks`;

    // Breakdown
    breakdownDesign.textContent = formatUSDRange(result.breakdown.design[0], result.breakdown.design[1]);
    breakdownDev.textContent = formatUSDRange(result.breakdown.dev[0], result.breakdown.dev[1]);
    breakdownQa.textContent = formatUSDRange(result.breakdown.qa[0], result.breakdown.qa[1]);
    breakdownPm.textContent = formatUSDRange(result.breakdown.pm[0], result.breakdown.pm[1]);

    // Subtotal
    displaySubtotal.textContent = formatUSDRange(result.subtotal[0], result.subtotal[1]);

    // Tax
    if (state.includeTax) {
      taxRow.style.display = 'flex';
      displayTax.textContent = formatUSDRange(result.tax[0], result.tax[1]);
    } else {
      taxRow.style.display = 'none';
    }

    // Maintenance
    if (state.maintenance !== 'none') {
      maintenanceRow.style.display = 'flex';
      displayMaintenance.textContent = `${formatUSD(result.maintenanceCost)} / month`;
    } else {
      maintenanceRow.style.display = 'none';
    }
  }

  // --- Event Handlers ---

  btnNext.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      currentStep++;
      updateStepUI();
    } else {
      // Restart wizard
      currentStep = 1;
      updateStepUI();
    }
  });

  btnBack.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateStepUI();
    }
  });

  // Revisions Adjustments
  revIncrement.addEventListener('click', () => {
    if (state.revisions < 12) {
      state.revisions++;
      revisionsDisplay.textContent = state.revisions;
      calculateAndUpdate();
    }
  });

  revDecrement.addEventListener('click', () => {
    if (state.revisions > 1) {
      state.revisions--;
      revisionsDisplay.textContent = state.revisions;
      calculateAndUpdate();
    }
  });

  // Tax Toggle
  taxToggle.addEventListener('change', (e) => {
    state.includeTax = e.target.checked;
    calculateAndUpdate();
  });

  // Sharing functionality
  btnShare.addEventListener('click', () => {
    const url = window.generateShareUrl(state);
    
    // Copy URL to Clipboard
    navigator.clipboard.writeText(url).then(() => {
      shareToast.classList.add('show');
      setTimeout(() => {
        shareToast.classList.remove('show');
      }, 2500);
    }).catch(err => {
      console.error('Failed to copy share link: ', err);
    });
  });

  // --- Initialization Logic ---
  
  // Read params from URL to pre-fill quote
  const sharedState = window.decodeStateFromUrl();
  if (sharedState) {
    Object.assign(state, sharedState);
    // Jump to the final step so they can see all calculations populated
    currentStep = totalSteps;
  }

  // Initialize UI components
  renderFeatures();
  syncFormSelections();
  setupRadioOptionCardListeners();
  updateStepUI();
  calculateAndUpdate();
});
