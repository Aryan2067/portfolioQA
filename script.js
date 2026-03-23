const themeToggle = document.getElementById('themeToggle');

function setTheme(mode) {
  document.body.classList.toggle('dark-mode', mode === 'dark');
  localStorage.setItem('qaPortfolioTheme', mode);
  themeToggle.textContent = mode === 'dark' ? 'Light Mode' : 'Dark Mode';
}

themeToggle.addEventListener('click', () => {
  const current = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

const savedTheme = localStorage.getItem('qaPortfolioTheme') || 'light';
setTheme(savedTheme);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    if (entry.target.classList.contains('skill-item')) {
      const bar = entry.target.querySelector('.bar');
      const value = bar?.dataset.value;
      if (value) bar.style.width = `${value}%`;
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-item').forEach(item => observer.observe(item));

document.querySelectorAll('.top-nav a').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

console.log('QA Portfolio Loaded');