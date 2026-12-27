// Shared site script
(function () {
  // Background video: only load on larger screens, and not for reduced-motion or data-saver users.
  var v = document.querySelector('.hero video[data-src]');
  if (v) {
    var c = navigator.connection || {};
    if (window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !c.saveData) {
      var s = document.createElement('source');
      s.src = v.getAttribute('data-src');
      s.type = 'video/mp4';
      v.appendChild(s);
      v.load();
    }
  }
  // Footer year
  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
