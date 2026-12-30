document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!button || !nav) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('show', open);
  };
  setOpen(false);
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('pointerdown', e => {
    if (button.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !button.contains(e.target)) setOpen(false);
  });
  const reset = () => { if (!mobile.matches) setOpen(false); };
  if (mobile.addEventListener) mobile.addEventListener('change', reset);
  else mobile.addListener(reset);
});
