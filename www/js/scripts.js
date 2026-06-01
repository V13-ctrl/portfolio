(function () {
  var canvas = document.getElementById('nokey'), ctx = canvas.getContext('2d'), can_w, can_h;
  var BALL_NUM = 80, ball_color = { r:0, g:220, b:220 }, R = 2, balls = [], alpha_f = 0.03,
      link_line_width = 0.8, dis_limit = 260, mouse_in = false,
      mouse_ball = { x:0, y:0, vx:0, vy:0, r:0, type:'mouse' };
  window._canvasBallColor = ball_color;
  function rnd(a,b){return Math.random()*(b-a)+a;}
  function rndItem(a){return a[Math.floor(Math.random()*a.length)];}
  function rndSide(l){return Math.ceil(Math.random()*l);}
  function spd(pos){
    var mn=-0.3,mx=0.3;
    switch(pos){
      case 'top':    return [rnd(mn,mx),rnd(0.05,mx)];
      case 'right':  return [rnd(mn,-0.05),rnd(mn,mx)];
      case 'bottom': return [rnd(mn,mx),rnd(mn,-0.05)];
      case 'left':   return [rnd(0.05,mx),rnd(mn,mx)];
    }
  }
  function newBall(){
    var pos=rndItem(['top','right','bottom','left']),s=spd(pos);
    var b={vx:s[0],vy:s[1],r:R,alpha:1,phase:rnd(0,10)};
    switch(pos){
      case 'top':    b.x=rndSide(can_w);b.y=-R;break;
      case 'right':  b.x=can_w+R;b.y=rndSide(can_h);break;
      case 'bottom': b.x=rndSide(can_w);b.y=can_h+R;break;
      case 'left':   b.x=-R;b.y=rndSide(can_h);break;
    }
    return b;
  }
  function draw(){
    ctx.clearRect(0,0,can_w,can_h);
    var nb=[];
    balls.forEach(function(b){
      if(!b.type){
        ctx.fillStyle='rgba('+ball_color.r+','+ball_color.g+','+ball_color.b+','+b.alpha+')';
        ctx.beginPath();ctx.arc(b.x,b.y,R,0,Math.PI*2,true);ctx.closePath();ctx.fill();
      }
      b.x+=b.vx;b.y+=b.vy;
      if(b.x>-50&&b.x<can_w+50&&b.y>-50&&b.y<can_h+50)nb.push(b);
      b.phase+=alpha_f;b.alpha=Math.abs(Math.cos(b.phase));
    });
    balls=nb;
    for(var i=0;i<balls.length;i++){
      for(var j=i+1;j<balls.length;j++){
        var dx=balls[i].x-balls[j].x,dy=balls[i].y-balls[j].y;
        var fr=Math.sqrt(dx*dx+dy*dy)/dis_limit;
        if(fr<1){ctx.strokeStyle='rgba(150,150,150,'+(1-fr)+')';ctx.lineWidth=link_line_width;ctx.beginPath();ctx.moveTo(balls[i].x,balls[i].y);ctx.lineTo(balls[j].x,balls[j].y);ctx.stroke();ctx.closePath();}
      }
    }
    if(balls.length<BALL_NUM)balls.push(newBall());
    requestAnimationFrame(draw);
  }
  function init(){canvas.width=can_w=window.innerWidth;canvas.height=can_h=window.innerHeight;}
  window.addEventListener('resize',init);
  window.addEventListener('mousemove',function(e){mouse_ball.x=e.clientX;mouse_ball.y=e.clientY;if(!mouse_in){mouse_in=true;if(!balls.includes(mouse_ball))balls.push(mouse_ball);}});
  window.addEventListener('mouseleave',function(){mouse_in=false;balls=balls.filter(function(b){return !b.type;});});
  document.addEventListener('click',function(e){
    if(window.matchMedia('(hover: none)').matches)return;
    var cx=e.clientX,cy=e.clientY,FORCE=6,RADIUS=300;
    balls.forEach(function(b){
      if(b.type)return;
      var dx=b.x-cx,dy=b.y-cy,dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<RADIUS&&dist>0){var strength=(1-dist/RADIUS)*FORCE;b.vx+=(dx/dist)*strength;b.vy+=(dy/dist)*strength;}
    });
    for(var i=0;i<8;i++){var angle=(Math.PI*2/8)*i;balls.push({x:cx,y:cy,vx:Math.cos(angle)*rnd(0.8,2.5),vy:Math.sin(angle)*rnd(0.8,2.5),r:R,alpha:1,phase:rnd(0,10)});}
  });
  init();
  for(var i=0;i<BALL_NUM;i++)balls.push({x:rndSide(can_w),y:rndSide(can_h),vx:spd('top')[0],vy:spd('top')[1],r:R,alpha:1,phase:rnd(0,10)});
  draw();
})();

const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical', smoothWheel: true, wheelMultiplier: 1.0
});
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);

function introScrollTo(progress, dur){
  const st = introTl && introTl.scrollTrigger;
  if (!st) return;
  const p = Math.max(0, Math.min(1, progress));
  const y = st.start + p * (st.end - st.start);
  lenis.scrollTo(y, { duration: dur || 1.4 });
}
function introScrollToLabel(label, dur){
  if (!introTl) return;
  const t = introTl.labels[label];
  if (t == null) return;
  introScrollTo(t / introTl.duration(), dur);
}
function scrollToWorks(){
  const st = introTl && introTl.scrollTrigger;
  if (!st) return;
  const worksDoneProgress = introTl.labels.worksDone / introTl.duration();
  const offsetProgress = worksDoneProgress + 0.05;
  const targetScroll = st.start + offsetProgress * (st.end - st.start);
  lenis.scrollTo(targetScroll, { duration: 1.5 });
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    e.preventDefault();
    if (href === '#hero')   { lenis.scrollTo(0, { duration: 1.2 }); return; }
    if (href === '#about')  { introScrollToLabel('aboutView');   return; }
    if (href === '#skills') { introScrollToLabel('skillsDone'); return; }
    if (href === '#work')   { scrollToWorks();                   return; }
    if (href === '#services') { lenis.scrollTo(document.getElementById('services'), { offset: 0, duration: 1.2 }); return; }
    const target = document.querySelector(href);
    if (target) lenis.scrollTo(target, { offset: -60, duration: 1.2 });
  });
});

gsap.registerPlugin(ScrollTrigger, TextPlugin);
const nav = document.getElementById('main-nav');

(function () {
  const el = document.querySelector('.about-text');
  if (!el || el.querySelector('.about-word')) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => '<span class="about-word">' + w + '</span>').join(' ');
})();

const introTl = gsap.timeline({
  scrollTrigger: {
    trigger: '.intro-container',
    start: 'top top',
    end: '+=1050%',
    scrub: 0.5,
    pin: true,
    anticipatePin: 1
  }
});

introTl
  .to('.hero-split-top',    { yPercent: -105, scale: .6, transformOrigin: 'center top',    ease: 'power1.inOut' }, 0)
  .to('.hero-split-bottom', { yPercent:  105, scale: .6, transformOrigin: 'center bottom', ease: 'power1.inOut' }, 0);

introTl
  .set('#about', { visibility: 'visible' }, '>')
  .to('#about',  { x: 0, ease: 'power2.out', duration: 1.2 }, '<')
  .to('#nokey',  { filter: 'blur(25px)', webkitFilter: 'blur(25px)', opacity: .8, duration: .8 }, '<');

introTl.addLabel('aboutStart', '>');

introTl
  .to('.detail-outline',  { opacity: 1, stagger: 0, ease: 'power2.out', duration: .8 }, 'aboutStart')
  .to('.detail-content',  { opacity: 1, stagger: 0, ease: 'power2.out', duration: .8 }, 'aboutStart');

introTl
  .to('.about-word', { opacity: 1, y: 0, stagger: .04, ease: 'power2.out', duration: .5 }, '>');
introTl.addLabel('aboutView', '>');

introTl
  .to('.skills-container .section-label', { opacity: 1, duration: .4, ease: 'power2.out' }, 'aboutView');

introTl.addLabel('skillsStart', '>');
introTl
  .to('.skill-pill', { opacity: 1, y: 0, stagger: .035, ease: 'power2.out', duration: .4 }, 'skillsStart')
  .to('.about-vertical-stack', { y: () => -(document.querySelector('.about-vertical-stack').scrollHeight - window.innerHeight + 140), ease: 'none', duration: 1.8 }, 'skillsStart+=0.3');
introTl.addLabel('skillsView', 'skillsStart+=1.15');

introTl
  .to('.spinners-section', { opacity: 1, duration: .4, ease: 'power2.out' }, '>-0.5')
  .to('.s-fill-1', { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, '<')
  .to('#st1', { opacity: 1, clipPath: 'inset(0 0% 0 0)', webkitClipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.inOut' }, '-=.3');

introTl
  .to('.s-fill-2', { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, '>')
  .to('#st2', { opacity: 1, clipPath: 'inset(0 0% 0 0)', webkitClipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.inOut' }, '-=.3');

introTl
  .to('.s-fill-3', { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, '>')
  .to('#st3', { opacity: 1, clipPath: 'inset(0 0% 0 0)', webkitClipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.inOut' }, '-=.3');
introTl.addLabel('skillsDone');

introTl
  .to('.projects-panel', { yPercent: -100, duration: 2.0, ease: 'power1.inOut' }, '>');
introTl.addLabel('worksDone');

gsap.ticker.add(() => {
  const panel = document.querySelector('.projects-panel');
  if (!panel) return;
  const pr      = panel.getBoundingClientRect();
  const navRect = nav.getBoundingClientRect();
  const navMid  = (navRect.top + navRect.bottom) / 2;
  if (pr.top <= navMid && pr.bottom > navMid) nav.classList.add('nav-invert');
  else nav.classList.remove('nav-invert');
});

document.querySelectorAll('.reveal:not(.service-item)').forEach(el => {
  gsap.to(el, { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } });
});

/* Services — animation d'arrivée + bounce/glow successif avec pin */
const serviceTitle = document.querySelector('#services h2');
const serviceItems = document.querySelectorAll('.service-item');
const staggerDelay = 0.2;
const glowDuration = 0.4;
const arrivalDuration = 1.4;
const glowStagger = 0.12;

const lastArrivalTime = (serviceItems.length - 1) * staggerDelay + arrivalDuration;
const glowSequenceDuration = (serviceItems.length - 1) * glowStagger + glowDuration;
const totalDuration = lastArrivalTime + glowSequenceDuration;

const servicesTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#services',
    start: 'top 87%',
    end: () => '+=' + (totalDuration * 600),
    pin: false,
    pinSpacing: false,
    anticipatePin: 1,
    toggleActions: 'play none none none'
  }
});

servicesTl.to({}, { duration: totalDuration }, 0);

servicesTl.to(serviceTitle, {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: 'power2.out'
}, 0);

servicesTl.to(serviceItems, {
  opacity: 1,
  x: 0,
  rotateY: 0,
  duration: arrivalDuration,
  stagger: staggerDelay,
  ease: 'power2.out'
}, 0);

servicesTl.addLabel('glowStart', lastArrivalTime);

const glowStartProgress = lastArrivalTime / totalDuration;
const glowEndProgress = (lastArrivalTime + glowSequenceDuration) / totalDuration;

serviceItems.forEach((item, i) => {
  servicesTl.call(() => {
    item.classList.add('service-bounce-glow');
  }, [], 'glowStart+=' + (i * glowStagger));

  servicesTl.call(() => {
    item.classList.remove('service-bounce-glow');
  }, [], '<+=' + glowDuration);
});

const servicesTrigger = ScrollTrigger.getAll().find(t => t.vars.trigger?.id === 'services');
if (servicesTrigger) {
  servicesTrigger.onUpdate((self) => {
    if (self.progress >= glowStartProgress && self.progress < glowEndProgress) {
      if (document.documentElement.style.overflow !== 'hidden') {
        document.documentElement.style.overflow = 'hidden';
      }
    } else if (self.progress >= glowEndProgress) {
      if (document.documentElement.style.overflow === 'hidden') {
        document.documentElement.style.overflow = '';
      }
    }
  });
}

(function () {
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  const overlay  = document.getElementById('nav-overlay');
  if (!burger || !navLinks) return;

  function openMenu() {
    navLinks.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', true);
    overlay && overlay.classList.add('open');
    lenis.stop();
  }
  function closeMenu() {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    overlay && overlay.classList.remove('open');
    lenis.start();
  }

  burger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });
 
  navLinks.querySelectorAll('.hub-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  overlay && overlay.addEventListener('click', closeMenu);
})();

(function(){
  const toggle = document.getElementById('theme-toggle');
  const root   = document.documentElement;
  const COLORS = { dark:{r:0,g:220,b:220}, light:{r:0,g:130,b:140} };
  function applyTheme(t){
    root.setAttribute('data-theme',t);
    toggle.checked=(t==='light');
    if(window._canvasBallColor)Object.assign(window._canvasBallColor,COLORS[t]);
    localStorage.setItem('v13-theme',t);
  }
  const saved=localStorage.getItem('v13-theme');
  applyTheme(saved||(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
  toggle.addEventListener('change',function(){applyTheme(this.checked?'light':'dark');});
})();

(function () {
  const cf    = document.getElementById('coverflow');
  const stage = document.getElementById('cf-stage');
  if (!cf || !stage) return;
  const slides = Array.from(stage.querySelectorAll('.cf-slide'));
  const n = slides.length;
  if (!n) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.resetCoverflow = function() {
    const vw = window.innerWidth;
    const xStart = vw + 40;
    gsap.set(stage, { x: xStart, overwrite: 'auto' });
  };

  function setDims() {
    const vw = window.innerWidth;
    const w = vw < 768
      ? Math.max(Math.round(vw * 0.82), 260)
      : Math.max(Math.round(vw * 0.52), 400);
    cf.style.setProperty('--cf-w', w + 'px');
    cf.style.setProperty('--cf-h', Math.round(w / 1.414) + 'px');
  }
  setDims();

  slides.forEach((slide, i) => {
    slide.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('pj:request-open', { detail: { index: i } }));
    });
  });

  if (reduce) return;

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const vw      = window.innerWidth;
    const xStart  =  vw + 40;
    const xEnd    = -(stage.scrollWidth + 40);

    introTl.fromTo(stage,
      { x: xStart },
      { x: xEnd, ease: 'none', duration: 5.5 },
      'worksDone'
    );

    introTl.addLabel('slidesDone');
    ScrollTrigger.refresh();
  }));

  let rt = null;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(setDims, 120);
  });
})();

(function () {
  const modal = document.getElementById('pj-modal');
  if (!modal) return;
  const card       = modal.querySelector('.pj-card');
  const backdrop   = modal.querySelector('.pj-backdrop');
  const mainImg    = document.getElementById('pj-main-img');
  const thumbsWrap = document.getElementById('pj-thumbs');
  const titleEl    = document.getElementById('pj-title');
  const textEl     = document.getElementById('pj-text');
  const closeBtn   = modal.querySelector('.pj-close');
  const reduce     = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap    = typeof gsap !== 'undefined';

  const NAMES  = ['Webdesign', 'Démarque Auto', 'Allo Vitres', 'Weber Design', 'Print & Packaging', 'Métal Laser'];
  const BOARDS = ['img/projet-01.jpg', 'img/projet-02.jpg', 'img/projet-03.jpg', 'img/projet-04.jpg', 'img/projet-05.jpg', 'img/projet-06.jpg'];
  const PROJECTS = NAMES.map((title, i) => ({
    title,
    text: 'Description du projet à compléter : contexte, votre rôle, technologies utilisées et résultats obtenus.',
    images: [BOARDS[i], BOARDS[(i + 1) % 6], BOARDS[(i + 2) % 6]]
  }));

  let lastFocus = null, tl = null;
  const setR = r => card.style.setProperty('--pj-r', r + 'px');

  function buildGallery(p) {
    mainImg.src = p.images[0];
    mainImg.alt = p.title;
    thumbsWrap.innerHTML = '';
    p.images.forEach((src, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pj-thumb' + (idx === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', 'Visuel ' + (idx + 1));
      const im = document.createElement('img');
      im.src = src; im.alt = ''; im.decoding = 'async';
      b.appendChild(im);
      b.addEventListener('click', () => {
        mainImg.style.opacity = '0';
        setTimeout(() => { mainImg.src = src; mainImg.style.opacity = '1'; }, 150);
        thumbsWrap.querySelectorAll('.pj-thumb').forEach(t => t.classList.remove('is-active'));
        b.classList.add('is-active');
      });
      thumbsWrap.appendChild(b);
    });
  }

  function open(index) {
    const p = PROJECTS[index] || PROJECTS[0];
    titleEl.textContent = p.title;
    textEl.textContent = p.text;
    buildGallery(p);
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    try { lenis.stop(); } catch (e) {}
    document.dispatchEvent(new CustomEvent('pj:open'));
    if (tl) tl.kill();

    if (hasGsap && !reduce) {
      const full = Math.hypot(card.offsetWidth, card.offsetHeight) * 1.05;
      const st = { r: 0 };
      setR(0);
      gsap.set(card.children, { clearProps: 'opacity,transform' });
      backdrop.style.opacity = '0';
      tl = gsap.timeline()
        .to(backdrop, { opacity: 1, duration: .3 }, 0)
        .to(st, { r: 72,   duration: .46, ease: 'back.out(2)',   onUpdate: () => setR(st.r) }, 0)        /* le rond apparaît en bounce */
        .to(st, { r: full, duration: .55, ease: 'power3.inOut', onUpdate: () => setR(st.r) }, '+=.04')  /* puis s'agrandit en popup */
        .from(card.children, { opacity: 0, y: 16, stagger: .06, duration: .35, ease: 'power2.out' }, '-=.26');
    } else {
      setR(4000);
      backdrop.style.opacity = '1';
    }
    closeBtn.focus();
  }

  function close() {
    if (tl) tl.kill();
    const done = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      setR(0);
      backdrop.style.opacity = '';
      try { lenis.start(); } catch (e) {}
      document.dispatchEvent(new CustomEvent('pj:close'));
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    if (hasGsap && !reduce) {
      const st = { r: parseFloat(card.style.getPropertyValue('--pj-r')) || Math.hypot(card.offsetWidth, card.offsetHeight) };
      gsap.timeline({ onComplete: done })
        .to(card.children, { opacity: 0, duration: .18 }, 0)
        .to(st, { r: 0, duration: .4, ease: 'power3.in', onUpdate: () => setR(st.r) }, '-=.04')
        .to(backdrop, { opacity: 0, duration: .28 }, '-=.32');
    } else { done(); }
  }

  modal.querySelectorAll('[data-pj-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
  document.addEventListener('pj:request-open', e => open(e.detail && e.detail.index));
})();
