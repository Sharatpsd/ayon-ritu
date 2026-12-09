(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vw=innerWidth,vh=innerHeight;
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-vh))};

const intro=$('#intro'),istage=$('#istage'),imgA=$('.a',istage),imgB=$('.b',istage);
const first=$('#first'),fstage=$('#fstage');
const pat=$('#pat'),track=$('#track'),thread=$('#thread'),threadp=$('#threadp');
const odds=$('#odds'),mirror=$('#mirror'),oStage=$('.odds-stage');
const lane=$('#lane'),count=$('#count'),cimg=$('.cbg'),barfill=$('#barfill');
const pars=$$('[data-par]',track);
let patDist=0,trackW=1;

function measure(){
  vw=innerWidth;vh=innerHeight;
  patDist=Math.max(0,track.scrollWidth-vw);trackW=track.scrollWidth;
  pat.style.height=(patDist*1.15+vh)+'px';
  const H=track.offsetHeight||vh,y=H*.9;let d=`M0 ${y}`;
  for(let x=0;x<trackW;x+=160)d+=` C${x+40} ${y-26} ${x+120} ${y+26} ${x+160} ${y}`;
  thread.setAttribute('viewBox',`0 0 ${trackW} ${H}`);thread.setAttribute('preserveAspectRatio','none');
  threadp.setAttribute('d',d);threadp.style.strokeDasharray=1;
}

let typed=false;
function typeIt(){const t=$('#type'),s=t.dataset.text;let i=0;
  const tick=()=>{t.textContent=s.slice(0,++i);if(i<s.length)setTimeout(tick,75);else t.classList.add('done')};tick()}

let ticking=false;
function frame(){
  ticking=false;
  const y=scrollY,max=document.documentElement.scrollHeight-vh;
  barfill.style.transform=`scaleX(${max>0?y/max:0})`;
  const S=(el,k,v)=>el.style.setProperty(k,v);

  /* prologue: portrait -> landscape */
  const p=prog(intro),m=ease(clamp((p-.1)/.55));
  const ph=Math.min(vh*.72,vw*.84/.7),pw=ph*.7,tw=vw,th=Math.min(vh,vw/1.274);
  const fw=lerp(pw,tw,m),fh=lerp(ph,th,m);
  S(istage,'--fw',fw+'px');S(istage,'--fh',fh+'px');S(istage,'--fr',lerp(26,0,m)+'px');
  S(istage,'--fo',1-clamp((m-.05)/.35));S(istage,'--mo',1-clamp((p-.4)/.3));S(istage,'--sh',clamp((p-.5)/.3));
  imgA.style.opacity=1-clamp((m-.4)/.35);imgB.style.opacity=clamp((m-.35)/.4);
  imgA.style.transform=imgB.style.transform=`scale(${lerp(1.12,1,p)})`;
  const c=clamp((p-.68)/.2);const cap=$('#icap');cap.style.opacity=c;cap.style.transform=`translateY(${(1-c)*30}px)`;
  $('#itop').style.opacity=1-clamp(p/.12);$('#ihint').style.opacity=1-clamp(p/.08);

  /* I: photo 3 is lit from the diyas */
  const fp=prog(first);
  S(fstage,'--r',lerp(0,135,ease(clamp(fp/.55))));S(fstage,'--b',clamp(fp/.6));
  S(fstage,'--t1',clamp((fp-.28)/.14));S(fstage,'--t2',clamp((fp-.74)/.1));S(fstage,'--t3',clamp((fp-.84)/.1));
  if(fp>.5&&!typed){typed=true;typeIt()}

  /* III: patience, horizontal + thread */
  const e=prog(pat);
  track.style.transform=`translate3d(${-patDist*e}px,0,0)`;S(pat,'--pp',e);
  threadp.style.strokeDashoffset=1-clamp((patDist*e+vw*1.05)/trackW);
  pars.forEach(el=>{const k=+el.dataset.par;
    if(el.tagName==='IMG')el.style.transform=`translate3d(${k*(.5-e)}px,${-(vh*.02)}px,0)`;
    else el.style.transform=`translate3d(${k*(e-.5)*4}px,0,0)`});

  /* IV: mirror */
  const op=prog(odds),mm=ease(clamp(op/.45));
  S(mirror,'--ms',lerp(.55,1,mm));S(mirror,'--mr',lerp(-8,0,mm)+'deg');S(mirror,'--mo',lerp(.2,1,clamp(op/.25)));
  S(oStage,'--o1',clamp((op-.3)/.2));S(oStage,'--o2',clamp((op-.62)/.2));

  /* VI: palki travels the lane */
  const lr=lane.getBoundingClientRect();S(lane,'--px',clamp((vh-lr.top)/(vh+lr.height)*1.25-.1));

  /* VII: invitation backdrop drift */
  const r=count.getBoundingClientRect();
  if(r.bottom>0&&r.top<vh)cimg.style.transform=`translate3d(0,${(r.top/vh)*-4}%,0)`;
}
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
addEventListener('scroll',req,{passive:true});
addEventListener('resize',()=>{measure();req()});
addEventListener('load',()=>{measure();req()});
measure();frame();

/* ---------- reveal, draw-in, chapter label ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $$('.reveal,.fin-ph').forEach(el=>io.observe(el));
  const dio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('go');dio.unobserve(en.target)}}),{threshold:.1});
  $$('.draw').forEach(el=>dio.observe(el));
  const lab=$('#chlabel');
  const cio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const n=en.target.dataset.ch;lab.textContent=n;lab.classList.toggle('on',n!=='Prologue')}}),{rootMargin:'-45% 0px -50% 0px'});
  $$('[data-ch]').forEach(s=>cio.observe(s));
});

/* ---------- falling petals + butterflies ---------- */
if(!RM){
  const cv=$('#fx'),cx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,1.5);
  let W,H;const fit=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener('resize',fit);
  const COL=['#f6a800','#ffc83d','#e8870b','#f6a800','#d62a1f','#c8201b','#ffb347'];
  const N=innerWidth<700?20:38;
  const mk=(init)=>({x:Math.random()*W,y:init?Math.random()*H:-20,s:5+Math.random()*7,vy:.35+Math.random()*.7,ph:Math.random()*6.28,sw:.4+Math.random()*.9,rot:Math.random()*6.28,vr:(Math.random()-.5)*.03,c:COL[Math.random()*COL.length|0]});
  const P=Array.from({length:N},()=>mk(true));
  const bf=[$('#bf1'),$('#bf2')];let t0=performance.now(),last=t0;
  const loop=t=>{requestAnimationFrame(loop);if(document.hidden)return;const dt=Math.min(40,t-last)/16.7;last=t;
    cx.clearRect(0,0,W,H);
    for(const p of P){p.y+=p.vy*dt;p.ph+=.018*dt;p.x+=Math.sin(p.ph)*p.sw*dt;p.rot+=p.vr*dt;
      if(p.y>H+20){Object.assign(p,mk(false))}
      const s=p.s,f=Math.cos(p.ph*1.3);
      cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.scale(1,.35+Math.abs(f)*.65);cx.globalAlpha=.88;cx.fillStyle=p.c;
      cx.beginPath();cx.moveTo(0,-s);cx.bezierCurveTo(s*.95,-s*.5,s*.8,s*.6,0,s);cx.bezierCurveTo(-s*.8,s*.6,-s*.95,-s*.5,0,-s);cx.fill();
      cx.globalAlpha=.25;cx.strokeStyle='#4a0d1a';cx.lineWidth=.6;cx.beginPath();cx.moveTo(0,-s*.8);cx.lineTo(0,s*.8);cx.stroke();cx.restore()}
    const e=t-t0;
    bf.forEach((b,k)=>{const a=e*(.00018+k*.00006)+k*2.4,x=W*(.5+.4*Math.sin(a*1.3+k)),y=H*(.46+.3*Math.sin(a*1.9+k*1.7)),
      dx=Math.cos(a*1.3+k)*1.3*.4,rot=dx*18+Math.sin(e*.004+k)*6;
      b.style.transform=`translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${k?.8:1})`;b.style.opacity=clamp((e-1500)/1500)*.95})};
  requestAnimationFrame(loop);
}

/* ---------- II: swipeable photo stack ---------- */
(()=>{
  const st=$('#stack'),cards=$$('.card',st);let order=cards.map((_,i)=>i),busy=false;
  const T=[[0,0,0,1],[16,12,4,.96],[-14,22,-5,.92]];
  const lay=()=>order.forEach((ci,pos)=>{const c=cards[ci],[x,y,r,s]=T[pos];c.style.zIndex=10-pos;c.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`});
  const fling=dir=>{if(busy)return;busy=true;const c=cards[order[0]];c.classList.remove('drag');c.style.transform=`translate(${dir*130}%,40px) rotate(${dir*22}deg)`;
    setTimeout(()=>{order.push(order.shift());c.style.zIndex=0;lay();busy=false},380)};
  let sx=0,sy=0,dx=0,down=false;
  st.addEventListener('pointerdown',e=>{if(busy)return;down=true;sx=e.clientX;sy=e.clientY;dx=0;cards[order[0]].classList.add('drag');st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;const dy=e.clientY-sy;cards[order[0]].style.transform=`translate(${dx}px,${dy*.3}px) rotate(${dx/16}deg)`});
  const end=()=>{if(!down)return;down=false;cards[order[0]].classList.remove('drag');if(Math.abs(dx)>70)fling(dx>0?1:-1);else if(Math.abs(dx)<6)fling(1);else lay()};
  st.addEventListener('pointerup',end);st.addEventListener('pointercancel',()=>{down=false;lay()});lay();
})();

/* ---------- V: pointer glow ---------- */
(()=>{const s=$('#lights');
  const mv=e=>{const r=s.getBoundingClientRect(),t=e.touches?e.touches[0]:e;s.style.setProperty('--mx',(t.clientX-r.left)+'px');s.style.setProperty('--my',(t.clientY-r.top)+'px')};
  s.addEventListener('pointermove',mv);s.addEventListener('touchmove',mv,{passive:true})})();

/* ---------- VII: countdown (Bangladesh time, +06:00) ---------- */
(()=>{const T=new Date('2026-12-13T00:00:00+06:00').getTime();
  const set=(id,v)=>$('#cd-'+id).textContent=String(v).padStart(2,'0');
  const up=()=>{const d=Math.max(0,T-Date.now());set('d',Math.floor(d/864e5));set('h',Math.floor(d%864e5/36e5));set('m',Math.floor(d%36e5/6e4));set('s',Math.floor(d%6e4/1e3))};
  up();setInterval(up,1000)})();

/* ---------- Gallery + lightbox ---------- */
const G=[[3,1200,1600],[13,2806,4015],[18,3880,3045],[7,960,1280],[10,3072,4096],[22,4064,3048],[1,900,1600],[11,3048,4064],[8,1127,1395],
[14,4064,3048],[23,2753,4063],[6,960,1280],[19,3048,4064],[12,2524,2986],[20,3048,4064],[16,4064,3048],[15,3048,4064],[5,744,1040],
[24,3048,4064],[17,3048,4064],[21,3048,4064],[9,960,1280],[25,3048,4064]];
const pad=n=>String(n).padStart(2,'0');
const mas=$('#masonry');
G.forEach(([id,w,h],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Open photo '+(i+1));
  const im=new Image();im.src=`assets/img/p${pad(id)}-t.webp`;im.width=w;im.height=h;im.loading='lazy';im.alt='';
  im.onload=()=>im.classList.add('ld');b.append(im);b.onclick=()=>open(i);mas.append(b)});
const lb=$('#lb'),lbs=$('#lbstage'),lbi=$('#lbimg'),lbc=$('#lbc');
let cur=0,S={s:1,x:0,y:0};
const apply=()=>{lbi.style.setProperty('--s',S.s);lbi.style.setProperty('--x',S.x+'px');lbi.style.setProperty('--y',S.y+'px')};
const reset=()=>{S={s:1,x:0,y:0};apply()};
function show(i){cur=(i+G.length)%G.length;reset();lbi.src=`assets/img/p${pad(G[cur][0])}.webp`;lbc.textContent=`${cur+1} / ${G.length}`}
function open(i){lb.hidden=false;document.body.style.overflow='hidden';show(i)}
function close(){lb.hidden=true;document.body.style.overflow=''}
$('#lbx').onclick=close;$('#lbp').onclick=()=>show(cur-1);$('#lbn').onclick=()=>show(cur+1);
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
const P2=new Map();let d0=0,s0=1,sw=0,lastTap=0;
lbs.addEventListener('pointerdown',e=>{lbs.setPointerCapture(e.pointerId);P2.set(e.pointerId,[e.clientX,e.clientY]);lbs.classList.add('moving');
  if(P2.size===2){const [a,b]=[...P2.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);s0=S.s}sw=0;
  const n=Date.now();if(P2.size===1&&n-lastTap<280){S.s=S.s>1?1:2.4;S.x=S.y=0;lbs.classList.remove('moving');apply()}lastTap=n});
lbs.addEventListener('pointermove',e=>{if(!P2.has(e.pointerId))return;const o=P2.get(e.pointerId);P2.set(e.pointerId,[e.clientX,e.clientY]);
  if(P2.size===2){const [a,b]=[...P2.values()];S.s=clamp(s0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0,1,5);apply()}
  else if(S.s>1){S.x+=e.clientX-o[0];S.y+=e.clientY-o[1];apply()}else sw+=e.clientX-o[0]});
const up2=e=>{P2.delete(e.pointerId);lbs.classList.remove('moving');if(!P2.size){if(S.s<1.05)reset();if(S.s===1&&Math.abs(sw)>60)show(cur+(sw<0?1:-1))}};
lbs.addEventListener('pointerup',up2);lbs.addEventListener('pointercancel',up2);
lbs.addEventListener('wheel',e=>{e.preventDefault();S.s=clamp(S.s*(e.deltaY<0?1.15:.87),1,5);if(S.s===1){S.x=S.y=0}apply()},{passive:false});
lbs.addEventListener('click',e=>{if(e.target===lbs&&S.s===1&&Math.abs(sw)<5)close()});

/* ---------- Music: optional file, else soft generated ambience ---------- */
(()=>{const btn=$('#music');let on=false,ctx,master,timer,audio,mode=null;
  btn.classList.add('nudge');
  const hasFile=fetch('assets/audio/theme.mp3',{method:'HEAD'}).then(r=>r.ok&&/audio/.test(r.headers.get('content-type')||'')).catch(()=>false);
  const chords=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];
  const pent=[523.25,587.33,659.25,783.99,880,1046.5];
  function synth(){
    ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;lp.connect(master);
    const dl=ctx.createDelay(1);dl.delayTime.value=.45;const fb=ctx.createGain();fb.gain.value=.4;dl.connect(fb);fb.connect(dl);dl.connect(lp);
    let i=0;const env=(g,t,a,pk,end)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.linearRampToValueAtTime(0,t+end)};
    const play=()=>{const t=ctx.currentTime+.05;
      chords[i++%4].forEach(f=>[1,2.003].forEach((k,j)=>{const o=ctx.createOscillator(),g=ctx.createGain();
        o.type=j?'sine':'triangle';o.frequency.value=f*k/(j?1:2);env(g,t,2.6,j?.025:.06,8.4);o.connect(g);g.connect(lp);g.connect(dl);o.start(t);o.stop(t+8.6)}));
      for(let j=0;j<4;j++){const o=ctx.createOscillator(),g=ctx.createGain(),tt=t+1+j*1.7+Math.random()*.5;
        o.type='triangle';o.frequency.value=pent[Math.random()*pent.length|0];g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.05,tt+.02);g.gain.exponentialRampToValueAtTime(.0005,tt+2.2);
        o.connect(g);g.connect(lp);g.connect(dl);o.start(tt);o.stop(tt+2.3)}};
    play();timer=setInterval(play,7000);master.gain.linearRampToValueAtTime(.55,ctx.currentTime+2.5)}
  async function start(){if(mode===null)mode=(await hasFile)?'file':'synth';
    if(mode==='file'){audio=audio||Object.assign(new Audio('assets/audio/theme.mp3'),{loop:true,volume:.7});audio.play()}else synth()}
  function stop(){if(mode==='file'&&audio)audio.pause();else if(ctx&&master){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(0,ctx.currentTime+.8);clearInterval(timer);setTimeout(()=>ctx.suspend(),900)}}
  btn.onclick=async()=>{btn.classList.remove('nudge');on=!on;btn.classList.toggle('on',on);btn.setAttribute('aria-label',on?'Pause music':'Play music');on?await start():stop()}
})();
})();
