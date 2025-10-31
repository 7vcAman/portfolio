document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  function showTab(id) {
    tabContents.forEach(c => {
      if (c.id === id) c.classList.remove('hidden'); 
      else c.classList.add('hidden');
    });
    tabButtons.forEach(b => {
      b.classList.toggle('text-accent', b.dataset.tab === id);
      b.setAttribute('aria-selected', b.dataset.tab === id ? 'true' : 'false');
    });
  }

  showTab('about');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      showTab(btn.dataset.tab);
      const contentTop = document.querySelector('#tab-contents').getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: contentTop, behavior: 'smooth' });
    });
  });

  function setTheme(isLight) {
    if (isLight) {
      body.classList.add('light');
      themeToggle.textContent = '☀️';
      localStorage.setItem('site-theme', 'light');
    } else {
      body.classList.remove('light');
      themeToggle.textContent = '🌙';
      localStorage.setItem('site-theme', 'dark');
    }
  }

  const saved = localStorage.getItem('site-theme');
  setTheme(saved === 'light');

  themeToggle.addEventListener('click', () => {
    setTheme(!body.classList.contains('light'));
  });

  const contactForm = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Message ready to send (demo).';
      status.classList.add('text-accent');
      setTimeout(() => {
        status.textContent = '';
        contactForm.reset();
      }, 2000);
    });
  }
});
