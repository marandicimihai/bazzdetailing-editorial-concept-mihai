const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  menu.querySelector('span').textContent = '+';
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  menu.querySelector('span').textContent = open ? '−' : '+';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
// Move keyboard focus with the useful in-page navigation, without a simulated enquiry.
document.querySelectorAll('a[href="#servicii"], a[href="#contact"]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const target = link.hash === '#servicii'
      ? document.querySelector('#services-title')
      : document.querySelector('.footer-label');
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    document.querySelector(link.hash).scrollIntoView({block: 'start'});
    target.focus({preventScroll: true});
  });
});
