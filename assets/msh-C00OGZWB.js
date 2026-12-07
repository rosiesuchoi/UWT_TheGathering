import{w as e}from"./index-C1NPAweh.js";import{n as t,t as n}from"./timing-Btkrknzf.js";var r=document.documentElement,i=`#1b0a0a`,a=`#ffc531`,o=(e,t)=>e+Math.random()*(t-e),s=e=>e[Math.floor(Math.random()*e.length)],c=(e,t=``)=>{let n=document.createElement(`div`);return n.className=e,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=t,n},l=`<g fill="#140606" stroke="${a}" stroke-width="1.6" stroke-linejoin="round">
  <path d="M70 70 C40 60 14 78 2 108 C30 98 52 100 74 96Z"/>
  <path d="M72 70 L40 92 L46 102 L80 84Z"/>
  <path d="M76 106 L58 136 L44 160 L58 162 L74 138 L88 112Z"/>
  <path d="M68 64 L96 58 L106 98 L76 106Z"/>
  <path d="M98 100 L132 120 L152 148 L140 154 L120 132 L92 116Z"/>
  <path d="M94 66 L148 40 L154 50 L104 80Z"/>
  <circle cx="152" cy="44" r="7"/>
  <circle cx="88" cy="46" r="13"/>
</g>`;function u(e=14,t=98,n=64){let r=[];for(let i=0;i<e*2;i++){let a=(i%2==0?t:n)*o(.9,1.04),s=Math.PI*i/e;r.push(`${(100+a*Math.cos(s)).toFixed(1)},${(100+a*Math.sin(s)).toFixed(1)}`)}return r.join(` `)}var d=(e,t=a)=>{let n=u();return`<svg viewBox="0 0 200 200" aria-hidden="true">
  <polygon points="${n}" transform="translate(7 8)" fill="${i}"/>
  <polygon points="${n}" fill="${t}" stroke="${i}" stroke-width="6" stroke-linejoin="round"/>
  ${e?`<text x="100" y="119" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="${e.length>4?50:62}" fill="#d1301c" stroke="${i}" stroke-width="3" paint-order="stroke" transform="rotate(-6 100 100)">${e}</text>`:``}
</svg>`},f=`<svg viewBox="0 0 34 58" aria-hidden="true">
  <defs>
    <linearGradient id="mshSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5f9"/><stop offset=".5" stop-color="#9aa4b4"/><stop offset="1" stop-color="#4f5868"/></linearGradient>
    <linearGradient id="mshWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b57a3c"/><stop offset="1" stop-color="#5c3a18"/></linearGradient>
  </defs>
  <ellipse cx="17" cy="4.5" rx="4.6" ry="3.6" fill="none" stroke="#5c3a18" stroke-width="2"/>
  <rect x="14" y="7" width="6" height="26" rx="2" fill="url(#mshWood)" stroke="${i}" stroke-width="1"/>
  <rect x="13" y="26" width="8" height="4" fill="${a}" stroke="${i}" stroke-width="1"/>
  <rect x="2" y="30" width="30" height="21" rx="3" fill="url(#mshSteel)" stroke="${i}" stroke-width="1.6"/>
  <rect x="2" y="30" width="5.5" height="21" rx="2" fill="#5d6677" stroke="${i}" stroke-width="1"/>
  <rect x="26.5" y="30" width="5.5" height="21" rx="2" fill="#5d6677" stroke="${i}" stroke-width="1"/>
  <path d="M10 34 L24 34" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
</svg>`;function p(e,t=!0){let n=[[0,70,120],[66,54,170],[116,66,110],[178,50,190],[224,72,130],[292,52,160],[340,70,104]],r=``;for(let[i,o,s]of n)if(r+=`<rect x="${i}" y="${e-s}" width="${o}" height="${s+40}" fill="#140606"/>`,t)for(let t=e-s+12;t<e-8;t+=17)for(let e=i+8;e<i+o-10;e+=14)(e*7+t*3)%5<2&&(r+=`<rect x="${e}" y="${t}" width="6" height="8" fill="${a}" opacity=".85"/>`);return r}function m(e,t,n,r,i){let a=`<g fill="${r}" opacity="${i}">`;for(let r=0;r<n;r+=2){let i=r*360/n*(Math.PI/180),o=(r+1)*360/n*(Math.PI/180);a+=`<polygon points="${e},${t} ${(e+900*Math.cos(i)).toFixed(0)},${(t+900*Math.sin(i)).toFixed(0)} ${(e+900*Math.cos(o)).toFixed(0)},${(t+900*Math.sin(o)).toFixed(0)}"/>`}return`${a}</g>`}var h=`<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="mshBg" cx="50%" cy="58%" r="78%"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".42" stop-color="#d1301c"/><stop offset="1" stop-color="#4f0b0e"/></radialGradient>
    <radialGradient id="mshGlow"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#ffc531" stop-opacity=".75"/><stop offset="1" stop-color="#ffc531" stop-opacity="0"/></radialGradient>
    <pattern id="mshDot" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.8" fill="#2a0707" opacity=".42"/></pattern>
    <linearGradient id="mshFade" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="mshMask"><rect width="400" height="600" fill="url(#mshFade)"/></mask>
  </defs>
  <rect width="400" height="600" fill="url(#mshBg)"/>
  ${m(200,340,28,`#ffe08a`,.2)}
  <rect width="400" height="600" fill="url(#mshDot)" mask="url(#mshMask)"/>
  <circle cx="262" cy="356" r="150" fill="url(#mshGlow)"/>
  ${p(560)}
  <g transform="translate(262 356) rotate(10)">
    <rect x="-64" y="-90" width="128" height="180" rx="10" fill="#fff3c4" stroke="${i}" stroke-width="5"/>
    <rect x="-52" y="-78" width="104" height="156" rx="6" fill="#2b1450" stroke="${i}" stroke-width="3"/>
    <path d="M0 -40 L28 0 L0 40 L-28 0Z" fill="${a}" stroke="${i}" stroke-width="3"/>
  </g>
  <g stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M10 350 L64 344"/><path d="M0 390 L52 384"/><path d="M18 430 L70 422"/></g>
  <g transform="translate(34 300) scale(1.18)">${l}</g>
</svg>`;function g(){let t=e.city.trim()?e.city.trim().toUpperCase():`TOWN`,n=e.nights[0]?.time?`. ${e.nights[0].time.toUpperCase()}`:``,r=(e,t,n,r)=>`<rect x="${e}" y="${t}" width="${n}" height="22" fill="${a}" stroke="${i}" stroke-width="2.4"/><text x="${e+7}" y="${t+16}" font-family="Anton, Impact, sans-serif" font-size="13" letter-spacing="1" fill="${i}">${r}</text>`;return`<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="mshNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1a4d"/><stop offset="1" stop-color="#7a2a52"/></linearGradient>
    <radialGradient id="mshBurstBg" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#ffd35c"/><stop offset=".6" stop-color="#e6451f"/><stop offset="1" stop-color="#7a1010"/></radialGradient>
    <pattern id="mshDot2" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#3a1010" opacity=".16"/></pattern>
  </defs>
  <rect width="400" height="600" fill="#f6ecd6"/>
  <rect width="400" height="600" fill="url(#mshDot2)"/>

  <g class="msh-pn" style="--i:0">
    <svg x="20" y="24" width="172" height="200" viewBox="0 0 172 200" overflow="hidden">
      <rect width="172" height="200" fill="url(#mshNight)"/>
      <circle cx="132" cy="46" r="20" fill="#fff3c4"/>
      <g transform="translate(-6 0) scale(.46 .46) translate(0 252)">${p(250)}</g>
      ${r(8,8,118,`${t}${n}`)}
    </svg>
    <rect x="20" y="24" width="172" height="200" fill="none" stroke="${i}" stroke-width="5"/>
  </g>

  <g class="msh-pn" style="--i:1">
    <svg x="208" y="24" width="172" height="200" viewBox="0 0 172 200" overflow="hidden">
      <rect width="172" height="200" fill="url(#mshBurstBg)"/>
      ${m(86,100,24,`#fff3c4`,.22)}
      <g stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M6 70 L50 66"/><path d="M2 118 L44 114"/><path d="M10 150 L52 146"/></g>
      <g transform="translate(24 40) scale(.8)">${l}</g>
      ${r(8,170,128,`SOMEONE SHUFFLES.`)}
    </svg>
    <rect x="208" y="24" width="172" height="200" fill="none" stroke="${i}" stroke-width="5"/>
  </g>

  <g class="msh-pn" style="--i:2">
    <svg x="20" y="240" width="360" height="330" viewBox="0 0 360 330" overflow="hidden">
      <rect width="360" height="330" fill="${a}"/>
      ${m(180,165,30,`#ff8a3c`,.3)}
      <rect width="360" height="330" fill="url(#mshDot2)"/>
      <g transform="translate(56 18) scale(1.34)">
        <polygon points="${u(16,98,66)}" transform="translate(7 8)" fill="${i}"/>
        <polygon points="${u(16,98,66)}" fill="#fff3c4" stroke="${i}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <text x="180" y="190" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="60" fill="#d1301c" stroke="${i}" stroke-width="3" paint-order="stroke" transform="rotate(-5 180 165)">DRAW SEVEN!</text>
      ${r(10,298,210,`AND THE GAME BEGINS...`)}
    </svg>
    <rect x="20" y="240" width="360" height="330" fill="none" stroke="${i}" stroke-width="5"/>
  </g>
</svg>`}var _=7e3,v=!1;function y(t){let n=c(`msh-intro`,`<div class="msh-dolly"><div class="msh-book">
      <div class="msh-page">${g()}</div>
      <div class="msh-cover">
        <div class="msh-front">${h}
          <span class="msh-issue">Issue #1</span>
          <span class="msh-free">Free</span>
          <b class="msh-title"></b>
          <span class="msh-tag">Shuffle up. Draw seven.</span>
          <span class="msh-when"></span>
        </div>
        <div class="msh-back"></div>
      </div>
    </div></div>
    <div class="msh-flash"></div>`);n.querySelector(`.msh-title`).textContent=e.name;let r=[e.nights.map(e=>`${e.day}s`).join(` and `),e.nights[0]?.time,e.city].filter(Boolean).join(` · `);n.querySelector(`.msh-when`).textContent=r,document.body.append(n),v=!0;let i=n.querySelector(`.msh-dolly`),a=[],o=!1,s=!1,l,u=new Promise(e=>l=e),d=()=>{o||(o=!0,t())},f=()=>{s||(s=!0,a.forEach(e=>window.clearTimeout(e)),document.removeEventListener(`keydown`,p),d(),n.remove(),v=!1,l())};function p(){s||(a.forEach(e=>window.clearTimeout(e)),a.length=0,d(),n.classList.add(`is-out`),a.push(window.setTimeout(f,650)))}return i.addEventListener(`animationend`,e=>{e.target===i&&e.animationName===`msh-zoom`&&(d(),n.classList.add(`is-out`))}),n.addEventListener(`animationend`,e=>{e.target===n&&e.animationName===`msh-out`&&f()}),n.addEventListener(`pointerdown`,p),document.addEventListener(`keydown`,p),a.push(window.setTimeout(p,_)),{done:u,skip:p}}function b(){if(!window.matchMedia(`(hover: hover) and (pointer: fine)`).matches)return()=>{};let e=c(`msh-hammer`,f);document.body.append(e);let t=0,n=0,i=0,a=0,o=0,s=0,l=0,u=!1,p=0,m=()=>{l=0;let r=t-i,c=n-a;i+=r*.32,a+=c*.32;let u=Math.max(-62,Math.min(62,r*1.25));s+=(u-o)*.16,s*=.78,o+=s,e.style.transform=`translate3d(${(i+12-23).toFixed(1)}px, ${(a+14-5.5).toFixed(1)}px, 0) rotate(${o.toFixed(2)}deg)`,e.classList.toggle(`hot`,Math.abs(r)+Math.abs(c)>38),Math.abs(r)>.3||Math.abs(c)>.3||Math.abs(s)>.05||Math.abs(o)>.1?l=requestAnimationFrame(m):e.classList.remove(`hot`)},h=()=>{l||=requestAnimationFrame(m)},g=r=>{r.pointerType!==`touch`&&(t=r.clientX,n=r.clientY,u||(u=!0,i=t,a=n,e.classList.add(`on`)),h())},_=e=>{if(e.pointerType===`touch`)return;let t=performance.now();if(t-p<150)return;p=t;let n=c(`msh-spark`,d(``));n.style.left=`${e.clientX}px`,n.style.top=`${e.clientY}px`,document.body.append(n),window.setTimeout(()=>n.remove(),420)},v=()=>e.classList.remove(`on`),y=()=>{u&&e.classList.add(`on`)};return document.addEventListener(`pointermove`,g,{passive:!0}),document.addEventListener(`pointerdown`,_,{passive:!0}),r.addEventListener(`mouseleave`,v),r.addEventListener(`mouseenter`,y),()=>{cancelAnimationFrame(l),document.removeEventListener(`pointermove`,g),document.removeEventListener(`pointerdown`,_),r.removeEventListener(`mouseleave`,v),r.removeEventListener(`mouseenter`,y),e.remove(),document.querySelectorAll(`.msh-spark`).forEach(e=>e.remove())}}var x=[`pow`,`streak`,`caption`,`variant`,`teamup`,`origin`],S=!1;function C(e){S=!0,window.setTimeout(()=>S=!1,e)}function w(e,t,n){let r=c(`msh-egg ${e}`,t);return document.body.append(r),window.setTimeout(()=>r.remove(),n),r}function T(){return Array.from(document.querySelectorAll(`main .card:not(.cardback)`)).filter(e=>{let t=e.getBoundingClientRect();return t.width>80&&t.top>70&&t.bottom<window.innerHeight&&t.left>0&&t.right<window.innerWidth})}var E=[`POW!`,`ZAP!`,`WHAM!`,`BAM!`,`KRAK!`,`ZOOM!`];function D(){C(2100);let e=w(`msh-pow`,d(s(E)),2100);e.style.setProperty(`--x`,`${o(16,84).toFixed(1)}vw`),e.style.setProperty(`--y`,`${o(30,72).toFixed(1)}vh`),e.style.setProperty(`--r`,`${o(-14,14).toFixed(1)}deg`)}function O(){C(2400),w(`msh-speed`,Array.from({length:12},()=>{let e=s([`#ffc531`,`#fff3c4`,`#ff7a45`]);return`<i style="--y:${o(8,92).toFixed(1)}vh;--w:${o(18,46).toFixed(0)}vw;--d:${o(0,.5).toFixed(2)}s;--c:${e}"></i>`}).join(``)+`<span class="msh-flyer" style="--fy:${o(24,66).toFixed(0)}vh"><svg viewBox="0 0 200 160" aria-hidden="true">${l}</svg></span>`,2300);let e=T(),t=e.length>0?s(e):null;t&&(t.classList.add(`msh-shake`),window.setTimeout(()=>t.classList.remove(`msh-shake`),1500))}var k=[`Meanwhile, someone is still shuffling.`,`Next issue: someone topdecks a land.`,`To be continued...`,`Meanwhile, at the table...`,`Our hero draws seven and keeps all of them.`];function A(e){C(4100);let t=w(`msh-cap`,``,4100);t.textContent=e??s(k)}function j(){let e=T();if(e.length===0){A(`Variant cover. Look closer.`);return}C(3300);let t=s(e);t.classList.add(`msh-variant`),window.setTimeout(()=>t.classList.remove(`msh-variant`),3200)}function M(){C(2900),T().forEach((e,t)=>{e.style.setProperty(`--i`,String(t)),e.classList.add(`msh-hop`),window.setTimeout(()=>e.classList.remove(`msh-hop`),1800)}),w(`msh-team`,`<span>Team-up!</span>`,2400)}function N(){let t=e.nights[0];A(t?`Every hero has an origin story. Ours is a ${t.day} at ${t.venue}.`:`Every hero has an origin story.`)}function P(e){switch(e){case`pow`:D();break;case`streak`:O();break;case`caption`:A();break;case`variant`:j();break;case`teamup`:M();break;case`origin`:N()}}function F(){return document.visibilityState===`visible`&&!v&&!S&&!r.classList.contains(`cutscene`)&&!document.querySelector(`.adm-bar`)}var I=[`arrowup`,`arrowup`,`arrowdown`,`arrowdown`,`arrowleft`,`arrowright`,`arrowleft`,`arrowright`,`b`,`a`];function L(){let e=0,r=!1,i=null,a=b(),o=t=>{e=window.setTimeout(c,t)},c=()=>{if(!r){if(!F())return o(t);i=s([`pow`,`pow`,`streak`,`caption`,`caption`,`variant`].filter(e=>e!==i)),P(i),o(n)}},l=[],u=e=>{l=[...l,e.key.toLowerCase()].slice(-I.length),l.length===I.length&&l.every((e,t)=>e===I[t])&&(l=[],F()&&M())},d=0,f=0,p=()=>{d+=1,window.clearTimeout(f),f=window.setTimeout(()=>d=0,1500),d>=3&&(d=0,F()&&N())},m=document.querySelector(`.nav .brand`);document.addEventListener(`keydown`,u),m?.addEventListener(`click`,p);let h=new URLSearchParams(window.location.search).get(`egg`);return h&&x.includes(h)?e=window.setTimeout(()=>P(h),1500):o(n),()=>{r=!0,window.clearTimeout(e),window.clearTimeout(f),document.removeEventListener(`keydown`,u),m?.removeEventListener(`click`,p),a(),document.querySelectorAll(`.msh-egg`).forEach(e=>e.remove()),document.querySelectorAll(`.msh-variant, .msh-shake, .msh-hop`).forEach(e=>e.classList.remove(`msh-variant`,`msh-shake`,`msh-hop`)),S=!1}}var R={intro:y,startEggs:L};export{R as default};