// The blog page: every project, with the written posts from posts.js mixed in between.
(() => {
  const posts = window.POSTS || [];
  const body = $('#blog-body');
  const shade = (src, plus) => `<span class="card-picture">${src}${plus ? `<span class="tag more-pics">+${safe(plus)}</span>` : ''}</span>`;
  const row = ({ href, picture: pic, plus, date, title, role, hook, tags }) => `
    <a class="row" ${href}>
      ${shade(pic, plus)}
      <span class="row-text">
        <span class="row-date">${safe(date || 'Date to come')}</span>
        <span class="card-name">${title}</span>
        ${role ? `<span class="row-role">${safe(role)}</span>` : ''}
        <span class="row-hook">${safe(hook)}</span>
        <span class="tags">${tags}</span>
      </span>
    </a>`;
  const project = p => row({ href: goes(p), picture: picture(p, true), plus: p.plus, date: p.date,
    title: safe(p.title) + (p.by ? `<span class="card-by"> \u2013 ${safe(p.by)}</span>` : ''), role: p.role, hook: p.text, tags: chips(p) });
  const written = p => row({ href: `href="${safe(p.page || 'blog.html#' + p.slug)}"`, picture: `<img src="${safe(p.pictures[0])}" alt="" loading="lazy">`,
    plus: p.plus, date: p.date, title: safe(p.title), hook: p.hook, tags: '<span class="tag">Post</span>' });

  const list = () => {
    // Everything is ordered by its date, newest first. Anything without a date goes after, in file order.
    const when = item => Date.parse(item.date) || 0;
    const byDate = (a, b) => when(b) - when(a);
    const newest = posts.find(p => p.newest);
    const latest = [...PROJECTS].filter(when).sort(byDate)[0];
    // a project that already has a written post shows only as the post
    const items = PROJECTS.filter(p => p !== latest && !posts.some(x => x.slug === p.slug)).map(p => ({ date: p.date, html: project(p) }));
    posts.filter(p => p !== newest).sort((a, b) => b.after - a.after)
      .forEach(p => items.splice(p.after, 0, { date: p.date, html: written(p) }));
    const rows = items.sort(byDate).map(item => item.html);
    const top = newest ? `<section class="newest"><h2>NEWEST!</h2>${written(newest)}${latest ? project(latest) : ''}</section><div class="squiggle" aria-hidden="true"></div>` : '';
    return `${top}<div class="posts">${rows.join('')}</div>`;
  };
  const one = p => {
    const img = src => `<img src="${safe(src)}" alt="">`;
    const [big, ...rest] = p.pictures;
    return `<div class="collage${rest.length ? '' : ' solo'}">${img(big)}${rest.length ? `<div class="collage-small">${rest.slice(0, 4).map(img).join('')}</div>` : ''}</div>
      <div class="post-head"><p class="row-date">${safe(p.date || 'Date to come')}</p><h2>${safe(p.title)}</h2></div>
      <div class="story">${p.story.map(s => `<h2>${safe(s.heading)}</h2><p>${safe(s.text)}</p>`).join('')}</div>
      <p class="more"><a class="btn" href="blog.html">All posts</a></p>`;
  };
  const open = () => {
    const slug = location.hash.slice(1);
    if (slug === 'contact' || slug === 'top') return;
    const p = posts.find(x => x.slug === slug);
    body.innerHTML = p ? one(p) : list();
    $('.blog-title').hidden = !!p;
    scrollTo({ top: 0, behavior: 'instant' });
  };
  addEventListener('hashchange', open);
  open();
})();
