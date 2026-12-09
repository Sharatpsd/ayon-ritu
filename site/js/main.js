(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let vw=innerWidth,vh=innerHeight;
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-vh))};

/* ---------- elements ---------- */
const intro=$('#intro'),istage=$('#istage'),iframe=$('#iframe'),icap=$('#icap'),itop=$('#itop'),ihint=$('#ihint');
const imgA=$('.a',iframe),imgB=$('.b',iframe),shade=$('.shade',iframe);
const pat=$('#pat'),track=$('#track'),odds=$('#odds'),mirror=$('#mirror'),oStage=$('.odds-stage');
const count=$('#count'),cimg=$('img',count),barfill=$('#barfill');
const pars=$$('[data-par]',track);
let patDist=0;

function measure(){
  vw=innerWidth;vh=innerHeight;
  patDist=Math.max(0,track.scrollWidth-vw);
  pat.style.height=(patDist*1.15+vh)+'px';
}

/* ---------- scroll loop ---------- */
let ticking=false;
function frame(){
  ticking=false;
  const y=scrollY,max=document.documentElement.scrollHeight-vh;
  barfill.style.transform=`scaleX(${max>0?y/max:0})`;

  // intro: portrait -> landscape morph
  let p=prog(intro);
  const m=ease(clamp((p-.1)/.55));
  const ph=Math.min(vh*.72,vw*.84/.7),pw=ph*.7;
  const tw=vw,th=Math.min(vh,vw/1.274);
  const fw=lerp(pw,tw,m),fh=lerp(ph,th,m);
  istage.style.setProperty('--fw',fw+'px');istage.style.setProperty('--fh',fh+'px');
  iframe.style.setProperty('--fw',fw+'px');iframe.style.setProperty('--fh',fh+'px');
  iframe.style.setProperty('--fr',lerp(26,0,m)+'px');
  icap.style.setProperty('--fh',fh+'px');
  imgA.style.opacity=1-clamp((m-.4)/.35);
  imgB.style.opacity=clamp((m-.35)/.4);
  imgA.style.transform=imgB.style.transform=`scale(${lerp(1.12,1,p)})`;
  shade.style.setProperty('--sh',clamp((p-.5)/.3));
  const c=clamp((p-.68)/.2);
  icap.style.opacity=c;icap.style.transform=`translateY(${(1-c)*30}px)`;
  itop.style.opacity=1-clamp(p/.12);ihint.style.opacity=1-clamp(p/.08);

  // patience: horizontal
  const pp=prog(pat);
  const e=pp;
  track.style.transform=`translate3d(${-patDist*e}px,0,0)`;pat.style.setProperty('--pp',e);
  pars.forEach(el=>{const k=+el.dataset.par;
    if(el.tagName==='IMG')el.style.transform=`translate3d(${k*(.5-e)}px,${-(vh*.02)}px,0)`;
    else el.style.transform=`translate3d(${k*(e-.5)*4}px,0,0)`});

  // odds: mirror reveal
  const op=prog(odds);
  const mm=ease(clamp(op/.45));
  mirror.style.setProperty('--ms',lerp(.55,1,mm));
  mirror.style.setProperty('--mr',lerp(-8,0,mm)+'deg');
  mirror.style.setProperty('--mo',lerp(.2,1,clamp(op/.25)));
  oStage.style.setProperty('--o1',clamp((op-.3)/.2));
  oStage.style.setProperty('--o2',clamp((op-.62)/.2));

  // countdown parallax
  const r=count.getBoundingClientRect();
  if(r.bottom>0&&r.top<vh)cimg.style.transform=`translate3d(0,${(r.top/vh)*-5}%,0) scale(${1+clamp(1-r.top/vh)*.04})`;
}
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
addEventListener('scroll',req,{passive:true});
addEventListener('resize',()=>{measure();req()});
addEventListener('load',()=>{measure();req()});
measure();frame();

/* ---------- reveal + chapter label + typewriter ---------- */
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);if(en.target.id==='type')typeIt()}
}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
io.observe($('#type'));
function typeIt(){const t=$('#type'),s=t.dataset.text;let i=0;
  const tick=()=>{t.textContent=s.slice(0,++i);if(i<s.length)setTimeout(tick,70);else t.classList.add('done')};tick()}

const lab=$('#chlabel');
const cio=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){const n=en.target.dataset.ch;lab.textContent=n;lab.classList.toggle('on',n!=='Prologue')}
}),{rootMargin:'-45% 0px -50% 0px'});
$$('[data-ch]').forEach(s=>cio.observe(s));

/* ---------- Love: swipeable photo stack ---------- */
(()=>{
  const st=$('#stack'),cards=$$('.card',st);let order=cards.map((_,i)=>i),busy=false;
  const T=[[0,0,0,1],[16,12,4,.96],[-14,22,-5,.92]];
  const lay=()=>order.forEach((ci,pos)=>{const c=cards[ci],[x,y,r,s]=T[pos];
    c.style.zIndex=10-pos;c.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`});
  const fling=dir=>{if(busy)return;busy=true;const c=cards[order[0]];
    c.classList.remove('drag');c.style.transform=`translate(${dir*130}%,40px) rotate(${dir*22}deg)`;
    setTimeout(()=>{order.push(order.shift());c.style.zIndex=0;lay();busy=false},380)};
  let sx=0,sy=0,dx=0,down=false;
  st.addEventListener('pointerdown',e=>{if(busy)return;down=true;sx=e.clientX;sy=e.clientY;dx=0;
    cards[order[0]].classList.add('drag');st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;const dy=e.clientY-sy;
    cards[order[0]].style.transform=`translate(${dx}px,${dy*.3}px) rotate(${dx/16}deg)`});
  const end=()=>{if(!down)return;down=false;const c=cards[order[0]];c.classList.remove('drag');
    if(Math.abs(dx)>70)fling(dx>0?1:-1);else if(Math.abs(dx)<6)fling(1);else lay()};
  st.addEventListener('pointerup',end);st.addEventListener('pointercancel',()=>{down=false;lay()});
  lay();
})();

/* ---------- Lights: pointer glow ---------- */
(()=>{const s=$('#lights');
  const mv=e=>{const r=s.getBoundingClientRect(),t=e.touches?e.touches[0]:e;
    s.style.setProperty('--mx',(t.clientX-r.left)+'px');s.style.setProperty('--my',(t.clientY-r.top)+'px')};
  s.addEventListener('pointermove',mv);s.addEventListener('touchmove',mv,{passive:true});})();

/* ---------- Countdown ---------- */
(()=>{const T=new Date('2026-12-13T00:00:00+06:00').getTime();
  const set=(id,v)=>$('#cd-'+id).textContent=String(v).padStart(2,'0');
  const up=()=>{let d=Math.max(0,T-Date.now());
    set('d',Math.floor(d/864e5));set('h',Math.floor(d%864e5/36e5));set('m',Math.floor(d%36e5/6e4));set('s',Math.floor(d%6e4/1e3))};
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
const P=new Map();let d0=0,s0=1,sw=0,lastTap=0;
lbs.addEventListener('pointerdown',e=>{lbs.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);lbs.classList.add('moving');
  if(P.size===2){const [a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);s0=S.s}sw=0;
  const n=Date.now();if(P.size===1&&n-lastTap<280){S.s=S.s>1?1:2.4;S.x=S.y=0;lbs.classList.remove('moving');apply()}lastTap=n});
lbs.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2){const [a,b]=[...P.values()];S.s=clamp(s0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0,1,5);apply()}
  else if(S.s>1){S.x+=e.clientX-o[0];S.y+=e.clientY-o[1];apply()}else sw+=e.clientX-o[0]});
const up=e=>{P.delete(e.pointerId);lbs.classList.remove('moving');
  if(!P.size){if(S.s<1.05)reset();if(S.s===1&&Math.abs(sw)>60)show(cur+(sw<0?1:-1))}};
lbs.addEventListener('pointerup',up);
lbs.addEventListener('pointercancel',up);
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
    let i=0;
    const env=(g,t,a,pk,r,end)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.linearRampToValueAtTime(0,t+end)};
    const play=()=>{const t=ctx.currentTime+.05;
      chords[i++%4].forEach(f=>[1,2.003].forEach((k,j)=>{const o=ctx.createOscillator(),g=ctx.createGain();
        o.type=j?'sine':'triangle';o.frequency.value=f*k/(j?1:2);env(g,t,2.6,j?.025:.06,0,8.4);o.connect(g);g.connect(lp);g.connect(dl);o.start(t);o.stop(t+8.6)}));
      for(let j=0;j<4;j++){const o=ctx.createOscillator(),g=ctx.createGain(),tt=t+1+j*1.7+Math.random()*.5;
        o.type='triangle';o.frequency.value=pent[Math.random()*pent.length|0];g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.05,tt+.02);g.gain.exponentialRampToValueAtTime(.0005,tt+2.2);
        o.connect(g);g.connect(lp);g.connect(dl);o.start(tt);o.stop(tt+2.3)}};
    play();timer=setInterval(play,7000);master.gain.linearRampToValueAtTime(.55,ctx.currentTime+2.5)}
  async function start(){
    if(mode===null)mode=(await hasFile)?'file':'synth';
    if(mode==='file'){audio=audio||Object.assign(new Audio('assets/audio/theme.mp3'),{loop:true,volume:.7});audio.play()}else synth()}
  function stop(){if(mode==='file'&&audio)audio.pause();else if(ctx&&master){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(0,ctx.currentTime+.8);
      clearInterval(timer);setTimeout(()=>ctx.suspend(),900)}}
  btn.onclick=async()=>{btn.classList.remove('nudge');on=!on;btn.classList.toggle('on',on);btn.setAttribute('aria-label',on?'Pause music':'Play music');on?await start():stop()}
})();
})();
