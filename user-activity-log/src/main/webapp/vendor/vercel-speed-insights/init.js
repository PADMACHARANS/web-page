/**
 * Vercel Speed Insights Initialization
 * This script initializes Vercel Speed Insights for the ActivityPulse application
 */
(function() {
  'use strict';

  // Initialize the Speed Insights queue
  function initQueue() {
    if (window.si) return;
    window.si = function() {
      window.siq = window.siq || [];
      window.siq.push(arguments);
    };
  }

  // Check if we're in a browser environment
  function isBrowser() {
    return typeof window !== 'undefined';
  }

  // Detect environment (production vs development)
  function detectEnvironment() {
    try {
      if (window.location.hostname === 'localhost' || 
          window.location.hostname === '127.0.0.1') {
        return 'development';
      }
    } catch (e) {
      // ignore errors
    }
    return 'production';
  }

  // Check if we're in development mode
  function isDevelopment() {
    return detectEnvironment() === 'development';
  }

  // Get the script source URL
  function getScriptSrc() {
    if (isDevelopment()) {
      return 'https://va.vercel-scripts.com/v1/speed-insights/script.debug.js';
    }
    return '/_vercel/speed-insights/script.js';
  }

  // Inject Speed Insights script into the page
  function injectSpeedInsights(props) {
    props = props || {};
    
    if (!isBrowser() || props.route === null) {
      return null;
    }

    initQueue();

    var src = props.scriptSrc || getScriptSrc();
    
    // Check if script is already loaded
    if (document.head.querySelector('script[src*="' + src + '"]')) {
      return null;
    }

    // Create and append script element
    var script = document.createElement('script');
    script.src = src;
    script.defer = true;
    
    // Add dataset attributes if provided
    if (props.route) {
      script.dataset.route = props.route;
    }
    if (props.debug) {
      script.dataset.debug = '1';
    }

    script.onerror = function() {
      console.log(
        '[Vercel Speed Insights] Failed to load script from ' + src + 
        '. Please check if any content blockers are enabled and try again.'
      );
    };

    document.head.appendChild(script);

    return {
      setRoute: function(route) {
        if (route) {
          script.dataset.route = route;
        }
      }
    };
  }

  // Export to global scope
  window.VercelSpeedInsights = {
    inject: injectSpeedInsights
  };

  // Auto-initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      injectSpeedInsights();
    });
  } else {
    // DOM is already ready
    injectSpeedInsights();
  }
})();
