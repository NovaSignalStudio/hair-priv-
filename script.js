
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hide'), 350);

  const revealItems = document.querySelectorAll('.section, .atelier, .gallery-section, .booking-strip, .contact');
  revealItems.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  revealItems.forEach(el => io.observe(el));
});
