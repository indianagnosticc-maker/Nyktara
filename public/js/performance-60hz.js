/* Detect a 60Hz-class display; higher-refresh devices are left unchanged. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root || !window.requestAnimationFrame) return;

  var samples = [];
  var last = 0;
  function sample(now) {
    if (last) samples.push(now - last);
    last = now;
    if (samples.length < 30) {
      requestAnimationFrame(sample);
      return;
    }

    var sorted = samples.slice().sort(function (a, b) { return a - b; });
    var median = sorted[Math.floor(sorted.length / 2)];
    if (median >= 14.5) {
      root.setAttribute('data-p-60hz', '1');

      /* Keep the same Web Animation keyframes, but cap long animation timings. */
      if (window.Element && Element.prototype.animate) {
        var nativeAnimate = Element.prototype.animate;
        Element.prototype.animate = function (keyframes, options) {
          if (typeof options === 'number') {
            options = Math.min(options, 180);
          } else if (options && typeof options === 'object' &&
                     typeof options.duration === 'number' && options.duration > 180) {
            options = Object.assign({}, options, { duration: 180 });
          }
          return nativeAnimate.call(this, keyframes, options);
        };
      }
    }
  }
  requestAnimationFrame(sample);
})();
