// Firebase Initialization Module
// This file loads Firebase and makes it available globally

(function() {
  const script = document.createElement('script');
  script.type = 'module';
  script.src = 'firebase-config.js?v=3';
  script.async = true;
  script.defer = true;
  script.onload = () => console.log('✅ Firebase config loaded');
  script.onerror = () => console.error('❌ Failed to load Firebase config');
  document.head.appendChild(script);
})();
