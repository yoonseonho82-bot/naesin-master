// 설치 안내, 새 내용 알림, 교재와 강의 저장하고 지우기. 과목과 시험 범위는 차림표(SUB)에서 온다
(()=>{
const ua=navigator.userAgent,K='naesin-v1-pwa',standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,inapp=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\//i.test(ua),pc=!ios&&!/Android/.test(ua),mac=pc&&/Macintosh/.test(ua)&&!/Chrome|Firefox/.test(ua),fox=pc&&/Firefox/.test(ua);
let ask=null,off=false;try{off=!!localStorage.getItem(K)}catch{}
const bar=document.createElement('div');bar.id='bar';bar.hidden=true;bar.setAttribute('role','status');app.before(bar);
function tell(t,b,f,x){bar.innerHTML='<span></span><button class="a-p"></button><button class="cl">닫기</button>';bar.querySelector('span').textContent=t;const g=bar.querySelector('.a-p');if(b){g.textContent=b;g.onclick=f}else g.remove();bar.querySelector('.cl').onclick=()=>{bar.hidden=true;if(x){off=true;try{localStorage.setItem(K,'1')}catch{}}};bar.hidden=false}
const how=()=>inapp?"이 화면에서는 설치할 수 없습니다. 메뉴에서 '다른 브라우저로 열기'를 누른 뒤 설치하세요."
  :ios?"공유 단추(네모에서 화살표가 올라가는 모양)를 누르고 '홈 화면에 추가'를 고르세요."
  :mac?"맨 위 '파일' 메뉴에서 'Dock에 추가'를 고르세요."
  :fox?'이 브라우저에서는 설치할 수 없을 수 있습니다. 크롬이나 엣지로 이 주소를 열어 주세요.'
  :pc?"크롬이나 엣지의 주소창 오른쪽 끝에 있는 설치 단추를 누르세요. 없으면 브라우저 메뉴에서 '설치'를 찾으세요."
  :"브라우저 메뉴에서 '앱 설치' 또는 '홈 화면에 추가'를 고르세요.";
async function install(){if(!ask)return say(how());const a=ask;ask=null;a.prompt();const r=await a.userChoice.catch(()=>null);if(r?.outcome==='accepted')bar.hidden=true}
const say=t=>{const m=$('#ih');if(m)m.textContent=t;else tell(t)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!off&&!standalone)tell('앱으로 설치하면 바로 열 수 있어요.','설치',install,true)});
addEventListener('appinstalled',()=>{bar.hidden=true;$('#ins')?.remove()});
if(!standalone&&!off&&(ios||inapp))tell('앱으로 설치할 수 있어요. '+how(),null,null,true);

/* ---- 저장한 것 ---- */
const sw='serviceWorker'in navigator&&'caches'in window,ROOT=new URL('./',location.href.split('#')[0].split('?')[0]).href;let map,busy=null,note='';
const url=p=>ROOT+p+'?v='+map[p][0],mb=L=>Math.max(1,Math.round(L.reduce((s,p)=>s+map[p][1],0)/1e6));
const sz=(g,L)=>mb(L)+(g.id==='text'&&L.length===g.all.length?4:0); // 글꼴 4MB
async function groups(){map??=await(await fetch('media.json')).json();const P=Object.keys(map),have=new Set((await(await caches.open('ns-media')).keys()).map(r=>r.url)),G=[{id:'text',t:'교재, 문제, 그림',all:P.filter(p=>!p.endsWith('.mp3'))}];
  for(const s of Object.values(SUB))for(const[n,a,b]of s.exams){const U=s.list.filter(u=>u.lec&&u.no>=a&&u.no<=b).map(u=>u.id);G.push({id:s.key+a,t:`${TERMS.length>1?s.term.name+' ':''}${s.name} ${n} 강의`,all:P.filter(p=>p.endsWith('.mp3')&&U.some(i=>p.startsWith('lec/'+i)))})}
  return G.filter(g=>g.all.length).map(g=>({...g,need:g.all.filter(p=>!have.has(url(p)))}))}
async function store(g){ // 세 개씩 받아서 저장한다. 멈추면 받은 데까지 남는다
  const c=await caches.open('ns-media'),q=[...g.need],J=busy={id:g.id,n:0,N:q.length,halt:false,bad:0};note='';navigator.storage?.persist?.().catch(()=>{});draw();
  if(g.id==='text')await fonts(J);
  await Promise.all([1,2,3].map(async()=>{while(q.length&&!J.halt){const p=q.shift();try{const r=await fetch(url(p));if(r.status!==200)throw 0;await c.put(url(p),r)}catch{J.bad++;if(J.bad>4)J.halt=true}J.n++;const m=$('#g-'+g.id+' small');if(m)m.textContent=`저장하는 중 ${J.n} / ${J.N}`}}));
  busy=null;if(J.bad)note='저장하지 못한 것이 있습니다. 인터넷 연결과 남은 저장 공간을 확인하고 다시 누르세요.';draw();return!J.bad&&!J.halt}
// 글꼴은 글자 묶음마다 조각나 있다. 앱에 나오는 글자가 든 조각만 저장한다. 못 받으면 기기 글꼴로 보인다
async function fonts(J){try{const c=await caches.open('ns-font'),h=$('link[href*="fonts.googleapis"]').href,r=await fetch(h);if(!r.ok)return;await c.put(h,r.clone());const css=await r.text(),T=await Promise.all(['app.js','menu.js',...Object.keys(map).filter(p=>/^(u|lec)\/.*json$/.test(p)).map(p=>p+'?v='+map[p][0])].map(p=>fetch(p).then(r=>r.text()))),S=[...new Set(T.join(''))].map(x=>x.codePointAt());
  const q=css.split('@font-face').slice(1).filter(b=>{const R=(b.match(/unicode-range:([^;}]+)/)?.[1]||'U+0-10FFFF').split(',').map(x=>x.trim().slice(2).split('-').map(y=>parseInt(y,16)));return S.some(n=>R.some(([a,b=a])=>n>=a&&n<=b))}).map(b=>b.match(/url\(([^)]+)\)/)[1]);
  await Promise.all([1,2,3,4].map(async()=>{while(q.length&&!J.halt){const x=q.shift();if(await c.match(x))continue;const r=await fetch(x);if(r.ok)await c.put(x,r)}}))}catch{}}
async function draw(){const E=$('#keep');if(!E||!sw)return;let G;try{G=await groups()}catch{E.innerHTML='<p>저장한 것을 살펴보지 못했습니다. 인터넷에 연결하고 설정을 다시 열어 주세요.</p>';return}
  if(!E.isConnected)return;E.innerHTML=G.map(g=>{const on=busy?.id===g.id,full=!g.need.length,some=g.need.length<g.all.length;return`<div class="kp" id="g-${g.id}"><span><b>${g.t}</b><small>${on?`저장하는 중 ${busy.n} / ${busy.N}`:full?`저장함 · ${sz(g,g.all)}MB`:`${some?`${g.all.length}개 가운데 ${g.all.length-g.need.length}개 저장함 · 남은 `:''}${sz(g,g.need)}MB`}</small></span>${on?'<button class="a-s" data-w="stop">멈추기</button>':`${full?'':`<button class="a-s" data-w="get" ${busy?'disabled':''}>저장</button>`}${some&&g.id!=='text'?`<button class="a-s" data-w="del" ${busy?'disabled':''}>지우기</button>`:''}`}</div>`}).join('')+`<p role="status">${note}</p>`;
  G.forEach(g=>$$(`#g-${g.id} [data-w]`).forEach(b=>{b.setAttribute('aria-label',`${g.t} ${b.textContent}`);b.onclick=async()=>{const w=b.dataset.w;if(w==='stop'){busy.halt=true;return}if(w==='get')return store(g);const c=await caches.open('ns-media');await Promise.all(g.all.map(p=>c.delete(url(p))));note='강의를 지웠습니다. 학습 기록은 그대로 있습니다.';draw()}}))}
window.PWA=()=>{const f=$('.a-setf');if(!f)return;f.insertAdjacentHTML('afterbegin',`${standalone?'':`<section class="a-card" id="ins"><h2>앱으로 설치하기</h2><p>휴대폰, 태블릿, 노트북에 설치해 두고 바로 열 수 있습니다.</p><button class="a-p" id="pi">설치하기</button><p id="ih" role="status"></p></section>`}${sw?'<section class="a-card"><h2>인터넷 없이 쓰기</h2><p>와이파이에서 저장해 두면 인터넷 없이도 볼 수 있습니다. 강의는 언제든 지우고 다시 받을 수 있습니다.</p><div id="keep"></div></section>':''}`);if($('#pi'))$('#pi').onclick=install;draw()};
if(location.hash==='#set')PWA();
if(!sw)return;

/* ---- 새 내용 ---- */
let turn=false;const had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(turn)location.reload()});
const fresh=w=>tell('새 내용이 있습니다.','지금 바꾸기',()=>{turn=true;w.postMessage('skip')});
navigator.serviceWorker.register('sw.js').then(r=>{if(r.waiting&&had)fresh(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)fresh(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
// 설치한 앱으로 열면 교재와 문제는 저절로 저장한다(강의는 고른 것만)
if(standalone)navigator.serviceWorker.ready.then(()=>setTimeout(async()=>{try{const g=(await groups())[0];if(g.need.length&&!busy)await store(g)}catch{}},3000))})();
