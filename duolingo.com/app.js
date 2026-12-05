const RU=["привет","вода","яблоко","кошка","собака","книга","дом","солнце","хлеб","молоко"],EM=["👋","💧","🍎","🐱","🐶","📘","🏠","☀️","🍞","🥛"],RS=["Я пью молоко","Кошка здесь","Я ем хлеб","Собака любит молоко"];
const LG=[{id:"en",n:"Английский",fl:"🇬🇧",c:"en-US",W:["hello","water","apple","cat","dog","book","house","sun","bread","milk"],T:["I drink milk","The cat is here","I eat bread","The dog likes milk"]},
{id:"es",n:"Испанский",fl:"🇪🇸",c:"es-ES",W:["hola","agua","manzana","gato","perro","libro","casa","sol","pan","leche"],T:["Yo bebo leche","El gato esta aqui","Yo como pan","El perro ama la leche"]},
{id:"de",n:"Немецкий",fl:"🇩🇪",c:"de-DE",W:["Hallo","Wasser","Apfel","Katze","Hund","Buch","Haus","Sonne","Brot","Milch"],T:["Ich trinke Milch","Die Katze ist hier","Ich esse Brot","Der Hund liebt Milch"]},
{id:"fr",n:"Французский",fl:"🇫🇷",c:"fr-FR",W:["bonjour","eau","pomme","chat","chien","livre","maison","soleil","pain","lait"],T:["Je bois du lait","Le chat est ici","Je mange du pain","Le chien aime le lait"]},
{id:"it",n:"Итальянский",fl:"🇮🇹",c:"it-IT",W:["ciao","acqua","mela","gatto","cane","libro","casa","sole","pane","latte"],T:["Io bevo latte","Il gatto sta qui","Io mangio pane","Il cane ama il latte"]},
{id:"ja",n:"Японский",fl:"🇯🇵",c:"ja-JP",W:["こんにちは","水","りんご","ねこ","いぬ","本","家","太陽","パン","牛乳"],T:["私 は 牛乳 を 飲みます","ねこ は ここ に います","私 は パン を 食べます","いぬ は 牛乳 が 好き です"]}];
const UN=[["Основы","Первые слова"],["Еда и напитки","Что мы едим"],["Дом","Вокруг нас"],["Животные","Наши друзья"],["Природа","Солнце и вода"],["Учёба","Книги и слова"],["Приветствия","Знакомимся"],["Повседневность","Простые фразы"],["Путешествия","В дороге"],["Финал","Закрепляем всё"]];
const UC=[["#58cc02","#58a700"],["#1cb0f6","#1899d6"],["#ce82ff","#a560d6"],["#ff9600","#d97d00"]],IL=["★","📖","🎧","💪","🏆"];
const LEAGUES=["Бронзовая","Серебряная","Золотая","Сапфировая","Рубиновая"],TIPS=["Занимайтесь каждый день — серия растёт, а слова запоминаются лучше.","Безошибочные уроки дают бонусный XP.","Слушайте слова вслух: так запоминаются произношение и написание.","Тренировка повторяет изученное и не расходует прогресс."];
const QD=[{k:"xp",t:"Заработайте 30 XP",g:30,r:10},{k:"les",t:"Пройдите 2 урока",g:2,r:10},{k:"ok",t:"Ответьте верно 15 раз",g:15,r:15}];
const AC=[{t:"Первый шаг",d:"Пройдите 1 урок",i:"🎯",ok:s=>s.stat.les>=1},{t:"Серия 3",d:"Серия 3 дня",i:"🔥",ok:s=>s.streak>=3},{t:"100 XP",d:"Наберите 100 XP",i:"⚡",ok:s=>s.xp>=100},{t:"Безупречно",d:"Урок без ошибок",i:"💎",ok:s=>s.stat.perf>=1},{t:"Полиглот",d:"Начните 2 курса",i:"🌍",ok:s=>Object.keys(s.prog).length>=2},{t:"Целый блок",d:"Пройдите 5 уроков",i:"🏆",ok:s=>s.stat.les>=5}];
const NV=[["learn","Учиться","M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M9 22V12h6v10"],["practice","Практика","M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z|M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"],["leaders","Лидерборды","M8 21h8|M12 17v4|M7 4h10v5a5 5 0 0 1-10 0z|M7 6H4v1a3 3 0 0 0 3 3|M17 6h3v1a3 3 0 0 1-3 3"],["quests","Задания","M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z"],["shop","Магазин","M3 9l2-5h14l2 5|M3 9v11h18V9|M9 20v-6h6v6"],["profile","Профиль","M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2|M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],["settings","Настройки","M4 21v-7|M4 10V3|M12 21v-9|M12 8V3|M20 21v-5|M20 12V3|M1 14h6|M9 8h6|M17 16h6"]];
const $=s=>document.querySelector(s),NS="http://www.w3.org/2000/svg";
function h(t,a,...c){const e=document.createElement(t);for(const k in a||{}){if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}for(const x of c.flat())if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(x));return e}
function ic(d,s=26){const v=document.createElementNS(NS,"svg");for(const [a,b] of Object.entries({viewBox:"0 0 24 24",width:s,height:s,fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"}))v.setAttribute(a,b);d.split("|").forEach(x=>{const p=document.createElementNS(NS,"path");p.setAttribute("d",x);v.append(p)});return v}
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),today=()=>ymd(new Date()),wkKey=()=>{const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
const sh=a=>[...a].sort(()=>Math.random()-.5),nz=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N} ]/gu,"").trim().replace(/\s+/g," ");
const def=()=>({name:"Ученик",lang:"en",xp:0,gems:50,hearts:5,hAt:0,streak:0,last:"",freeze:0,goal:20,snd:1,prog:{},dq:{d:"",xp:0,les:0,ok:0,cl:[]},wk:{k:"",xp:0},ach:[],stat:{les:0,ok:0,tot:0,perf:0}});
let S=def(),storageKey="lingo-v1",activeAccount=null,appReady=false,loadingUserId=null,cloudSaveTimer=null,demoNotice="";
const save=()=>{
 try{localStorage.setItem(storageKey,JSON.stringify(S))}catch(e){if(typeof toast==="function")toast("Не удалось сохранить прогресс в этом браузере")}
 if(activeAccount&&window.LingoAuth.configured){
  clearTimeout(cloudSaveTimer);
  const userId=activeAccount.id,progress=JSON.parse(JSON.stringify(S));
  cloudSaveTimer=setTimeout(()=>window.LingoAuth.saveProgress(userId,progress).catch(e=>toast("Не удалось сохранить прогресс в аккаунте: "+e.message)),1000)
 }
};
function readProgress(key){try{return JSON.parse(localStorage.getItem(key)||"{}")}catch(e){return {}}}
function mergeProgress(local,remote){
 const base=def(),merged={...base,...local,...(remote||{})};
 ["prog","dq","wk","stat"].forEach(key=>{merged[key]={...base[key],...(local[key]||{}),...((remote||{})[key]||{})}});
 return merged
}
async function activateAccount(session){
 if(!session||!session.user)return;
 const user=session.user;
 if((activeAccount&&activeAccount.id===user.id&&appReady)||loadingUserId===user.id)return;
 loadingUserId=user.id;activeAccount=user;storageKey="lingo-v1-"+user.id;
 const local=readProgress(storageKey);let remote=null,loadError=null;
 try{remote=await window.LingoAuth.getProgress(user.id)}catch(e){loadError=e}
 S=mergeProgress(local,remote);
 if((!S.name||S.name==="Ученик")&&user.user_metadata&&user.user_metadata.name)S.name=user.user_metadata.name;
 loadingUserId=null;demoNotice="";appReady=true;render();
 if(loadError)toast("Не удалось загрузить облачный прогресс: "+loadError.message)
}
function activateGuest(info){
 clearTimeout(cloudSaveTimer);cloudSaveTimer=null;activeAccount=null;loadingUserId=null;storageKey="lingo-v1";
 S=mergeProgress(readProgress(storageKey),null);demoNotice=info&&info.notice||"";appReady=true;render();
}
async function signOutAccount(){
 if(!activeAccount)return;
 clearTimeout(cloudSaveTimer);cloudSaveTimer=null;
 try{await window.LingoAuth.saveProgress(activeAccount.id,JSON.parse(JSON.stringify(S)))}catch(e){toast("Не удалось сохранить прогресс перед выходом: "+e.message);return}
 try{await window.LingoAuth.signOut()}catch(e){toast("Не удалось выйти из аккаунта: "+e.message)}
}
const L=()=>LG.find(x=>x.id===S.lang),PR=()=>S.prog[S.lang]||(S.prog[S.lang]={done:0,st:{}});
let view="learn",LS=null,AU,scrolled=false;
function tick(){const t=today(),w=wkKey();if(S.dq.d!==t)S.dq={d:t,xp:0,les:0,ok:0,cl:[]};if(S.wk.k!==w)S.wk={k:w,xp:0};
 while(S.hearts<5&&Date.now()-S.hAt>=6e5){S.hearts++;S.hAt+=6e5}if(S.hearts>=5)S.hAt=0}
const dd=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5),streak=()=>S.last&&dd(S.last,today())<=1?S.streak:0,league=()=>Math.min(4,Math.floor(S.xp/500));
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",2400)}
function modal(title,body,btns){const o=h("div",{class:"md",onclick:e=>{if(e.target===o)o.remove()}},h("div",{},h("h3",{},title),body,h("div",{class:"row",style:"margin-top:16px;justify-content:flex-end"},(btns||[]).map(b=>h("button",{class:"bt "+(b[2]||""),onclick:()=>{o.remove();b[1]&&b[1]()}},b[0])))));document.body.append(o);return o}
function beep(ok){if(!S.snd)return;try{AU=AU||new (window.AudioContext||window.webkitAudioContext)();const o=AU.createOscillator(),g=AU.createGain();o.connect(g);g.connect(AU.destination);o.frequency.value=ok?660:190;o.type=ok?"sine":"sawtooth";g.gain.value=.07;o.start();o.stop(AU.currentTime+(ok?.15:.25))}catch(e){}}
function say(t){if(!S.snd||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=L().c;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}

/* ---------- layout ---------- */
function render(){if(!appReady)return;tick();save();
 const l=L(),hi=(ic_,txt,fn,col)=>h("button",{class:"hi",onclick:fn,style:col?"color:"+col:""},ic_,h("span",{class:txt&&isNaN(txt)?"lb2":""},txt));
 $("#hd").replaceChildren(h("div",{class:"logo",onclick:()=>go("learn")},"LINGO"),
  hi(l.fl+" ","",langModal),hi("🔥",streak(),()=>modal("Серия: "+streak()+" дн.",h("p",{},"Занимайтесь каждый день, чтобы серия росла. Заморозок серии: "+S.freeze+". Их можно купить в магазине."),[["Понятно"]]),"#ff9600"),
  hi("⚡",S.xp,()=>modal("Опыт",h("p",{},"Всего XP: "+S.xp+". Сегодня: "+S.dq.xp+" из "+S.goal+"."),[["Понятно"]]),"#ffc800"),
  hi("❤️",S.hearts,()=>modal("Жизни: "+S.hearts+"/5",h("p",{},"Жизнь теряется за ошибку и восстанавливается каждые 10 минут. Можно восстановить все за 50 💎."),[["Восстановить",refill,"rd"],["Закрыть","","sec"]]),"#ff4b4b"),
  hi("💎",S.gems,()=>go("shop"),"#1cb0f6"),hi("🛡️",LEAGUES[league()],()=>go("leaders")),
  h("button",{class:"hi",onclick:()=>go("profile")},h("div",{class:"av"},(S.name[0]||"У").toUpperCase())));
 $("#nv").replaceChildren(...NV.map(([k,t,d])=>h("button",{class:"ni"+(view===k?" on":""),onclick:()=>go(k)},ic(d),h("span",{},t))));
 const m=$("#mn");m.replaceChildren(demoNotice&&h("p",{class:"demo-notice",role:"status"},demoNotice),({learn:learnV,practice:practiceV,leaders:leadV,quests:questV,shop:shopV,profile:profV,settings:setV})[view]());
 $("#as").replaceChildren(...side());
 if(view==="learn"&&!scrolled){scrolled=true;setTimeout(()=>{const c=document.querySelector(".node.cur");c&&c.scrollIntoView({block:"center"})},50)}}
function go(v){view=v;if(v==="learn")scrolled=false;render();window.scrollTo(0,0)}
function langModal(){const b=h("div",{},LG.map(x=>h("button",{class:"hi",style:"width:100%;font-size:18px"+(x.id===S.lang?";background:var(--hl)":""),onclick:()=>{S.lang=x.id;scrolled=false;document.querySelector(".md").remove();render()}},x.fl+" "+x.n,h("span",{class:"mu",style:"margin-left:auto"},Math.min(50,PRof(x.id).done)+"/50"))));modal("Я изучаю…",b,[["Закрыть","","sec"]])}
const PRof=id=>S.prog[id]||{done:0};
function refill(){if(S.hearts>=5)return toast("Жизни уже полные");if(S.gems<50)return toast("Не хватает кристаллов");S.gems-=50;S.hearts=5;S.hAt=0;toast("Жизни восстановлены!");render()}
function side(){
 const q=QD.map(x=>{const v=Math.min(x.g,S.dq[x.k]);return h("div",{style:"margin:10px 0"},h("div",{class:"row",style:"justify-content:space-between"},x.t,h("span",{class:"mu"},v+"/"+x.g)),h("div",{class:"pbar"},h("i",{style:"width:"+100*v/x.g+"%"})))});
 const b=board().slice(0,5);
 return [h("div",{class:"cd"},h("h3",{},"Дневная цель"),h("div",{class:"row",style:"justify-content:space-between"},h("span",{},Math.min(S.dq.xp,S.goal)+" / "+S.goal+" XP"),h("span",{},"🔥 "+streak()+" дн.")),h("div",{class:"pbar",style:"margin-top:8px"},h("i",{style:"width:"+Math.min(100,100*S.dq.xp/S.goal)+"%"}))),
  h("div",{class:"cd"},h("h3",{},"Задания дня"),q,h("a",{class:"mu",style:"cursor:pointer",onclick:()=>go("quests")},"Смотреть все")),
  h("div",{class:"cd"},h("h3",{},"🛡️ "+LEAGUES[league()]+" лига"),h("table",{class:"tab"},b.map(r=>h("tr",{class:r.me?"me":""},h("td",{},r.rk),h("td",{},r.n),h("td",{style:"text-align:right"},r.xp+" XP")))),h("a",{class:"mu",style:"cursor:pointer",onclick:()=>go("leaders")},"Вся таблица")),
  h("div",{class:"cd"},h("h3",{},"💡 Совет"),TIPS[new Date().getDate()%TIPS.length])]}
function board(){const w=wkKey(),dow=(new Date().getDay()+6)%7,names=["Анна","Дмитрий","Мария","Иван","Ольга","Сергей","Елена","Артём","Наталья","Кирилл","Юлия","Максим","Алиса","Павел"];
 const hs=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
 const r=names.map(n=>({n,xp:Math.round((hs(n+w)%260)*(.3+.7*dow/6))}));r.push({n:S.name+" (вы)",xp:S.wk.xp,me:1});
 r.sort((a,b)=>b.xp-a.xp||(a.me?-1:1));return r.map((x,i)=>({...x,rk:i+1}))}

/* ---------- views ---------- */
function learnV(){const P=PR(),box=h("div",{});
 for(let u=0;u<10;u++){const [c,sd]=UC[u%4],un=h("div",{class:"unit",style:"height:"+(5*98+80)+"px"}),svg=document.createElementNS(NS,"svg");svg.setAttribute("width","340");svg.setAttribute("height",5*98+80);un.append(svg);
  const pos=[];for(let i=0;i<5;i++){const dx=[0,48,72,48,0][i]*(u%2?-1:1);pos.push([170+dx,i*98+90])}
  for(let i=0;i<4;i++){const p=document.createElementNS(NS,"path");p.setAttribute("d",`M${pos[i][0]} ${pos[i][1]} C${pos[i][0]} ${pos[i][1]+52},${pos[i+1][0]} ${pos[i+1][1]-52},${pos[i+1][0]} ${pos[i+1][1]}`);p.setAttribute("fill","none");p.setAttribute("stroke-width","10");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-dasharray","1 16");p.setAttribute("stroke",u*5+i<P.done?"var(--gr)":"var(--lkd)");svg.append(p)}
  for(let i=0;i<5;i++){const g=u*5+i,st=g<P.done?"done":g===P.done?"cur":"lock",leg=i===4;
   const n=h("button",{class:"node "+st+(leg?" leg":""),style:`left:${pos[i][0]-36}px;top:${pos[i][1]-36}px`,"aria-label":"Урок "+(g+1),onclick:()=>st==="lock"?toast("Сначала пройдите предыдущие уроки"):openLesson(u,i)},h("span",{},st==="done"&&!leg?"✓":IL[i]),st==="cur"&&h("div",{class:"bub"},"НАЧАТЬ"));
   un.append(n);if(st==="done")un.append(h("div",{class:"stars",style:`left:${pos[i][0]-36}px;top:${pos[i][1]+40}px;width:72px;position:absolute`},"★".repeat(P.st[g]||1)+"☆".repeat(3-(P.st[g]||1))))}
  box.append(h("div",{class:"ub",style:`--c:${c};--sd:${sd}`},h("small",{},"РАЗДЕЛ "+(Math.floor(u/5)+1)+", БЛОК "+(u+1)),h("b",{},UN[u][0]),h("small",{},UN[u][1])),un)}
 return h("div",{},h("div",{class:"row",style:"justify-content:center;margin-bottom:4px"},h("b",{},L().fl+" "+L().n),h("span",{class:"mu"},"· пройдено "+P.done+" из 50")),box)}
function practiceV(){const P=PR();return h("div",{},h("div",{class:"nav-t"},"Практика"),h("div",{class:"cd"},h("h3",{},"Повторение слов"),h("p",{},"Короткая тренировка по уже изученному материалу. Даёт 5 XP и не меняет прогресс по курсу."),h("button",{class:"bt",disabled:P.done<1,onclick:()=>{const mx=Math.max(0,Math.floor((P.done-1)/5)),u=Math.floor(Math.random()*(mx+1));openLesson(u,Math.floor(Math.random()*4),{practice:1})}},"Начать практику"),P.done<1&&h("p",{class:"mu"},"Сначала пройдите первый урок.")))}
function leadV(){return h("div",{},h("div",{class:"nav-t"},"🛡️ "+LEAGUES[league()]+" лига"),h("p",{class:"mu"},"Первые 10 попадают в следующую лигу. Соперники — демонстрационные."),h("div",{class:"cd"},h("table",{class:"tab"},board().map(r=>h("tr",{class:(r.me?"me ":"")+(r.rk===10?"pz":"")},h("td",{},r.rk),h("td",{},r.n),h("td",{style:"text-align:right"},r.xp+" XP"))))))}
function questV(){return h("div",{},h("div",{class:"nav-t"},"Задания дня"),QD.map((x,i)=>{const v=Math.min(x.g,S.dq[x.k]),can=v>=x.g&&!S.dq.cl.includes(i);return h("div",{class:"cd"},h("div",{class:"row",style:"justify-content:space-between"},h("b",{},x.t),h("span",{},"💎 "+x.r)),h("div",{class:"pbar",style:"margin:10px 0"},h("i",{style:"width:"+100*v/x.g+"%"})),h("button",{class:"bt",disabled:!can,onclick:()=>{S.gems+=x.r;S.dq.cl.push(i);toast("+"+x.r+" 💎");render()}},S.dq.cl.includes(i)?"Получено":"Забрать"))}))}
function shopV(){return h("div",{},h("div",{class:"nav-t"},"Магазин · 💎 "+S.gems),h("div",{class:"cd"},h("h3",{},"❤️ Полные жизни"),h("p",{},"Восстановить все 5 жизней."),h("button",{class:"bt rd",onclick:refill},"50 💎")),h("div",{class:"cd"},h("h3",{},"🧊 Заморозка серии"),h("p",{},"Сохранит серию, если вы пропустите один день. Сейчас: "+S.freeze+" из 2."),h("button",{class:"bt bl",onclick:()=>{if(S.freeze>=2)return toast("Максимум 2");if(S.gems<100)return toast("Не хватает кристаллов");S.gems-=100;S.freeze++;render()}},"100 💎")))}
function profV(){chk();const ni=h("input",{class:"inp",value:S.name,maxlength:"16",style:"max-width:260px"});const acc=S.stat.tot?Math.round(100*S.stat.ok/S.stat.tot):0;
 return h("div",{},h("div",{class:"nav-t"},"Профиль"),h("div",{class:"cd"},h("div",{class:"row"},h("div",{class:"av",style:"width:72px;height:72px;font-size:32px"},(S.name[0]||"У").toUpperCase()),ni,h("button",{class:"bt",onclick:()=>{S.name=ni.value.trim()||"Ученик";render();toast("Сохранено")}},"Сохранить")),activeAccount&&h("p",{class:"mu"},"Электронная почта: "+(activeAccount.email||"—")),h("p",{class:"mu"},activeAccount?"Режим: аккаунт. Прогресс синхронизируется с вашей учётной записью.":"Режим: гость (демо). Прогресс хранится в этом браузере."),activeAccount&&h("button",{class:"bt rd",onclick:signOutAccount},"Выйти")),
  h("div",{class:"gr3"},[["🔥",streak(),"серия"],["⚡",S.xp,"XP"],["💎",S.gems,"кристаллы"],["📚",S.stat.les,"уроков"],["🎯",acc+"%","точность"],["🛡️",LEAGUES[league()],"лига"]].map(x=>h("div",{},h("div",{style:"font-size:26px"},x[0]),h("b",{},x[1]),h("div",{class:"mu"},x[2])))),
  h("div",{class:"nav-t",style:"margin-top:22px"},"Достижения"),h("div",{class:"gr3"},AC.map(a=>h("div",{class:S.ach.includes(a.t)?"":"off"},h("div",{style:"font-size:30px"},a.i),h("b",{},a.t),h("div",{class:"mu"},a.d)))))}
function setV(){const g=h("select",{class:"inp",style:"max-width:200px",onchange:e=>{S.goal=+e.target.value;render()}},[10,20,30,50].map(v=>h("option",{value:v},v+" XP в день")));g.value=S.goal;
 return h("div",{},h("div",{class:"nav-t"},"Настройки"),h("div",{class:"cd"},h("h3",{},"Дневная цель"),g),h("div",{class:"cd"},h("h3",{},"Звук и озвучка"),h("button",{class:"bt "+(S.snd?"":"sec"),onclick:()=>{S.snd=S.snd?0:1;render()}},S.snd?"Включено":"Выключено")),
  h("div",{class:"cd"},h("h3",{},"Сброс"),h("p",{class:"mu"},"Удалит весь прогресс в этом браузере."),h("button",{class:"bt rd",onclick:()=>modal("Сбросить всё?",h("p",{},"Это действие нельзя отменить."),[["Отмена","","sec"],["Сбросить",()=>{S=def();scrolled=false;render()},"rd"]])},"Сбросить прогресс")))}
function chk(){AC.forEach(a=>{if(!S.ach.includes(a.t)&&a.ok(S)){S.ach.push(a.t);toast("🏅 Достижение: "+a.t)}})}

/* ---------- lesson ---------- */
function mk(t,w,k,u,l){const lg=L(),ja=lg.id==="ja",si=(u+l+k)%4,pool=[0,1,2,3,4].map(i=>(u*2+i)%10);
 if(ja&&t==="type")t="mc2";if(ja&&t==="fill")t="arrange";
 const o=()=>sh([w,...sh([...Array(10).keys()].filter(x=>x!==w)).slice(0,3)]),e={t,w,si};
 if(t==="mc"||t==="image"||t==="listen"||t==="mc2"){e.o=o();e.ans=t==="mc"?RU[w]:t==="image"?EM[w]+" "+lg.W[w]:lg.W[w];e.test=v=>v===w}
 else if(t==="match"){e.p=sh(pool).slice(0,4);e.ans="Повторите пары";e.test=()=>!e.err}
 else if(t==="fill"){e.ans=lg.T[si];e.test=v=>nz(v)===nz(lg.T[si].split(" ").pop())}
 else if(t==="arrange"){e.ans=lg.T[si];e.test=v=>nz(v.join(" "))===nz(lg.T[si])}
 else if(t==="type"){e.ans=lg.W[w];e.test=v=>nz(v)===nz(lg.W[w])}
 else{e.ans=lg.W[w];e.test=()=>true}return e}
function build(u,l,leg){const ty=["mc","image","listen","match","fill","arrange","type","speak"],n=leg?10:8,pool=[0,1,2,3,4].map(i=>(u*2+i)%10),q=[];for(let k=0;k<n;k++){let t=ty[(k+l)%8];if(k>=8)t=k%2?"listen":"mc";q.push(mk(t,pool[(k+l)%5],k,u,l))}return q}
function openLesson(u,l,opt={}){tick();if(S.hearts<=0)return outHearts(true);const g=u*5+l,pr=!!opt.practice||g<PR().done;
 LS={q:build(u,l,l===4),u,l,g,leg:l===4,pr,done:0,mis:0,ok:0,t0:Date.now()};LS.total=LS.q.length;
 const o=h("div",{class:"ls",id:"ls"},h("div",{class:"lt"},h("button",{class:"hi",onclick:quit,"aria-label":"Закрыть"},"✕"),h("div",{class:"pb"},h("i",{id:"pbi"})),h("b",{id:"hr",style:"color:var(--rd)"})),h("div",{class:"lb",id:"lb"}),h("div",{class:"lf",id:"lf"}));document.body.append(o);renderEx()}
function quit(){modal("Выйти из урока?",h("p",{},"Прогресс урока будет потерян."),[["Остаться","","sec"],["Выйти",()=>{$("#ls")&&$("#ls").remove();LS=null;render()},"rd"]])}
function setReady(v){LS.val=v;const c=$("#ck");if(c)c.disabled=v==null||v===""||(Array.isArray(v)&&!v.length)}
function renderEx(){const e=LS.q[0];LS.val=null;LS.chk=false;LS.last=null;const b=$("#lb");b.className="lb";b.replaceChildren();$("#pbi").style.width=100*LS.done/LS.total+"%";$("#hr").textContent="❤️ "+S.hearts;
 const f=$("#lf");f.className="lf";f.replaceChildren(h("div",{},e.t==="speak"?h("button",{class:"bt sec",onclick:skipFree},"Не могу говорить"):h("button",{class:"bt sec",onclick:()=>check(true)},"Пропустить"),e.t==="speak"?h("span"):h("button",{class:"bt",id:"ck",disabled:true,onclick:()=>check()},"Проверить")));
 R[e.t](e,b)}
const ttl=(b,t)=>b.append(h("h2",{},t)),wd=(w)=>h("div",{class:"big"},h("button",{class:"spk",onclick:()=>say(w),"aria-label":"Озвучить"},"🔊"),w);
function opts(items,cb,cls){const box=h("div",{class:"ops "+(cls||"")});items.forEach((t,i)=>{const bt=h("button",{class:"op",onclick:()=>{[...box.children].forEach(x=>x.classList.remove("sel"));bt.classList.add("sel");cb(i)}},t);box.append(bt)});return box}
const R={
 mc(e,b){ttl(b,"Как переводится это слово?");b.append(wd(L().W[e.w]),opts(e.o.map(i=>RU[i]),i=>setReady(e.o[i])));say(L().W[e.w])},
 mc2(e,b){ttl(b,"Выберите слово: «"+RU[e.w]+"»");b.append(opts(e.o.map(i=>L().W[i]),i=>{setReady(e.o[i]);say(L().W[e.o[i]])}))},
 image(e,b){ttl(b,"Выберите картинку: «"+L().W[e.w]+"»");b.append(opts(e.o.map(i=>EM[i]),i=>setReady(e.o[i]),"img"));say(L().W[e.w])},
 listen(e,b){ttl(b,"Выберите услышанное слово");b.append(h("button",{class:"spk",style:"width:90px;height:90px;font-size:42px;margin-bottom:20px",onclick:()=>say(L().W[e.w])},"🔊"),opts(e.o.map(i=>L().W[i]),i=>setReady(e.o[i])));setTimeout(()=>say(L().W[e.w]),300)},
 match(e,b){ttl(b,"Найдите пары");let a=null,m=0;const mkb=(i,s)=>{const bt=h("button",{class:"op"},s?RU[i]:L().W[i]);bt.onclick=()=>{if(!a||a.s===s){a&&a.bt.classList.remove("sel");a={i,s,bt};bt.classList.add("sel");if(!s)say(L().W[i]);return}
  if(a.i===i){a.bt.classList.remove("sel");a.bt.classList.add("done");bt.classList.add("done");a=null;if(++m===4){LS.val=true;check()}}else{bt.classList.add("shake");a.bt.classList.remove("sel");setTimeout(()=>bt.classList.remove("shake"),400);a=null;e.err=true}};return bt};
  b.append(h("div",{class:"mt"},h("div",{class:"col"},sh(e.p).map(i=>mkb(i,0))),h("div",{class:"col"},sh(e.p).map(i=>mkb(i,1)))))},
 fill(e,b){const ws=L().T[e.si].split(" ");ttl(b,"Впишите пропущенное слово");b.append(h("div",{class:"big",style:"flex-wrap:wrap"},ws.slice(0,-1).join(" ")+" ","_____"),h("p",{class:"mu"},RS[e.si]));const i=h("input",{class:"inp",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:"Введите слово",oninput:()=>setReady(i.value.trim()),onkeydown:ev=>{if(ev.key==="Enter"&&!LS.chk&&!$("#ck").disabled)check()}});b.append(i);setTimeout(()=>i.focus(),50)},
 type(e,b){ttl(b,"Напишите на языке «"+L().n+"»");b.append(h("div",{class:"big"},"«"+RU[e.w]+"»"));const i=h("input",{class:"inp",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:"Введите перевод",oninput:()=>setReady(i.value.trim()),onkeydown:ev=>{if(ev.key==="Enter"&&!LS.chk&&!$("#ck").disabled)check()}});b.append(i);setTimeout(()=>i.focus(),50)},
 arrange(e,b){ttl(b,"Переведите предложение");b.append(h("div",{class:"big",style:"font-size:24px"},"«"+RS[e.si]+"»"));const ws=L().T[e.si].split(" "),ans=h("div",{class:"ans"}),bank=h("div",{class:"bank"}),sel=[];
  const upd=()=>setReady(sel.map(x=>x.w));sh(ws.map((w,i)=>({w,i}))).forEach(x=>{const bt=h("button",{class:"op tl"},x.w);bt.onclick=()=>{if(bt.parentNode===bank){ans.append(bt);sel.push(x);say(x.w)}else{bank.append(bt);sel.splice(sel.indexOf(x),1)}upd()};bank.append(bt)});b.append(ans,bank)},
 speak(e,b){ttl(b,"Произнесите вслух");b.append(wd(L().W[e.w]));const SR=window.SpeechRecognition||window.webkitSpeechRecognition,msg=h("p",{class:"mu",style:"text-align:center"},SR?"Нажмите на микрофон и скажите слово":"Распознавание речи недоступно в этом браузере");
  const mic=h("button",{class:"mic","aria-label":"Говорить"},"🎤");mic.onclick=()=>{if(!SR)return skipFree();try{const r=new SR();r.lang=L().c;r.onresult=ev=>{const t=nz(ev.results[0][0].transcript);mic.classList.remove("on");if(t.includes(nz(L().W[e.w]))){LS.val=true;check()}else msg.textContent="Не расслышал: «"+t+"». Попробуйте ещё"};r.onerror=()=>{mic.classList.remove("on");msg.textContent="Не удалось записать звук. Можно пропустить."};r.onend=()=>mic.classList.remove("on");mic.classList.add("on");r.start()}catch(x){skipFree()}};b.append(mic,msg)}};
function check(skip){if(!LS||LS.chk)return;const e=LS.q[0];const ok=!skip&&e.test(LS.val);LS.chk=true;LS.last=ok;LS.tot=(LS.tot||0)+1;S.stat.tot++;
 if(ok){LS.ok++;S.stat.ok++;S.dq.ok++}else{LS.mis++;S.hearts=Math.max(0,S.hearts-1);if(!S.hAt)S.hAt=Date.now()}
 beep(ok);$("#lb").classList.add("lock");$("#hr").textContent="❤️ "+S.hearts;const f=$("#lf");f.className="lf "+(ok?"ok":"bad");
 f.replaceChildren(h("div",{},h("div",{class:"fb"},h("span",{class:"fx"},ok?"🦊":"😿"),h("div",{},ok?["Отлично!","Верно!","Так держать!"][Math.floor(Math.random()*3)]:"Правильный ответ:",!ok&&h("small",{},e.ans))),h("button",{class:"bt "+(ok?"":"rd"),onclick:next},"Далее")))}
function skipFree(){LS.q.shift();LS.done++;LS.q.length?renderEx():finish()}
function next(){const ok=LS.last;if(ok){LS.q.shift();LS.done++}else LS.q.push(LS.q.shift());save();if(!ok&&S.hearts<=0)return outHearts();LS.q.length?renderEx():finish()}
function outHearts(pre){modal("Жизни закончились 💔",h("p",{},"Восстановите жизни за 50 💎 или подождите: одна жизнь возвращается каждые 10 минут."),[["Выйти",()=>{$("#ls")&&$("#ls").remove();LS=null;render()},"sec"],S.gems>=50?["Восстановить (50 💎)",()=>{S.gems-=50;S.hearts=5;S.hAt=0;if(pre){render()}else{$("#hr").textContent="❤️ 5";LS.q.length?renderEx():finish()}},"rd"]:["Позже"]])}
function finish(){const tot=LS.ok+LS.mis,acc=tot?Math.round(100*LS.ok/tot):100,perf=LS.mis===0,xp=LS.pr?5:(LS.leg?20:10)+(perf?5:0),gm=LS.pr?0:LS.leg?10:5,stars=perf?3:LS.mis<=2?2:1,t=Math.max(1,Math.round((Date.now()-LS.t0)/1000));
 S.xp+=xp;S.dq.xp+=xp;S.wk.xp+=xp;S.gems+=gm;S.dq.les++;S.stat.les++;if(perf)S.stat.perf++;
 const td=today();if(S.last!==td){if(!S.last)S.streak=1;else{const d=dd(S.last,td);if(d===1)S.streak++;else if(d===2&&S.freeze>0){S.freeze--;S.streak++}else S.streak=1}S.last=td}
 if(!LS.pr){const P=PR();if(LS.g===P.done)P.done++;P.st[LS.g]=Math.max(P.st[LS.g]||0,stars)}else if(!LS.pr===false&&PR().st[LS.g]!==undefined)PR().st[LS.g]=Math.max(PR().st[LS.g],stars);
 chk();save();beep(true);const l=LS;LS=null;$("#ls")&&$("#ls").remove();
 const c=(col,lbl,v)=>h("div",{style:"--c:"+col},h("small",{},lbl),h("span",{},v)),o=h("div",{class:"rs"},h("div",{class:"fox"},"🦊"),h("h1",{style:"margin:0"},l.leg?"Блок пройден!":"Урок пройден!"),h("div",{style:"font-size:30px;color:var(--go)"},"★".repeat(stars)+"☆".repeat(3-stars)),
  h("div",{class:"stt"},c("#ffc800","ВСЕГО XP","+"+xp),c("#58cc02","ТОЧНОСТЬ",acc+"%"),c("#1cb0f6","ВРЕМЯ",t+" с")),gm?h("div",{},"💎 +"+gm+" кристаллов"):null,h("div",{},"🔥 Серия: "+S.streak+" дн."),h("button",{class:"bt",onclick:()=>{o.remove();render()}},"Продолжить"));document.body.append(o);
 for(let i=0;i<26;i++){const x=h("span",{class:"cf",style:`left:${Math.random()*100}vw;animation-delay:${Math.random()*.8}s`},["🎉","⭐","✨","💚"][i%4]);document.body.append(x);setTimeout(()=>x.remove(),3600)}}
setInterval(()=>{if(appReady&&!LS){tick();const hv=$("#hd");if(hv&&hv.firstChild)render()}},60000);
window.LingoAuth.init({
 onSession:activateAccount,
 onGuest:activateGuest,
 onSignedOut:()=>{
  clearTimeout(cloudSaveTimer);cloudSaveTimer=null;S=def();storageKey="lingo-v1";activeAccount=null;loadingUserId=null;appReady=false;demoNotice="";
  $("#hd").replaceChildren();$("#nv").replaceChildren();$("#mn").replaceChildren();$("#as").replaceChildren()
 }
}).catch(error=>{console.error("LINGO initialization error:",error);toast("Не удалось запустить приложение: "+error.message)});