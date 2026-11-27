/* ─────────────────────────────────────────────────────────────────────────────
   Full-screen viewer for the boards and photos on the project pages (styles: lightbox.css).
   - Opens on click, or Enter / Space on a focused image.
   - Tall boards open fitted to the screen's width and scroll down; everything else fits the
     screen. Click / tap the image (or +) to zoom in on that spot; drag to look around.
   - Arrow buttons or ← / → step through every board and photo on the page; Esc, × or a
     click on the dark backdrop closes it.
   - It opens instantly with the copy already on the page, then swaps in the full-size file.
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  const photos = [...document.querySelectorAll('img.project-img, .photo-set img')];
  if (!photos.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image viewer');
  box.inert = true;
  box.innerHTML =
    '<div class="lb-stage"><img class="lb-img" alt=""></div>' +
    '<div class="lb-bar"><p class="lb-caption"></p><span class="lb-count"></span></div>' +
    '<button class="lb-btn lb-close" type="button" aria-label="Close">' +
      '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>' +
    '<button class="lb-btn lb-zoom" type="button" aria-label="Zoom in">' +
      '<svg class="lb-plus" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 4v10M4 9h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
      '<svg class="lb-minus" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 9h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous image">' +
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12.5 4L6.5 10l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next image">' +
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 4l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
  document.body.appendChild(box);

  const stage = box.querySelector('.lb-stage');
  const big   = box.querySelector('.lb-img');
  const cap   = box.querySelector('.lb-caption');
  const count = box.querySelector('.lb-count');
  const zoomBtn = box.querySelector('.lb-zoom');
  if (photos.length < 2) { box.querySelector('.lb-prev').hidden = true; box.querySelector('.lb-next').hidden = true; }

  let at = 0, zoomed = false, opener = null, natW = 1, natH = 1;

  // The biggest file the page offers for an image: data-full, else the widest srcset entry, else src
  function fullSrc(img) {
    if (img.dataset.full) return img.dataset.full;
    const set = (img.getAttribute('srcset') || '').split(',').map(s => s.trim().split(/\s+/))
      .filter(p => p[0]).map(p => ({ url: p[0], w: parseInt(p[1], 10) || 0 }))
      .sort((a, b) => b.w - a.w);
    return set.length ? set[0].url : img.getAttribute('src');
  }

  // Fitted width: tall boards fill the width and scroll; everything else fits inside the screen
  function fitWidth() {
    const cs = getComputedStyle(stage);
    const sw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const sh = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const tall = natH / natW > (sh / sw) * 1.4;
    return tall ? Math.min(sw, 1500) : Math.min(sw, sh * natW / natH);
  }

  function zoomWidth(fit) { return Math.max(fit * 2, Math.min(natW, fit * 3)); }

  // Zoom in or out, keeping the point under (clientX, clientY) where it is
  function setZoom(on, clientX, clientY) {
    const r0 = big.getBoundingClientRect();
    const fx = clientX == null ? 0.5 : (clientX - r0.left) / r0.width;
    const fy = clientY == null ? 0.5 : (clientY - r0.top) / r0.height;
    const sr = stage.getBoundingClientRect();
    const px = clientX == null ? sr.left + sr.width / 2 : clientX;
    const py = clientY == null ? sr.top + sr.height / 2 : clientY;
    zoomed = on;
    box.classList.toggle('is-zoomed', on);
    zoomBtn.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
    const fit = fitWidth();
    big.style.width = (on ? zoomWidth(fit) : fit) + 'px';
    const r1 = big.getBoundingClientRect();
    stage.scrollLeft += (r1.left + fx * r1.width) - px;
    stage.scrollTop  += (r1.top + fy * r1.height) - py;
  }

  function show(i) {
    at = (i + photos.length) % photos.length;
    const img = photos[at];
    natW = parseInt(img.getAttribute('width'), 10) || img.naturalWidth || 1600;
    natH = parseInt(img.getAttribute('height'), 10) || img.naturalHeight || 900;
    zoomed = false;
    box.classList.remove('is-zoomed');
    zoomBtn.setAttribute('aria-label', 'Zoom in');
    // what the page already shows appears at once; the full-size file replaces it when it's in
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    big.style.width = fitWidth() + 'px';
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
    const full = fullSrc(img);
    if (full && !big.src.endsWith(full)) {
      const pre = new Image();
      pre.onload = () => { if (photos[at] === img) big.src = full; };
      pre.src = full;
    }
    const fc = img.closest('figure') && img.closest('figure').querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : img.alt;
    count.textContent = photos.length > 1 ? (at + 1) + ' / ' + photos.length : '';
  }

  function open(i) {
    opener = document.activeElement;
    box.inert = false;
    box.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden'; // the page stays put underneath
    show(i);
    box.querySelector('.lb-close').focus({ preventScroll: true });
  }

  function close() {
    box.classList.remove('is-open');
    box.inert = true;
    document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  photos.forEach((img, i) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'View full screen' + (img.alt ? ': ' + img.alt : ''));
    img.addEventListener('click', () => open(i));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  // Click / tap toggles zoom; with a mouse, dragging a zoomed image pans it (and isn't a click)
  let drag = null;
  big.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, sl: stage.scrollLeft, st: stage.scrollTop, moved: false, mouse: e.pointerType === 'mouse' };
    if (zoomed && drag.mouse) { big.setPointerCapture(e.pointerId); box.classList.add('is-panning'); }
  });
  big.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
    if (zoomed && drag.mouse) { stage.scrollLeft = drag.sl - dx; stage.scrollTop = drag.st - dy; }
  });
  big.addEventListener('pointerup', (e) => {
    box.classList.remove('is-panning');
    const d = drag; drag = null;
    if (d && !d.moved) setZoom(!zoomed, e.clientX, e.clientY);
  });
  big.addEventListener('pointercancel', () => { drag = null; box.classList.remove('is-panning'); });

  zoomBtn.addEventListener('click', () => setZoom(!zoomed));
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(at + 1));
  stage.addEventListener('click', (e) => { if (e.target === stage) close(); }); // the dark area around the image

  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft')  show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === '+' || e.key === '=') setZoom(true);
    else if (e.key === '-') setZoom(false);
  });

  window.addEventListener('resize', () => {
    if (box.classList.contains('is-open')) big.style.width = (zoomed ? zoomWidth(fitWidth()) : fitWidth()) + 'px';
  });
})();
