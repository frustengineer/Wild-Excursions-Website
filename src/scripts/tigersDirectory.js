// Search, filters, deep links and the tree picker on /tigers-of-india/.
import { treeViewer } from './tigerTree.js';

const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const groups = [...document.querySelectorAll('.ti-park')];
const rows = groups.flatMap((group) => [...group.querySelectorAll('li')].map((li) => ({ li, group, text: ` ${li.querySelector('.tn').textContent.toLowerCase()}` })));
const q = $('tiger-q'), park = $('tiger-park'), status = $('tiger-status'), counter = $('tiger-count'), idle = counter.textContent;

// --- directory search ---
// Phones start with the twelve largest parks. Any search, filter or deep link brings in the rest.
const allParks = () => $('tiger-list').classList.remove('is-short');
$('all-parks').addEventListener('click', () => { allParks(); groups[12].querySelector('summary').focus({ preventScroll: true }); });
let filtered = false;
const filter = () => {
  allParks();
  // "t16" and "T-16" are the same code to a reader.
  const flat = (value) => value.replace(/[\s-]+/g, '');
  const term = q.value.trim().toLowerCase(), code = /^[a-z]{1,3}[\s-]?\d+[a-z]?$/.test(term) ? flat(term) : '';
  const on = Boolean(term || park.value || status.value);
  let shown = 0;
  const hits = new Map();
  for (const { li, group, text } of rows) {
    const named = !term || (code ? text.split(/[\s(),/]+/).some((word) => flat(word) === code) : text.includes(term));
    const ok = named && (!park.value || group.dataset.park === park.value) && (!status.value || status.value.includes(li.dataset.g));
    li.hidden = !ok;
    if (ok) { shown += 1; hits.set(group, (hits.get(group) || 0) + 1); }
  }
  for (const group of groups) {
    group.hidden = on && !hits.has(group);
    group.querySelector('summary b').textContent = hits.get(group) || 0;
    if (on) group.open = hits.has(group) && (shown <= 60 || Boolean(park.value));
    else if (filtered) group.open = false;
  }
  filtered = on;
  counter.textContent = !on ? idle : shown ? `${shown} ${shown === 1 ? 'entry matches' : 'entries match'}` : 'No tiger matches. Try a shorter name, or set the park and status back to all.';
};
let timer;
q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(filter, 140); });
park.addEventListener('change', filter);
status.addEventListener('change', filter);
$('tiger-search').addEventListener('submit', (event) => { event.preventDefault(); filter(); });

// --- links to a tiger: open its park and clear a search that hides it ---
const reveal = () => {
  const target = location.hash.length > 1 && $(decodeURIComponent(location.hash.slice(1)));
  const group = target && target.closest('.ti-park');
  if (!group) return;
  if (target.hidden || group.hidden) { q.value = ''; park.value = ''; status.value = ''; filter(); }
  allParks();
  group.open = true;
  requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: target === group ? 'start' : 'center' }));
};
addEventListener('hashchange', reveal);
document.addEventListener('click', (event) => {
  const link = event.target.closest('.ti a[href*="#"]');
  // Following the same link twice does not fire hashchange.
  if (link && new URL(link.href.baseVal || link.href, location.href).hash === location.hash) reveal();
});
reveal();

// --- family trees ---
const select = $('tree-select');
const tree = treeViewer($('tree-view'), $('tree-note'));
const show = async (slug, jump) => {
  select.value = slug;
  await tree.show(slug);
  if (jump) $('family-trees').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
};
select.addEventListener('change', () => show(select.value));
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-tree]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) { event.preventDefault(); show(link.dataset.tree, !link.closest('.ti-quick')); }
});
tree.whenNear(() => show(select.value));
