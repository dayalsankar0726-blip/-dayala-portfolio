// Tablet and mobile menu: when the nav links are hidden (991px and below), a menu button on the left shows them in a panel.
(() => {
  const nav = document.querySelector('.nav-bar');
  const list = nav && nav.querySelector('.nav-bar__ul, .nav-links');
  const resume = nav && [...nav.querySelectorAll('a.btn')].pop();
  if (!list || !resume) return;

  const css = document.createElement('style');
  css.textContent = `
.nav-burger{display:none;margin:0;width:2.75em;height:2.75em;border:var(--line);border-radius:50%;background:var(--light-plus,#fff);color:var(--dark);box-shadow:var(--shadow-sm);cursor:pointer;place-items:center;padding:0;font:inherit}
.nav-burger svg{width:1.2em;height:1.2em;display:block}
.nav-burger .x{display:none}
.nav-burger[aria-expanded="true"] .bars{display:none}
.nav-burger[aria-expanded="true"] .x{display:block}
.nav-menu{display:none;position:absolute;left:0;right:0;top:100%;z-index:150;background:var(--light);border-bottom:var(--line);pointer-events:auto;padding:.75em var(--pad,var(--page-gutter,1.5em)) 1.25em}
.nav-menu.is--open{display:block}
.nav-menu ul{list-style:none;margin:0;padding:0;display:grid;gap:.4em}
.nav-menu a{display:flex;align-items:center;justify-content:space-between;padding:.8em 1.1em;border:var(--line);border-radius:10em;background:var(--light-plus,#fff);color:var(--dark);font-weight:700;font-size:1.1em;text-decoration:none}
.nav-menu a[aria-current="page"]{background:var(--yellow,#F2C14E)}
.nav-menu a::after{content:"\\2192";font-weight:700}
@media (max-width:991px){.nav-burger{display:grid}
  /* Menu on the left, so the logo sits in the centre and Resume stays on the right */
  .nav-logo__wrap{justify-content:center!important;padding-left:0!important}
  .nav-inner > .nav-logo{left:50%!important;transform:translateX(-50%)!important}}
@media (min-width:992px){.nav-menu{display:none!important}}`;
  document.head.append(css);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nav-burger';
  button.setAttribute('aria-label', 'Menu');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'navMenu');
  button.innerHTML = '<svg class="bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  list.before(button);

  const menu = document.createElement('div');
  menu.className = 'nav-menu';
  menu.id = 'navMenu';
  const ul = document.createElement('ul');
  list.querySelectorAll('a').forEach(source => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = source.getAttribute('href');
    a.textContent = source.textContent.trim();
    if (source.getAttribute('aria-current')) a.setAttribute('aria-current', source.getAttribute('aria-current'));
    // Reuse the original link so in-page smooth scrolling keeps working
    a.addEventListener('click', e => { e.preventDefault(); close(); source.click(); });
    li.append(a);
    ul.append(li);
  });
  menu.append(ul);
  nav.append(menu);

  const open = () => { menu.classList.add('is--open'); button.setAttribute('aria-expanded', 'true'); };
  function close() { menu.classList.remove('is--open'); button.setAttribute('aria-expanded', 'false'); }
  button.addEventListener('click', () => menu.classList.contains('is--open') ? close() : open());
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is--open')) { close(); button.focus(); } });
  document.addEventListener('click', e => { if (!menu.contains(e.target) && !button.contains(e.target)) close(); });
  matchMedia('(min-width:992px)').addEventListener('change', close);
})();
