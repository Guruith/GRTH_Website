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
const chips = p => [p.label, p.wip && 'Work in progress'].filter(Boolean)
  .map(t => `<span class="tag${t === 'Work in progress' ? ' wip' : ''}">${safe(t)}</span>`).join('');

// A project with a link (a blog post) opens that address. The rest open their own project page.
const goes = p => /^https?:\/\//.test(p.link || '')
  ? `href="${safe(p.link)}" target="_blank" rel="noopener"`
  : `href="project.html#${safe(p.slug)}"`;
const card = (p, big = false) => `
  <a class="card${big ? ' big' : ''}" ${goes(p)}>
    <div class="card-picture">
      ${picture(p, !big)}
      ${p.video ? '<span class="play"></span>' : ''}
      <span class="tags">${chips(p)}</span>
    </div>
    <div class="card-name">${safe(p.title)}</div>
    <p class="card-text">${safe(p.text)}</p>
  </a>`;

// The top bar gets a dark backing once you start scrolling
const bar = () => $('.nav').classList.toggle('solid', scrollY > ($('.hero') ? innerHeight * .5 : 20));
addEventListener('scroll', bar, { passive: true });
bar();

/* ---------- Home page: filters and grid ---------- */
if ($('#filters')) {
  const FIRST = 18; // under the slider: every video, and rows of 3 or 2 come out even
  const featured = (window.FEATURED || []).map(slug => PROJECTS.find(p => p.slug === slug)).filter(Boolean);
  // the big slider: it moves on by itself, and you can swipe it, use the arrows or pick a dot
  const PACE = 5000, REST = 20000; // normal wait, and the long wait after someone takes over
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0, timer, settle;
  const slider = () => !featured.length ? '' : `<div class="feature">
    <div class="feature-track">${featured.map(p => card(p, true)).join('')}</div>
    ${featured.length > 1 ? `<button type="button" class="feature-arrow feature-prev" data-step="-1" aria-label="Previous video">\u2039</button>
    <button type="button" class="feature-arrow feature-next" data-step="1" aria-label="Next video">\u203A</button>
    <div class="feature-dots">${featured.map((p, i) => `<button type="button" class="feature-dot" data-go="${i}" aria-label="Show ${safe(p.title)}" aria-current="${i === 0}"></button>`).join('')}</div>` : ''}
  </div>`;
  const light = () => document.querySelectorAll('.feature-dot').forEach((d, i) => d.setAttribute('aria-current', i === at));
  const slideTo = i => {
    const track = $('.feature-track');
    at = (i + featured.length) % featured.length;
    track.scrollTo({ left: at * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    light();
  };
  const wait = time => {
    clearTimeout(timer);
    if (still || featured.length < 2) return;
    timer = setTimeout(() => {
      if (!document.hidden && $('.feature-track')) slideTo(at + 1);
      wait(PACE);
    }, time);
  };
  // after a redraw: start from the first video, and keep the dots right when someone swipes
  const start = () => {
    at = 0;
    const track = $('.feature-track');
    if (!track) return clearTimeout(timer);
    track.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => { at = Math.round(track.scrollLeft / track.clientWidth); light(); }, 120);
    }, { passive: true });
    wait(PACE);
  };
  $('#grid').addEventListener('click', e => {
    const control = e.target.closest('.feature-arrow, .feature-dot');
    if (!control) return;
    slideTo(control.dataset.go ? Number(control.dataset.go) : at + Number(control.dataset.step));
    wait(REST);
  });
  ['touchstart', 'wheel'].forEach(kind => $('#grid').addEventListener(kind, e => {
    if (e.target.closest('.feature') && (kind === 'touchstart' || Math.abs(e.deltaX) > Math.abs(e.deltaY))) wait(REST);
  }, { passive: true }));

  // tabs in this order; one with nothing in it stays hidden
  const ORDER = ['Animation', 'Render', 'Behind the Scenes'];
  const used = [...new Set(PROJECTS.map(p => p.type))];
  const types = ['All', ...ORDER.filter(t => used.includes(t)), ...used.filter(t => !ORDER.includes(t))];
  const plural = { Animation: 'Animations', Render: 'Renders & Models' };
  let type = 'All', everything = false;

  const draw = () => {
    const list = type === 'All' ? PROJECTS : PROJECTS.filter(p => p.type === type);
    const shown = type === 'All' && !everything ? list.slice(0, FIRST) : list;
    $('#grid').innerHTML = (type === 'All' ? slider() : '') + shown.map(p => card(p)).join('');
    start();
    $('#grid').classList.toggle('few', shown.length < 3);
    $('.more').hidden = shown.length === list.length;
    document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === type));
  };

  $('#filters').innerHTML = types.map(t => `<button type="button" data-type="${safe(t)}">${safe(plural[t] || t)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    const stuck = document.querySelector('#work .stuck');
    type = button.dataset.type; draw();
    if (stuck) $('#work').scrollIntoView({ behavior: 'instant' }); // start the new list from its top
  });
  $('#show-all').addEventListener('click', () => { everything = true; draw(); });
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
  // the big logo turns slightly toward the mouse
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    hero.addEventListener('pointermove', e => {
      logo.style.setProperty('--tilt-y', (e.clientX / innerWidth - .5) * 16 + 'deg');
      logo.style.setProperty('--tilt-x', (.5 - e.clientY / innerHeight) * 12 + 'deg');
    });
    hero.addEventListener('pointerleave', () => { logo.style.removeProperty('--tilt-x'); logo.style.removeProperty('--tilt-y'); });
  }
}

/* ---------- Project pages ---------- */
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
    $('#story').innerHTML = (p.story || []).map(part => part.images
      ? `<div class="pictures${part.images.length === 1 ? ' one' : ''}">${part.images.map(figure).join('')}</div>`
      : `<h2>${safe(part.heading)}</h2><p>${safe(part.text)}</p>`).join('');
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
