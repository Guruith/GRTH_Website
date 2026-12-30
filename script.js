// Builds the project cards and pages from projects.js, plus the small moving parts.
const PROJECTS = window.PROJECTS || [];
const $ = selector => document.querySelector(selector);
const safe = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Video pictures come straight from YouTube. If one can't load, the project's own cover shows instead.
const thumb = (id, size) => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
const picture = (p, lazy) => p.youtube
  ? `<img src="${thumb(safe(p.youtube), 'maxresdefault')}" data-yt="${safe(p.youtube)}" data-cover="${safe(p.cover)}" alt=""${lazy ? ' loading="lazy"' : ''}>`
  : `<img src="${safe(p.cover)}" alt=""${lazy ? ' loading="lazy"' : ''}${p.focus ? ` style="object-position:${safe(p.focus)}"` : ''}>`;
const fallBack = img => {
  if (img.dataset.size === 'hq') { img.src = img.dataset.cover; delete img.dataset.yt; }
  else { img.dataset.size = 'hq'; img.src = thumb(img.dataset.yt, 'hqdefault'); }
};
document.addEventListener('error', e => { if (e.target.dataset && e.target.dataset.yt) fallBack(e.target); }, true);
// YouTube answers a missing big thumbnail with a tiny grey one
document.addEventListener('load', e => { const i = e.target; if (i.dataset && i.dataset.yt && i.naturalWidth <= 120) fallBack(i); }, true);
// The title says what kind of piece it is, so the corner only marks videos and unfinished work
const chips = p => [p.youtube || p.video ? '<span class="tag play-tag">Play video</span>' : '',
  p.wip ? '<span class="tag wip">Work in progress</span>' : ''].join('')
  // then the year and, once a video passes 500,000, the view count
  + about(p);
// View chip steps: 500K to 900K by 100K, 1M to 4M by 0.1M, from 4M by 0.5M. Always rounded down.
function viewLabel(v) {
  if (!(v >= 5e5)) return '';
  if (v < 1e6) return `${Math.floor(v / 1e5) * 100}K+ views`;
  const millions = v < 4e6 ? Math.floor(v / 1e5) / 10 : Math.floor(v / 5e5) / 2;
  return `${millions}M+ views`;
}
const about = p => {
  const bits = [viewLabel(p.views), p.year].filter(Boolean); // year last, so it always holds the corner
  return bits.length ? `<span class="facts">${bits.map(b => `<span class="tag views">${safe(b)}</span>`).join('')}</span>` : '';
};

// A project with a link (a blog post) opens that address. The rest open their own project page.
const goes = p => /^https?:\/\//.test(p.link || '')
  ? `href="${safe(p.link)}" target="_blank" rel="noopener"`
  : `href="${safe(p.page || 'project.html#' + p.slug)}"`;
// Who it was for
const credit = p => p.by ? `<span class="card-by"> \u2013 ${safe(p.by)}</span>` : '';
const card = (p, big = false) => `
  <a class="card${big ? ' big' : ''}" ${goes(p)}>
    <div class="card-picture">
      ${picture(p, !big)}
      ${p.video ? '<span class="play"></span>' : ''}
      <span class="tags">${chips(p)}</span>
      ${p.plus ? `<span class="tag more-pics">+${safe(p.plus)}</span>` : ''}
    </div>
    <div class="card-name">${safe(p.title)}${credit(p)}</div>
    <p class="card-text">${safe(p.role || p.text)}</p>
  </a>`;

// The top bar gets a dark backing once you start scrolling
const bar = () => $('.nav').classList.toggle('solid', scrollY > ($('.hero') ? innerHeight * .5 : 20));
addEventListener('scroll', bar, { passive: true });
bar();

/* ---------- Home page: filters and grid ---------- */
if ($('#filters')) {
  const ROWS = 2; // rows shown at first, and added by each "Show more"
  // cards in a row: matches the widths in styles.css
  const phone = matchMedia('(max-width: 640px)'), tablet = matchMedia('(max-width: 900px)');
  // phones get three rows of two
  const step = () => phone.matches ? 3 * 2 : ROWS * (tablet.matches ? 2 : 3);
  const featured = (window.FEATURED || []).map(slug => PROJECTS.find(p => p.slug === slug)).filter(Boolean);
  // The big slider is a wheel: whole cards sit in a row, the side ones tilted back. It turns by itself,
  // and you can swipe it, click a side card, use the arrows or pick a dot.
  const PACE = 8000, REST = 20000; // normal wait, and the long wait after someone takes over
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0, turn = 0, timer;
  // enough copies that a card only ever jumps from one end to the other while it is out of sight
  const copies = () => featured.length < 2 ? 1 : Math.ceil(6 / featured.length);
  const ring = () => Array.from({ length: copies() }, () => featured).flat();
  const slider = () => !featured.length ? '' : `<div class="feature">
    <div class="feature-track">${ring().map(p => card(p, true)).join('')}</div>
    ${featured.length > 1 ? `<button type="button" class="feature-arrow feature-prev" data-step="-1" aria-label="Previous video">\u2039</button>
    <button type="button" class="feature-arrow feature-next" data-step="1" aria-label="Next video">\u203A</button>
    <div class="feature-dots">${featured.map((p, i) => `<button type="button" class="feature-dot" data-go="${i}" aria-label="Show ${safe(p.title)}" aria-current="${i === 0}"></button>`).join('')}</div>` : ''}
  </div>`;
  // put every card in its place on the wheel: 0 is the front, -1 and 1 are the sides
  const place = () => {
    const cards = [...document.querySelectorAll('.feature-track > .card')], size = cards.length;
    cards.forEach((c, i) => {
      let d = ((i - turn) % size + size) % size;
      if (d >= size / 2) d -= size;
      c.style.setProperty('--d', d);
      c.style.setProperty('--lean', Math.max(-1, Math.min(1, d)));
      if (d) c.dataset.side = d < 0 ? 'left' : 'right'; // kept at the front, so it doesn't jump as it arrives
      c.classList.toggle('front', d === 0);
      c.classList.toggle('gone', Math.abs(d) > 1);
      c.tabIndex = d === 0 ? 0 : -1;
      c.setAttribute('aria-hidden', d !== 0);
    });
    at = ((turn % featured.length) + featured.length) % featured.length;
    document.querySelectorAll('.feature-dot').forEach((dot, i) => dot.setAttribute('aria-current', i === at));
  };
  const turnBy = steps => { turn += steps; place(); };
  const wait = time => {
    clearTimeout(timer);
    if (still || featured.length < 2) return;
    timer = setTimeout(() => {
      if (!document.hidden && $('.feature-track')) turnBy(1);
      wait(PACE);
    }, time);
  };
  // after a redraw: start from the first video
  const start = () => {
    turn = 0;
    const track = $('.feature-track');
    if (!track) return clearTimeout(timer);
    place();
    wait(PACE);
  };
  const take = steps => { turnBy(steps); wait(REST); };
  let from = null, swiped = false, rolled = 0;
  $('#grid').addEventListener('click', e => {
    const control = e.target.closest('.feature-arrow, .feature-dot');
    if (control) return take(control.dataset.go ? Number(control.dataset.go) - at : Number(control.dataset.step));
    const side = e.target.closest('.feature-track > .card');
    if (!side) return;
    if (swiped) return e.preventDefault(); // a swipe is not a click
    if (!side.classList.contains('front')) { e.preventDefault(); take(side.dataset.side === 'left' ? -1 : 1); }
  });
  $('#grid').addEventListener('pointerdown', e => {
    swiped = false;
    from = e.target.closest('.feature-track') ? e.clientX : null;
  });
  addEventListener('pointerup', e => {
    if (from === null) return;
    const moved = e.clientX - from;
    from = null;
    if (Math.abs(moved) > 40 && featured.length > 1) { swiped = true; take(moved < 0 ? 1 : -1); }
  });
  $('#grid').addEventListener('dragstart', e => { if (e.target.closest('.feature')) e.preventDefault(); });
  $('#grid').addEventListener('wheel', e => { // sideways scrolling on a trackpad
    if (!e.target.closest('.feature') || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || featured.length < 2) return;
    e.preventDefault();
    if (Date.now() - rolled > 800) { rolled = Date.now(); take(e.deltaX > 0 ? 1 : -1); }
  }, { passive: false });

  // tabs in this order; one with nothing in it stays hidden
  const ORDER = ['Animation', 'Mods', 'Render', 'Rigs & Tech'];
  const used = [...new Set(PROJECTS.map(p => p.type))];
  const sketches = window.SKETCHBOOK || [];
  const types = ['Featured', ...ORDER.filter(t => used.includes(t)), ...used.filter(t => !ORDER.includes(t)), ...(sketches.length ? ['Sketchbook'] : [])];
  const plural = { Sketchbook: 'Extras', Animation: 'Animations', Render: 'Renders & Models' };
  let type = 'Featured', pages = 1;
  const inTab = () => type === 'Featured' ? (window.FEATURED_MORE || []).map(slug => PROJECTS.find(p => p.slug === slug)).filter(Boolean) : PROJECTS.filter(p => p.type === type);

  const moreLabel = list => {
    const all = pages * step() >= list.length;
    $('#show-all').hidden = all;
    $('#show-less').hidden = pages === 1;
    $('.more').hidden = all && pages === 1;
  };

  const draw = () => {
    const list = inTab();
    const shown = list.slice(0, pages * step());
    $('#grid').innerHTML = type === 'Sketchbook'
      ? `<div class="sketchbook">${sketches.map(([f, c]) => `<button type="button" class="sketch" aria-label="View full size: ${safe(c)}"><img src="${safe(f)}" alt="${safe(c)}" loading="lazy"></button>`).join('')}</div>`
      : (type === 'Featured' ? slider() : '') + shown.map(p => card(p)).join('');
    start();
    $('#grid').classList.toggle('few', shown.length < 3);
    moreLabel(list);
    document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === type));
  };

  $('#filters').innerHTML = types.map(t => `<button type="button" data-type="${safe(t)}">${safe(plural[t] || t)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    const stuck = document.querySelector('#work .stuck');
    type = button.dataset.type; pages = 1; draw();
    if (stuck) $('#work').scrollIntoView({ behavior: 'instant' }); // start the new list from its top
  });
  // add the next rows underneath; "Show less" goes straight back to the first ones
  $('#show-all').addEventListener('click', () => {
    const list = inTab(), size = step();
    $('#grid').insertAdjacentHTML('beforeend', list.slice(pages * size, (pages + 1) * size).map(p => card(p)).join(''));
    pages += 1;
    moreLabel(list);
  });
  $('#show-less').addEventListener('click', () => {
    pages = 1; draw();
    $('#work').scrollIntoView({ behavior: 'instant' });
  });
  [phone, tablet].forEach(size => size.addEventListener('change', draw));
  // a sketch opens full size; click anywhere to close
  $('#grid').addEventListener('click', e => {
    const pic = e.target.closest('.sketch');
    if (!pic) return;
    const big = document.createElement('dialog');
    big.className = 'sketch-view';
    big.innerHTML = pic.innerHTML;
    big.addEventListener('click', () => big.remove());
    big.addEventListener('close', () => big.remove());
    document.body.append(big);
    big.showModal();
  });
  draw();
}

/* ---------- Home page: the Work tabs follow under the top bar ---------- */
if ($('#work')) {
  const head = $('.work-head'), tabs = $('#filters'), nav = $('.nav');
  const follow = () => {
    document.documentElement.style.setProperty('--nav-h', `${nav.offsetHeight - 1}px`);
    const pinned = getComputedStyle(head).display === 'contents' ? tabs : head; // phones pin only the tabs
    const top = pinned.getBoundingClientRect().top;
    const stuck = $('#work').getBoundingClientRect().top < nav.offsetHeight && top <= nav.offsetHeight && top > 0;
    head.classList.toggle('stuck', stuck && pinned === head);
    tabs.classList.toggle('stuck', stuck && pinned === tabs);
  };
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', follow);
  follow();
}

/* ---------- Home page: the big logo ---------- */
if ($('.hero')) {
  const hero = $('.hero'), logo = $('.hero-logo img');
  // faint arrows to step through the front pictures; the first press stops the automatic fade
  const box = $('.hero-pictures'), pictures = [...box.querySelectorAll('img')];
  const step = by => {
    const opacity = img => Number(getComputedStyle(img).opacity);
    let now = pictures.findIndex(img => img.classList.contains('on'));
    if (now < 0) now = pictures.reduce((best, img, i) => opacity(img) > opacity(pictures[best]) ? i : best, 0);
    box.classList.add('manual');
    pictures.forEach(img => img.classList.remove('on'));
    pictures[(now + by + pictures.length) % pictures.length].classList.add('on');
  };
  if (pictures.length > 1) [['prev', -1, 'Previous picture', '\u2039'], ['next', 1, 'Next picture', '\u203A']].forEach(([side, by, label, mark]) => {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = 'hero-arrow hero-' + side;
    arrow.setAttribute('aria-label', label);
    arrow.textContent = mark;
    arrow.addEventListener('click', () => step(by));
    hero.append(arrow);
  });
  // the logo in the top bar appears once the big one has scrolled away
  new IntersectionObserver(([entry]) => $('.nav').classList.toggle('past-hero', !entry.isIntersecting), { rootMargin: '-90px 0px 0px' }).observe(logo);
  // a slanted glare on the logo: one sweep as the page opens, then it follows the mouse
  const glare = document.createElement('span');
  glare.className = 'glare';
  glare.setAttribute('aria-hidden', 'true');
  logo.parentElement.append(glare);
  // The big logo leans a little toward the mouse. When the mouse rests (and on phones) it keeps
  // swaying on its own, so the glare never stops moving.
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const mouse = { x: .9, y: .6, at: -1e9 }, now = { x: .9, y: .6 };
    let since = 0;
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX / innerWidth; mouse.y = e.clientY / innerHeight; mouse.at = performance.now();
    });
    hero.addEventListener('pointerleave', () => { mouse.at = -1e9; });
    const sway = time => {
      const resting = time - mouse.at > 2000;
      if (!resting) since = time;
      const t = (time - since) / 1000;
      // resting: a slow, heavy swing that never stops, 8 seconds each way. It starts from wherever the
      // mouse left it, picking up speed gently over the first 4 seconds.
      const from = Math.min(1, Math.max(0, (mouse.x - .1) / .8));
      const moving = t < 4 ? t * t / 8 : t - 2;
      const side = .5 + .5 * Math.sin(Math.asin(2 * from - 1) + moving * Math.PI / 8);
      const blend = Math.min(1, t / 4), soft = blend * blend * (3 - 2 * blend);
      const x = resting ? mouse.x + (.1 + .8 * side - mouse.x) * soft : mouse.x;
      const y = resting ? mouse.y + (.25 + .5 * side - mouse.y) * soft : mouse.y;
      now.x += (x - now.x) * .05; now.y += (y - now.y) * .05; // glide, never jump
      // the logo is much wider than it is tall, so it turns less side to side and more up and down
      const tiltY = (now.x - .5) * 8 + 'deg', tiltX = (.5 - now.y) * 28 + 'deg';
      logo.style.setProperty('--tilt-y', tiltY);
      logo.style.setProperty('--tilt-x', tiltX);
      // the deep shadow slides the other way, so the logo looks lifted off the picture
      logo.style.setProperty('--shade-x', (.5 - now.x) * 22 + 'px');
      logo.style.setProperty('--shade-y', (1.1 - now.y) * 24 + 'px');
      glare.style.setProperty('--tilt-y', tiltY);
      glare.style.setProperty('--tilt-x', tiltX);
      // the glare rides along with the lean
      glare.style.setProperty('--glare', (1 - (now.x * .9 + now.y * .1)) * 100 + '%');
      requestAnimationFrame(sway);
    };
    requestAnimationFrame(sway);
  }
}

/* ---------- Project pages ---------- */
// A box inside a write-up that sells a download: { promo: { slug, title, price, page, image, kicker, text } }
const promo = d => `<aside class="promo"><a class="promo-pic" href="${safe(d.page)}"><img src="${safe(d.image)}" alt="${safe(d.title)}"></a><div class="promo-text"><p class="promo-kicker">${safe(d.kicker)}</p><h2>Get the ${safe(d.title)}</h2><p>${safe(d.text)}</p><p class="promo-price">Price: <b>${safe(d.price)}</b></p><div class="promo-buttons"><button class="btn" type="button" data-add="${safe(d.slug)}">Add to cart</button><a href="${safe(d.page)}">See the rig</a></div></div></aside>`;

if ($('#project')) {
  const shot = (file, label) => `<button class="shot" type="button" aria-label="View full size: ${safe(label)}"><img src="${safe(file)}" alt="${safe(label)}"></button>`;
  const figure = ([file, caption]) => `<figure>${shot(file, caption)}<figcaption>${safe(caption)}</figcaption></figure>`;

  // YouTube's player only works when the page has its own web address to send along. Inside a preview
  // window or from a folder on a computer it shows "error 153", so there the picture links to YouTube.
  const canPlay = /^https?:$/.test(location.protocol) && window.origin !== 'null' && window === window.top
    && !/(^|\.)(claude\.ai|claude\.site|claudeusercontent\.com)$/.test(location.hostname);
  const linked = (p, id) => `<a class="still" href="https://www.youtube.com/watch?v=${safe(id)}" target="_blank" rel="noopener" aria-label="Watch ${safe(p.title)} on YouTube">${picture(p)}</a>`;
  const embed = (p, id) => canPlay
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${safe(id)}" referrerpolicy="strict-origin-when-cross-origin" title="${safe(p.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : linked(p, id);

  const player = p => {
    const youtube = p.video.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return youtube
      ? embed(p, youtube[1])
      : `<video src="${safe(p.video)}" poster="${safe(p.cover)}" controls playsinline preload="metadata"></video>`;
  };

  // Some places (like the claude.ai preview) don't allow the YouTube player. Then the picture shows, linked to YouTube.
  let blocked = false, current;
  const still = p => {
    const frame = $('#stage iframe');
    if (frame) frame.outerHTML = linked(p, p.youtube);
  };
  document.addEventListener('securitypolicyviolation', e => {
    if (/frame|child/.test(e.effectiveDirective) && String(e.blockedURI).includes('youtube')) { blocked = true; if (current) still(current); }
  });

  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return; // links inside the page, not projects
    const i = Math.max(0, PROJECTS.findIndex(p => p.slug === slug));
    const p = PROJECTS[i];
    const gallery = p.gallery || [];

    document.title = `${p.title}, Guruith`;
    const watch = p.youtube ? `https://www.youtube.com/watch?v=${safe(p.youtube)}` : '';
    $('#stage').innerHTML = watch
      ? `${embed(p, p.youtube)}<a class="btn" href="${watch}" target="_blank" rel="noopener">Watch on YouTube</a>`
      : p.video ? player(p) : shot(p.cover, p.title);
    current = p;
    if (blocked && watch) still(p);
    $('#chips').innerHTML = chips(p);
    $('#title').textContent = p.title;
    $('#text').textContent = p.text;
    $('#story').innerHTML = (p.story || []).map(part => part.video
      ? `<figure class="story-video"><video src="${safe(part.video)}" poster="${safe(part.poster)}" controls playsinline preload="metadata"></video><figcaption>${safe(part.caption)}</figcaption></figure>`
      : part.promo
      ? promo(part.promo)
      : part.images
      ? `<div class="pictures${part.images.length === 1 ? ' one' : ''}">${part.images.map(figure).join('')}</div>`
      : `<h2>${safe(part.heading)}</h2><p>${safe(part.text)}</p>`).join('');
    if (typeof Event === 'function') document.dispatchEvent(new Event('cart-draw'));
    $('#gallery').innerHTML = gallery.map(figure).join('');
    $('#gallery').classList.toggle('one', gallery.length === 1);
    $('#more').innerHTML = [1, 2, 3].map(n => card(PROJECTS[(i + n) % PROJECTS.length])).join('');
    scrollTo({ top: 0, behavior: 'instant' });
  };
  addEventListener('hashchange', open);
  open();

  // Click any picture to see all of it
  const viewer = $('#viewer'), full = viewer.querySelector('img');
  let shots = [], at = 0;
  const show = n => { at = (n + shots.length) % shots.length; full.src = shots[at].src; full.alt = shots[at].alt; };
  $('#project').addEventListener('click', e => {
    const button = e.target.closest('.shot');
    if (!button) return;
    shots = [...document.querySelectorAll('.shot img')];
    show(shots.indexOf(button.querySelector('img')));
    viewer.querySelectorAll('.viewer-prev, .viewer-next').forEach(b => { b.hidden = shots.length < 2; });
    viewer.showModal();
  });
  viewer.addEventListener('click', e => {
    if (e.target.closest('.viewer-prev')) show(at - 1);
    else if (e.target.closest('.viewer-next')) show(at + 1);
    else viewer.close();
  });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
}

/* ---------- Contact me ---------- */
document.querySelectorAll('.copy-email').forEach(button => button.addEventListener('click', async () => {
  const email = $('.email');
  try {
    await navigator.clipboard.writeText(email.textContent);
    button.textContent = 'Copied!';
  } catch {
    getSelection().selectAllChildren(email); // copying was blocked, so select it instead
    button.textContent = 'Press Ctrl+C to copy';
  }
  setTimeout(() => { button.textContent = 'Copy email address'; }, 2200);
}));

// The message box grows as you type, so there's never a scroll bar inside it
document.querySelectorAll('.contact-form textarea').forEach(box => {
  const grow = () => {
    const at = scrollY;
    box.style.height = 'auto';
    box.style.height = `${box.scrollHeight + box.offsetHeight - box.clientHeight}px`;
    if (scrollY !== at) scrollTo({ top: at, behavior: 'instant' }); // stay put while it resizes
  };
  box.addEventListener('input', grow);
  addEventListener('resize', () => { if (box.value) grow(); });
  box.form.addEventListener('reset', () => { box.style.height = ''; });
});

// Contact form: sends to the address in the form's action, and says so if there isn't one yet
document.querySelectorAll('.contact-form').forEach(form => form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  const action = form.getAttribute('action');
  if (!action) { form.reset(); popup('Test only', "This is what people will see. Nothing was actually sent yet."); return; }
  status.textContent = 'Sending...';
  try {
    const reply = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!reply.ok) throw new Error();
    form.reset();
    status.textContent = '';
    popup('Congrats!', 'You sent the message.');
  } catch {
    status.textContent = "That didn't send. Please try again.";
  }
}));

// The pop-up shown after sending
function popup(title, text) {
  const box = document.createElement('dialog');
  box.className = 'sent-popup';
  box.innerHTML = '<h3></h3><p></p><form method="dialog"><button class="btn">Close</button></form>';
  box.querySelector('h3').textContent = title;
  box.querySelector('p').textContent = text;
  box.addEventListener('close', () => box.remove());
  document.body.append(box);
  box.showModal();
}
