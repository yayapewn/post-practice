Q.push(...businessCases())
papers[1102]=["https://resources.3people.com.tw/RES/Files/938c7e06-6366-4adb-bbc7-56894376d707.pdf", "b0e65dc131d7a0ba9a5052cbd25529202041dc0b97cdcc16c58901443b7783e8", {"1": ["4"], "2": ["4"], "3": ["3"], "4": ["4"], "5": ["3"], "6": ["2"], "7": ["1"], "8": ["4"], "9": ["4"], "10": ["4"], "11": ["2"], "12": ["4"], "13": ["3"], "14": ["3"], "15": ["2"], "16": ["3"], "17": ["3"], "18": ["1"], "19": ["3"], "20": ["3"], "21": ["4"], "22": ["1"], "23": ["3"], "24": ["1"], "25": ["1"], "26": ["2"], "27": ["1"], "28": ["4"], "29": ["4"], "30": ["2"], "31": ["4"], "32": ["1"], "33": ["4"], "34": ["4"], "35": ["4"], "36": ["3"], "37": ["1"], "38": ["2"], "39": ["2"], "40": ["4"], "41": ["2"], "42": ["3"], "43": ["2"], "44": ["3"], "45": ["2"], "46": ["4"], "47": ["2"], "48": ["3"], "49": ["2"], "50": ["1"], "51": ["3"], "52": ["1"], "53": ["3"], "54": ["1"], "55": ["2"], "56": ["1"], "57": ["3"], "58": ["2"], "59": ["2"], "60": ["2"]}];Object.assign(refs,{"1102-1": "0:1", "1102-2": "0:4", "1102-3": "0:4", "1102-4": "0:14", "1102-5": "0:5-1", "1102-6": "0:4", "1102-7": "0:14", "1102-8": "1:2", "1102-9": "1:3", "1102-10": "1:18", "1102-11": "1:1", "1102-12": "1:29", "1102-13": "1:5", "1102-14": "1:11", "1102-15": "2:40", "1102-16": "2:1", "1102-17": "2:8", "1102-18": "2:13", "1102-19": "2:22", "1102-20": "2:4", "1102-41": "0:17", "1102-42": "0:16", "1102-43": "0:7", "1102-44": "1:19", "1102-45": "1:21", "1102-46": "1:26", "1102-47": "2:24", "1102-48": "2:27", "1102-49": "2:29", "1102-50": "2:42"})

const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),key='postal.quiz27.v1',subs=[...new Set(Q.map(q=>q[0]))],abc='ABCD',quizIds=Q.map((_,i)=>i)
let D={log:{},stars:[],days:{},essay:{},runs:[],goal:30},storeOk=true
try{Object.assign(D,JSON.parse(localStorage.getItem(key)))}catch{storeOk=false}
function save(){try{localStorage.setItem(key,JSON.stringify(D))}catch{if(storeOk)alert('此瀏覽器無法儲存進度，請先匯出備份。');storeOk=false}}
const day=()=>new Date(Date.now()+28800000).toISOString().slice(0,10),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const paths={mail:'M2 5h20v14H2z M2 5l10 8L22 5',home:'M3 10l9-8 9 8v11h-6v-7H9v7H3z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',time:'M9 2h6m-3 0v3m7 2 2-2M12 10v4l3 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',chart:'M4 20v-7m8 7V4m8 16V9',arrow:'M9 6l6 6-6 6',redo:'M3 4v6h6 M3 10a9 9 0 1 1 1 7',paper:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',bolt:'M14 2L4 14h7l-1 8 10-13h-7z'}
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const art=`<svg class="art" viewBox="0 0 235 242" aria-hidden="true"><circle cx="163" cy="116" r="90" fill="#16735b"/><circle cx="177" cy="77" r="40" fill="#ffdc79"/><path fill="#449977" d="M0 242Q77 114 149 166T250 138V242"/><path fill="#8bbf83" d="M74 242Q185 138 249 170V242"/><path d="M17 227Q210 206 191 164C178 137 138 179 182 189Q229 199 236 179" stroke="#fff5ce" stroke-width="2" stroke-dasharray="5 5" fill="none"/><g fill="#f9f8df"><path d="M23 58q0-9 11-10 6-19 22-6 12-1 15 16zM175 115q1-10 10-10 11-20 24-4 13 0 16 14z"/></g><g transform="rotate(-15 108 121)"><path d="M11 98h52M2 110h60M21 122h40" stroke="#ffdc79" stroke-width="4" stroke-linecap="round"/><rect x="48" y="79" width="123" height="85" rx="8" fill="#063e35"/><rect x="48" y="73" width="123" height="85" rx="7" fill="#fce5b7"/><path d="M49 153l59-46 61 46q-1 5-6 5H55q-5 0-6-5" fill="#fff5d9"/><path d="M49 78l56 47q5 4 10 0l55-47" fill="#fffdf0" stroke="#d6a965" stroke-width="2"/><circle cx="110" cy="122" r="13" fill="#e96745"/><path d="M104 122l4 4 8-9" fill="none" stroke="#fff" stroke-width="3"/></g><path d="M93 20v19m-9-10h18m102 111h14m-7-7v14" stroke="#ffe395" stroke-width="3" stroke-linecap="round"/></svg>`
const btn=(s,f,c='primary')=>`<button class="${c}" onclick="${f}">${s}</button>`,item=(n,t,u,f,i=0)=>btn(`<span class="tile c${i%4}">${icon(n)}</span><span>${t}<small>${u}</small></span>${icon('arrow')}`,f,'item'),meter=(n,m)=>`<div class="meter"><div style="width:${Math.min(100,n*100/(m||1))}%"></div></div>`,stats=a=>'<div class="stats">'+a.map(([n,t])=>`<div><b>${n}</b><small>${t}</small></div>`).join('')+'</div>'
const practice=quizIds.filter(i=>Q[i][6]<3||Q[i][6]==4)
let page=0,T,mode=0
const tabs=['首頁','題庫','歷屆','複習','紀錄'],paperNames=['國文與英文','企管與洗錢防制','郵政三法與金融科技']
function show(h,p=-1,top=true){
 clearInterval(T);page=p;main.innerHTML=h
 $('header').innerHTML=btn(icon('mail')+' 郵局練習所','go(0)','brand')+'<span class="tag">2027 內勤</span>'
 nav.hidden=p<0;nav.style.display=p<0?'none':'flex';nav.innerHTML=tabs.map((t,i)=>btn(icon(['home','book','paper','redo','chart'][i])+t,'go('+i+')',i==p?'on':'')).join('')
 if(top)scrollTo(0,0)
}
function go(i){[home,bank,historyPage,review,record][i]()}
const ids=s=>practice.filter(i=>Q[i][0]==s),log=i=>D.log[i]||{},wrong=()=>Object.keys(D.log).filter(i=>log(i).wrong).map(Number),due=()=>quizIds.filter(i=>log(i).due<=Date.now()),rate=l=>{let n=l.reduce((a,i)=>a+(log(i).n||0),0);return n?Math.round(l.reduce((a,i)=>a+(log(i).ok||0),0)*100/n)+'%':'—'}
function home(){
 if(D.r?.end&&D.r.end<=Date.now())return finish(false)
 let n=D.days[day()]||0,r=D.r
 show(`<section class="hero">${art}<small>今日練習目標</small><div><b>${n}</b> / ${D.goal} 題</div>${meter(n,D.goal)}${btn((r?'繼續作答':n>=D.goal?'再練一組':'開始練習')+'　→',r?'play()':'daily()','yellow')}</section>${r?item('time',esc(r.title),'第 '+(r.i+1)+' / '+r.l.length+' 題 · 已保存','play()'):''}${stats([[Object.keys(D.log).length,'已練題數'],[rate(quizIds),'練習正確率'],[wrong().length,'待訂正']])}
<h2>快速練習</h2><div class="grid">${[['book','分科刷題','依考科選題','go(1)'],['time','模擬考試','限時交卷','exam()'],['paper','歷屆試題','文字選擇題','go(2)'],['redo','錯題複習',wrong().length+' 題待加強','go(3)']].map(([n,t,u,f],i)=>btn(`<div class="row"><span class="tile c${i}">${icon(n)}</span>${icon('arrow')}</div><strong>${t}</strong><small>${u}</small>`,f,'card')).join('')}</div>
${crossLink()}${item('book','法條速查','查條號、修法沿革與條文填空','lawPage()')}<h2>考前加強</h2>${item('bolt','間隔複習',due().length+' 題到期，優先練習錯題','go(3)',1)}${item('pen','短文寫作','限時練筆、架構與自評','essay(0)',2)}<p class="muted">專業職（二）內勤・櫃台業務｜非官方練習平台<br>進度只存在此瀏覽器，可在「紀錄」備份。</p>`,0)
}
function bank(){
 show(`<h1>分科刷題</h1><p class="muted">自編與改編 ${practice.length} 題，含 100 題計算變式。真題與條文填空另計。</p>${crossLink()}${item("book","法條速查與填空","九部法規 · 依條號查詢","lawPage()")}<div class="wrap">${['混合','情境及單題','觀念'].map((x,i)=>btn(x,'mode='+i+';bank()','pill '+(mode==i?'active':''))).join('')}</div>${item('chart','企管計算特訓','10 種公式 · 每次各練一題',"start(quizIds.filter(i=>Q[i][8]==='calc'),10)",2)}<h2>選擇科目</h2><div class="cols">${subs.map((s,i)=>item(['chart','paper','mail','book','paper','bolt','pen','book'][i],s,scope(i).length+' 題　正確率 '+rate(scope(i)),'subject('+i+')',i)).join('')}</div>${item('pen','短文寫作','練習組織與表達','essay(0)')}<h2>考點速查</h2><input placeholder="搜尋題目或關鍵字" oninput="findQ(this.value)" aria-label="搜尋考點"><div id="hits"></div>`,1)
}
function findQ(t){$('#hits').innerHTML=t.trim()?quizIds.filter(i=>Q[i].slice(0,3).join().toLowerCase().includes(t.trim().toLowerCase())).map(i=>item('book',esc(Q[i][1]),Q[i][0],'start(['+i+'],1,0)')).join('')||'找不到符合的題目。':''}
const scope=i=>ids(subs[i]).filter(j=>!mode||(mode==1?Q[j][6]!=1:Q[j][6]==1))
function subject(i){let l=scope(i);show(btn('‹ 題庫','bank()','minor')+'<h1>'+subs[i]+'</h1>'+[...new Set([5,10,20,l.length].filter(n=>n<=l.length))].map(n=>item('bolt',n+' 題練習',n==l.length?'全科練習':'未練過的優先','start(scope('+i+'),'+n+',0)')).join('')+'<h2>重點整理</h2>'+ids(subs[i]).filter(j=>Q[j][6]==0).map(j=>'<p class="card">'+Q[j][4]+'</p>').join(''),1)}
function shuffle(l){l=[...l];for(let j=l.length-1;j;j--){let k=Math.floor(Math.random()*(j+1));[l[j],l[k]]=[l[k],l[j]]}return l}
function pick(l,n){let a=shuffle(l).sort((i,j)=>priority(i)-priority(j)),seen=new Set(),b=[],c=[];for(let i of a){let g=Q[i][5];(seen.has(g)?c:b).push(i);seen.add(g)}return b.concat(c).slice(0,n)}
function priority(i){let v=log(i);return v.due<=Date.now()?v.wrong?0:1:v.n?3:2}
function daily(){let n=D.goal-(D.days[day()]||0);start(practice,n>0?n:D.goal,0,'每日練習')}
function start(l,n,min=0,title='隨機練習',ordered=false){
 if(!l.length)return
 if(D.r&&!confirm('另開練習會結束未完成的一輪。已計分的紀錄會保留，是否繼續？'))return
 D.r={l:ordered?l:pick(l,n),title,i:0,a:{},end:min?Date.now()+min*60000:0};save();play()
}
function mark(i,ok){let v=log(i);v.n=(v.n||0)+1;v.ok=(v.ok||0)+Number(ok);v.wrong=!ok;v.step=ok?Math.min(5,(v.step||0)+1):0;v.due=Date.now()+[0,1,3,7,14,30][v.step]*86400000;D.log[i]=v;D.days[day()]=(D.days[day()]||0)+1}
function exam(){
 show('<h1>限時模擬考</h1><p>自編選擇題，交卷後看解析。倒數包含離開頁面的時間，時間到自動交卷。每題等分，成績以答對率計。</p>'+[['綜合小考',20,20],['國文與英文',35,40],['企管與洗錢防制',50,60],['郵政三法與金融科技',60,60]].map(([s,n,m],i)=>item('time',s,n+' 題 · '+m+' 分鐘','mock('+i+')',i)).join('')+'<p class="muted">練習時間與配題為本站設定。短文另練，成績不等於正式加權分數。</p>',1)
}
function mock(i){let a=(j,n)=>pick(ids(subs[j]),n),l=[()=>pick(practice,20),()=>[...a(6,10),...a(7,25)],()=>[...a(0,30),...a(1,20)],()=>[...a(2,15),...a(3,10),...a(4,15),...a(5,20)]][i]();start(l,l.length,[20,40,60,60][i],paperNames[i-1]||'綜合小考',true)}


function clock(end,done){
 function tick(){let n=Math.max(0,Math.ceil((end-Date.now())/1000));$('#time').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(T);done()}}
 T=setInterval(tick,500);tick()
}
function play(){
 let r=D.r;if(!r)return home()
 let {i,l,a,end}=r,j=l[i],[s,t,opts,ans,e]=Q[j],v=a[i],done=v&&!end
 show(`<div class="row">${btn('‹ 暫離','home()','minor')}<b id="time">${esc(r.title)}</b>${btn(D.stars.includes(j)?'★ 已收藏':'☆ 收藏','star('+j+')','minor')}</div><div class="bar"><span class="tag">${source(Q[j])}</span><b>${i+1} / ${l.length}</b></div>${meter(i+1,l.length)}<p class="stem">${esc(t)}</p>${opts.map((o,k)=>`<button class="choice ${done?ans==k+1?'good':v==k+1?'bad':'':v==k+1?'pick':''}" onclick="answer(${k+1})" ${done?'disabled':''}><b>${abc[k]}</b>${esc(o)}</button>`).join('')}
 ${done?teach(j,v):''}
 <div class="bar">${i?btn('上一題','jump('+(i-1)+')','outline'):''}${i<l.length-1?(end||done?btn('下一題 →','jump('+(i+1)+')'):''):end?btn('交卷','finish(true)'):done?btn('看結果','finish(false)'):''}</div>
 ${end?'<p>已作答 '+Object.keys(a).length+' 題 · 點題號可修改</p><div class="wrap">'+l.map((_,k)=>btn(k+1,'jump('+k+')','num '+(a[k]?'good ':'')+(i==k?' now':''))).join('')+'</div>'+btn('提前交卷','finish(true)','minor'):''}`)
 if(end)clock(end,()=>finish(false))
}
function star(j){D.stars=D.stars.includes(j)?D.stars.filter(i=>i!=j):[...D.stars,j];save();play()}
function jump(i){D.r.i=i;save();play()}
function answer(v){
 let r=D.r;if(!r||r.end&&Date.now()>=r.end)return finish(false)
 if(!r.end&&r.a[r.i])return
 r.a[r.i]=v;let j=r.l[r.i];if(!r.end)mark(j,Q[j][3]==v);save();play();$('#why')?.scrollIntoView({block:'nearest'})
}
function finish(ask){
 let r=D.r;if(!r)return
 if(ask&&!confirm('還有 '+(r.l.length-Object.keys(r.a).length)+' 題未答，確定交卷？'))return
 let bad=r.l.filter((j,i)=>Q[j][3]!=r.a[i]);if(r.end)r.l.forEach((j,i)=>mark(j,Q[j][3]==r.a[i]))
 D.r=null;D.runs.unshift({...r,day:day(),good:r.l.length-bad.length});D.runs=D.runs.slice(0,30);save();result(0)
}
function result(k){
 let r=D.runs[k],l=r.l,bad=l.filter((j,i)=>Q[j][3]!=r.a[i])
 show('<h1>'+esc(r.title)+' · 結果</h1>'+stats([[l.length,'總題數'],[r.good,'答對'],[Math.round(r.good*100/l.length)+'%','正確率']])+(bad.length?btn('重練錯題 '+bad.length+' 題','retry('+k+')'):'<p class="good card">本輪全對！</p>')+'<h2>逐題回顧</h2>'+l.map((j,i)=>{let [s,t,o,a,e]=Q[j],v=r.a[i];return `<details class="card" ${v!=a?'open':''}><summary>${i+1}. ${v==a?'✓':'✗'}　${s}　${esc(t)}</summary><p>你的答案　${v?abc[v-1]+' '+esc(o[v-1]):'未作答'}</p>${teach(j,v).replace('id="why"','')}</details>`}).join(''),4)
}
function retry(k){let r=D.runs[k];start(r.l.filter((j,i)=>Q[j][3]!=r.a[i]),999,0,'訂正練習')}
function review(){
 show('<h1>我的複習</h1>'+[['錯題重練',wrong(),'redo','wrong()'],['到期複習',due(),'time','due()'],['我的收藏',D.stars,'star','D.stars']].map(([s,l,n,f],i)=>item(n,s,l.length+' 題'+(l.length?' · 每輪最多 20 題':' · 目前沒有題目'),l.length?'start('+f+',20,0,\''+s+'\')':"alert('目前沒有題目')",i)).join('')+'<p class="muted">答錯立即排入複習，連續答對後依序間隔 1、3、7、14、30 天。歷屆原卷另在「歷屆」訂正。</p><h2>待訂正題目</h2>'+wrong().map(i=>item('pen',esc(Q[i][1]),Q[i][0],'start(['+i+'],1)')).join(''),3)
}
function record(){
 show('<h1>練習紀錄</h1>'+stats([[Object.keys(D.days).length,'練習天數'],[Object.values(D.days).reduce((a,b)=>a+b,0),'累計作答'],[rate(quizIds),'正確率']])+'<h2>各科表現</h2><div class="card">'+subs.map(s=>{let l=ids(s),n=l.filter(i=>log(i).n).length;return `<div class="bar"><b>${s}</b><small>已練 ${n}/${l.length}　${rate(l)}</small></div>${meter(n,l.length)}`}).join('')+'</div><h2>最近 30 輪</h2>'+D.runs.map((r,i)=>item('chart',esc(r.title),esc(r.day)+' · 答對 '+r.good+'/'+r.l.length,'result('+i+')')).join('')+'<h2>每日目標</h2><div class="wrap">'+[5,10,20,30,50].map(n=>btn(n+' 題','D.goal='+n+';save();record()','pill '+(D.goal==n?'active':''))).join('')+'</div><h2>進度備份</h2><p class="muted">使用同一瀏覽器會共用紀錄。清除資料前請備份。備份含作文和作答紀錄，不含試卷 PDF。</p>'+btn('匯出備份','backup()','outline')+'<p>還原本站備份</p><input type="file" accept=".json" onchange="restore(this.files[0])"><div class="note">自編題依一般考點設計，非命中保證。正式考科、配分與修法請以當期簡章和現行法規為準。</div>'+links,4)
}
const links='<p><a href="https://www.post.gov.tw/" target="_blank" rel="noopener">中華郵政</a>　<a href="https://law.moj.gov.tw/" target="_blank" rel="noopener">全國法規資料庫</a></p>'
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({postal:1,D})],{type:'application/json'}));a.download='postal-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function restore(f){
 if(!f)return
 try{let x=JSON.parse(await f.text()),v=x.D
 const obj=z=>z&&Object.getPrototypeOf(z)===Object.prototype
 const num=z=>Number.isSafeInteger(z)&&z>=0
 const valid=i=>num(i)&&i<Q.length
 const map=(z,fn)=>obj(z)&&Object.entries(z).every(([k,x])=>/^\d+$/.test(k)&&fn(x,+k))
 const run=r=>obj(r)&&Array.isArray(r.l)&&r.l.length>0&&r.l.every(valid)&&num(r.i)&&r.i<r.l.length&&num(r.end)&&typeof r.title==='string'&&map(r.a,(a,j)=>num(a)&&a>=1&&a<=4&&j<r.l.length)
 if(x.postal!==1||!obj(v)||!Array.isArray(v.stars)||!v.stars.every(valid)||!Array.isArray(v.runs)||!v.runs.every(r=>run(r)&&num(r.good)&&typeof r.day==='string')||!map(v.log,(l,j)=>valid(j)&&obj(l)&&[l.n,l.ok,l.step,l.due].every(num))||!obj(v.days)||!Object.entries(v.days).every(([k,n])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&num(n))||!map(v.essay,t=>typeof t==='string')||![5,10,20,30,50].includes(v.goal)||(v.r!=null&&!run(v.r)))throw Error()
 for(let k of Object.keys(papers))if(v['p'+k]!==undefined&&!map(v['p'+k],(a,j)=>papers[k][2][j]&&num(a)&&a>=1&&a<=4))throw Error()
 if(!confirm('還原會取代目前的進度。請先確認已有備份，繼續？'))return
 let old=D;try{D=v;doc=null;pk=null;record();save()}catch{D=old;record();throw Error()}
 }catch{alert('無法讀取，請選擇本站匯出的備份。')}
}
const essays=['面對焦急的顧客，如何兼顧效率與同理心','一次從錯誤中學到的事','數位服務如何照顧不熟悉科技的長者','誠信在金融服務中的重要性','如果我是偏鄉郵局的櫃員','如何在忙碌中保持細心','從團隊合作談責任','遇到疑似詐騙的匯款人，我會如何溝通','便利與個人隱私之間的取捨','一封讓我難忘的信']
function essay(i){
 show('<h1>短文練習</h1><select aria-label="作文題目" onchange="essay(+this.value)">'+essays.map((s,j)=>`<option value="${j}" ${j==i?'selected':''}>${j+1}. ${s}</option>`).join('')+'</select><p class="stem">'+essays[i]+'</p><div class="bar"><span id="count"></span>'+btn('開始計時 20 分鐘',"this.disabled=true;clock(Date.now()+1200000,()=>alert('練習時間到，草稿已保留'))",'minor')+'<b id="time"></b></div><textarea placeholder="先寫出你的主張，再舉例說明。離開會保留草稿，計時會停止。"></textarea><details class="card"><summary>寫作架構與自評</summary><p>開頭用一個場景點出問題，中段說明具體行動、理由與結果，結尾回扣題目。\n\n檢查是否切題、有具體事例、段落清楚、沒有錯字。本站不對作文自動評分。</p></details><details class="card"><summary>第一題示範段落</summary><p>排隊的人愈來愈多，一位伯伯卻還在翻找單據。我先告訴他缺少哪一張，再請同事協助分流。對他而言，一句清楚的說明，比反覆催促更能節省時間。效率也可以來自讓人安心的溝通。</p></details>',1)
 let a=$('textarea');a.value=D.essay[i]||'';a.oninput=()=>{D.essay[i]=a.value;$('#count').textContent=a.value.replace(/\s/g,'').length+' 字';save()};a.oninput()
}


let year=114,pk,idx=1,P,deck
const yearName=y=>y>999?Math.floor(y/10)+' 年第二次':y+' 年',pname=k=>k%10==0?paperNames[0]:+String(k).slice(0,3)>=110?paperNames[k%10]:k%10==1?'企業管理大意':'郵政法規'
const cached=k=>'postal.text.v2.'+k
function readDeck(k){try{return JSON.parse(localStorage.getItem(cached(k)))}catch{return null}}
const crossLink=()=>item('paper','跨考試練企管','台電、國營聯招、鐵路佐級','crossPage()',1)
function historyPage(){
 let keys=[0,1,2].map(i=>year*10+i).filter(k=>papers[k]),rar=!!papers[keys[0]]?.[3]
 let html=keys.map(k=>{
 let [u,h,q]=papers[k],p=D['p'+k]||{},n=Object.keys(q).length,ready=readDeck(k)||pk==k&&deck
 return '<section class="card"><div class="row"><b>'+pname(k)+'</b><small>已答 '+Object.keys(p).length+'/'+n+'</small></div>'+(ready?btn('開始文字作答 →','openDeck('+k+')'):'<div class="bar">'+ext(u,rar?'下載年度壓縮檔':'下載原卷')+btn('匯入轉文字','document.getElementById(\'f'+k+'\').click()','pill active')+'</div>')+'<input hidden type="file" id="f'+k+'" onchange="loadPdf(this.files[0],'+k+')">'+(Object.keys(p).length?btn('查看訂正紀錄','paperReport('+k+')','minor'):'')+'</section>'
 }).join('')
 show('<h1>歷屆試題</h1>'+crossLink()+'<h2>中華郵政 · 文字作答</h2><select aria-label="考試年度" onchange="year=+this.value;historyPage()">'+[115,114,112,111,110,109,108,107,105,1042,104,102,101,1002,100,99,95].map(y=>'<option value="'+y+'" '+(year==y?'selected':'')+'>'+yearName(y)+(!papers[y*10]?' · 外部資料':'')+'</option>').join('')+'</select><p id="msg" role="status"></p>'+(keys.length?'<p>首次下載'+(rar?'年度 RAR，再匯入一次即可轉換三科。也可選單科 PDF。':'原始 PDF，再點「匯入轉文字」。')+'試題只在這台裝置處理及儲存，之後可直接點選答案。清除瀏覽器資料後需重新匯入。</p>'+html:ext(year==115?'https://www.public.com.tw/exampoint/2026-post':'https://www.tkbgo.com.tw/govArchaeology/toDownloadDetail?exam_type_id=3075&seqno=77&yy='+year,'外部試卷（尚未支援文字化）'))+'<div class="note">支援 39 份試卷、2,050 題選擇題。以當年答案計分，較早年份尚缺逐題詳解。部分字型、標點或底線可能有辨識誤差，請以來源為準。</div>'+links,2)
}
const digest=async d=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',d)),x=>x.toString(16).padStart(2,'0')).join('')
async function loadPdf(f,k){
 if(!f)return
 $('#f'+k).value=''
 let msg=$('#msg');msg.textContent='正在轉為文字題卡…';msg.scrollIntoView({block:'nearest'})
 try{
 let data=await f.arrayBuffer(),h=await digest(data),jobs=[]
 if(h===papers[k][3]){
 let {createExtractorFromData}=await import('https://cdn.jsdelivr.net/npm/node-unrar-js@2.0.2/+esm')
 let wasmBinary=await(await fetch('https://cdn.jsdelivr.net/npm/node-unrar-js@2.0.2/esm/js/unrar.wasm')).arrayBuffer()
 let ar=await createExtractorFromData({wasmBinary,data})
 for(let f of ar.extract().files){if(f.extraction){let buf=f.extraction.slice().buffer,v=await digest(buf),key=Object.keys(papers).find(x=>papers[x][1]==v&&papers[x][3]==h);if(key)jobs.push([+key,buf])}}
 }else if(h==papers[k][1])jobs.push([k,data])
 if(!jobs.some(([id])=>id==k))throw Error('檔案不符，請選取本站連結的原始 PDF 或年度 RAR。')
 let lib=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs')
 lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'
 let picked
 for(let [id,buf] of jobs){
 msg.textContent='轉換中 · '+pname(id)
 let pdf=await lib.getDocument({data:buf,isEvalSupported:false,cMapUrl:'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/cmaps/',cMapPacked:true}).promise
 let pages=[]
 for(let n=1;n<=pdf.numPages;n++)pages.push((await(await pdf.getPage(n)).getTextContent()).items.map(x=>x.str+(x.hasEOL&&/[A-Za-z.,!?]$/.test(x.str)?' ':'')).join(''))
 let rows=toCards(pages.join(' '),id)
 if(id==k)picked=rows
 try{localStorage.setItem(cached(id),JSON.stringify(rows))}catch{alert('瀏覽器儲存空間不足，本次仍可作答。')}
 await pdf.destroy()
 }
 if(page==2&&msg.isConnected)openDeck(k,picked)
 }catch(e){console.error(e);msg.textContent=e.message.startsWith('檔案')?e.message:'轉換未成功，請確認網路，或改選解壓後的原始 PDF。';alert(msg.textContent)}
}
function toCards(t,k){
 let a=t.split(/【[^】]{1,32}】\s*(\d+)[.．]/),n=Object.keys(papers[k][2]).length,rows=[],pass='',lang=k%10==0
 if(a.length!=2*n+1)throw Error('題數不符 '+k)
 if(lang&&n==35)pass=a[0].slice(a[0].indexOf('第一篇'))
 for(let j=1;j<=n;j++){
 let s=a[j*2].replace("被保險人依\uf082所為","被保險人依選項 B 所為").split(/[\x01-\x04\uf081-\uf084①-④ÅÇÉÑ]|\([1-4]\)/).map(x=>x.trim())
 if(+a[j*2-1]!=j||s.length!=5)throw Error('題號不符 '+j)
 let context=pass
 if(lang){
 let m=s[4].search(/第[二三四五]篇|三+、+克漏|四+、+閱讀|【請接續背面】|貳+、+英文|【英文】|二+、+文法/)
 if(m>=0){
 let tail=s[4].slice(m).replace('【請接續背面】','').trim()
 s[4]=s[4].slice(0,m).trim()
 if(j==n-10||j==n-5||/^第[二三四五]篇/.test(tail))pass=tail.replace(/^[三四]+、+[^A-Za-z]*?】+/,'')
 }
 if(j==n-25||j==n-10||j==n-5)context=context||''
 if(j==n-25)pass=''
 if(j===n-25)s[4]=s[4].split(/【英文|貳+、|【第 ?26/)[0].trim();if(!s[0])s[0]='依上文選出第 '+j+' 格最合適的用字。'
 if(k==1080&&j==31)s[0]+='（圖片改為文字描述）';if(k==1080&&j==31)s.splice(1,4,'側身站立的人物，下方印有 Miranda','空心圓形頭部輪廓加蝴蝶結，名字在圓內','實心黑色頭部剪影配圓點蝴蝶結，下方印有 Miranda','正面五官清楚，名字印在圖案上方')
 }else{
 s[4]=s[4].split(/【請接續背面】|第+二+部+分/)[0].trim()
 if(k==1111&&j==23)s[4]='採購'
 if(k==1111&&j==2)context='各方案（年固定成本／每單位變動成本）\nA　250,000 ／ 11\nB　100,000 ／ 30\nC　150,000 ／ 20\nD　200,000 ／ 35'
 if(k==1111&&j==5)context='競爭對手行動　強 ／ 普 ／ 弱\n甲　13 ／ 14 ／ 11\n乙　9 ／ 15 ／ 18\n丙　24 ／ 21 ／ 15\n丁　18 ／ 14 ／ 28'
 }
 if(s.some(v=>!v))throw Error('缺少文字 '+j)
 rows.push([context,...s])
 }
 return rows
}
function openDeck(k,rows){
 let r=rows||readDeck(k)||(pk==k&&deck);if(!r)return historyPage()
 deck=r;pk=k;P=D['p'+k]??={};paper(+Object.keys(papers[k][2]).find(j=>!P[j])||1)
}
function hint(k,i){
 let id=k+'-'+i
 return ({'1102-17':'第三人訂立契約須注意書面同意與約定保額。撤銷也要以書面通知保險人及要保人，電話通知不符法定形式。','1102-43':'先看第 7 條是否包含外文，再查第 41 條的罰鍰。應取得中華郵政公司同意，違反者的罰鍰範圍是新臺幣 2 萬至 10 萬元。','1102-13':'這題問的是存入款項的效力。第 5 條針對儲金、匯款行為有特別規定，不能把未成年人的其他契約規則直接套用。','1122-16':'以實收資本總額為基數，乘上 15%，勿使用保費收入。','1122-43':'郵政法第 38 條所列拘役或罰金屬刑罰。注意罰金和行政罰鍰不同。','1142-6':'此處核對郵政法第 4 條的定義，儲金和匯兌列入，勿自行加上壽險。','1141-50':'注意交易種類及索取資料的請求。第 5 條只供對照，跨境情形須一併查相關規定。','1011-1':specialControl,'1021-1':specialControl})[id]||lessons[k]?.[i-1]||'這題目前只有當年答案，詳細解析待補。'
}
const specialControl='題幹已經形成計畫，接著檢驗成果並修正，屬控制。例：目標 5 分鐘、實際 8 分鐘，超標 3 分鐘，調整排班再驗證。規劃是事前訂目標，組織是分配職責，領導則是激勵團隊。'
function paper(i){
 idx=+i;let q=papers[pk][2],n=Object.keys(q).length,[a]=q[i],v=P[i],[pass,t,...o]=deck[i-1],ref=refs[pk+'-'+i]
 let suggestions=(!ref&&v)?relatedLaw(pk,t):''
 let top=btn('‹ 歷屆','historyPage()','minor')+'<b>'+i+' / '+n+'</b>'+btn('成績','paperReport(pk)','minor')
 let body='<div class="row">'+top+'</div><p class="tag">'+yearName(Math.floor(pk/10))+' · '+pname(pk)+'</p>'+meter(i,n)+(pass?'<details class="law" open><summary>題組資料</summary><p>'+esc(pass)+'</p></details>':'')+'<p class="stem">'+esc(t)+'</p>'
 body+=o.map((x,z)=>'<button class="choice '+(v?a.includes(z+1)?'good':v==z+1?'bad':'':'')+'" onclick="choose('+(z+1)+')" '+(v?'disabled':'')+'><b>'+abc[z]+'</b>'+esc(x)+'</button>').join('')
 if(v)body+='<div id="why" class="card '+(a.includes(v)?'good':'bad')+'"><b>'+(a.includes(v)?'✓ 答對了':'你選 '+abc[v-1])+'　原卷答案 '+[...a].map(x=>abc[x-1]).join(' 或 ')+'</b><p>'+esc(hint(pk,i))+'</p>'+(ref?'<small>以下提供現行條文對照，當年題目可能適用舊法。</small>'+lawCard(ref,true)+(pk==1102&&i==43?lawCard('0:41'):''):suggestions?'<small>以下為題幹文字比對到的相近條文，供查閱，尚未核對適用性。</small>'+lawCard(suggestions):'')+btn('重作','again()','minor')+'</div>'
 show(body+'<div class="bar">'+(i>1?btn('上一題','paper(idx-1)','outline'):'')+(i<n?btn('下一題 →','paper(idx+1)'):btn('查看成績','paperReport(pk)'))+'</div><details class="law"><summary>跳至指定題號</summary><div class="wrap">'+numbers(pk)+'</div></details>'+ext(papers[pk][0],'試題來源'))
}
function choose(j){if(!P[idx]){P[idx]=j;save();paper(idx);$('#why')?.scrollIntoView({block:'nearest'})}}
function again(){if(confirm('清除此題的選擇，重新作答？')){delete P[idx];save();paper(idx)}}
function numbers(k){let p=D['p'+k]||{};return Object.entries(papers[k][2]).map(([j,[a]])=>btn(j,'openDeck('+k+');if(pk=='+k+')paper('+j+')','num '+(p[j]?a.includes(p[j])?'good':'bad':'')+(pk==k&&idx==j?' now':''))).join('')}
function paperReport(k){
 let p=D['p'+k]||{},q=papers[k][2],l=Object.keys(p),b=l.filter(j=>!q[j][0].includes(p[j]))
 show(btn('‹ 歷屆試題','historyPage()','minor')+'<h1>'+yearName(Math.floor(k/10))+' · '+pname(k)+'</h1>'+stats([[l.length,'已作答'],[l.length-b.length,'答對'],[b.length,'答錯']])+'<p>綠色為正確，紅色為錯誤。可按題號回看並重作。</p><div class="wrap">'+numbers(k)+'</div><h2>錯題訂正</h2>'+b.map(j=>'<p>第 '+j+' 題　作答 '+abc[p[j]-1]+'　正解 '+[...q[j][0]].map(x=>abc[x-1]).join(' 或 ')+'<br>解題重點　'+esc(hint(k,j))+'。</p>').join(''),2)
}
const names={'台':'台電 114','聯':'國營聯招 113'}
function source(q){
 if(q[8]==='calc')return '企業管理 · 計算變式'
 if(q[6]===5)return '鐵路佐級 '+q[8][0]+' 年 · 原題 '+q[8][1]
 if(q[6]===4)return names[q[8][0]]+' · 改編自第 '+q[8].slice(1)+' 題'
 return q[0]+' · '+['情境','觀念','應用','條文填空'][q[6]]
}
const ext=(u,t)=>'<a target="_blank" rel="noopener" href="'+u+'">'+t+' ↗</a>'
function crossPage(){
 const section=k=>{
 let l=quizIds.filter(i=>Q[i][6]>=4&&Q[i][8][0]==k), paper=sources[k]
 return '<section class="card"><b>'+(names[k]||k+' 年 · 鐵路佐級')+'</b><p>'+l.length+' 題 · '+(k=='台'?'填充題改編為單選':k=='聯'?'企業概論考點改編':k==112?'原題附詳解':'原題核對答案，詳解待補')+'<br>已練 '+l.filter(i=>log(i).n).length+' 題　正確率 '+rate(l)+'</p><div class="wrap">'+btn('依序練習','crossStart(\''+k+'\',false)','pill active')+btn('隨機 5 題','crossStart(\''+k+'\',true)','pill')+'</div><p>'+ext(paper[0],'看原卷')+(paper[1]?'　'+ext(paper[1],'考選部答案'):'')+'</p></section>'
 }
 show(btn('‹ 歷屆','historyPage()','minor')+'<h1>跨考試練企管</h1><p>先練有詳解的考點，再用整年選題驗收。各年度保留原題號，未收錄的題目請看原卷。</p>'+btn('混合詳解 10 題',"start(quizIds.filter(i=>Q[i][6]>=4&&Q[i][4]),10,0,\'企管詳解\')")+'<h2>國營事業 · 改編</h2>'+section('台')+section('聯')+'<h2>考選部 · 企業管理大意</h2><p>鐵路人員佐級運輸營業類科。排除部分圖表、答案更正及辨識不全題，文字或排版疑義以考選部試卷為準。</p>'+Array.from({length:13},(_,i)=>section(112-i)).join(''),2)
}
function crossStart(k,r){const l=quizIds.filter(i=>Q[i][6]>=4&&Q[i][8][0]==k);start(l,r?5:l.length,0,'同科練習',!r)}
function lawCard(ref,open=false){
 if(!ref)return ''
 let [i,n]=ref.split(':'),[code,name,date,art]=laws[i],u='https://law.moj.gov.tw/LawClass/'
 if(!art[n])return ''
 return '<details class="law" '+(open?'open':'')+'><summary>'+esc(shortNames[i])+' 第 '+n.replace('-',' 條之 ') +(n.includes('-')?'':' 條')+'<small>'+articleDate(i,n)+'<br>全法最近'+([6,8].includes(+i)?'公布／發布':'修正')+'　'+date+'</small></summary><p>'+esc(name)+'</p>'+art[n].map(t=>'<p>'+esc(t)+'</p>').join('')+'<p>'+ext(u+'LawSingle.aspx?pcode='+code+'&flno='+n,'核對法條')+'　'+ext(u+'LawHistory.aspx?pcode='+code,'查修法沿革')+'</p></details>'
}
function lawPage(i=0){
 let l=quizIds.filter(j=>Q[j][6]==3&&Q[j][7].split(':')[0]==i)
 show(btn('‹ 題庫','bank()','minor')+'<h1>法條速查</h1><select aria-label="選法規" onchange="lawPage(+this.value)">'+shortNames.map((v,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+v+'</option>').join('')+'</select><p>'+laws[i][1]+'</p><p class="muted">本條日期按全國法規資料庫沿革逐條整理，含全文修正、增訂及刪除。公布或發布日與生效日可能不同。資料整編截止民國 115/12/24。應試請再核對生效日與最新簡章。</p>'+btn('練這部法規 · 5 題','start(['+l+'],5,0,\'條文填空\')')+'<p><input id="lookup" type="search" placeholder="輸入條號或關鍵字，如 13、催告" oninput="filterLaw('+i+',this.value)"></p><div id="articles"></div>',1);filterLaw(i,'')
}
function filterLaw(i,t){$('#articles').innerHTML=Object.entries(laws[i][3]).sort((a,b)=>parseFloat(a[0].replace('-','.'))-parseFloat(b[0].replace('-','.'))).filter(([n,v])=>!t.trim()||n===t.trim()||v.join('').includes(t.trim())).map(([n])=>lawCard(i+':'+n,!!t.trim())).join('')||'<p>沒有相符條文，請改用簡短關鍵字。</p>'}
const related={}
for(let row of ['確認客戶身分 辨識實質受益人 持續審查 4:3','紀錄保存 3:10','可疑交易申報 3:13','大額通貨交易申報 3:12','禁止洩密 3:24','信函 郵簡 明信片 包裹 0:4','交通部 0:2','中華郵政公司 0:3','存簿儲金 定期儲金 劃撥儲金 1:3','郵政匯兌 1:4','一個月 十日 三個月 2:13','二年 2:14','保險人 2:2']){let a=row.split(' '),r=a.pop();for(let k of a)related[k]=r}
const basics=['2:12','2:11','2:14','2:13','0:29','0:16','0:4','1:1']
const special=[
'欠繳與追討要分開。契約有催告、寬限、停效的機制，第 12 條限制的是保險人用訴訟請求交費的手段。',
'先圈出有無預收相當於第一期保費的金額。沒有預收走原則，有預收還要看是否同意承保，才涉及溯及生效。',
'二年是提出申請的期限。若經同意，恢復效力的基準是繳清應繳保費與利息的日期，不能直接選申請日。',
'時間線要從當期繳費日開始。欠費一個月觸發催告，十日是催告期限，三個月才是寬限期間。先辨認事故落在哪一段。',
'先看郵件種類是否符合延誤補償的範圍，再看原因能否歸責。普通郵件遲到不能只憑遲到天數套用快捷郵件的規定。',
'把流程拆成三站。中華郵政擬訂，交通部層轉，行政院核定。若題幹改問主管機關，答案就要換成交通部。',
'小包雖然能裝物品，法律分類上仍列入函件。包裹則另列，所以不能只用內容物是否為物品做判斷。',
'立法目的問的是為何建立儲匯制度。若選項只談郵件遞送或人身保障，就已經轉到其他法律的規範目的。',
'損益兩平時，全部邊際貢獻剛好抵銷固定成本。把答案代回，1,500 × 100 的收入剛好等於 60,000 加 1,500 × 60 的成本。',
'先看市場成長率，低成長只剩金牛或瘦狗。再看相對市占，高市占鎖定金牛。問題事業則是高成長、低市占。',
'先把薪資、環境等外部條件放一邊。問自己這個選項能否使員工從工作本身獲得肯定、學習或成就。',
'暫時遮住 of the parcels，句子剩下 Each ___ a tracking number。每一件各自有編號，因此用 has。若主詞改成 The parcels，才用 have。',
'把句子分成條件與結果兩半。If it rains 是可能性仍在的未來條件，結果用 will。若改為假設與現在相反，才常見 if 加過去式、主句用 would。',
'把主詞換成 The courier 就能用主動式 delivered。換回 The package 後要保留過去時間，同時標記被動，所以用 was delivered。',
'把 mind 理解為介意某件事。Would you mind filling out the form? 是請對方填表。若改用 Would you please，後面則直接接 fill。',
'「再接再厲」指一次又一次繼續努力。可以把厲和磨練連起來記，避免依照發音寫成鼓勵的勵。',
'設身是想像自己站到對方的位置，處地是考慮對方的情境。例如顧客因急件延誤焦慮，先理解他面臨的期限，再提出補救方法。']
function teach(j,v){
 let q=Q[j],[s,t,o,a,e,g,type,ref,extra]=q,rows=groups[g],yes=v==a,k=g.slice(s.length),why=e,more=''
 if(rows){
 let r=rows.find(x=>x[0]===k)
 if(r&&type!==2)why=r[0]+'的判斷重點是「'+r[1]+'」。\n'+(s==='英文'?'完整例句':'實際例子')+'　'+r[2].replace('___',r[0])
 if(['控制','規劃','組織','領導'].includes(k))why='先看主管正在做哪一步。設定「平均等候不超過 5 分鐘」是規劃。量到 8 分鐘，發現超標 3 分鐘，調整尖峰人力後再量一次，這一連串比對與修正才是控制。\n只看到「目標」還不能作答，要確認有沒有實績和落差。'
 if(['導入期','成長期','成熟期','衰退期'].includes(k))why='分清「銷量」和「成長率」。銷量從 100 → 130 → 135，增幅由 30% 降至約 3.8%，但仍多賣了 5 件。搭配市場飽和，較符合成熟期。\n若替代品普及，銷量從 135 → 108 → 82，總量連續下滑才指向衰退。單月淡季不足以下結論。'
 ref=({持續審查:'4:5',辨識實質受益人:'4:3'})[k]||related[k]
 let ordered=type==2?rows:o.map(x=>rows.find(y=>y.includes(x)))
 if(ordered.every(Boolean))more='<h3>'+(type===2?'四個考點一起記':'逐項辨析')+'</h3>'+ordered.map(([w,d,c],i)=>'<p><b>'+(type===2?'':abc[i]+(a==i+1?' ✓ ':v==i+1?'（你選的）':'　'))+esc(w)+'</b>　'+esc(d)+'<br>'+esc(c.replace('___',w))+'</p>').join('')
 }else if(j>=232&&j<249){why+='\n'+special[j-232];ref=basics[j-232]}
 if(type>=4){let [url,key]=sources[extra[0]];more='<p>'+source(q)+'<br>'+ext(url,'原始試卷')+(key?'　'+ext(key,'官方答案'):'')+'</p>'}
 if(type==3)more='<p>考點　'+esc(extra)+'。選項須逐字符合指定條文，其他選項可能適用於不同條件。</p>'
 return '<div class="card '+(yes?'good':'bad')+'" id="why" role="status"><b>'+(yes?'✓ 答對了':v?'再看一次 · 你選 '+abc[v-1]:'未作答')+'　正解 '+abc[a-1]+' · '+esc(o[a-1])+'</b>'+(why?'<p><b>怎麼判斷</b><br>'+esc(why)+'</p>':'<p>本題目前提供答案核對，逐題解析待補。</p>')+lawCard(ref)+more+'</div>'
}

if(D.r?.end&&D.r.end<=Date.now())finish(false);else home()
function articleDate(i,n){
 let latest=[
 [['091/07/10','092/01/01'],['100/04/27','', '10 20 49'],['107/12/05','108/11/01','4 6 14 19 29 31 40 5-1 6-1 30 46'],['112/06/28','112/08/01','4 35-1 35-2']],
 [['091/07/10','092/01/01'],['103/01/29','103/03/20','2 10 11 12 13 17 18 19 27 29 30']],
 [['091/07/10','092/01/01'],['095/05/17','','2 5 7 31 32 34 36 38 40 41 42 43'],['099/12/29','','7 8 43 30'],['104/07/01','','2 5 7 31 34 36 38 40 42'],['107/11/28','','7 20 37 7-1'],['112/11/29','','7 7-1 20 21 27 29 37 39 42']],
 [['113/07/31',['6','11'].includes(n)?'113/11/30':'']],
 [['107/11/14',''],['110/12/14','','2 3 4 5 6']],
 [['107/11/09',''],['110/12/14','','2 3 5 9']],
 [['107/11/09','']],
 [['110/01/27','110/07/01'],['112/01/19','112/03/01','11 38']],
 [['107/01/31','107/04/30']]
 ][i].reverse().find(x=>!x[2]||x[2].split(' ').includes(n))
 return '本條最近'+(laws[i][3][n][0].includes('刪除')?'刪除':i>=4&&i<=6?'發布':'公布')+'　民國 '+latest[0]+(latest[1]?' · 指定施行 '+latest[1]:'')
}
function relatedLaw(k,t){
 if(k%10===0||k%10===1&&k<1100||k%10===1&&k>9999)return ''
 let clean=s=>s.replace(/[^一-鿿]/g,'').replace(/中華郵政股份有限公司|中華郵政公司|郵政儲金匯兌法|簡易人壽保險法|下列何者|依據|郵政法|依規定|依下列規定|洗錢防制法|金融機構防制洗錢辦法/g,' ')
 let p=clean(t),max=0,id=''
 for(let [i,l] of laws.entries()){
 if(k%10===2&&i>2||k%10===1&&(i<3||i>6))continue
 for(let [n,r] of Object.entries(l[3])){
 let line=clean(r.join(' ')),score=0
 for(let j=0;j+6<=p.length;j++){let seg=p.slice(j,j+6);if(!seg.includes(' ')&&line.includes(seg))score++}
 if(score>max){max=score;id=i+':'+n}
 }}
 return max>=5?id:''
}

function businessCases(){
 const list=[]
 const firms=['包材商','物流中心','網路商店','配送公司','倉儲業者','印刷廠','批發商','寄件平台','文具商','運輸公司']
 for(let i=0;i<10;i++){
 let f='某'+firms[i],p=80+i*10,c=30+i*5,m=p-c,b=120+i*20,x=b*m,q=b+30+i*10
 function addCase(topic,t,unit,a,why){
 let choices=[...new Set(a)].slice(0,4)
 if(choices.length!=4||!choices.every(Number.isFinite))throw Error(topic)
 let ans=choices.shift(),pos=(list.length*3+Math.floor(list.length/4)+i)%4
 choices.splice(pos,0,ans)
 list.push(['企業管理',f+t,choices.map(n=>n.toLocaleString('en-US')+unit),String(pos+1),why,'計算'+topic,2,'','calc'])
 }
 let cost='每件售價 '+p+' 元，單位變動成本 '+c+' 元，當月固定成本 '+x+' 元。'
 addCase('損益兩平',cost+'至少要賣幾件才不虧損？',' 件',[b,b+10,b-10,q],'每件貢獻 '+p+' − '+c+' ＝ '+m+' 元。固定成本除以每件貢獻，即 '+x+' ÷ '+m+' ＝ '+b+' 件。\n再少賣一件就會虧 '+m+' 元。若直接拿固定成本除以售價，會漏掉每多賣一件也要付出的變動成本。')
 addCase('目標利潤',cost+'若要賺取 '+m*(q-b)+' 元營業利益，需銷售多少件？',' 件',[q,b,q+10,q+20],'先把固定成本和目標利益相加，合計要產生 '+m*q+' 元貢獻。每件貢獻 '+m+' 元，因此銷量為 '+m*q+' ÷ '+m+' ＝ '+q+' 件。\n只賣 '+b+' 件剛好不虧損，還沒有達成獲利目標。')
 let days=4+i,r=25+3*i,safety=30+5*i
 addCase('再訂購點','每天平均耗用 '+r+' 個紙箱，補貨需 '+days+' 天，另留安全庫存 '+safety+' 個。連續盤存制下，再訂購點是多少？',' 個',[r*days+safety,r*days,r*days-safety,(days+1)*r+safety],'等待補貨期間預計用掉 '+r+' × '+days+' ＝ '+r*days+' 個。啟動訂購時還要保留安全庫存，所以再加 '+safety+' 個。\n再訂購點回答何時下單，和每次要訂多少的經濟訂購量不同。')
 let batch=100+20*i,h=12+i*2,y=batch*batch*h/200
 addCase('經濟訂購量','每年用掉 '+y+' 件材料，每次下單成本 100 元，每件年持有成本 '+h+' 元。假設需求穩定、無數量折扣且不缺貨，經濟訂購量為何？',' 件',[batch,batch/2,batch*2,batch*batch],'基本 EOQ 模型將年訂購成本與持有成本相加後求最低點。代入 √(2 × '+y+' × 100 ÷ '+h+') ＝ √'+batch*batch+' ＝ '+batch+' 件。\n根號內是數量的平方，不能直接當答案。每次訂更多雖能減少下單次數，平均庫存也會上升。')
 let debt=100+i*20,stock=debt*(30+5*i)/100
 addCase('速動比率','流動資產 '+debt*2+' 萬元，其中存貨 '+stock+' 萬元、預付款 '+debt/10+' 萬元，其餘均為速動資產。流動負債 '+debt+' 萬元，速動比率為何？','%',[160-5*i,170-5*i,200,190],'先扣存貨與預付款，速動資產為 '+debt*2+' − '+stock+' − '+debt/10+' ＝ '+debt*(160-5*i)/100+' 萬元。再除以流動負債 '+debt+' 萬元並乘 100%。\n200% 是流動比率，' + (170-5*i) + '% 則只扣了存貨。')
 let base=50+i*5,times=4+i,rev=base*times
 addCase('存貨週轉','期初存貨 '+(base-10)+' 萬元，期末 '+(base+10)+' 萬元。全年銷貨成本 '+rev+' 萬元，銷貨收入 '+(rev+base*2)+' 萬元。以成本為基礎的存貨週轉率為何？',' 次',[times,times+2,times/2,times*2+1],'平均存貨＝（期初＋期末）÷ 2 ＝ '+base+' 萬元。用銷貨成本 '+rev+' 萬元除以平均存貨，得到 '+times+' 次。\n若得到 '+(times+2)+' 次，表示誤用了含毛利的銷貨收入。')
 let staff=5+i,hrs=6+i%3,rate=12+i,total=staff*hrs*rate
 addCase('勞動生產力','有 '+staff+' 人各工作 '+hrs+' 小時，完成 '+total+' 件。每人每小時平均產出幾件？',' 件',[rate,rate*hrs,rate*staff+1,rate+3],'總投入是 '+staff+' × '+hrs+' ＝ '+staff*hrs+' 人時。產出除以總人時，'+total+' ÷ '+staff*hrs+' ＝ '+rate+'。\n若只除以人數會算成每人整班產出。題幹的「每小時」還要再除一次工時。')
 let a=20+i*2,d=a+3+i,high=a+18
 addCase('三點估計','估計專案某工作最樂觀需 '+a+' 日、最可能 '+d+' 日、最悲觀 '+high+' 日。依 PERT 加權法，期望工期（四捨五入至小數第一位）是多少？',' 日',[+((a+4*d+high)/6).toFixed(1),a+2,a+13,a+15],'PERT 把最可能時間給四倍權重。計算為（'+a+' ＋ 4 × '+d+' ＋ '+high+'）÷ 6。\n三個估計值的權重合計為 6。不能只用兩個端點平均，也不能把加權總和直接除以 3。')
 let rate2=10+5*i,original=200+i*100
 addCase('成長率','去年營收 '+original+' 萬元，今年 '+original*(100+rate2)/100+' 萬元。今年相較去年的營收成長率為何？','%',[rate2,rate2+100,rate2+5,rate2/2],'先用今年減去年，增量為 '+original*rate2/100+' 萬元。再以去年為比較基期，增量 ÷ '+original+' × 100% ＝ '+rate2+'%。\n直接以今年除去年會得到 '+(100+rate2)+'%，那是今年相對去年的水準，還要扣除原有的 100%。')
 let margin=20+i*2
 addCase('毛利率','銷貨淨額 1,000 萬元、銷貨成本 '+(1000-10*margin)+' 萬元、營業費用 100 萬元。銷貨毛利率是多少？','%',[margin,margin-10,100-margin,margin+10],'毛利是銷貨淨額減去銷貨成本，得到 '+margin*10+' 萬元。以毛利除以淨額 1,000 萬元，得 '+margin+'%。\n若再扣 100 萬元營業費用，會得到營業利益率 '+(margin-10)+'%，這是不同的獲利層次。')
 }
 return list
}
