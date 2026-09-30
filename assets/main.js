// Show the top bar's border once the page is scrolled.
const bar = document.querySelector('.topbar');
addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 8), { passive: true });

// Underline the nav link of the section currently in view.
const links = [...document.querySelectorAll('.topnav a')];
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-35% 0px -60% 0px' });
links.forEach(a => io.observe(document.querySelector(a.getAttribute('href'))));
