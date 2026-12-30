// A pretend shop: "Add to cart" buttons, the cart count in the top bar, the cart page and the front page shelf.
// Nothing is charged. The cart is remembered in the browser where that is allowed.
(() => {
  const items = [...(window.DOWNLOADS || []), ...(window.PROGRAMS || [])];
  const find = slug => items.find(d => d.slug === slug);
  const paid = d => d && d.price && d.price !== 'Free';
  const cost = d => Number(String(d.price).replace(/[^0-9.]/g, '')) || 0;
  const safe = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const link = d => safe(d.page || 'download.html#' + d.slug);
  const icon = '<svg class="cart-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h3l2.5 12h11l2.5-8H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>';
  const off = d => Math.round((1 - parseFloat(d.price.slice(1)) / parseFloat(d.was.slice(1))) * 100);
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('cart') || '[]').filter(find); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) { /* preview may block storage */ } };

  const first = document.querySelector('.nav nav .nav-social');
  if (first) first.insertAdjacentHTML('beforebegin', '<a class="cart-link" href="cart.html" aria-label="Cart">' + icon + '<b id="cart-count" hidden>0</b></a>');

  const draw = () => {
    const count = document.querySelector('#cart-count');
    if (count) { count.textContent = cart.length; count.hidden = !cart.length; }
    document.querySelectorAll('[data-add]').forEach(b => { b.innerHTML = icon + (cart.includes(b.dataset.add) ? 'In your cart' : 'Add to cart'); });
    const list = document.querySelector('#cart-list');
    if (!list) return;
    const chosen = cart.map(find).filter(Boolean);
    list.innerHTML = chosen.length
      ? chosen.map(d => `<li><a class="thumb" href="${link(d)}" tabindex="-1" aria-hidden="true"><img src="${safe(d.cover)}" alt=""></a><a href="${link(d)}">${safe(d.title)}</a><b>${d.was ? `<s class="was">${safe(d.was)}</s> ` : ''}${paid(d) ? safe(d.price) : 'Free ($0)'}</b><button type="button" data-remove="${safe(d.slug)}" aria-label="Remove ${safe(d.title)}">×</button></li>`).join('')
      : '<li class="empty">Your cart is empty. <a href="downloads.html">See the downloads</a></li>';
    document.querySelector('#cart-total').textContent = '$' + chosen.reduce((sum, d) => sum + cost(d), 0);
    document.querySelector('#cart-pay').disabled = !chosen.length;
    const clear = document.querySelector('#cart-clear');
    if (clear) clear.hidden = !chosen.length;
  };

  const shelf = document.querySelector('#shop-grid');
  if (shelf) shelf.innerHTML = items.slice(0, 3).map(d => `<div class="card"><a href="${link(d)}"><div class="card-picture"><img src="${safe(d.cover)}" alt="" style="object-fit:${d.cover.startsWith('logo/') ? 'contain' : 'cover'}"><span class="tags"><span class="tag">${(window.PROGRAMS || []).includes(d) ? 'Program' : 'Rig'}</span></span></div><div class="card-name">${safe(d.title)}</div></a><p class="dl-price">${d.was ? `<s class="was">${safe(d.was)}</s> <b class="now">${safe(d.price)}</b> <span class="off">${off(d)}% off</span>` : `Price: <b>${safe(d.price || 'Free')}</b>`}</p><button class="btn btn-small" type="button" data-add="${safe(d.slug)}">Add to cart</button></div>`).join('') + '<a class="card see-all" href="downloads.html"><div class="card-picture"><svg class="dl-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.5-4.5M12 14 7.5 9.5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>See all downloads</span></div></a>';

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]'), remove = e.target.closest('[data-remove]');
    if (add) { if (cart.includes(add.dataset.add)) location.href = 'cart.html'; else cart.push(add.dataset.add); }
    else if (remove) cart = cart.filter(s => s !== remove.dataset.remove);
    else if (e.target.closest('#cart-clear')) { cart = []; document.querySelector('#cart-say').textContent = 'Design preview. Nothing is charged.'; }
    else if (e.target.closest('#cart-pay')) { document.querySelector('#cart-say').textContent = "This is where Stripe's checkout page would open. Nothing is charged."; return; }
    else return;
    save(); draw();
  });
  document.addEventListener('cart-draw', draw);
  draw();
})();
