'use strict';

/* ---------- Joriy yil ---------- */
document.getElementById('yil').textContent = new Date().getFullYear();

/* ---------- Telefon menyusi ---------- */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('menyu');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Yopish' : 'Menyu';
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

/* ---------- Menyuda hozirgi bo‘limni belgilash ---------- */
const navLinks = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = navLinks.find((item) => item.hash === '#' + entry.target.id);
    if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -54% 0px' });

navLinks.forEach((link) => sectionObserver.observe(document.querySelector(link.hash)));

/* ---------- Hali kiritilmagan havolalar ----------
   index.html ichida [BELGI] turgan havola noto‘g‘ri sahifa ochmaydi, eslatma chiqaradi.
   Belgini haqiqiy manzilga almashtirsangiz, havola o‘zi ishlay boshlaydi. */
const toast = document.getElementById('xabar');
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 4000);
}

document.querySelectorAll('a[href^="["], a[href^="mailto:["]').forEach((link) => {
  const mark = link.getAttribute('href').replace('mailto:', '');
  const remind = () => showToast(`Havola hali qo‘shilmagan. index.html faylida ${mark} belgisini almashtiring.`);

  link.dataset.missing = mark;
  link.removeAttribute('href');
  link.setAttribute('role', 'link');
  link.setAttribute('aria-disabled', 'true');
  link.tabIndex = 0;
  link.addEventListener('click', remind);
  link.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') remind();
  });
});

/* ---------- Sahifa surilganda: menyu foni, manzara va katta yozuv ---------- */
const header = document.querySelector('.header');
const hero = document.querySelector('.hero');
const heroImg = document.querySelector('.hero-img');
const drift = document.querySelector('.drift');
const driftText = drift.firstElementChild;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
let waiting = false;

function onScroll() {
  waiting = false;
  const y = window.scrollY;
  header.classList.toggle('is-solid', y > hero.offsetHeight - header.offsetHeight - 8);
  if (calm.matches) return;

  // Manzara matndan sekinroq suriladi
  if (y < hero.offsetHeight) heroImg.style.transform = `translateY(${y * 0.28}px)`;

  // Ism yozilgan katta qator yon tomonga siljiydi
  const box = drift.getBoundingClientRect();
  if (box.top < window.innerHeight && box.bottom > 0) {
    const progress = (window.innerHeight - box.top) / (window.innerHeight + box.height);
    driftText.style.transform = `translateX(${-progress * 30}%)`;
  }
}

window.addEventListener('scroll', () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(onScroll);
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- Bosh sarlavha hech qachon ekrandan chiqib ketmasin ----------
   Shrift yuklanmay, o‘rniga kengroq shrift ishlasa, harflar shunga qarab kichrayadi. */
const heroTitle = document.querySelector('.hero-title');
const lines = [...heroTitle.querySelectorAll('.line')];

function fitTitle() {
  heroTitle.style.removeProperty('--h');
  const room = heroTitle.clientWidth;
  const needed = Math.max(...lines.map((line) => line.offsetWidth + Math.max(0, parseFloat(getComputedStyle(line).marginLeft))));
  if (needed > room) {
    const size = parseFloat(getComputedStyle(lines[0]).fontSize);
    heroTitle.style.setProperty('--h', `${Math.floor(size * room / needed)}px`);
  }
}

fitTitle();
window.addEventListener('resize', fitTitle);
document.fonts.addEventListener('loadingdone', fitTitle);
