/* Bengali wedding illustrations (original SVG, drawn in code): bride & groom, palki, kalash, shankha, paan pata, Lakshmir pa. */
(()=>{
const C={ver:'#c8201b',ver2:'#8e120f',bur:'#4a0d1a',ivo:'#fbf3e2',cream:'#f3e3c3',gold:'#e0a62c',gold2:'#ffc83d',skin:'#e9b98e',skin2:'#d9a073',hair:'#1d0a10',leaf:'#2f7a3e',leaf2:'#1f5a2c',teal:'#127a7a',org:'#e8870b'};
const o=(w=2)=>`stroke="${C.bur}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const dots=(pts,r,f)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('');

/* ---- bride & groom, holding hands (Bengali wedding attire) ---- */
const couple=()=>`<svg viewBox="0 -12 230 332" role="img" aria-label="Illustration of a Bengali bride and groom holding hands">
<g class="cp-b">
 <path d="M122 60C104 96 108 214 116 304H196C198 214 194 96 178 60Z" fill="${C.ver}" ${o()}/>
 <path d="M130 118Q150 108 170 118L176 206H124Z" fill="${C.ivo}" ${o()}/>
 <path d="M130 118Q150 108 170 118L168 136H132Z" fill="${C.ver}" ${o()}/>
 <path d="M168 120L132 214L146 218L178 140Z" fill="${C.ivo}" ${o()}/><path d="M168 120L132 214" stroke="${C.ver}" stroke-width="7" fill="none"/><path d="M174 128L146 216" stroke="${C.gold}" stroke-width="1.6" fill="none"/>
 <path d="M122 204H182L192 304H112Z" fill="${C.ivo}" ${o()}/>
 <path d="M114 286H190L192 304H112Z" fill="${C.ver}" ${o(1.6)}/><path d="M113 280H191" stroke="${C.gold}" stroke-width="2"/>
 <path d="M140 210L136 286M152 210V286M164 210L168 286" stroke="${C.bur}" stroke-width=".8" opacity=".35"/>
 <path d="M178 122Q192 150 188 192L178 192Q180 156 170 132Z" fill="${C.skin}" ${o()}/>
 <circle cx="183" cy="190" r="5" fill="${C.skin}" ${o(1.4)}/>
 <path d="M175 184H190M176 188H190" stroke="${C.ivo}" stroke-width="3"/><path d="M176 184H190" stroke="${C.ver}" stroke-width="1.4"/><path d="M175 190H191" stroke="${C.gold2}" stroke-width="2"/>
 <rect x="143" y="96" width="14" height="16" fill="${C.skin2}" ${o(1.6)}/>
 <path d="M135 108Q150 124 165 108" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M137 112Q150 130 163 112" fill="none" stroke="${C.gold2}" stroke-width="1.4"/>
 <ellipse cx="150" cy="82" rx="16" ry="19" fill="${C.skin}" ${o()}/>
 <path d="M133 78Q134 60 150 58Q166 60 167 78Q160 66 150 68Q140 66 133 78Z" fill="${C.hair}"/>
 <path d="M150 58V66" stroke="${C.ver}" stroke-width="2.4"/>
 <circle cx="150" cy="75" r="2.6" fill="${C.ver}"/>
 <path d="M141 82Q144 80 147 82M153 82Q156 80 159 82" fill="none" stroke="${C.hair}" stroke-width="1.8" stroke-linecap="round"/>
 <circle cx="150" cy="90" r="1.7" fill="none" stroke="${C.gold}" stroke-width="1"/>
 <path d="M144 96Q150 101 156 96Q150 99 144 96Z" fill="${C.ver}" stroke="${C.ver2}" stroke-width="1.2"/>
 <circle cx="133" cy="88" r="2.4" fill="${C.gold}"/><circle cx="167" cy="88" r="2.4" fill="${C.gold}"/>
 <path d="M114 62Q150 48 186 62L184 74Q150 62 116 74Z" fill="${C.ivo}" ${o()}/>
 <path d="M134 52C134 30 140 12 150 -6C160 12 166 30 166 52Z" fill="${C.ivo}" ${o()}/>
 <path d="M134 52C124 42 118 32 116 22C128 24 134 36 134 52ZM166 52C176 42 182 32 184 22C172 24 166 36 166 52Z" fill="${C.ivo}" ${o()}/>
 <circle cx="150" cy="30" r="5" fill="${C.ver}" stroke="${C.gold}" stroke-width="1.6"/>
 <path d="M122 66Q150 56 178 66" fill="none" stroke="${C.gold}" stroke-width="1.6"/>
 ${dots([[128,68],[140,64],[150,62],[160,64],[172,68]],1.7,C.gold)}
 <path d="M130 134Q112 170 108 190L120 196L132 156Z" fill="${C.skin}" ${o()}/>
</g>
<g class="cp-g">
 <path d="M40 206H100L104 306H36Z" fill="${C.cream}" ${o()}/>
 <path d="M70 232L52 306H88Z" fill="${C.ivo}" ${o(1.6)}/><path d="M70 232V306M62 248L58 306M78 248L82 306" stroke="${C.bur}" stroke-width=".8" opacity=".4"/>
 <path d="M36 296H104" stroke="${C.gold}" stroke-width="4"/><path d="M36 301H104" stroke="${C.ver}" stroke-width="1.6"/>
 <ellipse cx="52" cy="311" rx="14" ry="5" fill="${C.gold}" ${o(1.6)}/><ellipse cx="90" cy="311" rx="14" ry="5" fill="${C.gold}" ${o(1.6)}/>
 <path d="M42 112Q70 100 98 112L104 214H36Z" fill="${C.ivo}" ${o()}/>
 <path d="M70 108V214" stroke="${C.bur}" stroke-width="1.4"/>${dots([[74,128],[74,146],[74,164],[74,182]],2,C.gold)}
 <path d="M44 112L30 192L42 196L56 128Z" fill="${C.ivo}" ${o()}/><circle cx="35" cy="198" r="6" fill="${C.skin}" ${o(1.4)}/>
 <path d="M50 108L60 112L88 214L72 218Z" fill="${C.ivo}" stroke="${C.gold}" stroke-width="2.4" stroke-linejoin="round"/><path d="M58 112L80 214" stroke="${C.gold}" stroke-width="1.2"/>
 <path d="M96 114L112 176L110 194L98 192L86 134Z" fill="${C.ivo}" ${o()}/><circle cx="108" cy="192" r="6" fill="${C.skin}" ${o(1.4)}/>
 <rect x="63" y="92" width="14" height="16" fill="${C.skin2}" ${o(1.6)}/>
 <ellipse cx="70" cy="80" rx="16.5" ry="19" fill="${C.skin}" ${o()}/>
 <path d="M54 72Q70 58 86 72" fill="none" stroke="${C.hair}" stroke-width="3" stroke-linecap="round"/>
 <path d="M50 66Q70 56 90 66L88 78Q70 70 52 78Z" fill="${C.ivo}" ${o()}/>
 <path d="M54 66C54 42 62 24 70 8C78 24 86 42 86 66Z" fill="${C.ivo}" ${o()}/>
 <path d="M70 8C64 0 72 -8 70 -10C80 -2 76 4 70 8Z" fill="${C.ivo}" ${o(1.6)}/>
 <path d="M58 60Q70 52 82 60" fill="none" stroke="${C.gold}" stroke-width="1.6"/><path d="M62 44Q70 38 78 44" fill="none" stroke="${C.gold}" stroke-width="1.4"/>
 ${dots([[62,70],[70,68],[78,70]],1.6,C.ver)}
 <circle cx="66" cy="80" r="1.5" fill="${C.hair}"/><circle cx="76" cy="80" r="1.5" fill="${C.hair}"/>
 <path d="M64 92Q70 96 76 92" fill="none" stroke="${C.hair}" stroke-width="2.4" stroke-linecap="round"/><path d="M66 88Q70 86 74 88" fill="none" stroke="${C.hair}" stroke-width="1.6"/>
 <circle cx="55" cy="82" r="2.6" fill="${C.skin2}"/><circle cx="85" cy="82" r="2.6" fill="${C.skin2}"/>
 <path d="M104 190Q112 198 118 192" fill="none" stroke="${C.bur}" stroke-width="1.4"/>
</g></svg>`;

/* ---- palki with two bearers and the bride (folk-painting style) ---- */
const bearer=(x,flip,body,turb,legs)=>{const s=`${o(1.8)}`;return `<g class="bear" transform="translate(${x} 0) scale(${flip} 1)">
 <path d="M-16 54Q-34 64 -30 96L-18 94Z" fill="${C.teal}" ${s}/>
 <path d="M-16 98H16L28 150H8L0 124L-8 150H-28Z" fill="${legs}" ${s}/>
 <path d="M-22 120H20M-25 134H24" stroke="${C.ivo}" stroke-width="3"/>
 ${dots([[-8,108],[6,108],[-12,142],[14,142]],1.6,C.gold2)}
 <path d="M-30 150Q-24 140 -8 150Q-18 158 -34 156Z" fill="${C.ver}" ${s}/><path d="M28 150Q38 144 44 154Q34 158 26 156Z" fill="${C.ver}" ${s}/>
 <path d="M-14 54Q0 46 14 54L16 100H-16Z" fill="${body}" ${s}/>
 ${dots([[-6,66],[6,66],[0,78],[-8,88],[8,88]],1.8,C.ivo)}<path d="M-14 58Q0 70 14 58" fill="none" stroke="${C.gold2}" stroke-width="2.4"/>
 <path d="M10 58Q26 52 34 44" fill="none" stroke="${C.skin2}" stroke-width="7" stroke-linecap="round"/><path d="M10 58Q26 52 34 44" fill="none" stroke="${C.bur}" stroke-width="1" opacity=".5"/>
 <rect x="-3" y="40" width="6" height="8" fill="${C.skin2}"/>
 <circle cx="0" cy="34" r="11" fill="${C.skin}" ${s}/>
 <path d="M-12 30Q0 14 12 30Z" fill="${turb}" ${s}/><path d="M-11 28Q0 22 11 28" fill="none" stroke="${C.gold2}" stroke-width="1.6"/>
 <circle cx="4" cy="34" r="1.5" fill="${C.hair}"/><path d="M2 41Q8 41 10 39" stroke="${C.hair}" stroke-width="1.6" fill="none"/>
 <path d="M-9 36Q-14 38 -12 42" fill="none" stroke="${C.gold2}" stroke-width="1.6"/>
</g>`};
const palki=()=>`<svg viewBox="0 -4 360 170" role="img" aria-label="A bride carried in a palki by two bearers">
 <path d="M18 46H342" stroke="${C.leaf2}" stroke-width="8" stroke-linecap="round"/><path d="M30 46H330" stroke="${C.ver}" stroke-width="8" stroke-dasharray="5 9" stroke-linecap="butt"/>
 <path d="M18 46H342" stroke="${C.bur}" stroke-width="1.2" fill="none" opacity=".5"/>
 ${bearer(58,1,'#e8870b',C.teal,'#2a9d8f')}${bearer(302,-1,C.leaf,'#d9a621','#d9783a')}
 <g class="cab">
  <path d="M138 46V60M222 46V60" stroke="${C.bur}" stroke-width="2.4"/>
  <path d="M180 10C174 20 184 22 180 32C190 24 188 16 180 10Z" fill="${C.gold2}" ${o(1.4)}/>
  <path d="M126 62Q126 32 180 32Q234 32 234 62V112H126Z" fill="${C.teal}" ${o(2.2)}/>
  <path d="M132 66Q132 38 180 38Q228 38 228 66" fill="none" stroke="${C.ivo}" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path d="M142 112V72Q142 50 180 50Q218 50 218 72V112Z" fill="${C.ver}" ${o(1.8)}/>
  ${dots([[150,60],[160,54],[200,54],[210,60],[148,76],[212,76],[150,92],[210,92],[152,106],[208,106]],1.5,C.ivo)}
  <ellipse cx="180" cy="80" rx="15" ry="18" fill="${C.skin}" ${o(1.6)}/>
  <path d="M164 74Q166 60 180 60Q194 60 196 74Q188 66 180 68Q172 66 164 74Z" fill="${C.hair}"/>
  <path d="M158 112Q160 98 180 96Q200 98 202 112Z" fill="${C.gold2}" ${o(1.6)}/><path d="M180 96V112" stroke="${C.ver}" stroke-width="1.4"/>
  <path d="M172 52L180 44L188 52Z" fill="${C.ivo}" ${o(1.4)}/><circle cx="180" cy="49" r="2" fill="${C.ver}"/>
  <circle cx="180" cy="73" r="2.2" fill="${C.ver}"/><path d="M172 80Q175 78 178 80M182 80Q185 78 188 80" stroke="${C.hair}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <circle cx="180" cy="87" r="1.5" fill="none" stroke="${C.gold2}"/><path d="M176 92Q180 95 184 92" stroke="${C.ver2}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M110 112H250V146H110Z" fill="${C.ver}" ${o(2.2)}/>
  <path d="M116 120H244" stroke="${C.gold2}" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/>
  ${dots([[130,134],[150,134],[170,134],[190,134],[210,134],[230,134]],2,C.ivo)}
  <path d="M126 146V160M234 146V160" stroke="${C.bur}" stroke-width="5" stroke-linecap="round"/>
 </g></svg>`;

/* ---- mangal kalash: pot, mango leaves, coconut ---- */
const kalash=()=>`<svg viewBox="0 -6 84 122" role="img" aria-label="Mangal kalash">
 ${[-52,-26,0,26,52].map(a=>`<path d="M42 50C34 38 36 18 42 6C48 18 50 38 42 50Z" fill="${C.leaf}" ${o(1.3)} transform="rotate(${a} 42 50)"/>`).join('')}
 <circle cx="42" cy="22" r="13" fill="#9a5a24" ${o(1.8)}/><path d="M36 14Q42 10 48 14M34 22Q42 18 50 22" fill="none" stroke="#6a3a14" stroke-width="1.4"/><path d="M38 9Q42 2 46 9" fill="#6aa84f" stroke="${C.bur}" stroke-width="1.2"/>
 <path d="M26 48H58V58H26Z" fill="${C.gold}" ${o(1.8)}/>
 <path d="M26 58C8 68 8 104 26 112H58C76 104 76 68 58 58Z" fill="${C.ver}" ${o(2)}/>
 <path d="M24 72Q42 80 60 72M22 90Q42 98 62 90" fill="none" stroke="${C.ivo}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>
 <path d="M42 76C36 82 36 92 42 100C48 92 48 82 42 76Z" fill="${C.ivo}" stroke="${C.gold}" stroke-width="1.4"/>
 <path d="M30 106Q42 110 54 106" fill="none" stroke="${C.gold2}" stroke-width="2"/></svg>`;

/* ---- shankha (conch) ---- */
const shankha=()=>`<svg viewBox="0 0 100 74" role="img" aria-label="Conch shell">
 <path d="M10 44C8 16 48 4 78 22C92 30 88 46 72 52C56 60 28 66 10 44Z" fill="${C.ivo}" ${o(2)}/>
 <path d="M78 22C86 10 98 16 92 28" fill="${C.ivo}" ${o(2)}/>
 <path d="M24 40Q44 22 72 28M26 48Q50 32 78 38M34 56Q58 42 80 46" fill="none" stroke="${C.gold}" stroke-width="1.6"/>
 <path d="M10 44C14 38 22 38 26 46C22 54 14 54 10 44Z" fill="${C.ver}" ${o(1.6)}/>
 <path d="M44 14C52 10 60 12 64 16" fill="none" stroke="${C.gold2}" stroke-width="2.4" stroke-linecap="round"/></svg>`;

/* ---- paan pata: two betel leaves, supari and a red dot ---- */
const leaf=(t)=>`<g transform="${t}"><path d="M40 0C60 18 84 34 76 54C72 66 54 72 40 62C26 72 8 66 4 54C-4 34 20 18 40 0Z" fill="${C.leaf}" ${o(2)}/><path d="M40 6V66" stroke="${C.leaf2}" stroke-width="1.8" fill="none"/><path d="M40 22L24 34M40 22L56 34M40 38L18 50M40 38L62 50" stroke="${C.leaf2}" stroke-width="1.2" fill="none"/><path d="M40 62Q40 76 46 82" stroke="${C.leaf2}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
const paan=()=>`<svg viewBox="-6 -4 124 96" role="img" aria-label="Betel leaves, paan pata">${leaf('translate(0 6) rotate(-12 40 40)')}${leaf('translate(34 4) rotate(14 40 40)')}<circle cx="56" cy="56" r="6" fill="#a3150f" ${o(1.4)}/><circle cx="56" cy="56" r="2" fill="${C.gold2}"/></svg>`;

/* ---- Lakshmir pa: alpana footprints that draw in ---- */
const foot=(x,y,r,i)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path pathLength="1" style="--i:${i}" d="M0 0C-9 -5 -10 -22 -3 -32C3 -40 12 -35 13 -24C15 -12 10 -4 0 0Z"/>${[[-3,-40],[3,-42],[8,-40],[12,-36],[-8,-37]].map(([a,b],k)=>`<circle class="nd" style="--i:${i+k}" cx="${a}" cy="${b}" r="1.6" fill="currentColor" stroke="none"/>`).join('')}</g>`;
const pa=(el)=>{const n=+el.dataset.n||6;let s='';for(let k=0;k<n;k++){const x=20+k*34,y=k%2?54:36;s+=foot(x,y,k%2?-8:8,k*2)}
 el.innerHTML=`<svg class="draw" viewBox="0 0 ${20+n*34} 70" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${s}</svg>`};

const MAP={couple,palki,kalash,shankha,paan};
const mangal=()=>`<span class="mg-i k">${kalash()}</span><span class="mg-i p">${paan()}</span><span class="mg-i s">${shankha()}</span><span class="mg-i p">${paan()}</span><span class="mg-i k">${kalash()}</span>`;
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-art2]').forEach(el=>{const k=el.dataset.art2;
    if(k==='pa')pa(el);else if(k==='mangal')el.innerHTML=mangal();else if(MAP[k])el.innerHTML=MAP[k]()});
});
})();
