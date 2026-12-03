const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

nav
  ?.querySelectorAll('a')
  .forEach((a) =>
    a.addEventListener('click', () => nav.classList.remove('open')),
  );

document.querySelectorAll('a[href*="wa.me"]').forEach((a) =>
  a.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      gtag('event', 'whatsapp_booking_click', {
        link_url: a.href,
        page_location: location.href,
      });
    }
  }),
);

const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }),
  { threshold: 0.12 },
);

document.querySelectorAll('.reveal').forEach((element) => io.observe(element));

const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.gallery-item');

filters.forEach((button) =>
  button.addEventListener('click', () => {
    filters.forEach((filter) => filter.classList.remove('active'));
    button.classList.add('active');
    items.forEach((item) => {
      item.hidden =
        button.dataset.filter !== 'all' &&
        item.dataset.category !== button.dataset.filter;
    });
  }),
);

const box = document.querySelector('.lightbox');
const boxImg = box?.querySelector('img');

items.forEach((item) =>
  item.addEventListener('click', () => {
    boxImg.src = item.querySelector('img').src;
    boxImg.alt = item.querySelector('img').alt;
    box.classList.add('open');
    box.querySelector('button').focus();
  }),
);

function closeBox() {
  box?.classList.remove('open');

  if (boxImg) {
    boxImg.src = '';
  }
}

box?.querySelector('button').addEventListener('click', closeBox);

box?.addEventListener('click', (event) => {
  if (event.target === box) {
    closeBox();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeBox();
  }
});
