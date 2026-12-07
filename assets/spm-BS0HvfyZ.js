import{w as e}from"./index-C1NPAweh.js";import{n as t,t as n}from"./timing-Btkrknzf.js";var r=document.documentElement,i=(e,t)=>e+Math.random()*(t-e),a=e=>e[Math.floor(Math.random()*e.length)],o=(e,t=``)=>{let n=document.createElement(`div`);return n.className=e,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=t,n},s=`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#1a1d2b" stroke-width="2" stroke-linecap="round" fill="none">
  <path d="M16 18 L6 10 L2 14 M16 21 L4 20 L1 24 M16 24 L6 30 L3 36 M17 26 L10 36 L8 40"/>
  <path d="M24 18 L34 10 L38 14 M24 21 L36 20 L39 24 M24 24 L34 30 L37 36 M23 26 L30 36 L32 40"/></g>
  <ellipse cx="20" cy="25" rx="6.5" ry="8" fill="#1a1d2b"/><circle cx="20" cy="15" r="4.2" fill="#1a1d2b"/>
  <circle cx="18.4" cy="14" r="1" fill="#ff9a9e"/><circle cx="21.6" cy="14" r="1" fill="#ff9a9e"/></svg>`;function c(){let e=[],t=[0,18,36,54,72,90];t.forEach((t,n)=>{let r=t*Math.PI/180;e.push(`<path pathLength="1" style="--d:${(n*.08).toFixed(2)}s" d="M0 0 L${(Math.cos(r)*300).toFixed(0)} ${(Math.sin(r)*300).toFixed(0)}"/>`)});for(let n=1;n<=6;n++){let r=n*44,i=``;t.forEach((e,t)=>{let n=e*Math.PI/180,a=Math.cos(n)*r,o=Math.sin(n)*r;if(t===0)i+=`M${a.toFixed(0)} ${o.toFixed(0)}`;else{let t=(e-9)*Math.PI/180;i+=` Q${(Math.cos(t)*r*.88).toFixed(0)} ${(Math.sin(t)*r*.88).toFixed(0)} ${a.toFixed(0)} ${o.toFixed(0)}`}}),e.push(`<path pathLength="1" style="--d:${(.5+n*.14).toFixed(2)}s" d="${i}"/>`)}return`<svg viewBox="0 0 300 300" aria-hidden="true">${e.join(``)}</svg>`}var l=`#d9a07a`,u=`<svg viewBox="0 0 600 700" aria-hidden="true">
  <g class="bod" stroke="#14101f" stroke-width="6" stroke-linejoin="round">
    <path d="M120 700 C130 520 190 452 300 452 C410 452 470 520 480 700Z" fill="#e9e4f2"/>
    <path d="M226 470 L240 700 M374 470 L360 700" stroke="#8a2433" stroke-width="22"/>
    <rect x="272" y="400" width="56" height="62" fill="${l}"/>
    <path d="M255 454 L300 492 L345 454" fill="#f6f3fb" stroke-width="5"/>
    <path d="M300 494 L262 474 L262 516Z M300 494 L338 474 L338 516Z" fill="#c8283c" stroke-width="5"/>
    <circle cx="300" cy="495" r="9" fill="#a01c2e" stroke-width="4"/>
    <ellipse cx="196" cy="330" rx="18" ry="28" fill="${l}"/><ellipse cx="404" cy="330" rx="18" ry="28" fill="${l}"/>
    <ellipse cx="300" cy="318" rx="105" ry="118" fill="${l}"/>
    <path d="M199 300 C192 268 206 248 222 244 L224 302Z M401 300 C408 268 394 248 378 244 L376 302Z" fill="#a7adbd" stroke-width="4"/>
    <ellipse cx="262" cy="238" rx="30" ry="13" fill="#fff" opacity=".3" stroke="none"/>
    <path d="M236 274 L292 296 M364 274 L308 296" stroke-width="15" stroke-linecap="round"/>
    <circle cx="262" cy="320" r="30" fill="rgba(200,220,255,.25)"/><circle cx="338" cy="320" r="30" fill="rgba(200,220,255,.25)"/>
    <path d="M292 318 L308 318" stroke-width="5"/>
    <circle cx="264" cy="324" r="6" fill="#14101f" stroke="none"/><circle cx="336" cy="324" r="6" fill="#14101f" stroke="none"/>
    <path d="M300 334 Q320 362 300 370" fill="none" stroke-width="5"/>
    <g class="mouth"><path d="M250 382 Q300 372 350 382 Q342 452 300 456 Q258 452 250 382Z" fill="#3a0d18"/>
      <path d="M257 385 Q300 377 343 385 L339 398 Q300 392 261 398Z" fill="#fff" stroke-width="3"/>
      <ellipse cx="300" cy="438" rx="26" ry="10" fill="#c8485a" stroke="none"/></g>
    <g fill="none" stroke="#e0283c" stroke-width="8" stroke-linecap="round"><path d="M372 196 Q386 206 400 196 M372 220 Q386 210 400 220 M376 192 Q386 208 376 224 M396 192 Q386 208 396 224"/></g>
    <path d="M190 262 Q180 282 190 290 Q200 282 190 262Z" fill="#9fd4ff" stroke-width="3"/>
  </g>
  <g class="desk" stroke="#14101f" stroke-width="6">
    <rect x="-20" y="600" width="640" height="110" fill="#5a3a2a"/><rect x="-20" y="600" width="640" height="16" fill="#7a5238"/>
    <rect x="18" y="556" width="116" height="46" fill="#f3efe6"/><path d="M30 572 H122 M30 588 H110" stroke="#9aa0b8" stroke-width="4"/>
    <rect x="474" y="546" width="58" height="56" rx="6" fill="#c9a23f"/><path d="M532 560 Q556 572 532 590" fill="none"/>
  </g>
  <g class="bod" stroke="#14101f" stroke-width="6">
    <path d="M168 560 C120 580 100 612 112 636 L178 636 C184 612 196 594 210 582Z" fill="#e9e4f2"/>
    <path d="M432 560 C480 580 500 612 488 636 L422 636 C416 612 404 594 390 582Z" fill="#e9e4f2"/>
    <ellipse cx="146" cy="640" rx="46" ry="30" fill="${l}"/><ellipse cx="454" cy="640" rx="46" ry="30" fill="${l}"/>
    <path d="M124 630 V650 M146 628 V652 M168 630 V650 M432 630 V650 M454 628 V652 M476 630 V650" stroke-width="4"/>
  </g>
</svg>`,d=`<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="1600" height="900" fill="#1a2148"/>
  <rect x="90" y="420" width="230" height="400" fill="#2a3060" stroke="#121735" stroke-width="8"/>
  <path d="M90 553 H320 M90 686 H320" stroke="#121735" stroke-width="8"/>
  <rect x="180" y="476" width="50" height="14" rx="4" fill="#6a72a0"/><rect x="180" y="610" width="50" height="14" rx="4" fill="#6a72a0"/>
  <rect x="1250" y="140" width="240" height="310" fill="#f3efe6" stroke="#0c0f24" stroke-width="14"/>
  <rect x="1278" y="168" width="184" height="34" fill="#1b1033"/><rect x="1278" y="216" width="110" height="90" fill="#9aa0b8"/>
  <path d="M1400 222 H1462 M1400 244 H1462 M1400 266 H1462 M1400 288 H1462 M1278 330 H1462 M1278 352 H1462 M1278 374 H1440 M1278 396 H1462 M1278 418 H1420" stroke="#5a5f78" stroke-width="7"/>
  <rect y="780" width="1600" height="120" fill="#120d22"/>
</svg>`,f=`<svg viewBox="0 0 400 500" aria-hidden="true"><g stroke="#14101f" stroke-width="6" stroke-linejoin="round">
  <path d="M10 510 C22 360 108 298 200 298 C292 298 378 360 390 510Z" fill="#4b2e83"/>
  <path d="M118 322 C150 284 250 284 282 322 C250 348 150 348 118 322Z" fill="#3a2266"/>
  <path d="M150 384 L174 454 L200 410 L226 454 L250 384" fill="none" stroke="#c9a23f" stroke-width="15"/>
  <path d="M104 346 L312 490" stroke="#14101f" stroke-width="10"/>
  <ellipse cx="132" cy="226" rx="12" ry="18" fill="${l}"/><ellipse cx="268" cy="226" rx="12" ry="18" fill="${l}"/>
  <ellipse cx="200" cy="222" rx="70" ry="82" fill="#2a1a14"/>
  <path d="M128 204 C128 108 272 108 272 204Z" fill="#c9a23f"/>
  <rect x="122" y="190" width="156" height="30" rx="10" fill="#b08a2c"/>
</g></svg>`,p=`<svg viewBox="0 0 300 300" aria-hidden="true"><g stroke="#14101f" stroke-width="6" stroke-linejoin="round">
  <path d="M60 300 L82 214 L122 222 L112 300Z M240 300 L218 214 L178 222 L188 300Z" fill="#3a4060"/>
  <path d="M40 150 C40 108 92 92 150 92 C208 92 260 108 260 150 L246 230 C210 246 90 246 54 230Z" fill="#6a7290"/>
  <path d="M96 128 L204 128 L192 206 L108 206Z" fill="#828aa8"/>
  <path d="M70 150 L40 214 L72 236 L98 180Z M230 150 L260 214 L228 236 L202 180Z" fill="#555c7c"/>
  <circle cx="54" cy="236" r="26" fill="#8a90ac"/><circle cx="246" cy="236" r="26" fill="#8a90ac"/>
  <path d="M112 60 C112 30 188 30 188 60 L192 112 C170 124 130 124 108 112Z" fill="#555c7c"/>
  <path d="M118 74 L182 74 L176 92 L124 92Z" fill="#14101f"/>
  <path d="M128 80 L146 84 M172 80 L154 84" stroke="#ffb84d" stroke-width="7" stroke-linecap="round"/>
  <path d="M112 54 C78 34 62 66 82 86 C96 98 110 86 100 74 C94 68 86 74 90 80" fill="none" stroke="#d8c8a0" stroke-width="16" stroke-linecap="round"/>
  <path d="M188 54 C222 34 238 66 218 86 C204 98 190 86 200 74 C206 68 214 74 210 80" fill="none" stroke="#d8c8a0" stroke-width="16" stroke-linecap="round"/>
  <g fill="#c9cfe4" stroke="none"><circle cx="110" cy="140" r="5"/><circle cx="190" cy="140" r="5"/><circle cx="116" cy="194" r="5"/><circle cx="184" cy="194" r="5"/></g>
</g></svg>`,m=`<svg viewBox="0 0 300 440" aria-hidden="true">
  <path d="M0 60 L60 40 L90 90 L150 70 L170 140 L230 150 L200 220 L250 290 L170 300 L160 370 L90 350 L60 400 L0 380Z" fill="#07091a" stroke="#d9def0" stroke-width="5" stroke-linejoin="round"/>
  <path d="M230 150 L290 120 M250 290 L300 330 M160 370 L190 430 M150 70 L180 10 M200 220 L270 214" fill="none" stroke="#d9def0" stroke-width="4" stroke-linecap="round"/>
</svg>`,h=`<svg viewBox="0 0 260 160" aria-hidden="true"><g stroke="#14101f" stroke-width="5" stroke-linejoin="round">
  <path d="M30 96 L20 74 L52 86Z M30 124 L20 146 L52 134Z" fill="#c8283c"/>
  <path d="M30 96 C30 86 200 82 236 100 C252 108 252 116 236 120 C200 138 30 134 30 124Z" fill="#9aa3c4"/>
  <path d="M206 92 C224 96 240 104 246 110 C240 116 224 124 206 128Z" fill="#c8283c"/>
  <path d="M80 92 L84 128 M120 90 L122 130" stroke-width="4"/>
  <path d="M30 100 L6 104 L14 110 L0 116 L14 122 L6 128 L30 122Z" fill="#ffb84d" stroke="#ff7a4a" stroke-width="3"/>
  <path d="M112 92 C104 70 112 52 126 48 L150 50 C162 58 160 78 152 92Z" fill="#6a4a2a"/>
  <path d="M140 56 L176 24 L162 60Z M128 54 L96 30 L114 62Z" fill="#d8553a"/>
  <circle cx="140" cy="58" r="22" fill="#d8553a"/>
  <path d="M120 44 C124 30 158 28 162 44 L160 52 L120 52Z" fill="#6a4a2a"/>
  <circle cx="132" cy="50" r="8" fill="#9fd4ff"/><circle cx="150" cy="50" r="8" fill="#9fd4ff"/>
  <path d="M128 66 Q141 80 156 66Z" fill="#fff" stroke-width="3"/>
  <path d="M150 88 L186 98" stroke-width="8" stroke-linecap="round"/>
</g></svg>`,g=`<svg viewBox="0 0 200 260" aria-hidden="true"><g stroke="#14101f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M88 100 L100 14" stroke="#4b2e83" stroke-width="18"/><circle cx="100" cy="12" r="10" fill="${l}"/>
  <path d="M86 176 L64 214 L92 238 M136 176 L160 206 L134 236" fill="none" stroke="#2f3a66" stroke-width="20"/>
  <path d="M84 234 L104 240 M128 234 L148 240" stroke="#f1edf9" stroke-width="12"/>
  <path d="M80 98 C80 92 148 92 150 98 L150 180 L80 180Z" fill="#4b2e83"/>
  <path d="M98 122 L106 150 L115 132 L124 150 L132 122" fill="none" stroke="#c9a23f" stroke-width="7"/>
  <path d="M148 106 L178 140" stroke="#4b2e83" stroke-width="16"/>
  <rect x="164" y="130" width="30" height="22" rx="4" fill="#3a3f5c"/><circle cx="179" cy="141" r="7" fill="#9fd4ff"/>
  <circle cx="118" cy="70" r="26" fill="${l}"/>
  <path d="M92 62 C92 34 144 34 144 62Z" fill="#c9a23f"/><rect x="90" y="56" width="56" height="12" rx="5" fill="#b08a2c"/>
  <circle cx="110" cy="76" r="3" fill="#14101f" stroke="none"/><circle cx="128" cy="76" r="3" fill="#14101f" stroke="none"/>
  <path d="M110 88 Q119 94 128 88" fill="none" stroke-width="3"/>
</g></svg>`,_=`<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M2 2 L2 22 L7 17 L11 26 L14 24 L10 16 L17 16Z" fill="#fff" stroke="#14101f" stroke-width="2"/></svg>`,v=8e3,y=!1;function b(){let e=[[0,90,200],[96,70,260],[172,110,180],[288,60,300],[354,100,220],[460,80,280],[546,120,190],[672,70,310],[748,100,230],[854,90,270],[950,50,200]],t=``;for(let[n,r,i]of e){t+=`<rect x="${n}" y="${340-i}" width="${r}" height="${i}" fill="#0d1433"/>`;for(let e=340-i+14;e<330;e+=26)for(let i=n+10;i<n+r-10;i+=18)(i*3+e*7)%4==0&&(t+=`<rect class="win" x="${i}" y="${e}" width="8" height="12"/>`)}return`<svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${t}</svg>`}function x(t){let n=Array.from({length:7},(e,t)=>{let n=t%2?1:-1;return`<i style="--dx:${(n*i(12,42)).toFixed(1)}vw;--dy:${(-i(20,60)).toFixed(1)}vh;--r:${(n*i(90,400)).toFixed(0)}deg"></i>`}).join(``),r=o(`spm-intro`,`<div class="spm-shot spm-s2">
       <div class="spm-win">${b()}</div><div class="spm-tabletop"></div>
       <div class="spm-laptop"><div class="spm-screen">
         <div class="spm-post"><div class="who"><b>W</b><span class="club"></span></div>
           <div class="pics"><i style="--d:2.5s"></i><i style="--d:2.6s"></i><i style="--d:2.7s"></i></div>
           <div class="cap"><span class="caption"></span><span class="btn"><span class="p">Post</span><span class="d">Posted</span></span></div></div>
         <div class="spm-toast">Posted</div>
         <div class="spm-site"><div class="bar"><span class="club"></span><i></i></div>
           <div class="hero"><h3>Shuffle up. <em>Draw seven.</em></h3><div class="cards"><i></i><i></i><i></i></div></div></div>
         <div class="spm-cursor">${_}</div>
       </div><div class="spm-base"></div></div>
       <div class="spm-kid">${f}</div>
     </div>
     <div class="spm-shot spm-s1">${d}<div class="spm-win">${b()}</div><div class="spm-lamp"></div>
       <div class="spm-editor">${u}</div><div class="spm-papers">${n}</div>
       <p class="spm-say a"></p><p class="spm-say b"></p>
     </div>
     <div class="spm-whip"></div>
     <div class="spm-dots"></div>
     <div class="spm-flash"></div>`),a=e.nights.map(e=>`${e.day}s`).join(` and `),s=e.nights[0]?.time;r.querySelectorAll(`.club`).forEach(t=>t.textContent=e.name),r.querySelector(`.spm-say.a`).textContent=`Where are my photos of ${e.name}?!`,r.querySelector(`.spm-say.b`).textContent=`On my desk by deadline!`,r.querySelector(`.caption`).textContent=[`${e.format} nights`,a,s].filter(Boolean).join(` · `),document.body.append(r),y=!0;let c=r.querySelector(`.spm-flash`),l=[],p=!1,m=!1,h,g=new Promise(e=>h=e),x=()=>{p||(p=!0,t())},S=()=>{m||(m=!0,l.forEach(e=>window.clearTimeout(e)),document.removeEventListener(`keydown`,C),x(),r.remove(),y=!1,h())};function C(){m||(l.forEach(e=>window.clearTimeout(e)),l.length=0,x(),r.classList.add(`is-out`),l.push(window.setTimeout(S,650)))}return c.addEventListener(`animationend`,e=>{e.animationName===`spm-flash`&&(x(),r.classList.add(`is-out`))}),r.addEventListener(`animationend`,e=>{e.target===r&&e.animationName===`spm-out`&&S()}),r.addEventListener(`pointerdown`,C),document.addEventListener(`keydown`,C),l.push(window.setTimeout(C,v)),{done:g,skip:C}}var S=[`spider`,`corner`,`news`,`camera`,`smash`,`chase`,`boss`,`webs`,`paper`],C=!1;function w(e){C=!0,window.setTimeout(()=>C=!1,e)}function T(e,t,n){let r=o(`spm-egg ${e}`,t);return document.body.append(r),window.setTimeout(()=>r.remove(),n),r}function E(){w(4300);let e=T(`spm-spider`,s,4300);e.style.setProperty(`--x`,`${i(8,92).toFixed(0)}vw`),e.style.setProperty(`--y`,`${i(22,55).toFixed(0)}vh`)}function D(e){w(4300),T(`spm-corner ${e??a([`tl`,`tr`,`bl`,`br`])}`,c(),4300)}var O=[`Local player draws seven, keeps all seven`,`Commander deck found with 99 cards. Owner baffled`,`Board wipe hits downtown. Nobody saw it coming`,`Mulligan crisis deepens`,`Player passes turn, forgets to draw`];function k(e){w(4100);let t=T(`spm-news`,`<b>EXTRA!</b><p></p>`,4e3);t.querySelector(`p`).textContent=e??a(O)}function A(){w(900);let e=T(`spm-camera`,``,800);e.style.setProperty(`--x`,a([`8%`,`92%`])),e.style.setProperty(`--y`,a([`12%`,`88%`]))}var j=()=>a([`l`,`r`]);function M(){w(3500);let e=Array.from({length:10},()=>`<i style="--s:${i(10,30).toFixed(0)}px;--dx:${i(6,40).toFixed(1)}vw;--dy:${i(-30,30).toFixed(1)}vh;--r:${i(-400,400).toFixed(0)}deg"></i>`).join(``);T(`spm-smash ${j()}`,`<div class="flip"><div class="hole">${m}</div><div class="dust"></div><div class="debris">${e}</div><div class="brute">${p}</div></div>`,3400).style.setProperty(`--y`,`${i(45,62).toFixed(0)}vh`)}function N(){w(3400),T(`spm-chase ${j()}`,`<div class="flip"><div class="gob">${h}</div><div class="swing">${g}</div></div>`,3300).style.setProperty(`--y`,`${i(14,34).toFixed(0)}vh`)}var P=[`Where are my photos?!`,`Front page. Now!`,`Deadline was five minutes ago!`,`Was that a board wipe? Get a photo!`];function F(){w(3400);let e=T(`spm-boss ${j()}`,`${u}<p class="spm-say"></p>`,3300);e.querySelector(`.spm-say`).textContent=a(P)}function I(){w(4300);for(let e of[`tl`,`tr`,`bl`,`br`])T(`spm-corner ${e}`,c(),4300)}function L(){let t=e.nights[0];k(t?`${e.name} meets ${t.day}s at ${t.venue}`:`${e.name} deals in`)}function R(e){switch(e){case`spider`:return E();case`corner`:return D();case`news`:return k();case`camera`:return A();case`smash`:return M();case`chase`:return N();case`boss`:return F();case`webs`:return I();case`paper`:return L()}}function z(){return document.visibilityState===`visible`&&!y&&!C&&!r.classList.contains(`cutscene`)&&!document.querySelector(`.adm-bar`)}var B=[`arrowup`,`arrowup`,`arrowdown`,`arrowdown`,`arrowleft`,`arrowright`,`arrowleft`,`arrowright`,`b`,`a`];function V(){let e=0,r=!1,i=null,o=t=>{e=window.setTimeout(s,t)},s=()=>{if(!r){if(!z())return o(t);i=a([`smash`,`smash`,`chase`,`chase`,`boss`,`boss`,`spider`,`corner`,`news`,`camera`].filter(e=>e!==i)),R(i),o(n)}},c=[],l=e=>{c=[...c,e.key.toLowerCase()].slice(-B.length),c.length===B.length&&c.every((e,t)=>e===B[t])&&(c=[],z()&&I())},u=0,d=0,f=()=>{u+=1,window.clearTimeout(d),d=window.setTimeout(()=>u=0,1500),u>=3&&(u=0,z()&&L())},p=document.querySelector(`.nav .brand`);document.addEventListener(`keydown`,l),p?.addEventListener(`click`,f);let m=new URLSearchParams(window.location.search).get(`egg`);return m&&S.includes(m)?e=window.setTimeout(()=>R(m),1500):o(n),()=>{r=!0,window.clearTimeout(e),window.clearTimeout(d),document.removeEventListener(`keydown`,l),p?.removeEventListener(`click`,f),document.querySelectorAll(`.spm-egg`).forEach(e=>e.remove()),C=!1}}var H={intro:x,startEggs:V};export{H as default};