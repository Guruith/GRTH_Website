// Add a download here: it gets a card on downloads.html and its own page.
// cover: its picture. file: the file or link; leave it '' until there is one.
window.DOWNLOADS = [
  { slug: 'rig', title: 'My rig', cover: 'logo/guruith-logo.png', text: 'My public character rig. It will be available to download here soon.', file: '' }
];

// Programs you've made. Same shape as above; leave the list empty to show "Coming soon".
window.PROGRAMS = [];

(() => {
  const list = [...window.DOWNLOADS, ...window.PROGRAMS];
  const safe = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const grid = document.querySelector('#downloads-grid');
  const cards = items => items.map(d => `<a class="card" href="download.html#${safe(d.slug)}"><div class="card-picture"><img src="${safe(d.cover)}" alt="" style="object-fit:contain"></div><div class="card-name">${safe(d.title)}</div></a>`).join('');
  if (grid) {
    grid.innerHTML = cards(window.DOWNLOADS);
    document.querySelector('#programs-grid').innerHTML = window.PROGRAMS.length ? cards(window.PROGRAMS) : '<p class="lead">Coming soon.</p>';
  }
  if (!document.querySelector('#download')) return;
  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return;
    const d = list.find(x => x.slug === slug) || list[0];
    document.title = `${d.title}, Guruith`;
    document.querySelector('#dl-title').textContent = d.title;
    document.querySelector('#dl-text').textContent = d.text;
    document.querySelector('#dl-button').innerHTML = d.file ? `<a class="btn" href="${safe(d.file)}" download>Download</a>` : '<button class="btn" type="button" disabled style="opacity:.55;cursor:default">Coming soon</button>';
  };
  addEventListener('hashchange', open);
  open();
})();
