// Remove referral tagging from shared links without changing the page or its other parameters.
(() => {
  const url = new URL(window.location.href);
  const source = url.searchParams.get('utm_source');
  if (source && /^(?:www\.)?chatgpt\.com$/i.test(source)) {
    url.searchParams.delete('utm_source');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }
})();

document.addEventListener('DOMContentLoaded',()=>{
const button=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
if(button&&nav){const close=()=>{button.setAttribute('aria-expanded','false');nav.classList.remove('show')};button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('show',!expanded)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});window.addEventListener('resize',()=>{if(window.innerWidth>700)close()});}
});
