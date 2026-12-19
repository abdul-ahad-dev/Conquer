/**
 * Conquer 360 — Reusable Exclusive Accordion
 * Supports multiple [data-accordion] instances per page + optional preview card/image sync
 */

(() => {
  'use strict';

  const accordions = document.querySelectorAll('[data-accordion]');
  if (accordions.length === 0) return;

  const previewStep = document.getElementById('process-preview-step');
  const previewTitle = document.getElementById('process-preview-title');
  const previewDesc = document.getElementById('process-preview-desc');
  const previewImg = document.getElementById('process-preview-img');

  const updatePreview = (item) => {
    if (previewStep && item.dataset.previewStep) {
      previewStep.textContent = item.dataset.previewStep;
    }
    if (previewTitle && item.dataset.previewTitle) {
      previewTitle.textContent = item.dataset.previewTitle;
    }
    if (previewDesc && item.dataset.previewDesc) {
      previewDesc.textContent = item.dataset.previewDesc;
    }
    if (previewImg && item.dataset.previewImg) {
      previewImg.style.opacity = '0.35';
      window.setTimeout(() => {
        previewImg.src = item.dataset.previewImg;
        previewImg.alt = item.dataset.previewTitle || 'Process stage preview';
        previewImg.style.opacity = '1';
      }, 120);
    }
  };

  accordions.forEach((accordion) => {
    const items = Array.from(accordion.querySelectorAll('[data-accordion-item]'));

    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isCurrentlyOpen = item.classList.contains('is-open');

        items.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.accordion-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isCurrentlyOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          updatePreview(item);
        }
      });
    });
  });
})();
