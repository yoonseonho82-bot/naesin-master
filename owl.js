/* 그림 모음: 부엉이 선생님, 배경, 메뉴 그림.
   받은 그림 파일로 바꾸려면 app/pic/ 에 넣고 PICS에 적는다. 예: wave:'pic/wave.png'
   자리: wave 인사, point 칠판, cheer 응원, trophy 축하, paper 오답, face 얼굴, scene 배경 */
const PICS={};
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="oB" cx=".36" cy=".2" r=".95"><stop offset="0" stop-color="#7ccbff"/><stop offset=".45" stop-color="#2f8ff8"/><stop offset="1" stop-color="#0f55c8"/></radialGradient>
<linearGradient id="oW" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#4ba6ff"/><stop offset="1" stop-color="#0d4fbf"/></linearGradient>
<radialGradient id="oV" cx=".4" cy=".2" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#eaf4ff"/><stop offset="1" stop-color="#b7d6fb"/></radialGradient>
<radialGradient id="oE" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#f3f8ff"/><stop offset="1" stop-color="#cfe2fb"/></radialGradient>
<radialGradient id="oP" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#4a78d8"/><stop offset=".45" stop-color="#1b2d66"/><stop offset="1" stop-color="#0d1738"/></radialGradient>
<linearGradient id="oY" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffdc5e"/><stop offset="1" stop-color="#f49a12"/></linearGradient>
<linearGradient id="oC" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#3f59b5"/><stop offset="1" stop-color="#17255e"/></linearGradient>
<linearGradient id="oG" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#8fdc7a"/><stop offset="1" stop-color="#46b07a"/></linearGradient>
<linearGradient id="oR" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#ff7a7a"/><stop offset="1" stop-color="#e02f45"/></linearGradient>
<linearGradient id="oT" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#35d3a4"/><stop offset="1" stop-color="#0c9a75"/></linearGradient>
<linearGradient id="oS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient>
</defs></svg>`;
const cup=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M14 12H2c0 20 8 28 20 29M66 12h12c0 20-8 28-20 29" fill="none" stroke="#e8900c" stroke-width="6" stroke-linecap="round"/><path d="M12 4h56c0 34-8 50-28 52C20 54 12 38 12 4z" fill="url(#oY)"/><path d="M20 9c1 22 4 32 11 39" fill="none" stroke="#fff3b8" stroke-width="5" stroke-linecap="round"/><path d="M35 55h10l3 16H32z" fill="#e8900c"/><path d="M22 70h36a4 4 0 0 1 4 4v8H18v-8a4 4 0 0 1 4-4z" fill="url(#oC)"/><path d="m40 17 4 8 9 1-6.500 6 1.700 9L40 36.600 31.800 41l1.700-9L27 26l9-1z" fill="#fff6cf"/></g>`;
const owlSvg=(()=>{
  const wing=(x,y,r,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1) rotate(${r})"><path d="M0-6c20-2 29 18 27 44-1 22-11 40-25 44-13-6-21-24-20-46C-17 14-12-5 0-6z" fill="url(#oW)"/><path d="M-12 50c6 6 12 8 19 7M-15 34c8 7 18 9 27 6" fill="none" stroke="#0b46ad" stroke-opacity=".45" stroke-width="3.500" stroke-linecap="round"/></g>`;
  // 든 날개: 깃 세 개가 손가락처럼 펼쳐진다
  const hand=(x,y,r,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1) rotate(${r})"><path d="M-15 8C-18-18-17-34-22-50c-2-9 9-13 14-4l4 10-3-20c-1-11 13-13 15-1l2 20 6-15c4-10 17-5 14 5-5 17-9 34-9 52-1 24-32 25-36 11z" fill="url(#oW)"/><path d="M-8-42c2 10 3 19 3 28M9-44c-1 10-2 20-2 29" fill="none" stroke="#0b46ad" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/></g>`;
  const thumb=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-10 34C-20 20-22 4-14-6c3-5 5-12 4-22-1-9 13-12 16-1 2 8 1 14 0 19h14c10 0 11 11 4 13 7 3 5 12-1 13 4 4 1 11-5 11 1 6-3 10-10 10z" fill="url(#oW)"/><path d="M12 5h11M11 17h10" stroke="#0b46ad" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/></g>`;
  const body=`<ellipse cx="110" cy="243" rx="62" ry="8" fill="#0d3a80" opacity=".16"/><g fill="url(#oY)"><path d="M72 226c-9 2-13 12-7 15 4 2 6-1 8-1s3 4 8 4 5-4 8-4 4 3 8 1c5-4 0-13-9-15z"/><path d="M132 226c-9 2-14 12-7 15 4 2 6-1 8-1s3 4 8 4 5-4 8-4 4 3 8 1c5-4 0-13-9-15z"/></g>
<path d="M110 92c46 0 70 34 70 78 0 42-28 64-70 64s-70-22-70-64c0-44 24-78 70-78z" fill="url(#oB)"/><path d="M110 134c32 0 48 20 48 47 0 30-19 47-48 47s-48-17-48-47c0-27 16-47 48-47z" fill="url(#oV)"/><path d="M82 176q7 8 14 0M103 176q7 8 14 0M124 176q7 8 14 0M92 194q7 8 14 0M113 194q7 8 14 0" fill="none" stroke="#a9cdf8" stroke-width="3.500" stroke-linecap="round"/>`;
  const head=`<path d="M40 74C32 58 27 42 29 28c14 3 27 9 38 18zM180 74c8-16 13-32 11-46-14 3-27 9-38 18z" fill="url(#oW)"/><path d="M110 32c52 0 84 28 84 65 0 36-34 57-84 57s-84-21-84-57c0-37 32-65 84-65z" fill="url(#oB)"/>
<path d="M110 82c8-14 22-21 36-21 24 0 40 17 40 38 0 23-18 38-42 38-14 0-26-5-34-14-8 9-20 14-34 14-24 0-42-15-42-38 0-21 16-38 40-38 14 0 28 7 36 21z" fill="url(#oE)"/>
<g fill="#ff9fb0" opacity=".55"><ellipse cx="48" cy="122" rx="10" ry="6"/><ellipse cx="172" cy="122" rx="10" ry="6"/></g>
<g class="eye"><circle cx="78" cy="97" r="20" fill="url(#oP)"/><circle cx="142" cy="97" r="20" fill="url(#oP)"/><g fill="#fff"><circle cx="71" cy="89" r="7"/><circle cx="135" cy="89" r="7"/><circle cx="85" cy="105" r="3.500"/><circle cx="149" cy="105" r="3.500"/></g></g>
<g fill="none" stroke="#1a2a66" stroke-width="5.500"><circle cx="77" cy="97" r="31"/><circle cx="143" cy="97" r="31"/><path d="M107 92q3-4 6 0M46 92l-12-5M174 92l12-5" stroke-linecap="round"/></g><path d="M56 82c4-7 10-11 17-12M122 82c4-7 10-11 17-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
<path d="M97 125h26c0 12-5 19-13 19s-13-7-13-19z" fill="#a32538"/><ellipse class="mou" cx="110" cy="131" rx="10" ry="8" fill="#a32538"/><path d="M104 139c4-3 9-3 12 0-2 3-4 4.500-6 4.500s-4-1.500-6-4.500z" fill="#ff8d97"/>
<path d="M110 106c9 0 16 6 16 13 0 6-8 7-16 13-8-6-16-7-16-13 0-7 7-13 16-13z" fill="url(#oY)"/><path d="M103 113c2-2 5-3 8-3" stroke="#fff2b0" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  const cap=`<path d="M64 36v20c12-9 28-13 46-13s34 4 46 13V36z" fill="#17255e"/><path d="M110 2c4 0 82 24 82 28s-78 27-82 27-82-23-82-27S106 2 110 2z" fill="url(#oC)"/><path d="M108 8 44 28" stroke="#8fa3ea" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M110 29c22 1 46 4 62 11 4 8 5 16 5 25" fill="none" stroke="#ffc52e" stroke-width="4.500" stroke-linecap="round"/><path d="M171 62h12l4 22c-6 4-14 4-20 0z" fill="url(#oY)"/><ellipse cx="110" cy="29" rx="6" ry="4" fill="#ffc52e"/>`;
  const book=`<path d="M62 166c16-6 34-4 48 5 14-9 32-11 48-5v52c-16-5-34-3-48 6-14-9-32-11-48-6z" fill="#e58a0b"/><path d="M67 161c15-5 31-2 43 7 12-9 28-12 43-7v50c-15-4-31-2-43 6-12-8-28-10-43-6z" fill="url(#oY)"/><path d="M110 168v49" stroke="#d67f07" stroke-width="3"/><path d="M78 176c8-1 15 0 22 4M78 188c8-1 15 0 22 4M142 176c-8-1-15 0-22 4M142 188c-8-1-15 0-22 4" fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>`;
  const P={
   wave:()=>hand(30,132,-26)+wing(174,140,-20)+body+book+`<path d="M146 190c8-10 24-10 29-1 4 10-6 20-18 20-10-1-16-10-11-19z" fill="url(#oW)"/>`+head+cap,
   point:()=>wing(48,140,20)+body+head+cap+`<path d="m172 176 62-88" stroke="#a5642a" stroke-width="7" stroke-linecap="round"/><path d="m224 102 10-14" stroke="#ffe9b0" stroke-width="7" stroke-linecap="round"/><path d="M150 150c14-4 30 4 36 18 4 10-6 20-17 16-16-6-28-18-19-34z" fill="url(#oW)"/>`,
   cheer:()=>wing(48,140,20)+body+head+cap+thumb(182,158),
   trophy:()=>wing(48,140,22)+wing(172,140,-22)+body+head+cap+cup(66,144,1.1)+`<path d="M52 196c12-10 28-6 29 4 1 10-13 17-25 13-9-3-11-11-4-17zM168 196c-12-10-28-6-29 4-1 10 13 17 25 13 9-3 11-11 4-17z" fill="url(#oW)"/>`,
   paper:()=>hand(30,132,-26)+body+head+cap+`<g transform="rotate(7 130 190)"><rect x="92" y="150" width="70" height="82" rx="7" fill="#c9dcf6"/><rect x="89" y="146" width="70" height="82" rx="7" fill="#fff"/><path d="M99 160h30M99 172h22M99 206h48M99 217h34" stroke="#9fbdea" stroke-width="5" stroke-linecap="round"/><path d="m128 172 20 22m0-22-20 22" stroke="#e02f45" stroke-width="7" stroke-linecap="round"/></g><path d="M150 186c14-8 30-4 31 6 1 11-14 18-27 14-9-3-12-14-4-20z" fill="url(#oW)"/>`,
   face:()=>head+cap};
  const B={wave:'-14 0 226 252',point:'8 0 232 252',cheer:'8 0 204 252',trophy:'8 0 204 252',paper:'-14 0 214 252',face:'20 0 180 158'};
  return(k,c)=>`<svg class="owl ${c}" viewBox="${B[k]}" aria-hidden="true">${P[k]()}</svg>`})();
const owl=(k,c='')=>PICS[k]?`<img class="owl ${c}" src="${PICS[k]}" alt="">`:owlSvg(k,c);
const CUP=`<svg class="cup" viewBox="0 0 80 84" aria-hidden="true">${cup(0,0,1)}</svg>`;
// 하늘, 언덕, 성. 색은 화면 밝기에 따라 바뀐다
const scene=(c='',b=0)=>PICS.scene?`<img class="scn ${c}" src="${PICS.scene}" alt="">`:`<svg class="scn ${c}" viewBox="${b?'0 150 1200 270':'0 0 1200 420'}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h1200v420H0z" fill="url(#oS)"/>
<g fill="var(--cl)"><path d="M70 120a22 22 0 0 1 30-28 34 34 0 0 1 64-2 24 24 0 0 1 34 30z"/><path d="M930 92a18 18 0 0 1 26-22 28 28 0 0 1 52-2 20 20 0 0 1 28 24z"/><path d="M560 74a15 15 0 0 1 20-18 23 23 0 0 1 43-1 16 16 0 0 1 23 19z" opacity=".8"/><path d="M390 178a14 14 0 0 1 19-18 21 21 0 0 1 40-1 15 15 0 0 1 21 19z" opacity=".7"/></g>
<path d="M0 330c120-70 230-66 340-22 90-58 210-70 330-14 120-62 270-66 530 10v116H0z" fill="var(--h1)"/>
<g class="kas"><g transform="translate(${b?'735 283) scale(.5':'392 196'})"><path d="M10 60h108v74H10z" fill="var(--k1)"/><path d="M4 44h30v90H4zM94 44h30v90H94z" fill="var(--k2)"/><path d="M44 22h40v112H44z" fill="var(--k1)"/><path d="M0 46 19 8l19 38zM90 46l19-38 19 38zM38 24 64-26l26 50z" fill="var(--k3)"/><path d="M64-26v-18l18 7-18 7" fill="#ff7a59"/><path d="M52 134v-22a12 12 0 0 1 24 0v22z" fill="var(--k3)"/><path d="M58 40h12v18H58zM14 66h9v14h-9zM105 66h9v14h-9z" fill="var(--kw)"/></g></g>
<path d="M0 372c150-54 320-48 470-14 170-46 400-52 730-4v66H0z" fill="var(--h2)"/>
<g fill="var(--h3)"><circle cx="40" cy="392" r="40"/><circle cx="96" cy="402" r="32"/><circle cx="700" cy="404" r="30"/><circle cx="742" cy="396" r="38"/><circle cx="792" cy="408" r="28"/><circle cx="1130" cy="398" r="36"/><circle cx="1180" cy="390" r="44"/></g><path d="M0 400c260-24 760-22 1200-4v24H0z" fill="var(--h3)"/></svg>`;
// 메뉴 그림
const TILE={
 units:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="11" width="52" height="46" rx="13" fill="#0a47ad"/><rect x="6" y="7" width="52" height="46" rx="13" fill="url(#oB)"/><path d="M26 19.500v21c0 2 2 3 3.700 2l17-10.500c1.500-1 1.500-3 0-4l-17-10.500c-1.700-1-3.700 0-3.700 2z" fill="#fff"/></svg>`,
 review:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="11" width="52" height="46" rx="13" fill="#a81c30"/><rect x="6" y="7" width="52" height="46" rx="13" fill="url(#oR)"/><path d="m22 20 20 20m0-20L22 40" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`,
 exams:`<svg viewBox="-9 -1 98 88" aria-hidden="true">${cup(0,0,1)}</svg>`,
 tables:`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 16c10-4 18-3 26 3 8-6 16-7 26-3v40c-10-4-18-3-26 3-8-6-16-7-26-3z" fill="#07694f"/><path d="M6 11c10-4 18-3 26 3 8-6 16-7 26-3v39c-10-4-18-3-26 3-8-6-16-7-26-3z" fill="url(#oT)"/><path d="M32 14v39" stroke="#07694f" stroke-width="3"/><path d="M13 22c5-1 9 0 13 2M13 32c5-1 9 0 13 2M51 22c-5-1-9 0-13 2M51 32c-5-1-9 0-13 2" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`};
