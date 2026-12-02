// Mobile navigation toggle
document.querySelectorAll('.menu').forEach((button) => {
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close ×' : 'Menu +';
  };
  button.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
});
