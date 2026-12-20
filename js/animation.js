// <!-- Example Game Over Button -->
// <button onclick="triggerWindyLeaves()">Lose Game 🍂</button>

// <script>
document.addEventListener('DOMContentLoaded', () => {
  const FADE_MS = 800;       // 0.8s fade-in / fade-out
  const TOTAL_MS = 4000;     // Hard stop at 4.0 seconds

  const backdrop = document.createElement('div');
  Object.assign(backdrop.style, {
    position: 'fixed',
    inset: '0',
    background: 'radial-gradient(circle at center, rgba(20, 24, 31, 0.45) 0%, rgba(10, 12, 16, 0.82) 100%)',
    opacity: '0',
    pointerEvents: 'none',
    zIndex: '99998',
    transition: `opacity ${FADE_MS}ms ease-in-out`
  });

  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '99999',
    opacity: '0',
    transition: `opacity ${FADE_MS}ms ease-in-out`
  });

  document.body.append(backdrop, canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const leafColors = ['#8B4513', '#A0522D', '#9E472A', '#B86B35', '#6E473B', '#7A5C38'];

  let leaves = [];
  let animId = null;
  let isRunning = false;
  let windSpeed = -5.5;

  class Leaf {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      if (initial) {
        this.x = Math.random() * (width + 200);
        this.y = Math.random() * height;
      } else if (Math.random() > 0.35) {
        this.x = width + Math.random() * 80 + 20;
        this.y = Math.random() * height * 0.85;
      } else {
        this.x = Math.random() * width;
        this.y = -30;
      }

      this.size = Math.random() * 8 + 6;
      this.color = leafColors[Math.floor(Math.random() * leafColors.length)];
      this.vy = Math.random() * 1.4 + 0.8;
      this.vxOffset = Math.random() * 1.5;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.08;
      this.flipAngle = Math.random() * Math.PI * 2;
      this.flipSpeed = Math.random() * 0.07 + 0.03;
      this.swayAngle = Math.random() * Math.PI * 2;
      this.swaySpeed = Math.random() * 0.04 + 0.02;
      this.opacity = Math.random() * 0.35 + 0.6;
    }

    update() {
      this.swayAngle += this.swaySpeed;
      this.rotation += this.rotationSpeed;
      this.flipAngle += this.flipSpeed;
      this.x += windSpeed - this.vxOffset + Math.cos(this.swayAngle) * 1.2;
      this.y += this.vy + Math.sin(this.swayAngle) * 1.4;

      if (this.x < -50 || this.y > height + 50) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.scale(1, Math.max(0.2, Math.abs(Math.sin(this.flipAngle))));
      ctx.globalAlpha = this.opacity;

      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.moveTo(-this.size, 0);
      ctx.quadraticCurveTo(0, -this.size * 0.7, this.size, 0);
      ctx.quadraticCurveTo(0, this.size * 0.7, -this.size, 0);
      ctx.fill();

      ctx.strokeStyle = 'rgba(30, 15, 5, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.8, 0);
      ctx.lineTo(this.size * 0.8, 0);
      ctx.stroke();

      ctx.restore();
    }
  }

  function animate() {
    if (!isRunning) return;
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(200, 210, 220, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const sx = Math.random() * width;
      const sy = Math.random() * height;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + windSpeed * 22, sy + 12);
      ctx.stroke();
    }

    for (const leaf of leaves) {
      leaf.update();
      leaf.draw();
    }

    animId = requestAnimationFrame(animate);
  }

  window.triggerWindyLeaves = function() {
    if (isRunning) return;
    isRunning = true;

    leaves = Array.from({ length: 45 }, () => new Leaf());
    windSpeed = -5.5;
    backdrop.style.opacity = '1';
    canvas.style.opacity = '1';
    animate();

    // Ease wind down at 2.0s
    setTimeout(() => {
      windSpeed = -3.0;
    }, 2000);

    // Start fading out at 3.2s so the 0.8s fade finishes right at 4.0s
    setTimeout(() => {
      backdrop.style.opacity = '0';
      canvas.style.opacity = '0';
    }, TOTAL_MS - FADE_MS);

    // Completely stop and clear canvas at 4.0s
    setTimeout(() => {
      isRunning = false;
      cancelAnimationFrame(animId);
      ctx.clearRect(0, 0, width, height);
      freezeNextBtn = false;
      createQuizGameView();
    }, TOTAL_MS);
  };
});
// </script>

// <!-- Example Victory Button -->
// <button onclick="triggerVictoryConfetti()">Win Game 🏆</button>

// <script>
document.addEventListener('DOMContentLoaded', () => {
  const TOTAL_MS = 4000; // Hard stop at 4.0 seconds
  const FADE_MS = 600;   // Smooth fade-out at the end

  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '99999',
    opacity: '1',
    transition: `opacity ${FADE_MS}ms ease-out`
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Vibrant celebratory colors + metallic gold accents
  const colors = [
    '#FFD700', // Gold
    '#FF477E', // Vibrant pink
    '#00BBF9', // Electric cyan
    '#00F5D4', // Mint teal
    '#FEE440', // Bright yellow
    '#9B5DE5'  // Royal purple
  ];

  let pieces = [];
  let animId = null;
  let stopTimeout = null;
  let fadeTimeout = null;

  class ConfettiPiece {
    constructor(originX, originY, angleMin, angleMax) {
      this.x = originX;
      this.y = originY;

      const angle = angleMin + Math.random() * (angleMax - angleMin);
      const velocity = Math.random() * 14 + 10;
      this.vx = Math.cos(angle) * velocity;
      this.vy = Math.sin(angle) * velocity;

      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.shape = Math.random() > 0.35 ? 'ribbon' : 'square';
      this.w = this.shape === 'ribbon' ? Math.random() * 6 + 6 : Math.random() * 6 + 5;
      this.h = this.shape === 'ribbon' ? Math.random() * 3 + 3 : this.w;

      // 3D tumble and flutter physics
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.18;
      this.flip = Math.random() * Math.PI * 2;
      this.flipSpeed = Math.random() * 0.15 + 0.06;
      this.swayPhase = Math.random() * Math.PI * 2;
      this.swaySpeed = Math.random() * 0.08 + 0.03;
    }

    update() {
      this.swayPhase += this.swaySpeed;
      this.rotation += this.rotationSpeed;
      this.flip += this.flipSpeed;

      // Air drag slows upward launch into a gentle float
      this.vx *= 0.96;
      this.vy *= 0.96;
      this.vy += 0.28; // Gravity

      this.x += this.vx + Math.sin(this.swayPhase) * 1.1;
      this.y += this.vy;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      // Scale Y simulates paper twisting in mid-air
      ctx.scale(1, Math.cos(this.flip));
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
      ctx.restore();
    }
  }

  function fireCannon(x, y, angleMin, angleMax, count = 75) {
    for (let i = 0; i < count; i++) {
      pieces.push(new ConfettiPiece(x, y, angleMin, angleMax));
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.update();
      p.draw();
      if (p.y > height + 30) {
        pieces.splice(i, 1);
      }
    }

    if (pieces.length > 0) {
      animId = requestAnimationFrame(animate);
    } else {
      animId = null;
    }
  }

  window.triggerVictoryConfetti = function() {
    // Clear any active timers so rapid clicks restart cleanly
    clearTimeout(fadeTimeout);
    clearTimeout(stopTimeout);
    cancelAnimationFrame(animId);

    pieces = [];
    canvas.style.opacity = '1';

    // 1. Immediate dual corner cannon blast upward toward center
    fireCannon(0, height/3, -Math.PI * 0.42, -Math.PI * 0.18, 80);
    fireCannon(width, height/3, -Math.PI * 0.82, -Math.PI * 0.58, 80);

    // 2. Second celebratory pop at 0.35s
    setTimeout(() => {
      fireCannon(width * 0.3, height/2+50, -Math.PI * 0.55, -Math.PI * 0.35, 50);
      fireCannon(width * 0.7, height/2+50, -Math.PI * 0.65, -Math.PI * 0.45, 50);
    }, 350);

    animate();

    // Begin fade-out at 3.4s
    fadeTimeout = setTimeout(() => {
      canvas.style.opacity = '0';
    }, TOTAL_MS - FADE_MS);

    // Hard stop and cleanup at 4.0s
    stopTimeout = setTimeout(() => {
      cancelAnimationFrame(animId);
      animId = null;
      pieces = [];
      ctx.clearRect(0, 0, width, height);
    }, TOTAL_MS);
  };
});
// </script>


// <!-- Example Button -->
// <button onclick="triggerGoldFireworks(event)">Celebrate ✨</button>

// <script>
document.addEventListener('DOMContentLoaded', () => {
  // 1. Create and style the full-screen canvas overlay automatically
  const canvas = document.createElement('canvas');
  canvas.id = 'gold-fireworks-canvas';
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '99999'
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Warm champagne, amber, and pure gold palette
  const goldPalette = [
    '#FFF8DC', // Cornsilk white-gold highlight
    '#FFE87C', // Bright champagne gold
    '#FFD700', // Pure gold
    '#FFC125', // Deep goldenrod
    '#DAA520', // Warm metallic gold
    '#FFAE42'  // Amber spark
  ];

  let particles = [];
  let animId = null;

  class GoldSpark {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.prevX = x;
      this.prevY = y;

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;

      this.color = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.012;
      this.size = Math.random() * 2.2 + 0.8;
      this.twinkleSpeed = Math.random() * 0.35 + 0.15;
      this.twinklePhase = Math.random() * Math.PI * 2;
    }

    update() {
      this.prevX = this.x;
      this.prevY = this.y;

      this.vx *= 0.95; // Air drag
      this.vy *= 0.95;
      this.vy += 0.11; // Gentle gravity
      this.x += this.vx;
      this.y += this.vy;

      this.alpha -= this.decay;
      this.twinklePhase += this.twinkleSpeed;
    }

    draw() {
      // High-frequency shimmer makes sparks glitter like gold dust
      const shimmer = 0.55 + 0.45 * Math.sin(this.twinklePhase);
      const currentAlpha = Math.max(0, this.alpha * shimmer);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter'; // Additive glow when sparks overlap
      ctx.globalAlpha = currentAlpha;

      // Short glowing motion trail
      ctx.strokeStyle = this.color;
      ctx.lineWidth = this.size;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(this.prevX, this.prevY);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();

      // Bright core pinpoint
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function createGoldBurst(x, y, count = 85) {
    for (let i = 0; i < count; i++) {
      particles.push(new GoldSpark(x, y));
    }
    if (!animId) animate();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.alpha <= 0) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(animate);
    } else {
      animId = null; // Stop loop cleanly when all sparks fade out
    }
  }

  // Global trigger function
  window.triggerGoldFireworks = function(event) {
    // 1. Burst right at the clicked button (or screen center if called without event)
    if (event && event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      createGoldBurst(rect.left + rect.width, rect.top, 70);
    } else {
      createGoldBurst(width * 0.5, height/2, 70);
    }

    // 2. Staggered aerial golden bursts
    setTimeout(() => createGoldBurst(width * 0.18, height/2 * 0.13, 90), 220);
    setTimeout(() => createGoldBurst(width * 0.28, height/2 * 0.30, 90), 220);
    setTimeout(() => createGoldBurst(width * 0.72, height/2 * 0.28, 90), 420);
    setTimeout(() => createGoldBurst(width * 0.50, height/2 * 0.22, 110), 250);
    setTimeout(() => createGoldBurst(width * 0.80, height/2 * 0.12, 110), 250);
  };
});
// </script>

