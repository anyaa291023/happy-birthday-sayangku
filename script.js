(function(){
  const pages = Array.from(document.querySelectorAll('.page'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const btnOpen = document.getElementById('btnOpen');
  let current = 0;

  // build dots
  pages.forEach((_, i)=>{
    const d = document.createElement('button');
    d.className = 'dot' + (i===0 ? ' active' : '');
    d.setAttribute('aria-label', 'ke halaman ' + (i+1));
    d.addEventListener('click', ()=>goTo(i));
    dotsWrap.appendChild(d);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(index){
    if(index < 0 || index >= pages.length || index === current) return;
    pages[current].classList.remove('active');
    pages[current].classList.add('leaving');
    setTimeout(()=> pages[current].classList.remove('leaving'), 600);
    current = index;
    pages[current].classList.add('active');
    dots.forEach((d,i)=> d.classList.toggle('active', i===current));
  }

  prevBtn.addEventListener('click', ()=> goTo(current-1));
  nextBtn.addEventListener('click', ()=> goTo(current+1));
  btnOpen.addEventListener('click', ()=> goTo(1));

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') goTo(current+1);
    if(e.key === 'ArrowLeft') goTo(current-1);
  });

  // ---------- image fallback for gallery photos ----------
  document.querySelectorAll('.gallery img[data-src]').forEach(img=>{
    const src = img.getAttribute('data-src');
    const test = new Image();
    test.onload = ()=>{ img.src = src; };
    test.onerror = ()=>{
      const ph = document.createElement('div');
      ph.className = 'img-placeholder';
      ph.textContent = 'taruh foto di ' + src;
      img.replaceWith(ph);
    };
    test.src = src;
  });

  // ---------- video fallback ----------
  const video = document.getElementById('mainVideo');
  const videoFallback = document.getElementById('videoFallback');
  if(video){
    video.addEventListener('error', ()=>{ videoFallback.style.display='flex'; });
    video.addEventListener('loadeddata', ()=>{ videoFallback.style.display='none'; });
    // if metadata never loads (no file), show fallback after a short wait
    setTimeout(()=>{
      if(video.readyState === 0){ videoFallback.style.display='flex'; }
    }, 900);
  }

  // ---------- confetti ----------
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#FFB3D1','#FFD166','#C8F4DE','#BFE3FF','#E85D8F'];
  let particles = [];
  let animId = null;

  function burst(){
    particles = [];
    for(let i=0;i<160;i++){
      particles.push({
        x: canvas.width/2,
        y: canvas.height/2,
        vx: (Math.random()-0.5)*14,
        vy: (Math.random()-1.4)*14,
        size: 5 + Math.random()*6,
        color: colors[Math.floor(Math.random()*colors.length)],
        rot: Math.random()*Math.PI*2,
        vr: (Math.random()-0.5)*0.3,
        life: 0
      });
    }
    if(!animId) animate();
  }

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive = false;
    particles.forEach(p=>{
      p.vy += 0.28;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life++;
      if(p.y < canvas.height+20) alive = true;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      ctx.restore();
    });
    if(alive){
      animId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      animId = null;
    }
  }

  const btnConfetti = document.getElementById('btnConfetti');
  if(btnConfetti){
    btnConfetti.addEventListener('click', burst);
  }
})();
