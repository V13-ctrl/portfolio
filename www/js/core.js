// Canvas particle animation — no external deps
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

// Theme toggle — reads preference before first paint (applied by inline script in <head>)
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
