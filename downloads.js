// Two lists, one for each category on downloads.html. Each item gets a card and its own page.
// cover: its picture. file: the file or link; leave it '' until there is one.
// "My Rigs"
window.DOWNLOADS = [
  { slug: 'rig', featured: true, title: 'Grig Rig', cover: 'images/grig-core.jpg', price: '$20', page: 'rig.html', text: 'Whaskout a shesh jot of gleack slapsto on. Joumteam and pert send it nolslur bing, with asnoon foonddain the plundstolsha. Broockplil to shi drim is tothunghol neas, and sun pound in whop stoop.', file: '' },
  { slug: 'simple-rig', featured: true, title: 'Placeholder Simple Rig', cover: 'images/simple-rig.jpg', price: '$999', page: 'simple-rig.html', text: 'Glosh ploos with a brindle flaid, kol the lanthe binrout. Brip and gock it mot.', file: '' },
  { slug: 'rig-3', title: 'Placeholder Rig 1', cover: 'images/piggy-controls.jpg', price: '$20', was: '$500', text: 'Glosh ploos with a brindle flaid, kol the lanthe binrout. Brip and gock it mot.', file: '' },
  { slug: 'rig-4', title: 'Placeholder Rig 2', cover: 'logo/guruith-logo.png', price: '$10', text: 'Whaskout a shesh jot of gleack slapsto on. Joumteam and pert send it nolslur bing.', file: '' },
  { slug: 'rig-5', title: 'Placeholder Rig 3', cover: 'logo/guruith-logo.png', price: 'Free', text: 'Girthoor of sa jil the whodgoort preand is, setvort rind a ploorfopo ing to.', file: '' },
  { slug: 'rig-6', title: 'Placeholder Rig 4', cover: 'logo/guruith-logo.png', price: '$8', text: 'Vir it fead gle and lirbro goshtheasthoo. Faspresh is peang natfallip a steck.', file: '' }
];

// "My Programs". The placeholders are only there to show the layout: swap them for real programs.
window.PROGRAMS = [
  { slug: 'placeholder-1', featured: true, title: 'Placeholder Program 1', cover: 'logo/guruith-g.png', price: '$10', text: 'Duldasbrand of gletou prangsid, in priglistesh oosh. Prer to draim bockhind is gishmood jouck, to fep loock is sip. Prelwosdraind it prendopbour gi the preamtren wai the veawout medkishung it te tim with nond.', file: '' },
  { slug: 'placeholder-2', title: 'Placeholder Program 2', cover: 'logo/guruith-g.png', price: '$5', text: 'Girthoor of sa jil the whodgoort preand is, setvort rind a ploorfopo ing to. Shong to nidwhos nash is flushang mack. Bre and taptror bam with leas doock in sloos.', file: '' },
  { slug: 'placeholder-3', title: 'Placeholder Program 3', cover: 'logo/guruith-g.png', price: 'Free', text: 'Vir it fead gle and lirbro goshtheasthoo. Faspresh is peang natfallip a steck glert in our sloum with urtflinram floldeangglad and ish. Doundbro the prahaimbruck pom a bead peshsloond, on weptick non is fon.', file: '' },
  { slug: 'placeholder-4', title: 'Placeholder Program 4', cover: 'logo/guruith-g.png', price: '$8', text: 'Glosh ploos with a brindle flaid, kol the lanthe binrout. Brip and gock it mot.', file: '' },
  { slug: 'placeholder-5', title: 'Placeholder Program 5', cover: 'logo/guruith-g.png', price: 'Free', text: 'Whaskout a shesh jot of gleack slapsto on. Joumteam and pert send it nolslur bing.', file: '' },
  { slug: 'placeholder-6', title: 'Placeholder Program 6', cover: 'logo/guruith-g.png', price: '$12', text: 'Girthoor of sa jil the whodgoort preand is, setvort rind a ploorfopo ing to.', file: '' }
];

(() => {
  const list = [...window.DOWNLOADS, ...window.PROGRAMS];
  const safe = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const grid = document.querySelector('#downloads-grid');
  const off = d => Math.round((1 - parseFloat(d.price.slice(1)) / parseFloat(d.was.slice(1))) * 100);
  const cards = (items, cat) => items.map(d => `<div class="card" data-cat="${cat}" data-featured="${!!d.featured}"><a href="${safe(d.page || 'download.html#' + d.slug)}"><div class="card-picture"><img src="${safe(d.cover)}" alt="" style="object-fit:${d.cover.startsWith('logo/') ? 'contain' : 'cover'}"><span class="dl-badge corner"><svg class="dl-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.500-4.500M12 14 7.500 9.500M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><div class="card-name">${safe(d.title)}</div><p class="dl-hook">${safe(d.text.split('.')[0])}.</p><p class="dl-price">${d.was ? `<s class="was">${safe(d.was)}</s> <b class="now">${safe(d.price)}</b> <span class="off">${off(d)}% off</span>` : `Price: <b>${safe(d.price || 'Free')}</b>`}</p></a><button class="btn btn-small" type="button" data-add="${safe(d.slug)}">Add to cart</button></div>`).join('');
  if (grid) {
    grid.innerHTML = cards(window.DOWNLOADS, 'rigs') + cards(window.PROGRAMS, 'programs');
    // Everything shows first; then one group at a time
    document.querySelector('#dl-tabs').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const cat = b.dataset.cat;
      grid.querySelectorAll('.card').forEach(c => { c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none'; });
      document.querySelectorAll('#dl-tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    });
  }
  if (!document.querySelector('#download')) return;
  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return;
    const d = list.find(x => x.slug === slug) || list[0];
    document.title = `${d.title}, Guruith`;
    document.querySelector('#dl-title').textContent = d.title;
    document.querySelector('#dl-back').href = 'downloads.html';
    document.querySelector('#dl-text').textContent = d.text;
    document.querySelector('#dl-pic').src = d.cover;
    document.querySelector('#dl-price').innerHTML = d.was ? `<s class="was">${safe(d.was)}</s> <b class="now">${safe(d.price)}</b> <span class="off">${off(d)}% off</span>` : safe(d.price || 'Free');
    document.querySelector('#dl-say').textContent = 'Design preview. No file yet.';
    const buy = document.querySelector('#buy-open');
    buy.dataset.add = d.slug;
    buy.textContent = 'Add to cart';
    if (typeof Event === 'function') document.dispatchEvent(new Event('cart-draw'));
  };
  addEventListener('hashchange', open);
  open();
})();
