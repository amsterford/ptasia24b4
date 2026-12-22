const lightbox = document.getElementById('lightbox');
const image = document.getElementById('lightbox-image');
const caption = document.getElementById('lightbox-caption');
const original = document.getElementById('original');
document.getElementById('print').addEventListener('click', () => window.print());
document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', event => {
    if (typeof lightbox.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption;
    original.href = link.href;
    lightbox.showModal();
  });
});
document.getElementById('close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

// The bathroom elevations are kept as a gallery when JavaScript is unavailable.
const bathroomLayouts = document.getElementById('bathroom-tiles');
if (bathroomLayouts) {
  const carousel = bathroomLayouts.querySelector('.wall-layouts');
  const slides = Array.from(carousel.querySelectorAll('.figure'));
  const navigation = bathroomLayouts.querySelector('.carousel-navigation');
  const previous = navigation.querySelector('.carousel-prev');
  const next = navigation.querySelector('.carousel-next');
  const counter = navigation.querySelector('.carousel-counter');
  let current = 0;
  let touchStart = null;

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
    });
    counter.textContent = (current + 1) + ' из ' + slides.length;
    previous.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === slides.length - 1));
  }

  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  navigation.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  carousel.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });

  carousel.addEventListener('touchend', event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const horizontal = touch.clientX - touchStart.clientX;
    const vertical = touch.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
      // Prevent the final tap of a swipe from opening the enlarged image.
      event.preventDefault();
      showSlide(current + (horizontal < 0 ? 1 : -1));
    }
  }, { passive: false });

  carousel.addEventListener('touchcancel', () => { touchStart = null; });
  bathroomLayouts.classList.add('carousel-ready');
  showSlide(0);
  navigation.hidden = false;
}
