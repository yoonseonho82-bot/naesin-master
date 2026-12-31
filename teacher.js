// 과목 선생님: 영어 앱의 부엉이(owl.js)에 색, 모자, 옷을 바꿔 입힌다. 새 과목은 WEAR에 한 줄 더한다.
const WEAR={
 sci:{b:['#ffc48c','#f5813a','#b9480f'],w:['#ff9c57','#a63d0b'],ln:'#8f3408',bl:'#f3c7a2',v:['#fff','#fff6ec','#ffd9b5'],
  hat:'<path d="M30 74C38 40 70 24 110 24s72 16 80 50" fill="none" stroke="#33415f" stroke-width="9"/><g stroke="#33415f" stroke-width="5"><rect x="52" y="14" width="54" height="38" rx="17" fill="#bdeaf5"/><rect x="114" y="14" width="54" height="38" rx="17" fill="#bdeaf5"/></g><path d="M106 32h8" stroke="#33415f" stroke-width="7"/><path d="M64 36c1-7 6-11 13-12M126 36c1-7 6-11 13-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  coat:'<path d="M47 143c-12 32-9 72 17 85l31 6 6-52-26-46zM173 143c12 32 9 72-17 85l-31 6-6-52 26-46z" fill="#fff"/><path d="M101 182l-6 52M119 182l6 52" stroke="#c4d0e2" stroke-width="3"/><path d="m75 136 26 46-20-8-4 12-18-34zM145 136l-26 46 20-8 4 12 18-34z" fill="#e4ebf5"/><path d="M58 200h20v18H60M162 200h-20v18h18" fill="none" stroke="#c4d0e2" stroke-width="3"/>'},
 his:{b:['#8fe3c4','#25a582','#0d5f4b'],w:['#4bc3a0','#0c5644'],ln:'#07483a',bl:'#a9dcc9',v:['#fff','#effbf6','#bfe6d8'],
  hat:'<ellipse cx="110" cy="52" rx="97" ry="15" fill="#a87b3f"/><path d="M50 50C50 8 78-4 110-4s60 12 60 54c-34 12-86 12-120 0z" fill="#dcb878"/><path d="M50 50c0-7 1-14 3-19 34 11 80 11 114 0 2 5 3 12 3 19-34 12-86 12-120 0z" fill="#7a4a21"/><path d="M68 24C74 10 88 4 102 3" fill="none" stroke="#f3dcae" stroke-width="6" stroke-linecap="round"/><ellipse cx="110" cy="50" rx="97" ry="13" fill="none"/>',
  coat:'<path d="M58 146c30 16 74 16 104 0l4 12c-32 18-80 18-112 0z" fill="#e2513f"/><path d="m92 164 22 2 8 34-14-6-12 8z" fill="#c93c2c"/>'}};
const DEFT=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(WEAR).map(([k,w])=>{const g=(id,c,r)=>`<${r}Gradient id="${id}-${k}" ${r==='radial'?'cx=".36" cy=".2" r=".95"':'x2=".6" y2="1"'}>${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</${r}Gradient>`;return g('oB',w.b,'radial')+g('oW',w.w,'linear')+g('oV',w.v,'radial')}).join('')}</defs></svg>`;
const teacher=(who,pose,c='')=>{let s=owl(pose,c);const w=WEAR[who];if(!w)return s;
  s=s.replace(/<path d="M64 36v20c12-9.*?<ellipse cx="110" cy="29" rx="6" ry="4" fill="#ffc52e"\/>/,w.hat);
  if(pose!=='face')s=s.replace('<path d="M40 74C32 58',w.coat+'<path d="M40 74C32 58');
  return s.replace(/url\(#(oB|oW|oV)\)/g,`url(#$1-${who})`).replaceAll('#0b46ad',w.ln).replaceAll('#a9cdf8',w.bl)};
