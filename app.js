const theme = document.querySelector('#theme');
function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-pressed', String(dark));
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
theme.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('fahad-theme', next); } catch (error) {}
  syncTheme();
});
syncTheme();

const nav = [...document.querySelectorAll('nav a')];
function updateNavigation() {
  const active = nav.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * .3).pop() || nav[0];
  const current = scrollY + innerHeight >= document.documentElement.scrollHeight - 3 ? nav.at(-1) : active;
  nav.forEach(link => link === current ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
}
addEventListener('scroll', updateNavigation, { passive: true });
addEventListener('resize', updateNavigation);
updateNavigation();

document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(button.dataset.citation);
    button.textContent = 'Copied ✓';
    status.textContent = 'Citation copied.';
    setTimeout(() => { button.textContent = 'Copy citation'; }, 1800);
  } catch (error) {
    window.prompt('Copy citation', button.dataset.citation);
  }
}));
document.querySelectorAll('.bib').forEach(button => button.addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([button.dataset.bib], { type: 'text/plain;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = button.dataset.filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}));
const examples = [...document.querySelectorAll('[data-example]')];
examples.forEach(button => button.addEventListener('click', () => {
  examples.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  const output = document.querySelector('#arabic-example');
  output.innerHTML = button.dataset.example === 'after' ? 'وصلنا إلى المطار<strong>.</strong> أين بوابة الرحلة<strong>؟</strong>' : 'وصلنا إلى المطار أين بوابة الرحلة';
}));
