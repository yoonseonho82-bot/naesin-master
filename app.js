// 중등 내신 마스터. 과목 이름을 여기에 직접 쓰지 않는다. 과목, 단원, 시험 범위는 모두 menu.js(차림표)에서 온다.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
document.body.insertAdjacentHTML('afterbegin',DEFS+DEFT);
const I=(d,f)=>`<svg viewBox="0 0 24 24" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true"><path d="${d}"/></svg>`;
const IC={home:I('M3 11.5 12 4l9 7.500V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',1),room:I('M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H8v-2h3v-2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm6 3.500v6l5-3z',1),bad:I('M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3.500 5L8 9.500 10.500 12 8 14.500 9.500 16l2.500-2.500 2.500 2.500 1.500-1.500-2.500-2.500L16 9.500 14.500 8 12 10.500z',1),exam:I('M10 2h4v2h-4zM12 5a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zm-1 3.500v6h5v-2h-3v-4z',1),gear:I('M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5'),next:I('m9 5 7 7-7 7'),back:I('m15 5-7 7 7 7'),ok:I('m5 12.500 4.500 4.500L19 7.500'),pen:I('M4 20h4L19 9l-4-4L4 16zM13 7l4 4'),again:I('M20 5v5h-5M4 19v-5h5M5.500 9.500A7 7 0 0 1 18 8l2 2M18.500 14.500A7 7 0 0 1 6 16l-2-2'),book:I('M12 6c-2.500-2-5.500-2-9-1.500v14c3.500-.5 6.500-.5 9 1.500 2.500-2 5.500-2 9-1.500v-14C17.500 4 14.500 4 12 6zm0 0v14'),
 play:I('M7 4v16l13-8z',1),pause:I('M6 4h4v16H6zM14 4h4v16h-4z',1),pv:I('M19 5v14L9 12zM5 5h3v14H5z',1),nx:I('M5 5v14l10-7zM16 5h3v14h-3z',1)};
const NUM='①②③④⑤',clk=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;

/* ---- 차림표 ---- */
const SUB={},UN={};TERMS.forEach(T=>T.subs.forEach(s=>{const k=T.id+'-'+s.id;SUB[k]={...s,key:k,term:T,list:s.groups.flatMap(g=>g[1].map(u=>(UN[u.id]=Object.assign(u,{sub:k,big:g[0]}),u)))};
  (s.mocks||[]).forEach(m=>UN[m.id]={...m,sub:k,mock:1,no:'',q:{}})})); // 모의시험은 단원 목록에 넣지 않고 문제와 오답노트만 함께 쓴다
const made=k=>SUB[k].list.filter(u=>u.q),subs=()=>TERMS.find(t=>t.id===set().term).subs.map(s=>SUB[set().term+'-'+s.id]),so=id=>SUB[UN[id].sub];
const cls=k=>`a-sub ${SUB[k].cls}`,face=(k,p,c)=>teacher(SUB[k].teacher,p,c);

/* ---- 학습 기록 ---- */
const KEY='naesin-v1';let R;try{R=JSON.parse(localStorage.getItem(KEY))}catch{}R={q:{},u:{},day:{},set:{},ex:[],...R};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch{}};
const set=()=>(R.set.term??=TERMS.at(-1).id,R.set),day=(t=Date.now())=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const dt=n=>{const d=new Date(n*864e5);return`${d.getUTCMonth()+1}월 ${d.getUTCDate()}일`},ur=id=>R.u[id]??={},stamp=()=>{R.day[day()]=1};
const qk=(id,n)=>id+'#'+n,ks=(u,k)=>u.q?.[k]||[],main=u=>[1,2,3,4,5].flatMap(k=>ks(u,k)),done=(u,L=main(u))=>L.filter(n=>R.q[qk(u.id,n)]).length,good=(u,L=main(u))=>L.filter(n=>R.q[qk(u.id,n)]?.ok).length;
// 틀리면 오답노트로. 1일, 3일, 7일 뒤에 이어서 세 번 맞히면 졸업
function answer(id,n,v,ok){
  const k=qk(id,n),r=R.q[k]||{},t=day();r.v=v;r.ok=ok?1:0;r.t=t;
  if(!ok){r.w=1;r.s=0;r.due=t+1}else if(r.w&&t>=r.due){r.s++;if(r.s>=3){delete r.w;delete r.due;r.grad=1}else r.due=t+[0,3,7][r.s]}
  R.q[k]=r;const u=UN[id];if(!u.mock){const o=ur(id);if(!o.done&&done(u)===main(u).length){o.done=t;o.f=0}}stamp();save()}
const from=(id,q)=>UN[q.u||id],place=(id,q)=>{const u=from(id,q);return`${so(u.id).name} ${u.no}. ${u.t}`}; // 문제가 나온 단원
const wrong=k=>Object.entries(R.q).filter(([x,r])=>r.w&&UN[x.split('#')[0]]&&(!k||UN[x.split('#')[0]].sub===k)).sort((a,b)=>a[1].due-b[1].due).map(([x])=>{const[a,b]=x.split('#');return[a,+b]});
const due=()=>wrong().filter(([a,b])=>R.q[qk(a,b)].due<=day()).slice(0,10);
const F=[1,3,7],fills=()=>Object.keys(R.u).filter(id=>UN[id]?.q&&R.u[id].done&&R.u[id].f<3&&day()>=R.u[id].done+F[R.u[id].f]);
const revs=()=>Object.keys(R.u).filter(id=>UN[id]?.q&&R.u[id].done&&day()>=R.u[id].done+7&&ks(UN[id],6).some(n=>!R.q[qk(id,n)]));
// 긴 단원의 강의는 두 편이다. 들은 자리: 1편 o.lec, 2편 o.lecb
const LK=['lec','lecb'],heard=(u,o=R.u[u.id]||{})=>u.lec.every((_,i)=>o[LK[i]]?.[1]),nextLec=(u,o=R.u[u.id]||{})=>Math.max(0,u.lec.findIndex((_,i)=>!o[LK[i]]?.[1])),lecOn=u=>LK.some(k=>R.u[u.id]?.[k]);
const pct=u=>{const L=main(u),o=R.u[u.id]||{},p=[...(u.lec?[heard(u)?1:0]:[]),o.book?1:0,done(u)/L.length*3];return Math.round(p.reduce((a,b)=>a+b)/(p.length+2)*100)};
const exam=()=>{const E=Object.entries(set().exam||{}).filter(([,d])=>d).map(([n,d])=>[n,Math.round(Date.parse(d)/864e5)-day()]).filter(e=>e[1]>=0).sort((a,b)=>a[1]-b[1]);return E[0]};

/* ---- 자료 ---- */
const C={},load=id=>C[id]??=fetch(`u/${id}.json`).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>(d.by=Object.fromEntries(d.q.map(q=>[q.id,q])),d)).catch(e=>{delete C[id];throw e});
const fail=()=>show(`<div class="a-w"><div class="a-card" style="margin-top:24px"><p>자료를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.</p><button class="a-p" onclick="route()">다시 불러오기</button></div></div>`);

/* ---- 화면 틀 ---- */
const show=(h,c='')=>{document.body.className=c;app.innerHTML=h};
function page(on,h,c=''){const n=due().length;
  show(`<header class="a-top">${owl('face')}<b>중등 내신 마스터</b><a class="a-g" href="#set" aria-label="설정">${IC.gear}</a></header><nav class="a-nav" aria-label="메뉴"><div class="a-brand"><span class="a-duo">${subs().slice(0,3).map(s=>face(s.key,'face')).join('')}</span>중등 내신 마스터</div>${[['home','홈'],['room','강의실'],['bad','오답노트'],['exam','시험']].map(([k,t])=>`<a href="#${k}" ${k===on?'aria-current="page"':''}>${IC[k]}<span>${t}</span>${k==='bad'&&n?`<i aria-label="오늘 다시 볼 문제 ${n}개">${n}</i>`:''}</a>`).join('')}<a class="a-set" href="#set" ${on==='set'?'aria-current="page"':''}>${IC.gear}<span>설정</span></a></nav>${h}`,c)}
const hero=(t,p,o,lo)=>`<section class="a-hero ${lo?'a-lo':''}">${scene('',lo)}<div class="a-w"><div class="a-ht"><h1>${t}</h1><p>${p}</p></div><div class="a-two">${o}</div></div></section>`;
const row=(h,k,i,b,s,at='')=>`<${h?`a href="${h}"`:'button'} class="a-row ${k?cls(k):''}" ${at}><span class="a-ic" style="flex:none">${i}</span><span><b>${b}</b><small>${s}</small></span>${IC.next}</${h?'a':'button'}>`;
const terms=()=>TERMS.length>1?`<select id="tm0" aria-label="학기">${TERMS.map(t=>`<option value="${t.id}" ${t.id===set().term?'selected':''}>${t.name}</option>`).join('')}</select>`:'';
const chips=(on,all)=>`<div class="a-chs">${all?`<button data-k="" aria-pressed="${!on}">전체</button>`:''}${subs().map(s=>`<button class="${cls(s.key)}" data-k="${s.key}" aria-pressed="${s.key===on}">${s.name}</button>`).join('')}</div>`;

/* ---- 홈 ---- */
function todo(k){ // 과목마다 다음에 할 일 하나
  const L=made(k),E=exam(),now=set().now?.[k],r=E&&SUB[k].exams.find(e=>e[0]===E[0]);
  let u=null,why='';
  if(E&&E[1]<=14&&r){const W=L.filter(u=>u.no>=r[1]&&u.no<=r[2]).map(u=>[u,good(u)/main(u).length]).sort((a,b)=>a[1]-b[1])[0];if(W&&W[1]<.9){u=W[0];why='시험 전에 먼저 볼 단원'}}
  if(!u&&now&&UN[now]?.q&&!R.u[now]?.done){u=UN[now];why='학교에서 배우는 단원'}
  u??=L.find(u=>!R.u[u.id]?.done&&(done(u)||R.u[u.id]))||L.find(u=>!R.u[u.id]?.done);if(!u)return{u:L.at(-1),all:1};
  const o=R.u[u.id]||{},n=done(u),N=main(u).length;
  if(u.lec&&!heard(u,o)&&!o.book&&!n){const p=nextLec(u,o),x=o[LK[p]];return{u,why,h:`#u/${u.id}/lec`,b:x?.[0]?`강의 ${clk(x[0])}부터 이어 듣기`:p?'강의 2편 보기':'강의 보기',i:IC.play}}
  if(!o.book&&!n)return{u,why,h:`#u/${u.id}/book`,b:'교재 읽기',i:IC.book};
  return{u,why,h:`#u/${u.id}/quiz`,b:n?n<N?`문제 이어서 풀기`:'틀린 문제 다시 보기':'문제 풀기',i:IC.pen}}
function home(){
  const S=subs(),E=exam(),D=due(),fl=fills(),rv=revs(),t=day(),wd=(new Date().getDay()+6)%7,P=ply();
  page('home',hero(Object.keys(R.day).length?'오늘도 같이 해요':'안녕하세요!<br>같이 시작해요',E?`<span class="a-dd">${E[0]}까지 ${E[1]?E[1]+'일':'오늘!'}</span>`:'하루에 한 걸음씩, 이해하고 외우고 풀어요.',S.slice(0,2).map((s,i)=>face(s.key,i?'cheer':'wave')).join(''))+
  `<main class="a-w"><h2 class="a-h">오늘의 학습</h2><div class="a-go">${S.filter(s=>made(s.key).length).map(s=>{const d=todo(s.key),u=d.u,o=R.u[u.id]||{},n=done(u);return`<section class="a-card a-td ${cls(s.key)}"><header>${face(s.key,'point')}<div><small>${s.name} ${u.no}단원${d.why?' · '+d.why:''}</small><h2>${u.t}</h2><p>${d.all?'만든 단원을 모두 마쳤어요. 오답노트를 보거나 시험을 풀어 보세요.':u.big}</p></div></header>${d.all?`<a class="a-p" href="#exam">시험 풀기</a>`:`<a class="a-p" href="${d.h}">${d.i}${d.b}</a>`}<div class="a-st">${[...(u.lec?[['lec','강의',heard(u,o)]]:[]),['book','교재',o.book],['quiz',`문제 <small>${n}/${main(u).length}</small>`,o.done]].map(([k,x,ok])=>`<a class="${ok?'ok':''}" href="#u/${u.id}/${k}">${x}</a>`).join('')}</div></section>`}).join('')}</div>
  ${D.length||fl.length||rv.length||P?`<h2 class="a-h">오늘 다시 볼 것</h2><div class="a-again">${P?row('#play',P.list[0]&&UN[P.list[0][0]].sub,IC.pen,'풀다 만 문제 이어서',`${esc(P.title)} · ${P.i+1}번째 문제부터`):''}${D.length?row('',null,IC.again,`틀린 문제 ${D.length}개 다시 풀기`,'이어서 세 번 맞히면 오답노트에서 졸업해요','id="due"'):''}${fl.map(id=>row('#fill/'+id,UN[id].sub,IC.book,`${UN[id].t}: 책 덮고 채우기`,`${['첫','두','세'][R.u[id].f]} 번째 복습 · 2분쯤`)).join('')}${rv.map(id=>row('',UN[id].sub,IC.pen,`${UN[id].t}: 7일 뒤 복습`,`새 문제 ${ks(UN[id],6).length}개`,`data-rev="${id}"`)).join('')}</div>`:''}
  <div class="a-pair"><section class="a-card"><h2>이번 주 공부 도장</h2><ol class="a-wk">${[...'월화수목금토일'].map((x,i)=>{const on=R.day[t-wd+i];return`<li class="${on?'on':''} ${i===wd?'td':''}"><i>${on?IC.ok:''}</i>${i===wd?'오늘':x}</li>`}).join('')}</ol></section>
  <section class="a-card a-pg"><h2>학교 진도</h2>${S.map(s=>`<label>${s.name}<select data-now="${s.key}"><option value="">아직 고르지 않음</option>${s.list.map(u=>`<option value="${u.id}" ${set().now?.[s.key]===u.id?'selected':''}>${u.no}. ${u.t}</option>`).join('')}</select></label>`).join('')}</section></div></main>`);
  $$('[data-now]').forEach(e=>e.onchange=()=>{(set().now??={})[e.dataset.now]=e.value;save();const y=scrollY;home();scrollTo(0,y)});
  if($('#due'))$('#due').onclick=()=>start({title:'오늘 다시 볼 문제',list:due(),back:'bad'});
  $$('[data-rev]').forEach(e=>e.onclick=()=>stage(e.dataset.rev,6))}

/* ---- 강의실 ---- */
let sel='';const pick=()=>subs().some(s=>s.key===sel)?sel:(sel=set().sel&&SUB[set().sel]?set().sel:subs()[0].key);
function room(find=''){
  const k=pick(),S=SUB[k],card=u=>u.q?`<a class="a-u" href="#u/${u.id}"><i>${R.u[u.id]?.done?IC.ok:u.no}</i><b>${u.t}</b><small>${[u.lec?`강의 ${Math.round(u.lec.reduce((a,b)=>a+b)/60)}분`:'교재',`문제 ${main(u).length}개`].join(' · ')}</small><span class="a-bar"><u style="width:${pct(u)}%"></u></span></a>`:`<div class="a-u a-no"><i>${u.no}</i><b>${u.t}</b></div>`;
  page('room',hero('강의실',`${S.term.name}`,face(k,'point'),1)+`<main class="a-w ${cls(k)}">${terms()}${chips(k)}<input class="a-find" id="fd" type="search" placeholder="단원 찾기" aria-label="단원 찾기" value="${esc(find)}"><div id="ls"></div></main>`);
  const draw=()=>{const f=$('#fd').value.trim().replace(/\s/g,'');$('#ls').innerHTML=S.groups.map(([g,L])=>{const M=L.filter(u=>(g+u.t).replace(/\s/g,'').includes(f));return M.length?`<h2 class="a-h">${g}<small>${L[0].no}~${L.at(-1).no}단원</small></h2><div class="a-ul">${M.map(card).join('')}</div>`:''}).join('')||'<p class="a-no">찾는 단원이 없습니다.</p>'};
  draw();$('#fd').oninput=draw;if($('#tm0'))$('#tm0').onchange=e=>{set().term=e.target.value;save();sel='';room()};
  $$('[data-k]').forEach(b=>b.onclick=()=>{sel=set().sel=b.dataset.k;save();room()})}

/* ---- 단원 ---- */
async function unit(id,tab,at){
  const u=UN[id];if(!u?.q||u.mock)return location.replace('#room');const k=u.sub,o=ur(id);if(!tab||tab==='lec'&&!u.lec)tab=u.lec&&!heard(u,o)&&!o.book?'lec':'book';sel=k;
  show(`<header class="a-hd"><a class="a-g" href="#room" aria-label="강의실로">${IC.back}</a><h1><small>${SUB[k].name} ${u.no}</small>${u.t}</h1><nav>${[...(u.lec?[['lec','강의']]:[]),['book','교재'],['quiz','문제']].map(([x,t])=>`<a href="#u/${id}/${x}" ${x===tab?'aria-current="page"':''}>${t}</a>`).join('')}</nav></header><div id="mn"></div>`,'a-in '+cls(k));
  let d;try{d=await load(id)}catch{return fail()}if(!$('#mn')||location.hash.split('/')[1]!==id)return;
  if(tab==='book'){$('#mn').innerHTML=`<main class="book">${ks(u,0).length&&done(u,ks(u,0))<ks(u,0).length?`<p class="sub"><a href="#u/${id}/quiz">읽기 전에 앞 단원 되짚기 ${ks(u,0).length}문제</a></p>`:''}${d.b}<div class="a-rd">${face(k,'cheer')}<button class="a-p" id="rd">다 읽었어요, 문제 풀기</button></div></main>`;
    $('#rd').onclick=()=>{o.book=1;stamp();save();location.hash=`#u/${id}/quiz`};if(at)document.getElementById(at)?.scrollIntoView()}
  if(tab==='quiz')quiz(u);if(tab==='lec')lecture(u,d,u.lec[1]?at?at-1:nextLec(u,o):0)}
const WHY={0:'앞에서 배운 것을 떠올려요',1:'개념을 바로 확인해요',2:'시험에 자주 나오는 모양이에요',3:'헷갈리는 보기를 가려내요',4:'까닭을 문장으로 써요',5:'여러 개념을 이어서 풀어요',6:'일주일쯤 지나서 푸는 새 문제예요'};
function stage(id,k){const u=UN[id],L=ks(u,k),a=L.filter(n=>!R.q[qk(id,n)]),b=L.filter(n=>!R.q[qk(id,n)]?.ok);start({title:`${so(id).name} ${u.no}단원 ${KIND[k]}`,list:(a.length?a:b.length?b:L).map(n=>[id,n]),back:`u/${id}/quiz`})}
function quiz(u){
  const S=[0,1,2,3,4,5,6].filter(k=>ks(u,k).length),nw=S.find(k=>k<6&&done(u,ks(u,k))<ks(u,k).length),o=ur(u.id);
  $('#mn').innerHTML=`<main class="a-w" style="padding-bottom:50px"><h2 class="a-h">한 단계씩 풀어 보세요</h2><div class="a-lv">${S.map((k,i)=>{const L=ks(u,k),n=done(u,L),g=good(u,L);return`<button data-g="${k}" class="${k===nw?'now':''} ${g===L.length?'full':''}"><i>${g===L.length?IC.ok:k?k:'0'}</i><span><b>${KIND[k]} ${L.length}문제</b><small>${k===6?o.done?`${dt(o.done+7)}부터 풀면 좋아요`:'단원을 마치고 일주일 뒤에 풀어요':n?`${L.length}문제 가운데 ${g}문제 맞힘`:WHY[k]}</small></span><em>${n===0?'풀기':n<L.length?'이어서':g<L.length?'틀린 것 다시':'다시'}</em></button>`}).join('')}</div></main>`;
  $$('[data-g]').forEach(b=>b.onclick=()=>stage(u.id,+b.dataset.g))}

/* ---- 문제 풀기 (단원, 오답, 시험이 함께 쓴다) ---- */
const PK=KEY+'-p',ply=()=>{try{const p=JSON.parse(localStorage.getItem(PK));return p&&p.i<p.list.length&&p.list.every(x=>UN[x[0]]?.q)?p:null}catch{return null}},keep=p=>{try{p?localStorage.setItem(PK,JSON.stringify(p)):localStorage.removeItem(PK)}catch{}};
function start(p){keep({i:0,a:[],...p});location.hash==='#play'?route():location.hash='#play'}
const pick5=(q,j)=>q.c[j]===NUM[j]?NUM[j]:NUM[j]+' '+q.c[j],zip=s=>String(s).replace(/[\s,()~]|\.(?!\d)/g,'').toLowerCase(),right=q=>q.t==='mc'?pick5(q,q.a):q.t==='sa'?q.a[0]:q.a;
const oth=(q,v)=>q.r?`<div class="a-oth"><b>${Array.isArray(q.r[0][0])?'다른 보기는 왜 아닐까요?':'하나하나 따져 보면'}</b><ul>${q.r.map(([a,b,g])=>Array.isArray(a)?`<li class="${a.includes(v)?'me':''}"><i>${a.map(j=>NUM[j]).join('')}</i><span>${a.includes(v)?'<em>내 답</em> ':''}${b}</span></li>`:`<li><i>${a} <u class="${g?'g':'r'}" aria-label="${g?'고른다':'고르지 않는다'}">${g?'○':'×'}</u></i><span>${b}</span></li>`).join('')}</ul></div>`:'';
async function play(){
  const P=ply();if(!P)return location.replace('#home');if(P.mk)return mark(P);const[id,n]=P.list[P.i],u=UN[id],k=u.sub;let D;try{D=await load(id)}catch{return fail()}if(location.hash!=='#play')return;
  const q=D.by[n];if(!q){P.list.splice(P.i,1);keep(P.list.length?P:null);return play()}
  const X=P.exam,s=P.a[P.i],shut=s&&!X,last=P.i===P.list.length-1;
  const body=q.t==='mc'?`<div class="a-o">${q.c.map((c,j)=>`<button data-c="${j}" ${shut?'disabled':''} class="${shut?j===q.a?'g':j===s.v?'r':'':s?.v===j?'p':''}"><span>${NUM[j]}</span><span>${c===NUM[j]?'':c}</span>${shut?j===q.a?'<em>정답</em>':j===s.v?'<em>내 답</em>':'':''}</button>`).join('')}</div>`
   :q.t==='ox'?`<div class="a-o two">${['O','X'].map(c=>`<button data-c="${c}" ${shut?'disabled':''} class="${shut?c===q.a?'g':c===s.v?'r':'':s?.v===c?'p':''}">${c}</button>`).join('')}</div>`
   :shut?`<div class="bx"><p>내 답: ${esc(s.v)}</p></div>`:q.t==='sa'?`<input type="text" id="in" autocomplete="off" aria-label="답" placeholder="답을 쓰세요" value="${esc(s?.v??'')}">`:`<textarea id="in" aria-label="답" placeholder="먼저 스스로 써 보세요">${esc(s?.v??'')}</textarea>`;
  const es=q.t==='es',re=!shut?'':`<div class="a-re ${es?'e':s.ok?'':'x'}" role="status"><h3>${face(k,'face')}${es?'모범 답안과 견주어 보세요':s.ok?'맞았어요':'다시 볼까요?'}</h3>${es?`<p>${q.a}</p><p><b>꼭 들어갈 말</b>: ${q.w}</p>${s.fin?'':`<p><b>내 답에 있는 것을 표시하세요</b></p>${q.p.map((p,j)=>`<label><input type="checkbox" data-p="${j}">${p}</label>`).join('')}`}`:s.ok?'':`<p>답은 <b>${right(q)}</b></p>`}<p>${q.e}</p>${oth(q,s.v)}${q.ref?`<a href="#u/${from(id,q).id}/book/${q.ref}">교재에서 이 내용 보기</a>`:''}</div>`;
  show(`<main class="a-qz ${cls(k)}"><aside class="a-side"><p>${!shut?X?'침착하게,<br>할 수 있어요':'천천히 읽고<br>골라 보세요':s.ok||es?'잘했어요!':'괜찮아요.<br>내일 또 만나요'}</p>${face(k,!shut?'cheer':s.ok||es?'trophy':'paper')}</aside><section class="a-card a-qc"><div class="a-qh"><span>${esc(P.title)}</span><button class="a-s" id="qt">그만하기</button><span class="a-bar"><u style="width:${(P.i+(shut?1:0))/P.list.length*100}%"></u></span><span>${P.i+1} / ${P.list.length}</span>${X?'<b id="lf"></b>':''}</div>
  <div class="a-q"><small>${X?.mock?`${n}번 · 4점`:place(id,q)}</small>${q.q}</div>${q.x}${body}${re}<div class="a-act">${X?`${P.i?'<button class="a-s" id="pq">이전</button>':''}<button class="a-p" id="nq">${last?'답안 내기':'다음 문제'}</button>`:shut?`<button class="a-p" id="nq">${es&&!s.fin?'표시 끝, ':''}${last?'결과 보기':'다음 문제'}</button>`:q.t==='sa'||es?`<button class="a-p" id="sb">${es?'모범 답안과 견주기':'채점하기'}</button>`:''}${shut||X?'':'<button class="a-s" id="dk">모르겠어요</button>'}</div>
  ${X?`<div class="a-dots">${P.list.map((_,j)=>`<button data-i="${j}" class="${P.a[j]?'on':''}" ${j===P.i?'aria-current="true"':''} aria-label="${j+1}번${P.a[j]?' 답함':''}">${j+1}</button>`).join('')}</div>`:''}</section></main>`,'a-in');
  scrollTo(0,0);
  const put=(v,ok)=>{P.a[P.i]={v,ok};if(!es)answer(id,n,v,ok);keep(P);play().then(()=>$('.a-re')?.scrollIntoView({block:'nearest'}))},ok=v=>q.t==='sa'?q.a.some(x=>zip(x)===zip(v)):v===q.a;
  const hold=()=>{const v=$('#in')?.value.trim();if(X&&$('#in')){if(v)P.a[P.i]={v,ok:!es&&ok(v)};else P.a[P.i]=null;keep(P)}};
  $$('[data-c]').forEach(b=>b.onclick=()=>{const v=q.t==='mc'?+b.dataset.c:b.dataset.c;if(X){P.a[P.i]={v,ok:ok(v)};keep(P);const y=scrollY;play().then(()=>scrollTo(0,y))}else put(v,ok(v))});
  const sub=()=>{const v=$('#in').value.trim();if(!v)return $('#in').focus();put(v,es?0:ok(v))};
  if($('#sb'))$('#sb').onclick=sub;if(q.t==='sa'&&$('#in'))$('#in').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)X?$('#nq').click():sub()};
  if($('#dk'))$('#dk').onclick=()=>put('모르겠어요',false);
  if($('#nq'))$('#nq').onclick=()=>{if(X)hold();else if(es&&!s.fin){s.ok=$$('[data-p]').every(x=>x.checked);s.fin=1;answer(id,n,s.v,s.ok)}
    if(last){if(X){const e=P.a.filter(Boolean).length;if(e<P.list.length&&!$('#nq').dataset.y){$('#nq').dataset.y=1;$('#nq').textContent=`안 푼 문제 ${P.list.length-e}개, 그래도 내기`;return}}return finish(P)}P.i++;keep(P);play()};
  if($('#pq'))$('#pq').onclick=()=>{hold();P.i--;keep(P);play()};$$('[data-i]').forEach(b=>b.onclick=()=>{hold();P.i=+b.dataset.i;keep(P);play()});
  $('#qt').onclick=()=>{hold();if(X&&!$('#qt').dataset.y){$('#qt').dataset.y=1;$('#qt').textContent='시험을 버릴까요?';return}if(X)keep();location.hash='#'+P.back};
  clearInterval(play.t);if(X){const tick=()=>{if(location.hash!=='#play'||!$('#lf'))return clearInterval(play.t);const m=(X.end-Date.now())/1e3;if(m<=0){hold();clearInterval(play.t);return finish(P)}$('#lf').textContent='남은 시간 '+clk(m)};tick();play.t=setInterval(tick,1000)}}
// 모의시험의 서술형은 답안을 낸 뒤 모범 답안과 견주어 스스로 채점한다. 표시 하나에 2점
async function mark(P){
  clearInterval(play.t);P.mk??={};keep(P);let D;const id=P.list[0][0],k=UN[id].sub;try{D=await load(id)}catch{return fail()}
  const E=P.list.map(([,n],i)=>[D.by[n],i]).filter(([q])=>q.t==='es');
  show(`<main class="a-w ${cls(k)}" style="padding-bottom:50px"><div class="a-card a-end">${face(k,'point')}<h1>서술형을 채점해요</h1><p>모범 답안과 견주어 내 답에 들어 있는 것만 표시하세요. 표시 하나에 2점입니다.</p></div>${E.map(([q,i])=>`<div class="a-card a-qc" style="margin-top:12px"><div class="a-q" style="margin-top:0"><small>${q.id}번 · 4점</small>${q.q}</div>${q.x}<div class="bx"><p>내 답: ${P.a[i]?esc(P.a[i].v):'안 풂'}</p></div><div class="a-re e"><p>${q.a}</p><p><b>꼭 들어갈 말</b>: ${q.w}</p>${P.a[i]?q.p.map((p,j)=>`<label><input type="checkbox" data-m="${i}-${j}" ${P.mk[i+'-'+j]?'checked':''}>${p}</label>`).join(''):''}</div></div>`).join('')}<div class="a-act"><button class="a-p" id="mk">채점 끝, 점수 보기</button></div></main>`,'a-in');scrollTo(0,0);
  $$('[data-m]').forEach(e=>e.onchange=()=>{P.mk[e.dataset.m]=e.checked?1:0;keep(P)});
  $('#mk').onclick=()=>{E.forEach(([q,i])=>{if(P.a[i]){P.a[i].pt=q.p.filter((_,j)=>P.mk[i+'-'+j]).length*2;P.a[i].ok=P.a[i].pt===4}});P.mk=0;P.fin=1;finish(P)}}
async function finish(P){
  if(P.exam?.mock&&!P.fin)return mark(P);
  keep();clearInterval(play.t);const X=P.exam,N=P.list.length,K=X?.mock;if(X)P.list.forEach(([a,b],i)=>answer(a,b,P.a[i]?.v??'안 풂',!!P.a[i]?.ok));
  const G=P.list.filter((_,i)=>P.a[i]?.ok).length,B=P.list.filter((_,i)=>!P.a[i]?.ok),sc=P.list.reduce((s,_,i)=>s+(P.a[i]?.pt??(P.a[i]?.ok?4:0)),0),pt=K?sc:Math.round(G/N*100),k=UN[P.list[0][0]].sub,again={};if(X){R.ex.unshift(K?{n:P.title,t:day(),g:sc,N:100,m:P.list[0][0]}:{n:P.title,t:day(),g:G,N});R.ex.length=Math.min(R.ex.length,20);save()}
  const id=P.back.startsWith('u/')?P.back.split('/')[1]:'',nk=id&&[1,2,3,4,5].find(x=>done(UN[id],ks(UN[id],x))<ks(UN[id],x).length);let rv='';
  if(X&&B.length){for(const[a,b]of B){const q=(await load(a)).by[b],v=P.a[P.list.findIndex(x=>x[0]===a&&x[1]===b)]?.v;rv+=`<div class="a-card a-qc" style="margin-top:12px"><div class="a-q" style="margin-top:0"><small>${K?b+'번 · ':''}${place(a,q)}</small>${q.q}</div>${q.x}<p>내 답: ${v==null?'안 풂':q.t==='mc'?pick5(q,v):esc(v)}</p><p>정답: <b>${right(q)}</b></p><p>${q.e}</p>${oth(q,v)}${q.ref?`<p><a href="#u/${from(a,q).id}/book/${q.ref}">교재에서 이 내용 보기</a></p>`:''}</div>`;if(K)(again[q.u]??=[]).push(q)}}
  const ag=Object.entries(again).sort((a,b)=>b[1].length-a[1].length||UN[a[0]].no-UN[b[0]].no).map(([u,L])=>row(`#u/${u}/book/${L[0].ref}`,k,UN[u].no,UN[u].t,`틀린 문제 ${L.map(q=>q.id+'번').join(', ')}`)).join('');
  show(`<main class="a-w ${cls(k)}" style="padding-bottom:50px"><div class="a-card a-end">${face(k,pt>=80?'trophy':'cheer')}<h1>${pt===100?'모두 맞혔어요!':pt>=80?'아주 잘했어요':'끝까지 풀었어요'}</h1><p class="a-sc">${K?`${sc}점`:`${G} / ${N}`}</p>${K?`<p>${N}문제 가운데 ${G}문제를 맞혔어요.</p>`:''}<p>${B.length?`틀린 ${B.length}문제는 오답노트에 있어요. 내일부터 다시 나옵니다.`:id&&R.u[id]?.done===day()?'단원을 마쳤어요. 내일 “책 덮고 채우기”가 나옵니다.':'오늘도 한 걸음 나아갔어요.'}</p><div class="a-act" style="width:100%">${nk?`<button class="a-p" id="nk">${KIND[nk]} 이어서 풀기</button>`:''}<a class="${nk?'a-s':'a-p'}" href="#${P.back}">${id?'문제 목록으로':'돌아가기'}</a></div></div>${ag?`<h2 class="a-h">다시 볼 단원</h2><div class="a-again">${ag}</div>`:''}${rv?`<h2 class="a-h">틀린 문제와 해설</h2>${rv}`:''}</main>`,'a-in');scrollTo(0,0);if(nk)$('#nk').onclick=()=>stage(id,nk)}

/* ---- 책 덮고 채우기 ---- */
async function fill(id){const u=UN[id];if(!u?.q||u.mock)return location.replace('#home');let d;try{d=await load(id)}catch{return fail()}const o=ur(id);
  show(`<header class="a-hd"><a class="a-g" href="#home" aria-label="홈으로">${IC.back}</a><h1><small>${so(id).name} ${u.no}</small>${u.t}</h1></header><main class="book">${d.fill.replace(/<p class="again">.*?<\/p>/,'')}<div class="a-act"><button class="a-p" id="f1">다 떠올랐어요</button><button class="a-s" id="f0">헷갈려요, 내일 다시</button></div></main>`,'a-in '+cls(u.sub));
  $('#f1').onclick=()=>{if(o.done&&o.f<3){o.f++;stamp();save()}location.hash='#home'};$('#f0').onclick=()=>{if(o.done&&o.f<3)o.done=day()+1-F[o.f];stamp();save();location.hash='#home'}}

/* ---- 오답노트 ---- */
let bk='';function bad(){
  const W=wrong(bk||null),D=due().filter(x=>!bk||UN[x[0]].sub===bk),by={},gr=Object.values(R.q).filter(r=>r.grad&&!r.w).length;W.forEach(x=>(by[x[0]]??=[]).push(x[1]));
  page('bad',hero('오답노트','다음 날, 3일 뒤, 7일 뒤에 다시 만나요.',owl('paper'),1)+`<main class="a-w">${chips(bk,1)}${W.length?`<div class="a-card a-ex"><h2>${D.length?`오늘 다시 볼 문제 ${D.length}개`:'오늘 볼 문제는 다 봤어요'}</h2><p>모두 ${W.length}개${gr?`, 졸업한 문제 ${gr}개`:''}. 정해진 날에 이어서 세 번 맞히면 졸업합니다.</p>${D.length?'<button class="a-p" id="d1">다시 풀기</button>':''}</div><h2 class="a-h">단원별로 보기</h2><div class="a-again">${Object.entries(by).map(([id,L])=>row('',UN[id].sub,UN[id].no||IC.exam,UN[id].t,`틀린 문제 ${L.length}개`,`data-b="${id}"`)).join('')}</div>`:`<div class="a-card a-ex"><h2>틀린 문제가 없어요</h2><p>문제를 풀다가 틀리면 여기에 모입니다.</p><a class="a-p" href="#room">강의실로 가기</a></div>`}</main>`);
  $$('[data-k]').forEach(b=>b.onclick=()=>{bk=b.dataset.k;bad()});if($('#d1'))$('#d1').onclick=()=>start({title:'오늘 다시 볼 문제',list:D,back:'bad'});
  $$('[data-b]').forEach(b=>b.onclick=()=>start({title:`${UN[b.dataset.b].t} 틀린 문제`,list:by[b.dataset.b].map(n=>[b.dataset.b,n]),back:'bad'}))}

/* ---- 시험 ---- */
let ek=0;const inr=(k,i)=>{const e=SUB[k].exams[i];return made(k).filter(u=>u.no>=e[1]&&u.no<=e[2])};
function exams(){
  const S=subs(),names=S[0].exams.map(e=>e[0]);
  page('exam',hero('시험','모의시험은 25문제, 45분, 100점이에요.',owl('trophy'),1)+`<main class="a-w"><div class="a-chs">${names.map((n,i)=>`<button data-e="${i}" aria-pressed="${i===ek}">${n}</button>`).join('')}</div><div class="a-go">${S.map(s=>{const L=inr(s.key,ek),T=L.filter(u=>u.task),[,a,b]=s.exams[ek];return`<section class="a-card a-ex a-td ${cls(s.key)}"><div><h2>${s.name} ${a}~${b}단원</h2><p>${L.length===b-a+1?'시험 범위의 모든 단원이 준비되어 있어요.':L.length?`지금 풀 수 있는 단원: ${L.map(u=>u.no).join(', ')}`:'이 범위의 단원은 아직 만들고 있어요.'}</p></div>${L.length?`<div>${(s.mocks||[]).filter(m=>m.e===ek).map(m=>{const b=R.ex.find(e=>e.m===m.id);return`<button class="a-p" data-m="${m.id}">모의시험 ${m.n}회 · ${m.lv}${b?` (지난번 ${b.g}점)`:''}</button>`}).join('')}<button class="a-s" data-x="${s.key}">범위 시험 20문제, 20분</button><div class="a-act"><a class="a-s" href="#sum/${s.key}/${ek}">범위 요약</a>${T.length?`<a class="a-s" href="#task/${s.key}/${ek}">수행평가 연습</a>`:''}</div></div>`:''}</section>`}).join('')}</div>${R.ex.length?`<h2 class="a-h">지난 시험</h2><div class="a-again">${R.ex.slice(0,6).map(e=>`<div class="a-row"><span><b>${esc(e.n)}</b><small>${dt(e.t)}</small></span><b>${e.m?e.g+'점':`${e.g} / ${e.N}`}</b></div>`).join('')}</div>`:''}</main>`);
  $$('[data-e]').forEach(b=>b.onclick=()=>{ek=+b.dataset.e;exams()});
  $$('[data-m]').forEach(b=>b.onclick=async()=>{const id=b.dataset.m;b.disabled=true;let D;try{D=await load(id)}catch{return fail()}start({title:`${so(id).name} ${UN[id].t}`,list:D.q.map(q=>[id,q.id]),back:'exam',exam:{mock:1,end:Date.now()+45*6e4}})});
  $$('[data-x]').forEach(b=>b.onclick=async()=>{const k=b.dataset.x,L=inr(k,ek);b.disabled=true;b.textContent='문제를 고르는 중';let pool=[];
    try{for(const u of L){const D=await load(u.id);pool.push(D.q.filter(q=>q.k>0&&q.k<6&&q.t!=='es').map(q=>[u.id,q.id]).sort(()=>Math.random()-.5))}}catch{return fail()}
    const O=[];for(let i=0;O.length<20&&pool.some(p=>p[i]);i++)pool.forEach(p=>p[i]&&O.length<20&&O.push(p[i]));O.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
    start({title:`${SUB[k].name} ${SUB[k].exams[ek][0]} 범위 시험`,list:O,back:'exam',exam:{end:Date.now()+20*6e4}})})}
async function gather(kind,k,i){if(!SUB[k]?.exams[i])return location.replace('#exam');let D;const L=inr(k,i);try{D=await Promise.all(L.map(u=>load(u.id)))}catch{return fail()}const t=kind==='sum'?'범위 요약':'수행평가 연습';
  show(`<header class="a-hd"><a class="a-g" href="#exam" aria-label="시험으로">${IC.back}</a><h1><small>${SUB[k].name}</small>${SUB[k].exams[i][0]} ${t}</h1></header><main class="a-sm book">${L.map((u,j)=>{const d=D[j],x=kind==='sum'?[...d.sum,...d.tip,...d.trap]:d.task;return x.length?`<h2>${u.no}. ${u.t}</h2>${x.join('')}`:''}).join('')}</main>`,'a-in '+cls(k))}

/* ---- 설정 ---- */
function look(){const s=set(),h=document.documentElement;h.dataset.size=s.size||0;s.theme?h.dataset.theme=s.theme:delete h.dataset.theme}
function setting(){const s=set(),seg=(k,L)=>`<div class="a-seg">${L.map(([v,t])=>`<button data-s="${k}" data-v="${v}" aria-pressed="${String(s[k]||(k==='size'?0:''))===String(v)}">${t}</button>`).join('')}</div>`,E=[...new Set(subs().flatMap(x=>x.exams.map(e=>e[0])))];
  page('set',hero('설정','보기 편하게 맞추고 기록을 옮겨요.',owl('cheer'),1)+`<main class="a-w"><div class="a-setf" style="margin-top:20px"><section class="a-card"><h2>글자 크기</h2>${seg('size',[[0,'보통'],[1,'크게'],[2,'더 크게']])}</section><section class="a-card"><h2>밝기</h2>${seg('theme',[['','기기 따라'],['light','밝게'],['dark','어둡게']])}</section>
  <section class="a-card"><h2>시험 날짜</h2><p>적어 두면 첫 화면에 남은 날이 보이고, 2주 전부터 약한 단원을 먼저 알려 줍니다.</p>${E.map(e=>`<label>${e}<input type="date" data-d="${e}" value="${s.exam?.[e]||''}"></label>`).join('')}</section>
  <section class="a-card"><h2>기록 옮기기</h2><p>학습 기록은 이 기기에만 저장됩니다. 다른 기기로 옮길 때는 글자를 복사해 그 기기의 이 칸에 붙여 넣으세요.</p><textarea id="tx" aria-label="기록 글자" placeholder="기록 글자를 붙여 넣는 곳"></textarea><div class="a-act"><button class="a-s" id="ex1">내 기록 꺼내기</button><button class="a-s" id="im">붙여 넣은 기록 불러오기</button></div><p id="ms" role="status"></p></section>
  <section class="a-card"><h2>처음부터 다시</h2><p>푼 문제와 오답노트를 모두 지웁니다.</p><button class="a-s" id="rs">기록 모두 지우기</button></section></div></main>`);
  $$('[data-s]').forEach(b=>b.onclick=()=>{s[b.dataset.s]=b.dataset.v;save();look();setting()});$$('[data-d]').forEach(e=>e.onchange=()=>{(s.exam??={})[e.dataset.d]=e.value;save()});
  $('#ex1').onclick=async()=>{const t=$('#tx');t.value=JSON.stringify(R);t.select();let c=0;try{await navigator.clipboard.writeText(t.value);c=1}catch{}$('#ms').textContent=c?'복사했습니다.':'위 글자를 모두 복사하세요.'};
  $('#im').onclick=()=>{try{const x=JSON.parse($('#tx').value);if(!x.q||!x.u)throw 0;R={q:{},u:{},day:{},set:{},ex:[],...x};save();look();setting();$('#ms').textContent='기록을 불러왔습니다.'}catch{$('#ms').textContent='기록 글자가 아닙니다. 처음부터 끝까지 복사했는지 확인해 주세요.'}};
  $('#rs').onclick=e=>{if(!e.target.dataset.y){e.target.dataset.y=1;e.target.textContent='한 번 더 누르면 모두 지워집니다';return}const k=R.set;R={q:{},u:{},day:{},set:k,ex:[]};keep();save();location.hash='#home'};window.PWA?.()}

/* ---- 강의 ---- */
let L=null;const stop=()=>{if(!L)return;cancelAnimationFrame(L.raf);L.a.pause();if(L.url)URL.revokeObjectURL(L.url);L=null};
// 강의가 나오는 동안에는 화면이 꺼지지 않게 한다. 멈추거나 다른 화면으로 가면 놓아 준다
let scrLock=null,scrBusy=0;const talking=()=>!!L?.a&&!L.a.paused&&!document.hidden;
async function stayOn(){if(scrBusy||!navigator.wakeLock)return;scrBusy=1;try{while(talking()!==!!scrLock){if(scrLock){const x=scrLock;scrLock=null;await x.release()}else{const x=scrLock=await navigator.wakeLock.request('screen');x.addEventListener('release',()=>{if(scrLock===x)scrLock=null})}}}catch{}scrBusy=0}
document.addEventListener('visibilitychange',stayOn);
async function lecture(u,D,pt){
  const M=$('#mn'),id=u.id,k=u.sub,o=ur(id),two=u.lec[1],F=id+(two?'ab'[pt]:''),K=LK[pt];let d;try{d=await fetch(`lec/${F}.json`).then(r=>{if(!r.ok)throw 0;return r.json()})}catch{return fail()}if(!M.isConnected)return;
  const a=new Audio(),me=L={a,raf:0};['play','pause','ended'].forEach(k=>a.addEventListener(k,stayOn));const first=d.s.map((_,i)=>d.l.find(l=>l[2]===i)[3]),part=d.s.map((s,i)=>d.s.slice(0,i+1).filter(x=>x.p).at(-1)?.p);let pend=o[K]?.[0]&&o[K][0]<d.d-8?o[K][0]:0,line=-2,sc=-1,sp=set().sp||1,drag=0,want=0,ready=0,err=0;
  M.innerHTML=`<div class="a-lec"><section class="a-pl" aria-label="강의 화면"><div class="a-bd" id="bd" tabindex="0" aria-label="칠판"></div><button class="a-cv" id="cv">${face(k,'point')}<span class="a-gb"><small>${SUB[k].name} ${u.no}단원</small><b>${u.t}${two?` ${pt+1}편`:''}</b><span class="a-p">${IC.play}${pend?clk(pend)+'부터 이어 듣기':'강의 시작'}</span></span></button><div class="a-cp">${face(k,'point')}<p id="cp"></p></div><div><input type="range" id="sk" min="0" max="${d.d|0}" value="0" aria-label="강의 위치"><div class="a-cr"><span id="tm"></span><div><button id="pv" aria-label="앞의 말 다시 듣기">${IC.pv}</button><button class="a-p" id="pp" aria-label="재생">${IC.play}</button><button id="nx" aria-label="다음 말로">${IC.nx}</button></div><button class="a-s" id="sp"></button></div></div></section>
  <aside class="a-ls">${two?`<div class="a-seg a-2p">${[1,2].map(n=>`<a href="#u/${id}/lec/${n}" ${n===pt+1?'aria-current="page"':''}>${o[LK[n-1]]?.[1]?IC.ok:''}${n}편</a>`).join('')}</div>`:''}<h2>강의 차례</h2>${d.s.map((s,i)=>`${s.p?`<h3>${esc(s.p)}</h3>`:''}<button data-s="${i}"><span>${esc(s.t)}</span><small>${clk(first[i])}</small></button>`).join('')}</aside><details class="a-tx"><summary>강의 내용 글로 보기</summary>${d.s.map((s,i)=>`<h3>${esc(s.t)}</h3><p>${d.l.filter(l=>l[2]===i).map(l=>esc(l[1])).join(' ')}</p>`).join('')}</details><p class="sub">강의 음성은 AI가 읽은 것입니다.</p></div>`;
  const bd=$('#bd'),cp=$('#cp'),sk=$('#sk'),pp=$('#pp'),pl=$('.a-pl');
  const item=(i,n)=>{const[t,v]=i,h=t==='h'?D.fig[v]:t==='f'?`<div class="fig st f-${v}" data-f="${n}">${D.fig[v]}</div>`:t==='t'?`<div class="fig st" data-f="${n}"><table class="cmp">${v.split('//').map((r,y)=>`<tr>${r.split('|').map((c,x)=>y&&x?`<td>${rich(c)}</td>`:`<th>${rich(c)}</th>`).join('')}</tr>`).join('')}</table></div>`:t==='q'?`<div class="a-ck"><small>확인 문제</small><p>${rich(v)}</p><p class="a-an" data-a="${i[3]}">${rich(i[2])}</p><div class="a-th"></div></div>`:t==='x'||t==='o'?`<div class="a-x ${t}"><i role="img" aria-label="${t==='x'?'틀린 말':'맞는 말'}">${t==='x'?'✕':'○'}</i><span>${rich(v)}</span></div>`:t==='n'?`<div class="a-tip">${face(k,'cheer')}<div><small>이렇게 기억해요</small>${rich(v)}</div></div>`:t==='m'?`<div class="a-m">${rich(v)}</div>`:`<div>${rich(v)}</div>`;return`<div class="a-it" data-k="${i.at(-1)}">${h}</div>`};
  const fit=()=>{const P=bd.firstElementChild;if(!P)return;const its=$$('.a-it');its.forEach(e=>e.style.display='block');P.style.fontSize='';const f=parseFloat(getComputedStyle(P).fontSize);const V=P.style;V.setProperty('--y',1);V.setProperty('--z',1);if(bd.clientWidth>560){const T=[];for(let z=1.4;z>1;z-=.05)T.push([z,1]);for(let y=1;y>.45;y-=.06)T.push([1,y]);for(let z=.96;z>.7;z-=.04)T.push([z,.45]);for(const[z,y]of T){V.fontSize=f*z+'px';V.setProperty('--y',y);V.setProperty('--z',Math.min(1.35,z));if(bd.scrollHeight<=bd.clientHeight)break}}its.forEach(e=>e.style.display='')};me.fit=fit;
  // 그림마다 단계(@>)와 짚기(@*)를 모아 둔다. 그림에 k1, k2… 표시가 없으면 칸이나 표의 줄이 차례가 된다
  let G=[];const kn=e=>+(e.getAttribute('class')||'').match(/(?:^| )k(\d)(?: |$)/)?.[1],stage=s=>{G=$$('.st').map(e=>{const f=+e.dataset.f,to=s.i.findIndex((x,n)=>n>f&&(x[0]==='f'||x[0]==='t')),I=s.i.slice(f,to<0?undefined:to),st=I.filter(x=>x[0]==='step');let k=[...e.querySelectorAll('[class*=k]')].filter(kn).map(x=>[x,kn(x)]);if(st.length&&!k.length)k=[...(e.querySelector('.four,.pair,.tri,.grid4,.qt')?.querySelectorAll(':scope>:not(.cap)')||e.querySelectorAll('tr:not(:first-child)'))].map((x,n)=>[x,n+1]);if(st.length&&Math.max(0,...k.map(x=>x[1]))<Math.max(...st.map(x=>+x[1])))console.error('단계가 그림보다 많음',s.t);return{e,st,k:st.length?k:[],pt:I.filter(x=>x[0]==='pt'),on:void 0}})};
  const point=(E,W)=>{E.querySelectorAll('.a-ptr').forEach(x=>x.tagName==='rect'?x.remove():x.classList.remove('a-ptr'));const T=[...E.querySelectorAll('text,th,td,b,p,i,small,.lb,figcaption,li,u,strong,span')].map(x=>[x,x.textContent.replace(/\s+/g,' ').trim()]);
    for(const w of W){const m=T.filter(x=>x[1]===w).map(x=>x[0]);if(!m.length)console.error('짚을 글자가 없음',w);m.filter(x=>!m.some(y=>y!==x&&x.contains(y))).forEach(x=>{if(x.tagName==='text'){const b=x.getBBox(),r=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const[k,v]of Object.entries({x:b.x-7,y:b.y-3,width:b.width+14,height:b.height+6,rx:8,class:'a-ptr'}))r.setAttribute(k,v);x.after(r)}else(x.tagName==='TH'&&!x.previousElementSibling&&x.parentElement.previousElementSibling?x.parentElement:x).classList.add('a-ptr')})}};
  const at=t=>{let i=0;while(i+1<d.l.length&&d.l[i+1][3]<=t+.02)i++;return i};
  const paint=t=>{const i=at(t),l=d.l[i],s=d.s[l[2]];
    if(l[2]!==sc){sc=l[2];bd.innerHTML=`<div class="a-pp"><div class="a-bh">${part[sc]&&part[sc]!==s.t?`<i>${esc(part[sc])}</i>`:''}<h2>${esc(s.t)}</h2></div>${s.i.map((x,n)=>x[0]==='step'||x[0]==='pt'?'':item(x,n)).join('')}</div>`;bd.scrollTop=0;stage(s);fit();$$('[data-s]').forEach(b=>{if(+b.dataset.s!==sc)return b.removeAttribute('aria-current');b.setAttribute('aria-current','true');const A=$('.a-ls');if(A.scrollHeight>A.clientHeight)A.scrollTop=b.offsetTop-A.offsetTop-A.clientHeight/2})}
    if(i!==line){line=i;let z;$$('.a-it').forEach(e=>{const on=+e.dataset.k<=i;if(on&&!e.classList.contains('on'))z=e;e.classList.toggle('on',on)});$$('.a-an').forEach(e=>{const on=+e.dataset.a<=i;if(on&&!e.classList.contains('on'))z=e.parentElement;e.classList.toggle('on',on)});
      G.forEach(g=>{const n=Math.max(0,...g.st.filter(x=>x[2]<=i).map(x=>+x[1]));g.k.forEach(([e,j])=>e.classList.toggle('hid',j>n));const p=g.pt.filter(x=>x[2]<=i).at(-1);if(p!==g.on){g.on=p;point(g.e,p?p[1].split('|'):[])}});
      if(z)bd.scrollTo({top:Math.max(0,z.getBoundingClientRect().bottom-bd.getBoundingClientRect().top+bd.scrollTop-bd.clientHeight+24)});cp.textContent=l[1]}
    const nx=d.l[i+1];$$('.a-ck').forEach(e=>{const th=nx&&+e.querySelector('.a-an').dataset.a===i+1&&t>l[4];e.querySelector('.a-th').style.width=th?(1-(t-l[4])/(nx[3]-l[4]))*100+'%':0});
    pl.classList.toggle('talk',!a.paused&&t<l[4]);if(!drag)sk.value=t;$('#tm').textContent=clk(t)+' / '+clk(d.d)};
  const now=()=>pend??a.currentTime,keepAt=e=>{if(!ready)return;o[K]=[e?0:Math.round(a.currentTime),e||o[K]?.[1]?1:0];stamp();save()},loop=()=>{if(L!==me)return;paint(now());if(!a.paused)me.raf=requestAnimationFrame(loop)};
  const seek=t=>{$('#cv')?.remove();t=Math.max(0,Math.min(t,d.d-.1));if(ready){a.currentTime=t;pend=null}else pend=t;line=-2;paint(t)};
  const oops=()=>{err=1;cp.textContent='음성을 불러오지 못했습니다. 인터넷 연결을 확인하고 재생을 다시 누르세요. 내용은 아래에서 글로도 볼 수 있습니다.'};
  const get=async()=>{err=0;try{const r=await fetch(`lec/${F}.mp3`);if(!r.ok)throw 0;const b=new Blob([await r.arrayBuffer()],{type:'audio/mpeg'});if(L!==me)return;a.src=me.url=URL.createObjectURL(b);a.load()}catch{if(L===me)oops()}};
  const go=()=>{$('#cv')?.remove();if(!ready){want=1;cp.textContent='음성을 불러오는 중입니다.';if(err)get();return}a.play().catch(e=>{if(e.name==='NotAllowedError')cp.textContent='재생 단추를 한 번 더 눌러 주세요.';else if(e.name!=='AbortError')oops()})};
  me.tog=()=>a.paused?go():a.pause();me.step=s=>seek(d.l[Math.max(0,Math.min(d.l.length-1,at(now())+s))][3]);
  a.onloadedmetadata=()=>{ready=1;a.playbackRate=sp;a.currentTime=pend??0;pend=null;if(want){want=0;line=-2;go()}};a.onplay=a.onpause=()=>{pp.innerHTML=a.paused?IC.play:IC.pause;pp.setAttribute('aria-label',a.paused?'재생':'멈춤');if(a.paused&&!a.ended)keepAt();line=-2;cancelAnimationFrame(me.raf);loop()};
  let tk=0;a.ontimeupdate=()=>{if(Math.abs(a.currentTime-tk)>8){tk=a.currentTime;keepAt()}};a.onended=()=>{keepAt(1);cp.innerHTML=`<span>강의를 마쳤습니다. ${two&&!pt?`<a href="#u/${id}/lec/2">2편 이어서 듣기</a>`:`<a href="#u/${id}/book">교재에서 정리하기</a>`}</span>`};
  pp.onclick=me.tog;$('#cv').onclick=go;$('#pv').onclick=()=>me.step(-1);$('#nx').onclick=()=>me.step(1);sk.oninput=()=>{drag=1;seek(+sk.value)};sk.onchange=()=>drag=0;
  const b=$('#sp'),st=()=>{b.textContent=sp+'배속';a.defaultPlaybackRate=a.playbackRate=sp};st();b.onclick=()=>{const S=[1,1.2,1.5,.8];sp=set().sp=S[(S.indexOf(sp)+1)%4];save();st()};
  $$('[data-s]').forEach(b=>b.onclick=()=>{seek(first[b.dataset.s]);go();if(innerWidth<901)scrollTo(0,0)});paint(pend);cp.textContent='재생을 누르면 강의가 시작됩니다.';get()}

/* ---- 길 찾기 ---- */
function route(){stop();const[p,a,b,c]=location.hash.slice(1).split('/');scrollTo(0,0);look();({home,room,bad,exam:exams,set:setting,play,u:()=>unit(a,b,c),fill:()=>fill(a),sum:()=>gather('sum',a,b),task:()=>gather('task',a,b)}[p]||home)()}
addEventListener('hashchange',route);addEventListener('resize',()=>L?.fit?.());document.fonts?.addEventListener('loadingdone',()=>L?.fit?.());
addEventListener('click',e=>{const b=e.target.closest('.bk');if(b)b.setAttribute('aria-label',b.classList.toggle('on')?b.textContent:'빈칸, 누르면 답이 보임')});
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.metaKey||e.ctrlKey)return;if(L?.tog&&!/BUTTON|A|SUMMARY/.test(e.target.tagName)){if(e.key===' '){e.preventDefault();L.tog()}if(e.key==='ArrowLeft')L.step(-1);if(e.key==='ArrowRight')L.step(1)}
  if(location.hash==='#play'){if(/^[1-5]$/.test(e.key))$(`[data-c="${e.key-1}"]:not(:disabled)`)?.click();if(e.key==='Enter'&&e.target.tagName!=='BUTTON')$('#nq')?.click()}});
route();
