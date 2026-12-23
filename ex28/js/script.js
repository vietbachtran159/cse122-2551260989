// Bootstrap owns the controls when its module loads.
const bundle = document.querySelector('script[src*="bootstrap.bundle"]');
let offline = false;
bundle.addEventListener('error', () => { offline = true; });

window.addEventListener('load', () => {
  if (!offline) return;
  const track = document.querySelector('.carousel-inner');
  const dots = [...document.querySelectorAll('[data-bs-slide-to]')];
  const index = () => Math.round(track.scrollLeft / track.clientWidth);
  const select = i => {
    track.scrollLeft = ((i + dots.length) % dots.length) * track.clientWidth;
  };
  track.addEventListener('scroll', () => {
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index());
      dot.setAttribute('aria-current', String(i === index()));
      track.children[i].classList.toggle('active', i === index());
    });
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
  document.querySelectorAll('[data-bs-slide]').forEach(button => {
    button.addEventListener('click', () => select(index() + (button.dataset.bsSlide === 'next' ? 1 : -1)));
  });

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      const pane = document.querySelector(item.dataset.bsTarget);
      pane.classList.toggle('active', active);
      pane.classList.toggle('show', active);
    });
  }));
});
