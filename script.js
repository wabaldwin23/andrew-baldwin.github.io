
(function(){
  // Theme toggle
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if(saved){ root.setAttribute('data-theme', saved); btn.setAttribute('aria-pressed', saved==='dark'); }
  btn && btn.addEventListener('click',()=>{
    const current = root.getAttribute('data-theme')==='dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
    btn.setAttribute('aria-pressed', current==='dark');
  });

  // Publications live filter
  const input = document.getElementById('pubSearch');
  const items = Array.from(document.querySelectorAll('.pub'));
  if(input){
    input.addEventListener('input', function(){
      const q = this.value.trim().toLowerCase();
      items.forEach(li =>{
        const text = li.textContent.toLowerCase() + ' ' + (li.getAttribute('data-keywords')||'');
        li.style.display = q==='' || text.indexOf(q) > -1 ? '' : 'none';
      });
    });
  }

  // Email obfuscation
  const el = document.getElementById('emailLink');
  if(el){
    const user = 'w.a.baldwin';
    const host = 'durham.ac.uk';
    el.textContent = user + '@' + host;
    el.href = 'mailto:' + user + '@' + host;
  }
})();
