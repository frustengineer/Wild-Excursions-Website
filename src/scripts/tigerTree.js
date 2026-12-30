/**
 * Loads a family-tree SVG into a box that works like a map: wheel, pinch, buttons ([data-zoom])
 * or + and - to zoom around the pointer, and drag, swipe, scrollbars or arrow keys to move.
 * Given `hits` (tiger paths), it outlines the first one, or all the others when that tiger is
 * only named as a mate and has no box of its own, and scrolls there.
 */
export function treeViewer(view, note) {
  let svg, width, height, wanted;
  const MAX = 2.5;
  let scale = 1;
  const wholeTree = () => Math.min(1, (view.clientWidth - 4) / width, (view.clientHeight - 4) / height);
  const size = (value) => {
    scale = Math.min(MAX, Math.max(wholeTree(), value));
    svg.setAttribute('width', width * scale);
    svg.setAttribute('height', height * scale);
  };
  // Keeps the point under (x, y) still. Without a point, the middle of the box stays put.
  const zoomTo = (value, x, y) => {
    const box = view.getBoundingClientRect();
    const px = x ?? box.left + box.width / 2, py = y ?? box.top + box.height / 2;
    const before = svg.getBoundingClientRect();
    const fx = (px - before.left) / before.width, fy = (py - before.top) / before.height;
    size(value);
    const after = svg.getBoundingClientRect();
    view.scrollLeft += after.left + fx * after.width - px;
    view.scrollTop += after.top + fy * after.height - py;
  };
  const show = async (slug, hits = [], name = '') => {
    wanted = slug;
    const url = `/tigers-of-india/trees/${slug}.svg`;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(response.status);
      const text = await response.text();
      if (wanted !== slug) return;
      svg = document.importNode(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement, true);
      svg.querySelector('style')?.remove();
      ({ width, height } = svg.viewBox.baseVal);
      const box = (path) => svg.querySelector(`a[href="${path}"]`);
      const self = hits.length ? box(hits[0]) : null;
      const marked = self ? [self] : hits.slice(1).map(box).filter(Boolean);
      for (const link of marked) link.classList.add('hit');
      self?.setAttribute('aria-current', 'page');
      view.style.height = '';
      view.replaceChildren(svg);
      // Start on the marked tiger, or on the founder at the middle of the left edge.
      const start = view.clientWidth < 600 ? 0.75 : 1;
      size(start);
      // Boxes that grow with their tree keep that height, or zooming would move the page.
      if (view.dataset.treeSlug) view.style.height = `${view.offsetHeight}px`;
      const rect = (marked[0] ?? svg.querySelector('a')).querySelector('rect');
      const at = (key) => Number(rect.getAttribute(key)) * scale;
      view.scrollTo(marked.length ? Math.max(0, at('x') + at('width') / 2 - view.clientWidth / 2) : 0, Math.max(0, at('y') + at('height') / 2 - view.clientHeight / 2));
      const marks = self ? `${name} has the thick outline. ` : marked.length ? `${name} is named here as a mate, and the thick outlines are the cubs. ` : '';
      note.textContent = `${svg.getAttribute('aria-label')}. ${marks}Scroll or pinch to zoom, and drag to move. `;
      note.insertAdjacentHTML('beforeend', `<a href="${url}">Open as an image</a>`);
    } catch {
      if (wanted !== slug) return;
      svg = undefined;
      view.innerHTML = `<p>This tree could not be loaded. <a href="${url}">Open it as an image</a>.</p>`;
    }
  };
  document.addEventListener('click', (event) => {
    const zoom = event.target.closest('[data-zoom]');
    if (zoom && svg) zoomTo(zoom.dataset.zoom === 'all' ? 0 : scale * zoom.dataset.zoom);
  });

  // The wheel zooms once the mouse has moved over the tree, so scrolling down the page past it
  // still works. At either end of the zoom range the page scrolls as usual.
  let inside = false, zoomedAt = 0;
  view.addEventListener('pointermove', (event) => { if (event.movementX || event.movementY) inside = true; });
  view.addEventListener('pointerleave', () => { inside = false; });
  view.addEventListener('wheel', (event) => {
    if (!svg || event.shiftKey || !(inside || event.ctrlKey) || !event.deltaY) return;
    const step = event.deltaMode ? event.deltaY * 33 : event.deltaY;
    const next = scale * Math.exp(-Math.max(-120, Math.min(120, step)) * (event.ctrlKey && Math.abs(step) < 50 ? 0.01 : 0.0018));
    const atEnd = step > 0 ? scale <= wholeTree() + 0.001 : scale >= MAX - 0.001;
    // One long scroll that reaches the end stops there instead of running on down the page.
    if (atEnd && !event.ctrlKey && event.timeStamp - zoomedAt > 400) return;
    event.preventDefault();
    if (atEnd) return;
    zoomedAt = event.timeStamp;
    zoomTo(next, event.clientX, event.clientY);
  }, { passive: false });

  // Drag with a mouse. Touch already pans by swiping.
  let drag, dragged = false;
  view.addEventListener('dragstart', (event) => event.preventDefault());
  view.addEventListener('pointerdown', (event) => {
    dragged = false;
    const box = view.getBoundingClientRect();
    const onScrollbar = event.clientX > box.left + view.clientWidth + 1 || event.clientY > box.top + view.clientHeight + 1;
    if (svg && event.pointerType === 'mouse' && event.button === 0 && !onScrollbar) drag = { x: event.clientX, y: event.clientY, left: view.scrollLeft, top: view.scrollTop };
  });
  addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 5) return;
    dragged = true;
    view.classList.add('is-dragging');
    view.scrollTo(drag.left - dx, drag.top - dy);
  });
  const drop = () => { drag = undefined; view.classList.remove('is-dragging'); };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  // Letting go over a tiger at the end of a drag must not open its page.
  view.addEventListener('click', (event) => { if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; } }, true);

  // Pinch on touch screens.
  let pinch;
  const spread = ([a, b]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  view.addEventListener('touchstart', (event) => { pinch = svg && event.touches.length === 2 ? { gap: spread(event.touches), scale } : undefined; }, { passive: true });
  view.addEventListener('touchmove', (event) => {
    if (!pinch || event.touches.length !== 2) return;
    if (event.cancelable) event.preventDefault();
    const [a, b] = event.touches;
    zoomTo(pinch.scale * spread(event.touches) / pinch.gap, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
  }, { passive: false });
  view.addEventListener('touchend', () => { pinch = undefined; });

  view.addEventListener('keydown', (event) => {
    if (!svg || event.ctrlKey || event.metaKey || !['+', '=', '-', '0'].includes(event.key)) return;
    event.preventDefault();
    zoomTo(event.key === '0' ? 0 : scale * (event.key === '-' ? 0.8 : 1.25));
  });

  // --- full screen ---
  const stage = view.closest('.ti-stage'), full = stage.querySelector('[data-full]');
  let keep;
  // The box changes size in one or more steps, so the same part of the tree is recentred each time.
  new ResizeObserver(() => {
    if (!keep || !svg) return;
    size(keep.all ? 0 : scale);
    const box = view.getBoundingClientRect(), tree = svg.getBoundingClientRect();
    view.scrollLeft += tree.left + keep.x * tree.width - (box.left + box.width / 2);
    view.scrollTop += tree.top + keep.y * tree.height - (box.top + box.height / 2);
  }).observe(view);
  const setFull = (on) => {
    if (on === stage.classList.contains('is-full')) return;
    if (svg) {
      const box = view.getBoundingClientRect(), tree = svg.getBoundingClientRect();
      const mine = keep = { all: scale <= wholeTree() + 0.001, x: (box.left + box.width / 2 - tree.left) / tree.width, y: (box.top + box.height / 2 - tree.top) / tree.height };
      setTimeout(() => { if (keep === mine) keep = undefined; }, 800);
    }
    stage.classList.toggle('is-full', on);
    full.setAttribute('aria-pressed', String(on));
    full.querySelector('span').textContent = on ? 'Exit full screen' : 'Full screen';
    if (!on) stage.scrollIntoView({ block: 'nearest' });
  };
  full.addEventListener('click', () => {
    const on = !stage.classList.contains('is-full');
    setFull(on);
    if (on) stage.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) setFull(false); });
  addEventListener('keydown', (event) => { if (event.key === 'Escape') setFull(false); });

  const whenNear = (load) => new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (!wanted) load();
  }, { rootMargin: '600px' }).observe(view);
  return { show, whenNear };
}
