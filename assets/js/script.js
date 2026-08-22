/* =========================================================
   Someone Special — script.js
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Page loader ---------- */
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hidden'), 400);
  });
  // fallback in case load event is delayed
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------- Image fallback (missing photo -> gradient placeholder) ---------- */
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => {
      const wrap = document.createElement('div');
      wrap.className = 'img-fallback';
      wrap.textContent = img.dataset.fallback || 'photo';
      img.replaceWith(wrap);
    }, { once: true });
  });

  /* ---------- Lazy loading ---------- */
  const lazyImgs = document.querySelectorAll('img.lazy');
  if ('IntersectionObserver' in window) {
    const lazyObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          img.classList.add('loaded');
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '150px' });
    lazyImgs.forEach(img => lazyObserver.observe(img));
  } else {
    lazyImgs.forEach(img => { if (img.dataset.src) img.src = img.dataset.src; img.classList.add('loaded'); });
  }

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgress() {
    const h = document.documentElement;
    const scrollTop = h.scrollTop || document.body.scrollTop;
    const scrollHeight = h.scrollHeight - h.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }

  /* ---------- Nav scrolled state + back to top ---------- */
  const nav = document.querySelector('.nav');
  const backToTop = document.getElementById('back-to-top');
  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 40);
    if (backToTop) backToTop.classList.toggle('show', y > 700);
    updateProgress();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop && backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  navToggle && navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu && mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Subtle parallax on hero frame ---------- */
  const heroMedia = document.querySelector('.hero-media');
  window.addEventListener('scroll', () => {
    if (!heroMedia) return;
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroMedia.style.transform = `translateY(${y * 0.12}px)`;
    }
  }, { passive: true });

  /* =========================================================
     Lightbox (Favorite Frames gallery)
  ========================================================= */
  const bentoItems = Array.from(document.querySelectorAll('.bento-item'));
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lightboxIndex = 0;

  function openLightbox(index) {
    lightboxIndex = index;
    const item = bentoItems[index];
    const img = item.querySelector('img');
    const caption = item.querySelector('.bento-caption')?.textContent || '';
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption;
    lightboxOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightboxOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  bentoItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox((lightboxIndex - 1 + bentoItems.length) % bentoItems.length));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox((lightboxIndex + 1) % bentoItems.length));
  lightboxOverlay?.addEventListener('click', (e) => { if (e.target === lightboxOverlay) closeLightbox(); });

  /* =========================================================
     Photobox modal (full gallery)
  ========================================================= */
  const photoboxOverlay = document.getElementById('photobox-overlay');
  const photoboxOpenBtn = document.getElementById('open-photobox');
  const photoboxCloseBtn = document.getElementById('photobox-close');
  photoboxOpenBtn?.addEventListener('click', () => {
    photoboxOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  photoboxCloseBtn?.addEventListener('click', () => {
    photoboxOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
  photoboxOverlay?.addEventListener('click', (e) => {
    if (e.target === photoboxOverlay) {
      photoboxOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
  // clicking a polaroid also opens lightbox-style view of that image
  document.querySelectorAll('.polaroid').forEach((p) => {
    p.addEventListener('click', () => {
      const img = p.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = p.querySelector('.fcap')?.textContent || '';
      lightboxOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  /* =========================================================
     A Small Message — word-by-word reveal on scroll
  ========================================================= */
  const letterText = document.getElementById('letter-text');
  if (letterText) {
    const raw = letterText.textContent.trim();
    const words = raw.split(/\s+/);
    letterText.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
    const wordSpans = letterText.querySelectorAll('.word');

    let revealed = false;
    const letterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !revealed) {
          revealed = true;
          wordSpans.forEach((span, i) => {
            setTimeout(() => span.classList.add('on'), i * 55);
          });
        }
      });
    }, { threshold: 0.4 });
    letterObserver.observe(letterText);
  }

  /* =========================================================
     Random Memory
  ========================================================= */
  const memoryPhotos = [
    { src: 'assets/images/foto-1.jpg', caption: 'One of those moments.' },
    { src: 'assets/images/foto-2.jpg', caption: 'Worth remembering.' },
    { src: 'assets/images/foto-3.jpg', caption: 'Simple, but special.' },
    { src: 'assets/images/foto-4.jpg', caption: 'A frame worth keeping.' },
    { src: 'assets/images/foto-5.jpg', caption: 'One of those moments.' },
    { src: 'assets/images/foto-6.jpg', caption: 'Worth remembering.' },
    { src: 'assets/images/photobox-1.jpg', caption: 'Simple, but special.' },
    { src: 'assets/images/photobox-2.jpg', caption: 'A frame worth keeping.' },
  ];
  const memoryBtn = document.getElementById('show-memory');
  const memoryOverlay = document.getElementById('memory-modal');
  const memoryImg = document.getElementById('memory-image');
  const memoryCaption = document.getElementById('memory-caption');
  const memoryClose = document.getElementById('memory-close');
  let lastMemoryIndex = -1;

  memoryBtn?.addEventListener('click', () => {
    let idx;
    do { idx = Math.floor(Math.random() * memoryPhotos.length); } while (idx === lastMemoryIndex && memoryPhotos.length > 1);
    lastMemoryIndex = idx;
    const pick = memoryPhotos[idx];
    memoryImg.src = pick.src;
    memoryCaption.textContent = pick.caption;
    memoryOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  memoryClose?.addEventListener('click', () => {
    memoryOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
  memoryOverlay?.addEventListener('click', (e) => {
    if (e.target === memoryOverlay) {
      memoryOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---------- Close any modal with Escape ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [lightboxOverlay, photoboxOverlay, memoryOverlay].forEach(m => {
        if (m && m.classList.contains('open')) {
          m.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }
    if (e.key === 'ArrowRight' && lightboxOverlay?.classList.contains('open')) {
      openLightbox((lightboxIndex + 1) % bentoItems.length);
    }
    if (e.key === 'ArrowLeft' && lightboxOverlay?.classList.contains('open')) {
      openLightbox((lightboxIndex - 1 + bentoItems.length) % bentoItems.length);
    }
  });

  /* =========================================================
     Music controller (no forced autoplay)
  ========================================================= */
  const audio = document.getElementById('bg-audio');
  const musicWidget = document.getElementById('music-widget');
  const musicToggle = document.getElementById('music-toggle');
  const musicProgressFill = document.getElementById('music-progress-fill');
  const playPrompt = document.getElementById('play-prompt');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');

  let userDismissedPrompt = false;

  function showPlayPrompt() {
    if (!audio || userDismissedPrompt) return;
    playPrompt?.classList.add('show');
    setTimeout(() => playPrompt?.classList.remove('show'), 6000);
  }
  setTimeout(showPlayPrompt, 1200);

  function setPlayingState(isPlaying) {
    musicWidget?.classList.toggle('playing', isPlaying);
    if (iconPlay && iconPause) {
      iconPlay.style.display = isPlaying ? 'none' : 'block';
      iconPause.style.display = isPlaying ? 'block' : 'none';
    }
  }

  function toggleMusic() {
    if (!audio) return;
    userDismissedPrompt = true;
    playPrompt?.classList.remove('show');
    if (audio.paused) {
      audio.play().then(() => setPlayingState(true)).catch(() => {
        // file likely missing/blocked — fail silently, no forced playback
        setPlayingState(false);
      });
    } else {
      audio.pause();
      setPlayingState(false);
    }
  }
  musicToggle?.addEventListener('click', toggleMusic);
  playPrompt?.addEventListener('click', toggleMusic);

  audio?.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    if (musicProgressFill) musicProgressFill.style.width = pct + '%';
  });
  audio?.addEventListener('ended', () => setPlayingState(false));
  audio?.addEventListener('error', () => {
    if (musicWidget) musicWidget.style.display = 'none';
    if (playPrompt) playPrompt.style.display = 'none';
  });

});
