// Share & URL Encoding/Decoding Utility

/**
 * Encodes application state to a URL query parameter string.
 * @param {Object} state State object of selections
 * @returns {string} Encoded query parameters
 */
function encodeStateToUrl(state) {
  const params = new URLSearchParams();
  
  if (state.service) params.set('s', state.service);
  if (state.complexity) params.set('c', state.complexity);
  if (state.features && state.features.length > 0) {
    params.set('f', state.features.join(','));
  }
  if (state.revisions !== undefined && state.revisions !== 2) {
    params.set('r', state.revisions);
  }
  if (state.urgency && state.urgency !== 'standard') {
    params.set('u', state.urgency);
  }
  if (state.maintenance && state.maintenance !== 'none') {
    params.set('m', state.maintenance);
  }
  if (state.includeTax) {
    params.set('t', '1');
  }

  return params.toString();
}

/**
 * Decodes URL query parameters to retrieve application state.
 * @returns {Object|null} Decoded state object or null if no parameters
 */
function decodeStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  
  // If we don't have basic service and complexity keys, we consider it unconfigured
  if (!params.has('s') && !params.has('c')) {
    return null;
  }

  const state = {
    service: params.get('s'),
    complexity: params.get('c'),
    features: params.get('f') ? params.get('f').split(',') : [],
    revisions: params.has('r') ? parseInt(params.get('r'), 10) : 2,
    urgency: params.get('u') || 'standard',
    maintenance: params.get('m') || 'none',
    includeTax: params.get('t') === '1'
  };

  return state;
}

/**
 * Generates a full shareable link.
 * @param {Object} state State object
 * @returns {string} Full URL
 */
function generateShareUrl(state) {
  const queryStr = encodeStateToUrl(state);
  const base = window.location.origin + window.location.pathname;
  return queryStr ? `${base}?${queryStr}` : base;
}

if (typeof window !== 'undefined') {
  window.encodeStateToUrl = encodeStateToUrl;
  window.decodeStateFromUrl = decodeStateFromUrl;
  window.generateShareUrl = generateShareUrl;
}
