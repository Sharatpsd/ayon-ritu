/* Custom illustrated assets: Bengali folk-art style SVGs, generated in code (no external art). */
(()=>{
const K={ver:'#c8201b',bur:'#4a0d1a',ink:'#2a0610',ivo:'#fbf3e2',mar:'#f6a800',mar2:'#ffc83d',org:'#e8870b',gold:'#c9972f',skin:'#efc29a',leaf:'#2f6b3a'};
const S=`stroke="${K.bur}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

/* shared defs: marigold flower, gradients */
function sprite(){
  const ring=(n,ry,cy,fill)=>Array.from({length:n},(_,i)=>`<ellipse rx="${ry*.46}" ry="${ry}" cy="${cy}" fill="${fill}" transform="rotate(${360/n*i})"/>`).join('');
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="mg" viewBox="-20 -20 40 40">${ring(14,9,-10,K.org)}${ring(10,7.5,-7,K.mar)}${ring(8,5,-4.6,K.mar2)}<circle r="2.4" fill="#b85c00"/></symbol>
  <symbol id="rose" viewBox="-20 -20 40 40"><circle r="17" fill="#a3150f"/><path d="M0-14C10-14 14-4 8 2C14 8 6 15 0 12C-8 15-14 8-8 2C-14-4-10-14 0-14Z" fill="#d62a1f" stroke="#6e0c12" stroke-width="1.5"/><path d="M0-6C5-6 6 0 2 2C-3 4-5-2 0-6Z" fill="#7d0c12"/></symbol>
  <symbol id="leaf" viewBox="-10 -14 20 28"><path d="M0-13C9-6 9 6 0 13C-9 6-9-6 0-13Z" fill="${K.leaf}"/><path d="M0-10V10" stroke="#1d4527" stroke-width="1"/></symbol>
  <radialGradient id="glow"><stop offset="0" stop-color="#ffd35c" stop-opacity=".95"/><stop offset=".45" stop-color="#ff9a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient>
  <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8301f"/><stop offset=".5" stop-color="#ff9a1f"/><stop offset="1" stop-color="#fff0a8"/></linearGradient>
  </defs></svg>`);
}

const A={};
/* alpana lotus mandala: white-rice-paste line art, strokes draw in */
A.mandala=(el)=>{const st=el.dataset.stroke||K.ivo;let i=0,o='';
  const pet=(r0,r1,w,n,off=0)=>{for(let k=0;k<n;k++){const a=360/n*k+off,m=r1-r0;
    o+=`<path pathLength="1" style="--i:${i++}" d="M0 ${-r0}C${w} ${-r0-m*.3} ${w} ${-r0-m*.72} 0 ${-r1}C${-w} ${-r0-m*.72} ${-w} ${-r0-m*.3} 0 ${-r0}Z" transform="rotate(${a})"/>`}};
  pet(12,44,12,8);pet(18,70,17,8,22.5);pet(48,96,11,16);
  [8,50,100,106].forEach(r=>o+=`<circle pathLength="1" style="--i:${i++}" r="${r}"/>`);
  for(let k=0;k<32;k++){const a=k*Math.PI/16;o+=`<circle class="nd" r="1.5" cx="${(112*Math.cos(a)).toFixed(1)}" cy="${(112*Math.sin(a)).toFixed(1)}" fill="${st}" stroke="none" style="--i:${i+k}"/>`}
  el.innerHTML=`<svg class="draw" viewBox="-120 -120 240 240" fill="none" stroke="${st}" stroke-width="1.3" stroke-linecap="round">${o}</svg>`};

/* alpana border band (vine + leaves + dots) */
A.band=(el)=>{const n=+el.dataset.n||16,st=el.dataset.stroke||K.ivo;let o='',i=0;
  for(let k=0;k<n;k++){const x=k*100;
    o+=`<path pathLength="1" style="--i:${i++}" d="M${x} 20C${x+12} 2 ${x+38} 2 ${x+50} 20S${x+88} 38 ${x+100} 20"/>`;
    o+=`<path pathLength="1" style="--i:${i++}" d="M${x+25} 8c4-7 12-7 15 0c-4 6-11 6-15 0ZM${x+75} 32c4 7 12 7 15 0c-4-6-11-6-15 0Z"/>`;
    o+=`<circle class="nd" cx="${x+50}" cy="20" r="2.6" fill="${st}" stroke="none" style="--i:${i}"/><circle class="nd" cx="${x}" cy="20" r="1.8" fill="${st}" stroke="none" style="--i:${i}"/>`}
  el.innerHTML=`<svg class="draw" viewBox="0 0 ${n*100} 40" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${st}" stroke-width="1.6" stroke-linecap="round">${o}</svg>`};

/* corner ornament, mirrored into four corners by CSS */
const corner=`<svg class="draw" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path pathLength="1" style="--i:0" d="M3 61V26C3 12 12 3 26 3H61"/><path pathLength="1" style="--i:1" d="M10 61V32C10 19 19 10 32 10H61"/><path pathLength="1" style="--i:2" d="M16 16c6-8 14-8 16 0c-6 6-14 6-16 0ZM16 16c-8-6-8-14 0-16c6 6 6 14 0 16Z"/><circle class="nd" cx="40" cy="6.5" r="1.8" fill="currentColor" stroke="none" style="--i:3"/><circle class="nd" cx="6.5" cy="40" r="1.8" fill="currentColor" stroke="none" style="--i:3"/><circle class="nd" cx="22" cy="22" r="2" fill="currentColor" stroke="none" style="--i:3"/></svg>`;
function corners(el){['tl','tr','bl','br'].forEach(c=>el.insertAdjacentHTML('beforeend',`<span class="cn ${c}">${corner}</span>`))}

/* marigold garland (hanging string, sags) */
A.garland=(el)=>{const w=+el.dataset.w||600,n=+el.dataset.n||14,sag=+el.dataset.sag||70;let o=`<path d="M0 8Q${w/2} ${8+sag*2} ${w} 8" fill="none" stroke="#6b2a0a" stroke-width="1.5"/>`;
  for(let k=0;k<=n;k++){const t=k/n,x=(1-t)*(1-t)*0+2*t*(1-t)*(w/2)+t*t*w,y=(1-t)*(1-t)*8+2*t*(1-t)*(8+sag*2)+t*t*8;
    if(k%5===2)o+=`<use href="#leaf" x="${x-8}" y="${y-2}" width="16" height="22"/>`;
    o+=`<use href="#${k%4===3?'rose':'mg'}" x="${x-13}" y="${y-13}" width="26" height="26"/>`}
  el.innerHTML=`<svg viewBox="0 -8 ${w} ${sag+40}" preserveAspectRatio="none">${o}</svg>`};
/* vertical hanging strand */
A.strand=(el)=>{const L=+el.dataset.len||180,n=Math.round(L/24);let o=`<path d="M15 0V${L}" stroke="#6b2a0a" stroke-width="1.3"/>`;
  for(let k=0;k<n;k++)o+=`<use href="#${k%5===4?'rose':'mg'}" x="2" y="${6+k*24}" width="26" height="26"/>`;
  o+=`<circle cx="15" cy="${L+6}" r="5" fill="${K.gold}" stroke="${K.bur}"/>`;
  el.innerHTML=`<svg viewBox="0 0 30 ${L+14}">${o}</svg>`};

/* diya with flickering flame */
A.diya=(el)=>{el.innerHTML=`<svg viewBox="0 0 64 74"><circle class="gl" cx="32" cy="24" r="30" fill="url(#glow)"/>
<path class="fm" d="M32 4C41 17 43 27 32 36C21 27 23 17 32 4Z" fill="url(#fl)"/><path class="fm2" d="M32 17C36 23 36 28 32 32C28 28 28 23 32 17Z" fill="#fff6c8"/>
<path d="M4 40Q32 48 60 40Q56 66 32 66Q8 66 4 40Z" fill="#c8541b" ${S}/><path d="M4 40Q32 32 60 40Q32 48 4 40Z" fill="#8a2e10" ${S}/>
<path d="M14 52Q32 58 50 52" fill="none" stroke="${K.mar2}" stroke-width="2"/><circle cx="32" cy="58" r="1.6" fill="${K.mar2}"/></svg>`};

/* butterfly */
A.butterfly=(el)=>{const c1=el.dataset.c1||K.ver,c2=el.dataset.c2||K.mar;
  const wing=`<path d="M30 25C14 2 0 6 5 22C8 33 22 33 30 25Z" fill="${c1}" ${S.replace('2.4','1.6')}/><path d="M30 27C20 30 8 40 15 47C22 50 31 38 30 27Z" fill="${c2}" ${S.replace('2.4','1.6')}/><circle cx="14" cy="18" r="3" fill="${K.ivo}"/><circle cx="19" cy="40" r="2.2" fill="${K.ivo}"/>`;
  el.innerHTML=`<svg viewBox="0 0 60 52"><g class="wl">${wing}</g><g class="wr"><g transform="translate(60 0) scale(-1 1)">${wing}</g></g><path d="M30 14C32 22 32 36 30 44C28 36 28 22 30 14Z" fill="${K.bur}"/><path d="M30 14Q26 6 22 5M30 14Q34 6 38 5" fill="none" stroke="${K.bur}" stroke-width="1.2"/></svg>`};

/* folk-art bird */
A.bird=(el)=>{el.innerHTML=`<svg viewBox="0 0 100 82"><path d="M24 50C10 54 4 64 6 76C16 72 26 64 30 54Z" fill="${K.bur}" ${S.replace('2.4','1.6')}/><path d="M26 50C16 60 16 70 22 78C30 70 34 60 34 52Z" fill="${K.gold}" ${S.replace('2.4','1.6')}/>
<path d="M18 46C20 26 46 16 66 28C78 35 82 46 76 56C66 68 36 68 18 46Z" fill="${K.ver}" ${S}/><path d="M30 44C40 32 56 34 62 46C52 56 38 56 30 44Z" fill="${K.mar}" ${S.replace('2.4','1.6')}/><path d="M38 46C44 42 52 43 56 47M40 50C46 47 50 48 53 50" fill="none" stroke="${K.bur}" stroke-width="1.2"/>
<circle cx="70" cy="25" r="11" fill="${K.mar2}" ${S}/><path d="M80 22L95 27L80 31Z" fill="${K.gold}" ${S.replace('2.4','1.6')}/><circle cx="73" cy="23" r="2.4" fill="${K.ink}"/><circle cx="64" cy="13" r="2.4" fill="${K.ver}"/><circle cx="70" cy="11" r="2.4" fill="${K.ver}"/><circle cx="76" cy="13" r="2.4" fill="${K.ver}"/>
<path d="M44 66V80M54 66V80" stroke="${K.bur}" stroke-width="2.4" stroke-linecap="round"/></svg>`};

/* bride & groom, Kalighat-inspired flat folk figures */
A.couple=(el)=>{const g=(pts,r)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${K.mar}" stroke="${K.bur}" stroke-width="1.3"/>`).join('');
  const eye=(x,y,f=1)=>`<path d="M${x-4*f} ${y}q${4*f} -4 ${8*f} 0q${-4*f} 3 ${-8*f} 0Z" fill="${K.ink}"/><path d="M${x-5*f} ${y-5}q${5*f} -3 ${10*f} 0" fill="none" stroke="${K.ink}" stroke-width="1.4"/>`;
  el.innerHTML=`<svg viewBox="0 0 224 282">
<ellipse cx="112" cy="272" rx="92" ry="7" fill="${K.bur}" opacity=".18"/>
<g class="groom"><path d="M66 8V15" ${S}/><circle cx="66" cy="7" r="3" fill="${K.mar2}" ${S.replace('2.4','1.4')}/><path d="M66 14C58 26 50 36 46 54H86C82 36 74 26 66 14Z" fill="${K.ivo}" ${S}/><path d="M50 47q4-6 8 0q4-6 8 0q4-6 8 0q4-6 8 0" fill="none" stroke="${K.gold}" stroke-width="2"/><path d="M66 22V40" stroke="${K.gold}" stroke-width="1.4"/>
<ellipse cx="66" cy="70" rx="15" ry="17" fill="${K.skin}" ${S}/>${eye(59,68)}${eye(73,68,-1)}<path d="M58 79q8-4 16 0q-8 4-16 0Z" fill="${K.ink}"/><circle cx="66" cy="58" r="1.6" fill="${K.ver}"/>
<path d="M38 100Q66 90 94 100L100 198H32Z" fill="${K.ivo}" ${S}/><path d="M66 96V198" stroke="${K.gold}" stroke-width="2"/><path d="M50 96Q66 108 82 96" fill="none" stroke="${K.gold}" stroke-width="3"/><circle cx="66" cy="124" r="1.8" fill="${K.gold}"/><circle cx="66" cy="144" r="1.8" fill="${K.gold}"/><circle cx="66" cy="164" r="1.8" fill="${K.gold}"/>
<path d="M38 100L92 150L88 166L34 114Z" fill="${K.mar}" ${S}/><path d="M32 198H100L104 264H28Z" fill="#fffaf0" ${S}/><path d="M66 198V264M48 200L46 262M84 200L86 262" stroke="${K.bur}" stroke-width="1" opacity=".5"/><path d="M28 254H104" stroke="${K.ver}" stroke-width="5"/>
<ellipse cx="48" cy="270" rx="13" ry="5" fill="${K.gold}" ${S.replace('2.4','1.6')}/><ellipse cx="84" cy="270" rx="13" ry="5" fill="${K.gold}" ${S.replace('2.4','1.6')}/>
<path d="M94 106L114 166" stroke="${K.bur}" stroke-width="13" stroke-linecap="round"/><path d="M94 106L114 166" stroke="${K.ivo}" stroke-width="9" stroke-linecap="round"/>
<path d="M48 100Q66 150 84 100" fill="none" stroke="${K.bur}" stroke-width="1.2"/>${g([[48,100],[55,116],[62,124],[66,125],[70,124],[77,116],[84,100]],4.2)}</g>
<g class="bride"><path d="M136 62C128 104 128 142 134 172H176C182 142 180 104 172 62C162 44 146 44 136 62Z" fill="${K.ver}" ${S}/><path d="M138 52L141 32L148 44L154 26L160 44L167 32L170 52Z" fill="${K.gold}" ${S.replace('2.4','1.6')}/>
<ellipse cx="154" cy="72" rx="14" ry="16" fill="${K.skin}" ${S}/>${eye(148,70)}${eye(160,70,-1)}<circle cx="154" cy="60" r="3.2" fill="${K.ver}"/><circle cx="147" cy="80" r="3" fill="none" stroke="${K.gold}" stroke-width="1.6"/><path d="M148 84q6 4 12 0q-6-2-12 0Z" fill="${K.ver}" ${S.replace('2.4','1')}/>
<path d="M122 100Q154 90 186 100L198 272H110Z" fill="${K.ver}" ${S}/><path d="M126 102L112 272" stroke="${K.gold}" stroke-width="7"/><path d="M110 262H198" stroke="${K.gold}" stroke-width="7"/><path d="M122 100L150 150L170 100" fill="none" stroke="${K.gold}" stroke-width="3"/>
<g fill="${K.mar2}"><circle cx="140" cy="170" r="3"/><circle cx="160" cy="190" r="3"/><circle cx="144" cy="214" r="3"/><circle cx="170" cy="230" r="3"/><circle cx="130" cy="240" r="3"/></g>
<path d="M126 110L112 168" stroke="${K.bur}" stroke-width="13" stroke-linecap="round"/><path d="M126 110L112 168" stroke="${K.skin}" stroke-width="9" stroke-linecap="round"/>
<path d="M136 100Q154 150 172 100" fill="none" stroke="${K.bur}" stroke-width="1.2"/>${g([[136,100],[143,116],[150,124],[154,125],[158,124],[165,116],[172,100]],4.2)}</g>
<circle cx="113" cy="170" r="7" fill="${K.skin}" ${S}/></svg>`};

/* palki with two bearers (walks) */
A.palki=(el)=>{const b=(x,f)=>`<g class="bear" transform="translate(${x} 0) scale(${f} 1)"><path d="M-12 78H10L14 130H-16Z" fill="${K.ivo}" ${S.replace('2.4','1.8')}/><circle cx="-1" cy="66" r="10" fill="${K.skin}" ${S.replace('2.4','1.8')}/><path d="M-12 62Q-1 48 10 62Z" fill="${K.mar}" ${S.replace('2.4','1.8')}/><path d="M-8 130L-12 164M6 130L10 164" stroke="${K.bur}" stroke-width="3" stroke-linecap="round"/><path d="M-16 130H14" stroke="${K.ver}" stroke-width="4"/></g>`;
  el.innerHTML=`<svg viewBox="0 0 320 172"><path d="M10 58Q160 40 310 58" fill="none" stroke="${K.bur}" stroke-width="6" stroke-linecap="round"/>${b(40,1)}${b(280,-1)}
<path d="M110 58L124 90M210 58L196 90" stroke="${K.bur}" stroke-width="2"/><g class="cab"><path d="M92 92Q160 44 228 92Z" fill="${K.ver}" ${S}/><circle cx="160" cy="58" r="5" fill="${K.mar2}" ${S.replace('2.4','1.6')}/><path d="M104 92H216V146H104Z" fill="${K.mar}" ${S}/><path d="M104 92V146H134Q126 118 134 92Z" fill="${K.ver}" ${S.replace('2.4','1.6')}/><path d="M216 92V146H186Q194 118 186 92Z" fill="${K.ver}" ${S.replace('2.4','1.6')}/><path d="M140 146V112a20 20 0 0 1 40 0V146Z" fill="${K.bur}" ${S.replace('2.4','1.6')}/><path d="M100 146H220" stroke="${K.gold}" stroke-width="5"/><path d="M104 150v8M116 150v8M128 150v8M140 150v8M152 150v8M164 150v8M176 150v8M188 150v8M200 150v8M212 150v8" stroke="${K.mar2}" stroke-width="2.4" stroke-linecap="round"/></g></svg>`};

document.addEventListener('DOMContentLoaded',()=>{
  sprite();
  document.querySelectorAll('[data-art]').forEach(el=>A[el.dataset.art]&&A[el.dataset.art](el));
  document.querySelectorAll('[data-corners]').forEach(corners);
  window.ARTS=A;
});
})();
