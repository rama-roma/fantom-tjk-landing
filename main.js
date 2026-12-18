if (window.lucide) lucide.createIcons();

const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

// reveal on scroll
const io = new IntersectionObserver((es) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// mobile menu
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = '<i data-lucide="' + (open ? 'x' : 'menu') + '"></i>';
  if (window.lucide) lucide.createIcons();
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// gentle parallax
const px = document.querySelector('[data-parallax]');
if (px && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const k = parseFloat(px.dataset.parallax);
  addEventListener('scroll', () => {
    if (scrollY < 900) px.style.transform = 'translateY(' + (scrollY * k * -1) + 'px)';
  }, { passive: true });
}

// request form -> WhatsApp
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = 'Запрос с сайта Fantom Presents\nОрганизация: ' + f.get('org') + '\nТелефон: ' + f.get('phone') + '\nЗадача: ' + (f.get('msg') || '—');
  open('https://wa.me/992203333377?text=' + encodeURIComponent(text), '_blank', 'noopener');
});
