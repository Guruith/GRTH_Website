// Two lists, one for each category on downloads.html. Each item gets a card and its own page.
// cover: its picture. file: the file or link; leave it '' until there is one.
// "My Rigs"
window.DOWNLOADS = [
  { slug: 'rig', title: 'Grig Rig', cover: 'logo/guruith-logo.png', text: 'My public character rig. It will be available to download here soon.', file: '' }
];

// "My Programs". The placeholders are only there to show the layout: swap them for real programs.
window.PROGRAMS = [
  { slug: 'placeholder-1', title: 'Placeholder', cover: 'logo/guruith-g.png', text: 'A placeholder card. A real program goes here later.', file: '' },
  { slug: 'placeholder-2', title: 'Placeholder', cover: 'logo/guruith-g.png', text: 'A placeholder card. A real program goes here later.', file: '' },
  { slug: 'placeholder-3', title: 'Placeholder', cover: 'logo/guruith-g.png', text: 'A placeholder card. A real program goes here later.', file: '' }
];

(() => {
  const list = [...window.DOWNLOADS, ...window.PROGRAMS];
  const safe = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const grid = document.querySelector('#downloads-grid');
  const cards = items => items.map(d => `<a class="card" href="download.html#${safe(d.slug)}"><div class="card-picture"><img src="${safe(d.cover)}" alt="" style="object-fit:contain"><span class="dl-badge corner"><svg class="dl-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.500-4.500M12 14 7.500 9.500M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><div class="card-name">${safe(d.title)}</div></a>`).join('');
  if (grid) {
    grid.innerHTML = cards(window.DOWNLOADS);
    document.querySelector('#programs-grid').innerHTML = window.PROGRAMS.length ? cards(window.PROGRAMS) : '<p class="lead">Coming soon.</p>';
    // one category shows at a time; downloads.html#programs opens straight on My Programs
    const pick = cat => {
      grid.hidden = cat === 'programs';
      document.querySelector('#programs-grid').hidden = cat !== 'programs';
      document.querySelectorAll('#dl-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
    };
    document.querySelector('#dl-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.cat); });
    const fromAddress = () => pick(location.hash === '#programs' ? 'programs' : 'rigs');
    addEventListener('hashchange', fromAddress);
    fromAddress();
  }
  if (!document.querySelector('#download')) return;
  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return;
    const d = list.find(x => x.slug === slug) || list[0];
    document.title = `${d.title}, Guruith`;
    document.querySelector('#dl-title').textContent = d.title;
    document.querySelector('#dl-back').href = window.PROGRAMS.includes(d) ? 'downloads.html#programs' : 'downloads.html';
    document.querySelector('#dl-text').textContent = d.text;
    document.querySelector('#dl-button').innerHTML = d.file ? `<a class="btn" href="${safe(d.file)}" download><svg class="dl-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.500-4.500M12 14 7.500 9.500M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Download</a>` : '<button class="btn" type="button" disabled style="opacity:.55;cursor:default"><svg class="dl-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.500-4.500M12 14 7.500 9.500M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Coming soon</button>';
  };
  addEventListener('hashchange', open);
  open();
})();
