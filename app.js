const K='quantpath-v1';
let S=JSON.parse(localStorage.getItem(K)||'null')||{done:{},tasks:{},notes:{},quiz:{},days:[],best:0};
const save=()=>localStorage.setItem(K,JSON.stringify(S));
const $=s=>document.querySelector(s);
const iso=d=>d.toISOString().slice(0,10);
const touch=()=>{const t=iso(new Date());if(!S.days.includes(t))S.days.push(t)};
let view='today',cur=null,dr=null;
const nextDay=()=>{const i=DAYS.findIndex((_,i)=>!S.done[i]);return i<0?DAYS.length-1:i};
const doneN=()=>Object.keys(S.done).length;
function streak(){const set=new Set(S.days);let d=new Date(),n=0;if(!set.has(iso(d)))d.setDate(d.getDate()-1);while(set.has(iso(d))){n++;d.setDate(d.getDate()-1)}return n}
function go(v,i){view=v;if(i!==undefined)cur=i;render();scrollTo(0,0)}
function render(){
 $('#nav').innerHTML=[['today','Today'],['plan','Plan'],['lib','Library'],['courses','Learn to code'],['drill','Drill'],['stats','Progress']].map(([k,l])=>`<button class="${view==k?'on':''}" onclick="go('${k}')">${l}</button>`).join('');
 $('#app').innerHTML=({today:vToday,plan:vPlan,lib:vLib,courses:vCourses,drill:vDrill,stats:vStats})[view]();
 if(view=='drill'&&dr&&!dr.over&&$('#ans'))$('#ans').focus();
}
function vToday(){
 const i=cur??nextDay(),d=DAYS[i],q=d.quiz,a=S.quiz[i];
 const tasks=d.tasks.map((t,j)=>`<label class="t"><input type="checkbox" ${S.tasks[i+'-'+j]?'checked':''} onchange="tk(${i},${j},this.checked)">${t}</label>`).join('');
 const allT=d.tasks.every((_,j)=>S.tasks[i+'-'+j]);
 const opts=q.o.map((o,k)=>`<button class="opt ${a!=null?(k==q.a?'ok':k==a?'no':''):''}" ${a!=null?'disabled':''} onclick="ans(${i},${k})">${o}</button>`).join('');
 return `<div class="card stats"><div><span class="big num">${streak()}</span><small>day streak</small></div><div><span class="big num">${doneN()}/${DAYS.length}</span><small>days complete</small></div></div>
 <div class="card"><div class="track">Day ${i+1} · ${d.track}</div><h2>${d.t}</h2><p>${d.learn}</p></div>
 ${LESSONS[i]?'<div class="card lesson"><h3>Full lesson</h3>'+LESSONS[i]+'</div>':'<div class="card"><p class="exp">The full in-app lesson for this day is still being written. Use the study notes and links below for now.</p></div>'}
 <div class="card"><h3>Tasks</h3>${tasks}</div>
 ${DAYLIB[i]?libCard(DAYLIB[i]):''}
 <div class="card"><h3>Study more</h3><p><b>What to learn from these links:</b> ${d.focus}</p><ul class="l">${d.links.map(l=>`<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a></li>`).join('')}</ul></div>
 <div class="card"><h3>Check yourself</h3><p>${q.q}</p>${opts}${a!=null?`<p class="exp">${a==q.a?'Correct. ':'Not quite. '}${q.e}</p>`:''}</div>
 <div class="card"><h3>My notes</h3><textarea placeholder="What did you learn? What confused you?" oninput="nt(${i},this.value)">${S.notes[i]||''}</textarea></div>
 ${S.done[i]?`<p class="num" style="color:var(--gain)">Day complete.</p><button class="b" onclick="go('today',${Math.min(i+1,DAYS.length-1)})">Next day</button>`:`<button class="b" ${allT&&a!=null?'':'disabled'} onclick="fin(${i})">Mark day complete</button>${allT&&a!=null?'':'<p class="exp">Tick every task and answer the quiz to finish the day.</p>'}`}`;
}
function tk(i,j,v){S.tasks[i+'-'+j]=v;touch();save();render()}
function ans(i,k){S.quiz[i]=k;touch();save();render()}
function nt(i,v){S.notes[i]=v;save()}
function fin(i){S.done[i]=iso(new Date());touch();save();render()}
function vPlan(){return `<div class="card">${DAYS.map((d,i)=>`<div class="row" onclick="go('today',${i})"><span>Day ${i+1}: ${d.t}<br><span class="track">${d.track}</span></span><span class="d">${S.done[i]?'Done':''}</span></div>`).join('')}</div>`}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function newQ(){const t=rnd(0,3);if(t==0){const a=rnd(12,99),b=rnd(3,9);return{q:`${a} × ${b}`,a:a*b}}
 if(t==1){const a=rnd(100,999),b=rnd(100,999);return{q:`${a} + ${b}`,a:a+b}}
 if(t==2){const a=rnd(200,999),b=rnd(20,199);return{q:`${a} − ${b}`,a:a-b}}
 const p=[10,15,20,25,50][rnd(0,4)],y=rnd(2,40)*20;return{q:`${p}% of ${y}`,a:p*y/100}}
function vDrill(){
 if(!dr)return `<div class="card"><h2>60-second mental math</h2><p>Quant interviews test speed and accuracy. Type each answer and press Enter. No calculator.</p><p class="num">Best score: ${S.best}</p><button class="b" onclick="startDrill()">Start</button></div>`;
 if(dr.over)return `<div class="card"><h2>Time's up</h2><p class="big num">${dr.s}</p><p>correct answers. Best: <span class="num">${S.best}</span></p><button class="b" onclick="dr=null;render()">Back</button></div>`;
 return `<div class="card"><div class="num">Score ${dr.s} · <span id="tm">${dr.t}</span>s</div><h2 class="num" style="font-size:2rem">${dr.q.q}</h2><input id="ans" type="number" inputmode="decimal" autocomplete="off" onkeydown="if(event.key=='Enter')sub(this)"></div>`}
function startDrill(){dr={t:60,s:0,q:newQ()};dr.iv=setInterval(()=>{dr.t--;const e=$('#tm');if(e)e.textContent=dr.t;if(dr.t<=0){clearInterval(dr.iv);dr.over=true;S.best=Math.max(S.best,dr.s);touch();save();render()}},1000);render()}
function sub(el){if(+el.value==dr.q.a)dr.s++;dr.q=newQ();render()}
function vStats(){const p=Math.round(doneN()/DAYS.length*100);return `<div class="card"><h2>Progress</h2><div class="bar"><i style="width:${p}%"></i></div><p class="num">${doneN()} of ${DAYS.length} days · ${p}%</p><p class="num">Streak ${streak()} · Best drill ${S.best}</p></div>
 <div class="card"><h3>Your data</h3><p class="exp">Everything is saved in this browser only. Export a backup now and then.</p><button class="b g" onclick="exp()">Export backup</button> <button class="b g" onclick="if(confirm('Erase all progress?')){localStorage.removeItem(K);location.reload()}">Reset all</button></div>`}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='quantpath-backup.json';a.click()}
render();
