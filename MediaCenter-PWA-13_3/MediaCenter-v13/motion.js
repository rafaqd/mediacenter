'use strict';
/* 11.1 · Destacado que rota solo cada 9 s (se pausa con el cursor encima, en otra pestaña, con ventanas abiertas o si reduces el movimiento). */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let over=false;document.addEventListener('pointerover',e=>{over=!!e.target.closest?.('.hero')});setInterval(()=>{if(document.hidden||over||scrollY>240||document.querySelector('.hero:focus-within')||document.querySelector('dialog[open]'))return;const d=[...document.querySelectorAll('.hero-dots button')];if(d.length<2)return;const i=d.findIndex(b=>b.classList.contains('active'));changeFeature((i+1)%d.length)},9000)})();
window.addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>32),{passive:true});
