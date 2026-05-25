/* =========================================================
   AZOR · DEMO · script.js
   GSAP + Lenis + galería filtrable + lightbox + WhatsApp
   ========================================================= */

// Número de WhatsApp del artista
const WHATSAPP = '522291320099';

// ============ DATA: OBRAS ============
// Editar título/año/técnica/dimensiones cuando el cliente los proporcione.
const OBRAS = [
  { id: 1,  src: 'img/obras/obra-01.jpg', titulo: 'Sin título I',    anio: 2025, tecnica: 'Acrílico sobre tela', dim: '50 × 70 cm',  price: 1059,  status: 'available' },
  { id: 2,  src: 'img/obras/obra-02.jpg', titulo: 'Sin título II',   anio: 2025, tecnica: 'Acrílico sobre tela', dim: '50 × 70 cm',  price: 1100,  status: 'available' },
  { id: 3,  src: 'img/obras/obra-03.jpg', titulo: 'Sin título III',  anio: 2025, tecnica: 'Acrílico sobre tela', dim: '60 × 80 cm',  price: 1300,  status: 'available' },
  { id: 4,  src: 'img/obras/obra-04.jpg', titulo: 'Sin título IV',   anio: 2025, tecnica: 'Técnica mixta',       dim: '80 × 100 cm', price: 4879,  status: 'available' },
  { id: 5,  src: 'img/obras/obra-05.jpg', titulo: 'Sin título V',    anio: 2025, tecnica: 'Técnica mixta',       dim: '80 × 100 cm', price: 6700,  status: 'available' },
  { id: 6,  src: 'img/obras/obra-06.jpg', titulo: 'Sin título VI',   anio: 2025, tecnica: 'Óleo sobre lino',     dim: '100 × 120 cm',price: 14700, status: 'available' },
  { id: 7,  src: 'img/obras/obra-07.jpg', titulo: 'Sin título VII',  anio: 2024, tecnica: 'Acrílico sobre tela', dim: '60 × 80 cm',  price: null,  status: 'sold' },
  { id: 8,  src: 'img/obras/obra-08.jpg', titulo: 'Sin título VIII', anio: 2024, tecnica: 'Acrílico sobre tela', dim: '60 × 80 cm',  price: null,  status: 'sold' },
  { id: 9,  src: 'img/obras/obra-09.jpg', titulo: 'Sin título IX',   anio: 2024, tecnica: 'Acrílico sobre tela', dim: '50 × 70 cm',  price: null,  status: 'sold' },
  { id: 10, src: 'img/obras/obra-10.jpg', titulo: 'Sin título X',    anio: 2024, tecnica: 'Acrílico sobre tela', dim: '50 × 70 cm',  price: null,  status: 'sold' },
];

const STATE = { filter: 'all', lbIndex: 0 };
const fmt = (n) => `$${n.toLocaleString('es-MX')} MXN`;

// ============ RENDER GALERÍA ============
function renderObras() {
  const grid = document.getElementById('obrasGrid');
  grid.innerHTML = OBRAS.map((o, i) => `
    <article class="obra ${o.status === 'sold' ? 'obra--sold' : ''}" data-status="${o.status}" data-index="${i}">
      <div class="obra__imgWrap">
        <img class="obra__img" src="${o.src}" alt="${o.titulo} — Azor" loading="lazy" />
        <span class="obra__badge">${o.status === 'sold' ? 'Vendida' : 'Disponible'}</span>
      </div>
      <div class="obra__info">
        <span class="obra__num">${String(o.id).padStart(2, '0')} / 10</span>
        <div class="obra__main">
          <h3 class="obra__title">${o.titulo}</h3>
          <p class="obra__meta">${o.tecnica} · ${o.dim}</p>
        </div>
        <span class="obra__price">${o.status === 'sold' ? 'Vendida' : fmt(o.price)}</span>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.obra').forEach(el => {
    el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index)));
  });
}

// ============ FILTROS ============
function applyFilter(f) {
  STATE.filter = f;
  document.querySelectorAll('.filter').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === f);
  });
  document.querySelectorAll('.obra').forEach(el => {
    const show = f === 'all' || el.dataset.status === f;
    el.classList.toggle('obra--hidden', !show);
  });
  ScrollTrigger.refresh();
}

// ============ LIGHTBOX ============
function openLightbox(index) {
  const visible = OBRAS
    .map((o, i) => ({ ...o, originalIndex: i }))
    .filter(o => STATE.filter === 'all' || o.status === STATE.filter);
  const arrIndex = visible.findIndex(o => o.originalIndex === index);
  STATE.lbIndex = arrIndex >= 0 ? arrIndex : 0;
  STATE.lbVisible = visible;

  renderLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function navLightbox(delta) {
  const len = STATE.lbVisible.length;
  STATE.lbIndex = (STATE.lbIndex + delta + len) % len;
  renderLightbox();
}

function renderLightbox() {
  const o = STATE.lbVisible[STATE.lbIndex];
  if (!o) return;

  const img = document.getElementById('lbImg');
  img.style.opacity = 0;
  setTimeout(() => {
    img.src = o.src;
    img.alt = o.titulo;
    img.style.opacity = 1;
  }, 200);

  const info = document.getElementById('lbInfo');
  const isSold = o.status === 'sold';
  const waMsg = `Hola Azor 👋, me interesa la obra "${o.titulo}" (${o.dim}). ¿Sigue disponible?`;
  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waMsg)}`;

  info.innerHTML = `
    <span class="eyebrow"><span class="dot"></span> ${String(o.id).padStart(2, '0')} / 10 · Azor</span>
    <h3 class="lb-title">${o.titulo}</h3>
    <ul class="lb-specs">
      <li><strong>Año</strong><span>${o.anio}</span></li>
      <li><strong>Técnica</strong><span>${o.tecnica}</span></li>
      <li><strong>Dimensiones</strong><span>${o.dim}</span></li>
      <li><strong>Estado</strong><span>${isSold ? 'Vendida' : 'Disponible'}</span></li>
    </ul>
    ${isSold
      ? `<div class="lb-price sold">Pieza no disponible</div>
         <a class="lb-cta disabled"><i class="fa-solid fa-circle-check"></i> Vendida</a>`
      : `<div class="lb-price">${fmt(o.price)}</div>
         <a href="${waUrl}" target="_blank" class="lb-cta">
           <i class="fa-brands fa-whatsapp"></i>
           Consultar esta obra
         </a>`
    }
  `;
}

// ============ MAIN ============
window.addEventListener('load', () => {
  // Loader
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hide'), 1100);

  // Render
  renderObras();

  // Filtros
  document.querySelectorAll('.filter').forEach(b => {
    b.addEventListener('click', () => applyFilter(b.dataset.filter));
  });

  // Lightbox controles
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => navLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => navLightbox(1));
  document.getElementById('lbImg').style.transition = 'opacity 0.3s ease';
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navLightbox(-1);
    if (e.key === 'ArrowRight') navLightbox(1);
  });

  // Mobile menu
  const burger = document.getElementById('burger');
  const mm = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mm.classList.toggle('open');
  });
  mm.querySelectorAll('a').forEach(l => l.addEventListener('click', () => {
    burger.classList.remove('open');
    mm.classList.remove('open');
  }));

  // Lenis smooth scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  gsap.registerPlugin(ScrollTrigger);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Nav scrolled
  ScrollTrigger.create({
    start: 'top -50',
    end: 99999,
    toggleClass: { className: 'scrolled', targets: document.getElementById('nav') },
  });

  // Hero animation
  const heroTl = gsap.timeline({ delay: 1.2 });
  heroTl
    .to('.hero__title .word span', { y: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out' })
    .to('[data-reveal]', { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'expo.out' }, '-=0.6');

  // Reveals on scroll
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, {
      y: 50, opacity: 0, duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
  gsap.utils.toArray('.eyebrow').forEach(el => {
    gsap.from(el, {
      y: 20, opacity: 0, duration: 0.8, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });

  // Manifest reveal
  gsap.from('.manifest__text', {
    y: 60, opacity: 0, duration: 1.4, ease: 'expo.out',
    scrollTrigger: { trigger: '.manifest__text', start: 'top 80%' },
  });
  gsap.from('.manifest__signature', {
    opacity: 0, duration: 1, delay: 0.3, ease: 'expo.out',
    scrollTrigger: { trigger: '.manifest__signature', start: 'top 90%' },
  });

  // Obras reveal stagger
  gsap.utils.toArray('.obra').forEach((el, i) => {
    gsap.from(el, {
      y: 60, opacity: 0, duration: 1, delay: (i % 3) * 0.08, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  // Artista
  gsap.from('.artista__text p', {
    y: 30, opacity: 0, duration: 1, stagger: 0.15, ease: 'expo.out',
    scrollTrigger: { trigger: '.artista__text', start: 'top 80%' },
  });
  gsap.from('.artista__photo', {
    x: 40, opacity: 0, duration: 1.4, ease: 'expo.out',
    scrollTrigger: { trigger: '.artista__photo', start: 'top 80%' },
  });

  // Contacto
  gsap.from('.contacto__btns', {
    y: 30, opacity: 0, duration: 1, delay: 0.3, ease: 'expo.out',
    scrollTrigger: { trigger: '.contacto__btns', start: 'top 90%' },
  });

  // Smooth anchors
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const t = document.querySelector(href);
        if (t) lenis.scrollTo(t, { offset: -80, duration: 1.5 });
      }
    });
  });

  ScrollTrigger.refresh();
});
