(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('toggleBtn');
  const label = document.getElementById('themeLabel');

  function applyTheme(theme){
    if(theme === 'dark'){
      root.setAttribute('data-theme','dark');
      label.textContent = 'Sombre';
    } else if(theme === 'light'){
      root.removeAttribute('data-theme');
      label.textContent = 'Clair';
    } else {
      const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if(prefers){
        root.setAttribute('data-theme','dark');
        label.textContent = 'Système';
      } else {
        root.removeAttribute('data-theme');
        label.textContent = 'Système';
      }
    }
  }

  const saved = localStorage.getItem('site-theme');
  applyTheme(saved || 'auto');

  toggle.addEventListener('click', () => {
    const current = localStorage.getItem('site-theme') || 'auto';
    const next = current === 'auto' ? 'dark' : (current === 'dark' ? 'light' : 'auto');
    localStorage.setItem('site-theme', next);
    applyTheme(next);
  });

  document.querySelectorAll('.card').forEach((c,i)=>{
    c.style.animationDelay = (i*90)+'ms';
    c.classList.add('fade-in');
  });
})();
