"use strict";
const V={who:people,home,lesson,practice,exams,mock,plan,me,lessons,official,listening:()=>exView("L"),reading:()=>exView("R"),writing,speaking,vocab,exam};let cur;
const TAB={home:"home",lesson:"home",exams:"exams",mock:"exams",official:"exams",plan:"plan",me:"me",who:"me",exam:"me"};
const pr0=["practice","Practice"],UP={listening:pr0,reading:pr0,writing:pr0,speaking:pr0,lessons:pr0,vocab:pr0,mock:["exams","Exams"],official:["exams","Exams"],exam:["me","Me"]};
function route(){const h=location.hash.slice(1),k=!P.cur?"who":V[h]?h:"home",nw=cur!==k;if(nw||k==="lessons"){seq++;going=false;stopAudio()}if(nw)repaint=null;const was=cur;cur=k;document.body.classList.toggle("focus",k==="lesson");V[k]();const up=UP[k],cr=$("crumb");cr.hidden=!up;if(up)cr.innerHTML=`<a href="#${up[0]}">‹ Back to ${up[1]}</a><a href="#home">My next step</a>`;document.querySelectorAll("#nav a").forEach(a=>a.hash==="#"+(TAB[k]||"practice")?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));if(nw&&was)scrollTo(0,0)}
addEventListener("hashchange",route);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,C,T,R,MK,p:P.cur}));
const boot=d=>{if(d?.S&&d.p===P.cur&&d.S.at>=S.at)S={...fresh(),...d.S};if(d?.C)C={...d.C,busy:false};R=d?.R||null;MK=d?.MK||null;if(d?.T){T=d.T;tick()}hud();route();if(streak()&&!todayXP())setTimeout(()=>toast(`Do one lesson today to keep your ${streak()}-day streak`),1200)};
hot?.ready?hot.ready(boot):boot(hot?.data);
const redraw=()=>{const f=document.activeElement;if(f&&/TEXTAREA|INPUT|SELECT/.test(f.tagName)){f.addEventListener("blur",()=>setTimeout(redraw,300),{once:true});return}if(playing)return setTimeout(redraw,2000);if(cur==="lesson")return;const y=scrollY;hud();route();scrollTo(0,y)};
if(window.claude?.use){const use=n=>claude.use(n).catch(()=>null);
 use("sample").then(s=>{if(s){sample=s;if(["listening","reading","writing","speaking"].includes(cur))redraw()}});
 use("tts").then(s=>{tts=s;s?.onLine?.(({line,id})=>cue?.(id!=null?+id:line))});
 use("downloads").then(d=>{dl=d;if(d&&cur==="me")redraw()});
 use("dictation").then(d=>{if(!d)return;dict=d;d.onFinal(({text})=>{const i=$("si");if(i){i.value=(i.value+" "+text).trim();C.draft=i.value}});d.onState(({state})=>{const b=$("sd");if(b&&state==="idle"){delete b.dataset.on;b.textContent="Speak"}});if(cur==="speaking")redraw()});
 Promise.all([use("db"),use("user")]).then(async([d,u])=>{if(!d||!u)return;try{const id=await u.id();if(!id)return;const at=n=>d.doc("data/users/"+id+"/"+n);
  const sync=async()=>{const who=P.cur;if(!who)return;const ref=at(who==="0"?"progress":"progress-"+who),s=await ref.get();if(P.cur!==who||s.metadata?.fromCache&&!s.exists)return;if(s.exists){const r=JSON.parse(JSON.stringify(s.data()));if(r.at>S.at){S={...fresh(),...r};try{localStorage.setItem(keyOf(),JSON.stringify(S))}catch{}redraw()}}docRef=ref};
  const pr=at("people"),ps=await pr.get();if(ps.exists){const x=JSON.parse(JSON.stringify(ps.data())),g=[...new Set([...(P.gone||[]),...(x.gone||[])])];P.gone=g;P.list=[...(x.list||[]),...P.list.filter(p=>!x.list?.some(q=>q.id===p.id))].filter(p=>!g.includes(p.id));if(P.cur&&!P.list.some(p=>p.id===P.cur)){P.cur=null;S=fresh()}savePeople();hud();if(cur==="who"||!P.cur)redraw()}
  const put=()=>pr.set({list:P.list,gone:P.gone||[]}).catch(()=>{});onPeople=x=>{put();if(x)at(x==="0"?"progress":"progress-"+x).delete().catch(()=>{})};onSwitch=()=>sync().catch(()=>{});if(P.list.length&&!ps.metadata?.fromCache)put();await sync()}catch{}})}
else dl={save({filename,data}){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data]));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}};
