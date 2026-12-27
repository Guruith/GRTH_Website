// Builds the project cards and pages from projects.js, plus the small moving parts.
const PROJECTS = window.PROJECTS || [];
const $ = selector => document.querySelector(selector);
const safe = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const card = (p, big = false) => `
  <a class="card${big ? ' big' : ''}" href="project.html#${safe(p.slug)}">
    <div class="card-picture">
      <img src="${safe(p.cover)}" alt="" loading="lazy"${p.focus ? ` style="object-position:${safe(p.focus)}"` : ''}>
      ${p.video ? '<span class="play"></span>' : ''}
      ${p.youtube ? '<span class="tag">Video</span>' : ''}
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
  const FIRST = 19; // the big feature plus 18: every video, and rows of 3 or 2 come out even
  const types = ['All', ...new Set(PROJECTS.map(p => p.type))];
  const plural = { Scene: 'Scenes', Character: 'Characters', Model: 'Models', Rig: 'Rigs', 'Music video': 'Music videos' };
  let type = 'All', everything = false;

  const draw = () => {
    const list = type === 'All' ? PROJECTS : PROJECTS.filter(p => p.type === type);
    const shown = type === 'All' && !everything ? list.slice(0, FIRST) : list;
    $('#grid').innerHTML = shown.map((p, i) => card(p, type === 'All' && i === 0)).join('');
    $('#grid').classList.toggle('few', shown.length < 3);
    $('.more').hidden = shown.length === list.length;
    document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === type));
  };

  $('#filters').innerHTML = types.map(t => `<button type="button" data-type="${safe(t)}">${safe(plural[t] || t)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (button) { type = button.dataset.type; draw(); }
  });
  $('#show-all').addEventListener('click', () => { everything = true; draw(); });
  draw();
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
  const picture = ([file, caption]) => `<figure>${shot(file, caption)}<figcaption>${safe(caption)}</figcaption></figure>`;

  const player = p => {
    const youtube = p.video.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return youtube
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${youtube[1]}" title="${safe(p.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<video src="${safe(p.video)}" poster="${safe(p.cover)}" controls playsinline preload="metadata"></video>`;
  };

  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return; // links inside the page, not projects
    const i = Math.max(0, PROJECTS.findIndex(p => p.slug === slug));
    const p = PROJECTS[i];
    const gallery = p.gallery || [];

    document.title = `${p.title}, Guruith`;
    const watch = p.youtube ? `https://www.youtube.com/watch?v=${safe(p.youtube)}` : '';
    $('#stage').innerHTML = watch
      ? `<a class="still" href="${watch}" target="_blank" rel="noopener"><img src="${safe(p.cover)}" alt="${safe(p.title)}"><span class="tag">Video</span></a><a class="btn" href="${watch}" target="_blank" rel="noopener">Watch on YouTube</a>`
      : p.video ? player(p) : shot(p.cover, p.title);
    $('#title').textContent = p.title;
    $('#text').textContent = p.text;
    $('#story').innerHTML = (p.story || []).map(part => part.images
      ? `<div class="pictures${part.images.length === 1 ? ' one' : ''}">${part.images.map(picture).join('')}</div>`
      : `<h2>${safe(part.heading)}</h2><p>${safe(part.text)}</p>`).join('');
    $('#gallery').innerHTML = gallery.map(picture).join('');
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
