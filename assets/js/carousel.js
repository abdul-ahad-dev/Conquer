/**
 * Conquer 360 — Branding Page Carousels
 * 1. Strategy & Identity Horizontal Slider
 * 2. Our Process Circular Carousel with photography & dot pagination
 */

(() => {
  'use strict';

  // 1. Strategy & Identity Horizontal Slider
  const strategySlider = document.querySelector('[data-strategy-slider]');
  if (strategySlider) {
    const track = strategySlider.querySelector('[data-strategy-track]');
    const slides = track ? Array.from(track.children) : [];
    const prevBtn = document.querySelector('[data-strategy-prev]');
    const nextBtn = document.querySelector('[data-strategy-next]');
    let currentIndex = 0;

    const updateSlider = () => {
      if (!track || slides.length === 0) return;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex -= 1;
          updateSlider();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
          currentIndex += 1;
          updateSlider();
        }
      });
    }

    updateSlider();
  }

  // 2. Our Process Circular Carousel
  const processCarousel = document.querySelector('[data-process-carousel]');
  if (processCarousel) {
    const steps = [
      {
        num: '01',
        title: 'Brand Strategy Workshop',
        desc: 'Aligning leadership on culture, unique value proposition, target buyers, and measurable brand KPIs.',
        img: '/assets/images/process-01.jpg',
      },
      {
        num: '02',
        title: 'Research & Positioning',
        desc: 'Auditing competitors, interviewing customers, and locking in a differentiated messaging matrix.',
        img: '/assets/images/workshop-01.jpg',
      },
      {
        num: '03',
        title: 'Identity Concepts',
        desc: 'Exploring distinct visual territories, logo systems, typography pairings, and color direction.',
        img: '/assets/images/process-03.jpg',
      },
      {
        num: '04',
        title: 'System & Guidelines',
        desc: 'Codifying every logo rule, color token, and layout template into an actionable Brand Book.',
        img: '/assets/images/brand-guidelines-book.jpg',
      },
      {
        num: '05',
        title: 'Launch & Rollout',
        desc: 'Equipping your marketing, sales, and web teams with production assets for a cohesive market debut.',
        img: '/assets/images/process-05.jpg',
      },
    ];

    const numEl = processCarousel.querySelector('[data-process-step-num]');
    const titleEl = processCarousel.querySelector('[data-process-step-title]');
    const descEl = processCarousel.querySelector('[data-process-step-desc]');
    const imgEl = processCarousel.querySelector('[data-process-step-img]');
    const prevBtn = processCarousel.querySelector('[data-process-prev]');
    const nextBtn = processCarousel.querySelector('[data-process-next]');
    const dots = Array.from(document.querySelectorAll('[data-process-dot]'));

    let activeStep = 0;

    const renderStep = (index) => {
      activeStep = (index + steps.length) % steps.length;
      const step = steps[activeStep];

      if (numEl) numEl.textContent = step.num;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.desc;
      if (imgEl && step.img) {
        imgEl.src = step.img;
        imgEl.alt = step.title;
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === activeStep;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => renderStep(activeStep - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => renderStep(activeStep + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.processDot || 0);
        renderStep(idx);
      });
    });

    renderStep(0);
  }
})();
