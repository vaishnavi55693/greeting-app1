(function () {
  'use strict';

  const ANIMATION_DURATION_MS = 2800;
  const CONFETTI_COUNT = 80;
  const PARTY_POPPER_COUNT = 45;
  const GLOW_BURST_RINGS = 4;

  const layer = document.getElementById('animation-layer');
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');

  let activeAnimationId = 0;
  let cleanupTimeouts = [];

  function clearAllAnimations() {
    activeAnimationId += 1;
    layer.innerHTML = '';
    cleanupTimeouts.forEach(function (t) { clearTimeout(t); });
    cleanupTimeouts = [];
  }

  function scheduleCleanup(id, delayMs) {
    cleanupTimeouts.push(
      setTimeout(function () {
        if (id === activeAnimationId) {
          var container = layer.querySelector('[data-anim-id="' + id + '"]');
          if (container) container.remove();
        }
      }, delayMs)
    );
  }

  function runConfetti(id) {
    var container = document.createElement('div');
    container.className = 'anim-container';
    container.setAttribute('data-anim-id', id);
    container.setAttribute('data-testid', 'animation-container');
    layer.appendChild(container);

    var colors = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff'];
    for (var i = 0; i < CONFETTI_COUNT; i++) {
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.width = (6 + Math.random() * 10) + 'px';
      p.style.height = (4 + Math.random() * 8) + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = Math.random() * 100 + '%';
      p.style.top = '-20px';
      p.style.borderRadius = Math.random() > 0.5 ? '2px' : '50%';
      p.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      container.appendChild(p);

      (function (el) {
        var delay = Math.random() * 400;
        var duration = 2200 + Math.random() * 600;
        var xDrift = (Math.random() - 0.5) * 120;
        setTimeout(function () {
          el.style.transition = 'transform ' + duration + 'ms ease-out, top ' + duration + 'ms ease-in, opacity ' + (duration * 0.4) + 'ms ease-out ' + (duration * 0.6) + 'ms';
          el.style.transform = 'rotate(' + (720 + Math.random() * 360) + 'deg) translateX(' + xDrift + 'px)';
          el.style.top = '110%';
          el.style.opacity = '0';
        }, delay);
      })(p);
    }
    scheduleCleanup(id, ANIMATION_DURATION_MS);
  }

  function runPartyPopper(id) {
    var container = document.createElement('div');
    container.className = 'anim-container';
    container.setAttribute('data-anim-id', id);
    container.setAttribute('data-testid', 'animation-container');
    layer.appendChild(container);

    var centerX = window.innerWidth / 2;
    var centerY = window.innerHeight / 2;
    var colors = ['#ff6b9d', '#ffd93d', '#7c5cff', '#6bcb77', '#ff9f43'];

    for (var i = 0; i < PARTY_POPPER_COUNT; i++) {
      var angle = (i / PARTY_POPPER_COUNT) * Math.PI * 2 + Math.random() * 0.5;
      var velocity = 8 + Math.random() * 12;
      var size = 6 + Math.random() * 10;
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = (centerX - size / 2) + 'px';
      p.style.top = (centerY - size / 2) + 'px';
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(p);

      (function (el, a, v) {
        var endX = centerX + Math.cos(a) * v * 80 - size / 2;
        var endY = centerY + Math.sin(a) * v * 80 - size / 2;
        el.style.transition = 'left 1.8s ease-out, top 1.8s ease-out, opacity 0.6s ease-out 1.2s';
        el.style.left = endX + 'px';
        el.style.top = endY + 'px';
        el.style.opacity = '0';
      })(p, angle, velocity);
    }
    scheduleCleanup(id, ANIMATION_DURATION_MS);
  }

  function runGlowingBurst(id) {
    var container = document.createElement('div');
    container.className = 'anim-container';
    container.setAttribute('data-anim-id', id);
    container.setAttribute('data-testid', 'animation-container');
    layer.appendChild(container);

    for (var i = 0; i < GLOW_BURST_RINGS; i++) {
      var ring = document.createElement('div');
      ring.className = 'glow-burst';
      ring.style.width = '20px';
      ring.style.height = '20px';
      ring.style.background = 'radial-gradient(circle, rgba(124,92,255,0.6) 0%, rgba(155,130,255,0.2) 40%, transparent 70%)';
      ring.style.opacity = '0.8';
      var delay = i * 120;
      ring.style.animation = 'none';
      container.appendChild(ring);

      (function (el, d) {
        setTimeout(function () {
          el.style.width = '120vmax';
          el.style.height = '120vmax';
          el.style.marginLeft = '-60vmax';
          el.style.marginTop = '-60vmax';
          el.style.transition = 'width 1.2s ease-out, height 1.2s ease-out, opacity 1s ease-out 0.2s';
          setTimeout(function () {
            el.style.opacity = '0';
          }, 50);
        }, d);
      })(ring, delay);
    }
    scheduleCleanup(id, ANIMATION_DURATION_MS);
  }

  var animations = [runConfetti, runPartyPopper, runGlowingBurst];

  function runRandomAnimation() {
    clearAllAnimations();
    var currentId = activeAnimationId;
    var index = Math.floor(Math.random() * animations.length);
    animations[index](currentId);
  }

  var lastGreetTime = 0;
  function handleGreet() {
    var now = Date.now();
    if (now - lastGreetTime < 200) return;
    lastGreetTime = now;

    var name = (nameInput.value || '').trim();
    greetingOutput.textContent = name ? 'Hello ' + name : '';
    if (name) runRandomAnimation();
  }

  var form = document.getElementById('greet-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleGreet();
    });
  }
})();
