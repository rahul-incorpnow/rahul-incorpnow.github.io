
// basic JS for nav active state and simple form handler
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a[data-href]').forEach(a=>{
    const href = a.getAttribute('data-href');
    if ((path === '' && href === 'index.html') || path === href) a.classList.add('active');
  });
})();
function handleContactSubmit(e){
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  // Basic validation
  if(!data.name || !data.email){ alert('Please fill Name and Email.'); return; }
  const pre = document.getElementById('contact-result');
  pre.textContent = JSON.stringify({ status:'OK', received:data, at:new Date().toISOString() }, null, 2);
  form.reset();
}

// --- UI Enhancements ---
document.addEventListener('DOMContentLoaded', () => {
  // Sticky nav shadow
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if(window.scrollY > 10) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
    // progress
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const p = document.getElementById('progress'); if (p) p.style.width = Math.max(0, (window.scrollY / docH) * 100) + '%';
    // back to top
    const toTop = document.getElementById('toTop'); if (toTop) toTop.classList.toggle('visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll); onScroll();

  // Scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    })
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Card mouse highlight
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('mousemove', (e)=>{
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      card.style.setProperty('--mx', x + '%');
    });
  });

  // Slider
  document.querySelectorAll('.slider').forEach(slider => {
    const track = slider.querySelector('.slides');
    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.dot');
    let idx = 0, timer;

    function go(i){
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx*100}%)`;
      dots.forEach((d,di)=>d.classList.toggle('active', di===idx));
    }
    function next(){ go(idx+1) }
    function prev(){ go(idx-1) }

    // Auto play
    function start(){ timer = setInterval(next, 4000) }
    function stop(){ clearInterval(timer) }
    start();
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);

    slider.querySelector('.next')?.addEventListener('click', next);
    slider.querySelector('.prev')?.addEventListener('click', prev);
    dots.forEach((d,di)=>d.addEventListener('click', ()=>go(di)));

    go(0);
  });

  // Back to top
  document.getElementById('toTop')?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // Parallax blobs (mild)
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    blobs.forEach((b, i)=>{
      const speed = (i+1) * 0.06;
      b.style.transform = `translateY(${y*speed}px)`;
    });
  });
});
