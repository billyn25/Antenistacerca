(function () {
  'use strict';
  const photos = Array.from(document.querySelectorAll('.ac-works .ac-work-photo'));
  if (!photos.length || typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'ac-gallery-lightbox';
  dialog.setAttribute('aria-label', 'Galería de trabajos reales');
  dialog.innerHTML = '<div class="ac-gallery-bar"><span class="ac-gallery-count" aria-live="polite"></span><button class="ac-gallery-close" type="button" aria-label="Cerrar galería">×</button></div><div class="ac-gallery-stage"><button class="ac-gallery-arrow ac-gallery-prev" type="button" aria-label="Foto anterior">‹</button><img class="ac-gallery-image" alt=""><button class="ac-gallery-arrow ac-gallery-next" type="button" aria-label="Foto siguiente">›</button></div><p class="ac-gallery-caption" aria-live="polite"></p>';
  document.body.append(dialog);
  const img = dialog.querySelector('.ac-gallery-image');
  const caption = dialog.querySelector('.ac-gallery-caption');
  const count = dialog.querySelector('.ac-gallery-count');
  const close = dialog.querySelector('.ac-gallery-close');
  const prev = dialog.querySelector('.ac-gallery-prev');
  const next = dialog.querySelector('.ac-gallery-next');
  let active = 0, returnFocus = null, scrollStyle = '';
  function show(index) {
    active = (index + photos.length) % photos.length;
    const link = photos[active], source = link.querySelector('img');
    img.src = link.href;
    img.alt = source ? source.alt : '';
    caption.textContent = link.closest('article')?.querySelector('h3')?.textContent || img.alt;
    count.textContent = (active + 1) + ' / ' + photos.length;
    prev.hidden = next.hidden = photos.length < 2;
  }
  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    returnFocus = link;
    scrollStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    show(index);
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('ac-gallery-stage')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = scrollStyle;
    img.removeAttribute('src');
    returnFocus?.focus();
    returnFocus = null;
  });
}());
