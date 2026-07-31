/* ============================================
   THE STORY — Interactive Love Book
   ============================================ */

(function () {
  'use strict';

  // ---------- DOM References ----------
  const loadingScreen = document.getElementById('loading-screen');
  const hero = document.getElementById('hero');
  const beginBtn = document.getElementById('begin-btn');
  const bookSection = document.getElementById('book-section');
  const reasonsSection = document.getElementById('reasons-section');
  const endingSection = document.getElementById('ending-section');
  const chapterNumber = document.getElementById('chapter-number');
  const chapterTitle = document.getElementById('chapter-title');
  const chapterText = document.getElementById('chapter-text');
  const progressBar = document.getElementById('progress-bar');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const reasonsGrid = document.getElementById('reasons-grid');
  const mouseGlow = document.getElementById('mouse-glow');
  const floatingHearts = document.getElementById('floating-hearts');
  const endingHearts = document.getElementById('ending-hearts');
  const starsCanvas = document.getElementById('stars-canvas');
  const confettiCanvas = document.getElementById('confetti-canvas');

  // ---------- State ----------
  let currentChapter = 0;
  const totalChapters = storyChapters.length;
  let isTyping = false;
  let typeTimeout = null;
  let hasStarted = false;
  let confettiActive = false;

  // ---------- Reasons Data ----------
  const reasons = [
    "The way you smile when we look at eachother.",
    "How accepted i feel whenever i m with you",
    "Your heart which forgave me even after itni mistakes",
    "How even your small ily bfore going to school can change my day",
    "How you never left me even when things became really hard",
    "Your cute sa chidchidapan which really makes my day special ",
    "The way you make even my small typess of efforts feel magical",
    "The way you always believed in me whenever i doubted myself",
    "Well there are infinite reasons why i love you but these are my fav",
    "At last simply you being in my life"
  ];

  // ---------- Loading Screen ----------
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 900);
    }, 1800);
  });

  // ---------- Local Storage ----------
  function saveProgress() {
    localStorage.setItem('theStoryProgress', currentChapter.toString());
  }

  function loadProgress() {
    const saved = localStorage.getItem('theStoryProgress');
    if (saved !== null) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed >= 0 && parsed < totalChapters) {
        return parsed;
      }
    }
    return 0;
  }

  // ---------- Typewriter Effect ----------
  function typeWriter(text, element, speed = 28) {
    return new Promise((resolve) => {
      isTyping = true;
      element.textContent = '';
      element.classList.add('typing');
      let i = 0;

      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          typeTimeout = setTimeout(type, speed);
        } else {
          element.classList.remove('typing');
          isTyping = false;
          resolve();
        }
      }
      type();
    });
  }

  function stopTyping() {
    if (typeTimeout) {
      clearTimeout(typeTimeout);
      typeTimeout = null;
    }
    isTyping = false;
    chapterText.classList.remove('typing');
  }

  // ---------- Chapter Navigation ----------
  async function showChapter(index, animate = true) {
    if (index < 0 || index >= totalChapters) return;

    stopTyping();
    currentChapter = index;
    saveProgress();

    const chapter = storyChapters[index];
    chapterNumber.textContent = `Chapter ${index + 1} / ${totalChapters}`;
    progressBar.style.width = `${((index + 1) / totalChapters) * 100}%`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = false;

    if (index === totalChapters - 1) {
      nextBtn.innerHTML = '<span>Continue</span><span class="nav-arrow">→</span>';
    } else {
      nextBtn.innerHTML = '<span>Next</span><span class="nav-arrow">→</span>';
    }

    if (animate) {
      chapterTitle.style.opacity = '0';
      chapterText.style.opacity = '0';
      await delay(280);
    }

    chapterTitle.textContent = chapter.title;
    chapterTitle.style.opacity = '1';
    chapterText.style.opacity = '1';

    await typeWriter(chapter.text, chapterText);
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // ---------- Begin Story ----------
  beginBtn.addEventListener('click', async () => {
    if (hasStarted) return;
    hasStarted = true;

    hero.classList.add('hidden');
    await delay(700);

    bookSection.classList.remove('hidden');
    bookSection.classList.add('fade-in');

    currentChapter = loadProgress();
    await showChapter(currentChapter, false);
  });

  // ---------- Prev / Next ----------
  prevBtn.addEventListener('click', () => {
    if (isTyping || currentChapter <= 0) return;
    showChapter(currentChapter - 1);
  });

  nextBtn.addEventListener('click', async () => {
    if (isTyping) return;

    if (currentChapter < totalChapters - 1) {
      showChapter(currentChapter + 1);
    } else {
      // Finished all chapters → show reasons then ending
      bookSection.classList.add('hidden');
      await delay(400);
      showReasons();
    }
  });

  // ---------- Keyboard Navigation ----------
  document.addEventListener('keydown', (e) => {
    if (!hasStarted || bookSection.classList.contains('hidden')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextBtn.click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      prevBtn.click();
    }
  });

  // ---------- Reasons Section ----------
  function showReasons() {
    reasonsSection.classList.remove('hidden');
    reasonsSection.classList.add('fade-in');

    reasons.forEach((text, i) => {
      const card = document.createElement('div');
      card.className = 'reason-card';
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.innerHTML = `
        <div class="reason-number">${String(i + 1).padStart(2, '0')}</div>
        <p class="reason-text">${text}</p>
      `;
      reasonsGrid.appendChild(card);

      setTimeout(() => {
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 120 * i);
    });

    // After cards appear, show a continue prompt via scroll or auto after delay
    setTimeout(() => {
      const continueHint = document.createElement('div');
      continueHint.style.cssText = `
        text-align: center;
        margin-top: 3.5rem;
        opacity: 0;
        transition: opacity 0.8s ease;
      `;
      continueHint.innerHTML = `
        <button id="to-ending-btn" class="premium-btn">
          <span class="btn-text">Read the Final Page</span>
          <span class="btn-shine"></span>
        </button>
      `;
      reasonsSection.appendChild(continueHint);
      setTimeout(() => { continueHint.style.opacity = '1'; }, 50);

      document.getElementById('to-ending-btn').addEventListener('click', () => {
        reasonsSection.classList.add('hidden');
        showEnding();
      });
    }, 120 * reasons.length + 600);
  }

  // ---------- Ending Section ----------
  function showEnding() {
    endingSection.classList.remove('hidden');
    endingSection.classList.add('fade-in');
    spawnEndingHearts();
    startConfetti();
  }

  function spawnEndingHearts() {
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement('span');
      heart.className = 'ending-heart';
      heart.textContent = '❤️';
      heart.style.left = `${10 + Math.random() * 80}%`;
      heart.style.top = `${20 + Math.random() * 60}%`;
      heart.style.animationDelay = `${Math.random() * 3}s`;
      heart.style.animationDuration = `${3.5 + Math.random() * 2}s`;
      endingHearts.appendChild(heart);
    }
  }

  // ---------- Confetti ----------
  function startConfetti() {
    if (confettiActive) return;
    confettiActive = true;

    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#d4af37', '#e8a0bf', '#f0d78c', '#f5c6d6', '#ffffff', '#c9a227'];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height - confettiCanvas.height,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 1.5 + Math.random() * 3,
        swing: Math.random() * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.15
      });
    }

    let frame = 0;
    function animateConfetti() {
      if (frame > 400) {
        confettiActive = false;
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        return;
      }
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      particles.forEach((p) => {
        p.y += p.speed;
        p.x += Math.sin(p.angle) * p.swing;
        p.angle += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - frame / 400);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();

        if (p.y > confettiCanvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * confettiCanvas.width;
        }
      });
      frame++;
      requestAnimationFrame(animateConfetti);
    }
    animateConfetti();
  }

  // ---------- Mouse Glow ----------
  document.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = e.clientX + 'px';
    mouseGlow.style.top = e.clientY + 'px';
  });

  // ---------- Floating Hearts ----------
  function createFloatingHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.5 ? '❤️' : '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-20px';
    heart.style.fontSize = 10 + Math.random() * 14 + 'px';
    heart.style.animationDuration = 8 + Math.random() * 8 + 's';
    floatingHearts.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 16000);
  }

  setInterval(createFloatingHeart, 1800);

  // ---------- Stars Background ----------
  function initStars() {
    const ctx = starsCanvas.getContext('2d');
    let width, height, stars;

    function resize() {
      width = starsCanvas.width = window.innerWidth;
      height = starsCanvas.height = window.innerHeight;
      createStars();
    }

    function createStars() {
      const count = Math.floor((width * height) / 9000);
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.3,
          alpha: Math.random() * 0.6 + 0.2,
          twinkle: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.015
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        s.twinkle += s.speed;
        const a = s.alpha + Math.sin(s.twinkle) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${Math.max(0.1, a)})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  initStars();

  // ---------- Resize confetti canvas ----------
  window.addEventListener('resize', () => {
    if (confettiCanvas) {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
  });
})();