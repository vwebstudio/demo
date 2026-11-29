const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
document.documentElement.classList.add('js');
let lang = 'uk';

const translatable = $$('[data-pl]');
translatable.forEach(el => { el.dataset.uk = el.textContent; });
$$('.lang button').forEach(btn => btn.addEventListener('click', () => {
  lang = btn.dataset.lang;
  document.documentElement.lang = lang;
  translatable.forEach(el => { el.textContent = el.dataset[lang]; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  const status = $('#status');
  if (status) status.textContent = '';
}));

function onScroll() {
  $('#header').classList.toggle('is-solid', scrollY > 40);
  $('#toTop').classList.toggle('is-on', scrollY > innerHeight);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const drawer = $('#drawer');
$('#burger').addEventListener('click', () => drawer.showModal());
drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('a, .drawer__close')) drawer.close(); });

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => io.observe(el));

const box = $('#lightbox');
const big = new Image();
big.alt = '';
$$('.works button').forEach(btn => btn.addEventListener('click', () => {
  big.src = $('img', btn).dataset.full;
  box.append(big);
  box.showModal();
}));
box.addEventListener('click', e => { if (e.target.tagName !== 'IMG') box.close(); });

const form = $('#form');
if (form) {
  const checks = { name: v => v.trim().length > 1, phone: v => v.replace(/\D/g, '').length >= 9 };
  const validate = name => {
    const field = form.elements[name];
    const ok = checks[name](field.value);
    field.closest('label').classList.toggle('is-bad', !ok);
    field.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  Object.keys(checks).forEach(n => form.elements[n].addEventListener('input', () => {
    if (form.elements[n].getAttribute('aria-invalid') === 'true') validate(n);
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(checks).filter(n => !validate(n));
    const status = $('#status');
    status.textContent = '';
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    status.textContent = status.getAttribute(`data-${lang}-msg`);
  });
}
