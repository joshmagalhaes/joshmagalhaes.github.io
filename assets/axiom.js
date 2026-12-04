/* Axiom shared behaviour: https redirect, circuit background, mobile nav, reveal-on-scroll, footer year.
   tel: links are normalised to +1 format at build time by scripts/fill_placeholders.py. */
(function(){
  if(location.protocol==='http:' && /(^|\.)axiomdigitalsol\.com$/.test(location.hostname)){location.replace('https://'+location.host+location.pathname+location.search+location.hash);return;}
  var d=document, root=d.documentElement; root.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile nav
  var t=d.querySelector('.nav-toggle');
  if(t){t.addEventListener('click',function(){var o=d.body.classList.toggle('nav-open');t.setAttribute('aria-expanded',o)});
    d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){d.body.classList.remove('nav-open');t.setAttribute('aria-expanded','false')})});}

  // Footer year
  d.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});

  // Reveal on scroll
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});

  // Circuit background: right-angle traces with pulses travelling along them.
  var c=d.getElementById('bg-circuit'); if(!c||!c.getContext) return;
  var x=c.getContext('2d'), W,H,DPR,traces=[],pulses=[],G=48,raf;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){
    DPR=Math.min(window.devicePixelRatio||1,2); W=c.clientWidth; H=c.clientHeight;
    c.width=W*DPR; c.height=H*DPR; x.setTransform(DPR,0,0,DPR,0,0);
    traces=[]; var n=Math.round(W*H/38000)+6;
    for(var i=0;i<n;i++){
      var px=Math.round(rnd(0,W)/G)*G, py=Math.round(rnd(0,H)/G)*G, pts=[[px,py]], dir=Math.floor(rnd(0,4)), segs=Math.floor(rnd(2,5));
      for(var s=0;s<segs;s++){var len=Math.floor(rnd(1,5))*G; var dx=[1,0,-1,0][dir]*len, dy=[0,1,0,-1][dir]*len; px+=dx; py+=dy; pts.push([px,py]); dir=(dir+(Math.random()<.5?1:3))%4;}
      var L=0; for(var k=1;k<pts.length;k++) L+=Math.abs(pts[k][0]-pts[k-1][0])+Math.abs(pts[k][1]-pts[k-1][1]);
      traces.push({p:pts,len:L,a:rnd(.08,.22)});
    }
    pulses=traces.map(function(tr){return{t:tr,pos:rnd(0,tr.len),v:rnd(40,110),hue:Math.random()<.7?'0,212,255':'61,139,255'}});
  }
  function at(tr,dist){var p=tr.p; for(var k=1;k<p.length;k++){var seg=Math.abs(p[k][0]-p[k-1][0])+Math.abs(p[k][1]-p[k-1][1]); if(dist<=seg){var f=seg?dist/seg:0; return[p[k-1][0]+(p[k][0]-p[k-1][0])*f,p[k-1][1]+(p[k][1]-p[k-1][1])*f]} dist-=seg} return p[p.length-1]}
  function drawStatic(){
    x.clearRect(0,0,W,H); x.lineWidth=1;
    traces.forEach(function(tr){x.strokeStyle='rgba(80,160,255,'+tr.a+')'; x.beginPath(); x.moveTo(tr.p[0][0],tr.p[0][1]); for(var k=1;k<tr.p.length;k++) x.lineTo(tr.p[k][0],tr.p[k][1]); x.stroke();
      [tr.p[0],tr.p[tr.p.length-1]].forEach(function(q){x.fillStyle='rgba(0,212,255,'+(tr.a+.15)+')'; x.beginPath(); x.arc(q[0],q[1],2.4,0,6.3); x.fill()})});
  }
  var last=0;
  function frame(ts){
    var dt=Math.min((ts-last)/1000,.05); last=ts; drawStatic();
    pulses.forEach(function(p){p.pos+=p.v*dt; if(p.pos>p.t.len) p.pos=0; var q=at(p.t,p.pos);
      var g=x.createRadialGradient(q[0],q[1],0,q[0],q[1],14); g.addColorStop(0,'rgba('+p.hue+',.9)'); g.addColorStop(1,'rgba('+p.hue+',0)');
      x.fillStyle=g; x.beginPath(); x.arc(q[0],q[1],14,0,6.3); x.fill();});
    raf=requestAnimationFrame(frame);
  }
  build();
  if(reduce) drawStatic(); else raf=requestAnimationFrame(function(t){last=t;frame(t)});
  var rt; window.addEventListener('resize',function(){clearTimeout(rt); rt=setTimeout(function(){build(); if(reduce) drawStatic()},150)});
  d.addEventListener('visibilitychange',function(){if(reduce)return; if(d.hidden) cancelAnimationFrame(raf); else raf=requestAnimationFrame(function(t){last=t;frame(t)})});
})();
