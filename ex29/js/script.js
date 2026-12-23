const links = [...document.querySelectorAll('.page-link')];
const last = links.length - 1;
let page = 1;

// The brief supplies five rows and asks for a visual page selector.
links.forEach((link, index) => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const target = index === 0 ? page - 1 : index === last ? page + 1 : index;
    if (target < 1 || target >= last) return;
    page = target;
    links.forEach((item, i) => {
      const disabled = (i === 0 && page === 1) || (i === last && page === last - 1);
      item.parentElement.classList.toggle('disabled', disabled);
      item.parentElement.classList.toggle('active', i === page);
      item.tabIndex = disabled ? -1 : 0;
      item.setAttribute('aria-disabled', String(disabled));
      if (i === page) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  });
});
