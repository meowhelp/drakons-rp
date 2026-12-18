(() => {
  const preloader = document.getElementById('preloader');
  const topbar = document.getElementById('topbar');

  const hidePreloader = () => {
    if (!preloader || preloader.classList.contains('done')) return;
    preloader.classList.add('done');
  };

  window.addEventListener('load', () => {
    setTimeout(hidePreloader, 700);
  });
  setTimeout(hidePreloader, 2500);

  const onScroll = () => {
    if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
