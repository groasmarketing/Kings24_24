document.addEventListener('DOMContentLoaded',()=>{
const button=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
if(button&&nav){const close=()=>{button.setAttribute('aria-expanded','false');nav.classList.remove('show')};button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('show',!expanded)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});window.addEventListener('resize',()=>{if(window.innerWidth>700)close()});}
});
