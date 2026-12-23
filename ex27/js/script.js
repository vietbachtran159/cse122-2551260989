const dialog = document.querySelector('#md');
const describe = button => {
  document.querySelector('#mdTitle').textContent = button.dataset.title;
  document.querySelector('#mdBody').textContent = button.dataset.info;
};
dialog.addEventListener('show.bs.dialog', event => {
  if (event.relatedTarget) describe(event.relatedTarget);
});

// Keep the native dialog usable if the CDN cannot be reached.
document.querySelectorAll('[data-bs-target="#md"]').forEach(button => {
  button.addEventListener('click', () => {
    describe(button);
    requestAnimationFrame(() => {
      if (!dialog.open) dialog.showModal();
    });
  });
});
dialog.querySelectorAll('[data-bs-dismiss]').forEach(button => {
  button.addEventListener('click', () => {
    requestAnimationFrame(() => {
      if (dialog.open) dialog.close();
    });
  });
});
