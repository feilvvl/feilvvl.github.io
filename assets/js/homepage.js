const themeButton = document.querySelector('.theme');

function updateTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

updateTheme(document.documentElement.dataset.theme);
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  updateTheme(preference);
  try { localStorage.setItem('appearance', preference); } catch {}
});
systemTheme.addEventListener('change', event => {
  if (followSystem && !preference) updateTheme(event.matches ? 'dark' : 'light');
});

const views = document.querySelector('.views');
const papers = document.querySelector('.publications');
views.hidden = false;
views.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice) return;
  papers.classList.toggle('grid', choice.dataset.view === 'grid');
  for (const button of views.children) {
    button.setAttribute('aria-pressed', button === choice);
  }
});

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 100) active = i;
  });
  // Several headings can share a row or land at the end of the page.
  const target = links.findIndex(link => link.hash === location.hash);
  if (bottom) active = links.length - 1;
  if (target >= 0) {
    const top = sections[target].getBoundingClientRect().top;
    if (top >= 0 && (top <= 100 || (bottom && top < innerHeight))) active = target;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('hashchange', highlightSection);
window.addEventListener('resize', highlightSection);
