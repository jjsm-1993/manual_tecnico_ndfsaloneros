(function(){
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('toggleNav');
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      nav.classList.toggle('nav--open');
    });
  }

  // Highlight active section in nav
  const links = Array.from(document.querySelectorAll('.nav a'));
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        links.forEach(l=>l.classList.toggle('is-active', l.getAttribute('href')==='#'+e.target.id));
      }
    });
  }, {rootMargin: '-20% 0px -70% 0px', threshold: 0.02});

  sections.forEach(s=>obs.observe(s));

  // Copy buttons for code blocks
  document.querySelectorAll('[data-copy]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const sel = btn.getAttribute('data-copy');
      const pre = document.querySelector(sel);
      if(!pre) return;
      const text = pre.innerText;
      try{
        await navigator.clipboard.writeText(text);
        const old = btn.textContent;
        btn.textContent = 'Copiado ✓';
        setTimeout(()=>btn.textContent = old, 900);
      }catch{
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        const old = btn.textContent;
        btn.textContent = 'Copiado ✓';
        setTimeout(()=>btn.textContent = old, 900);
      }
    });
  });

  // Image modal
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('imgModalImg');
  const modalCap = document.getElementById('imgModalCap');
  const close = document.getElementById('imgModalClose');

  function openModal(src, caption){
    if(!modal || !modalImg) return;
    modal.classList.add('open');
    modalImg.src = src;
    modalCap.textContent = caption || '';
    document.body.style.overflow = 'hidden';
  }

  function closeModal(){
    if(!modal) return;
    modal.classList.remove('open');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('img[data-modal]').forEach(img=>{
    img.addEventListener('click', ()=> openModal(img.getAttribute('src'), img.getAttribute('alt')));
  });

  if(close) close.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });
})();
