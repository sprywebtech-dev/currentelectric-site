/**
 * Site behaviour (loaded once from BaseLayout): header slide on scroll, mobile menu,
 * FAQ accordions, the "Text Us" button and the before/after image slider.
 */

/* ---------- Header: hide the top bar once the page scrolls ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Mobile menu (off-canvas) ---------- */
const nav = document.querySelector<HTMLElement>('.nav');
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
if (nav && toggle) {
  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) nav.querySelector<HTMLElement>('[data-nav-close]')?.focus();
    else toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(true));
  nav.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
  });
}

/* ---------- FAQ accordions ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-accordion-button]').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls') || '');
    if (!panel) return;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
  });
});

/* ---------- "Text Us" button ---------- */
document.querySelector('[data-text-us-close]')?.addEventListener('click', () => {
  document.querySelector<HTMLElement>('[data-text-us]')?.setAttribute('hidden', '');
});

/* ---------- Before/after slider ---------- */
document.querySelectorAll<HTMLElement>('[data-compare]').forEach((box) => {
  const range = box.querySelector<HTMLInputElement>('input[type="range"]');
  if (!range) return;
  const set = () => box.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', set);
  set();
});
