
const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),key='postal.quiz27.v1',subs=[...new Set(Q.map(q=>q[0]))],abc='ABCD',all=Q.map((_,i)=>i)
let D={log:{},stars:[],days:{},essay:{},runs:[],goal:30},storeOk=true
try{Object.assign(D,JSON.parse(localStorage.getItem(key)))}catch{storeOk=false}
function save(){try{localStorage.setItem(key,JSON.stringify(D))}catch{if(storeOk)alert('此瀏覽器無法儲存進度，請先匯出備份。');storeOk=false}}
const day=()=>new Date(Date.now()+28800000).toISOString().slice(0,10),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const paths={mail:'M2 5h20v14H2z M2 5l10 8L22 5',home:'M3 10l9-8 9 8v11h-6v-7H9v7H3z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',time:'M9 2h6m-3 0v3m7 2 2-2M12 10v4l3 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',chart:'M4 20v-7m8 7V4m8 16V9',arrow:'M9 6l6 6-6 6',redo:'M3 4v6h6 M3 10a9 9 0 1 1 1 7',paper:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',bolt:'M14 2L4 14h7l-1 8 10-13h-7z'}
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const art=`<svg class="art" viewBox="0 0 235 242" aria-hidden="true"><circle cx="163" cy="116" r="90" fill="#16735b"/><circle cx="177" cy="77" r="40" fill="#ffdc79"/><path fill="#449977" d="M0 242Q77 114 149 166T250 138V242"/><path fill="#8bbf83" d="M74 242Q185 138 249 170V242"/><path d="M17 227Q210 206 191 164C178 137 138 179 182 189Q229 199 236 179" stroke="#fff5ce" stroke-width="2" stroke-dasharray="5 5" fill="none"/><g fill="#f9f8df"><path d="M23 58q0-9 11-10 6-19 22-6 12-1 15 16zM175 115q1-10 10-10 11-20 24-4 13 0 16 14z"/></g><g transform="rotate(-15 108 121)"><path d="M11 98h52M2 110h60M21 122h40" stroke="#ffdc79" stroke-width="4" stroke-linecap="round"/><rect x="48" y="79" width="123" height="85" rx="8" fill="#063e35"/><rect x="48" y="73" width="123" height="85" rx="7" fill="#fce5b7"/><path d="M49 153l59-46 61 46q-1 5-6 5H55q-5 0-6-5" fill="#fff5d9"/><path d="M49 78l56 47q5 4 10 0l55-47" fill="#fffdf0" stroke="#d6a965" stroke-width="2"/><circle cx="110" cy="122" r="13" fill="#e96745"/><path d="M104 122l4 4 8-9" fill="none" stroke="#fff" stroke-width="3"/></g><path d="M93 20v19m-9-10h18m102 111h14m-7-7v14" stroke="#ffe395" stroke-width="3" stroke-linecap="round"/></svg>`
const btn=(s,f,c='primary')=>`<button class="${c}" onclick="${f}">${s}</button>`,item=(n,t,u,f,i=0)=>btn(`<span class="tile c${i%4}">${icon(n)}</span><span>${t}<small>${u}</small></span>${icon('arrow')}`,f,'item'),meter=(n,m)=>`<div class="meter"><div style="width:${Math.min(100,n*100/(m||1))}%"></div></div>`,stats=a=>'<div class="stats">'+a.map(([n,t])=>`<div><b>${n}</b><small>${t}</small></div>`).join('')+'</div>'
let page=0,T,mode=0
const tabs=['首頁','題庫','歷屆','複習','紀錄'],paperNames=['國文與英文','企管與洗錢防制','郵政三法與金融科技']
function show(h,p=-1,top=true){
 clearInterval(T);page=p;main.innerHTML=h
 $('header').innerHTML=btn(icon('mail')+' 郵局練習所','go(0)','brand')+'<span class="tag">2027 內勤</span>'
 nav.hidden=p<0;nav.style.display=p<0?'none':'flex';nav.innerHTML=tabs.map((t,i)=>btn(icon(['home','book','paper','redo','chart'][i])+t,'go('+i+')',i==p?'on':'')).join('')
 if(top)scrollTo(0,0)
}
function go(i){[home,bank,historyPage,review,record][i]()}
const ids=s=>all.filter(i=>Q[i][0]==s),log=i=>D.log[i]||{},wrong=()=>Object.keys(D.log).filter(i=>log(i).wrong).map(Number),due=()=>all.filter(i=>log(i).due<=Date.now()),rate=l=>{let n=l.reduce((a,i)=>a+(log(i).n||0),0);return n?Math.round(l.reduce((a,i)=>a+(log(i).ok||0),0)*100/n)+'%':'—'}
function home(){
 if(D.r?.end&&D.r.end<=Date.now())return finish(false)
 let n=D.days[day()]||0,r=D.r
 show(`<section class="hero">${art}<small>今日練習目標</small><div><b>${n}</b> / ${D.goal} 題</div>${meter(n,D.goal)}${btn((r?'繼續作答':n>=D.goal?'再練一組':'開始練習')+'　→',r?'play()':'daily()','yellow')}</section>${r?item('time',esc(r.title),'第 '+(r.i+1)+' / '+r.l.length+' 題 · 已保存','play()'):''}${stats([[Object.keys(D.log).length,'已練題數'],[rate(all),'練習正確率'],[wrong().length,'待訂正']])}
<h2>快速練習</h2><div class="grid">${[['book','分科刷題','依考科選題','go(1)'],['time','模擬考試','限時交卷','exam()'],['paper','歷屆試題','原卷遮答案','go(2)'],['redo','錯題複習',wrong().length+' 題待加強','go(3)']].map(([n,t,u,f],i)=>btn(`<div class="row"><span class="tile c${i}">${icon(n)}</span>${icon('arrow')}</div><strong>${t}</strong><small>${u}</small>`,f,'card')).join('')}</div>
<h2>考前加強</h2>${item('bolt','間隔複習',due().length+' 題到期，優先練習錯題','go(3)',1)}${item('pen','短文寫作','限時練筆、架構與自評','essay(0)',2)}<p class="muted">專業職（二）內勤・櫃台業務｜非官方練習平台<br>進度只存在此瀏覽器，可在「紀錄」備份。</p>`,0)
}
function bank(){
 show(`<h1>分科刷題</h1><p class="muted">自編 ${Q.length} 題 · 同一考點可切換觀念與情境練習</p><div class="wrap">${['混合','情境及單題','觀念'].map((x,i)=>btn(x,'mode='+i+';bank()','pill '+(mode==i?'active':''))).join('')}</div><h2>選擇科目</h2><div class="cols">${subs.map((s,i)=>item(['chart','paper','mail','book','paper','bolt','pen','book'][i],s,scope(i).length+' 題　正確率 '+rate(scope(i)),'subject('+i+')',i)).join('')}</div>${item('pen','短文寫作','練習組織與表達','essay(0)')}<h2>考點速查</h2><input placeholder="搜尋題目或關鍵字" oninput="findQ(this.value)" aria-label="搜尋考點"><div id="hits"></div>`,1)
}
function findQ(t){$('#hits').innerHTML=t.trim()?all.filter(i=>Q[i].slice(0,3).join().toLowerCase().includes(t.trim().toLowerCase())).map(i=>item('book',esc(Q[i][1]),Q[i][0],'start(['+i+'],1,0)')).join('')||'找不到符合的題目。':''}
const scope=i=>ids(subs[i]).filter(j=>!mode||(mode==1?Q[j][6]!=1:Q[j][6]==1))
function subject(i){let l=scope(i);show(btn('‹ 題庫','bank()','minor')+'<h1>'+subs[i]+'</h1>'+[...new Set([5,10,20,l.length].filter(n=>n<=l.length))].map(n=>item('bolt',n+' 題練習',n==l.length?'全科練習':'未練過的優先','start(scope('+i+'),'+n+',0)')).join('')+'<h2>重點整理</h2>'+ids(subs[i]).filter(j=>Q[j][6]==0).map(j=>'<p class="card">'+Q[j][4]+'</p>').join(''),1)}
function shuffle(l){l=[...l];for(let j=l.length-1;j;j--){let k=Math.floor(Math.random()*(j+1));[l[j],l[k]]=[l[k],l[j]]}return l}
function pick(l,n){let a=shuffle(l).sort((i,j)=>priority(i)-priority(j)),seen=new Set(),b=[],c=[];for(let i of a){let g=Q[i][5];(seen.has(g)?c:b).push(i);seen.add(g)}return b.concat(c).slice(0,n)}
function priority(i){let v=log(i);return v.due<=Date.now()?v.wrong?0:1:v.n?3:2}
function daily(){let n=D.goal-(D.days[day()]||0);start(all,n>0?n:D.goal,0,'每日練習')}
function start(l,n,min=0,title='隨機練習',ordered=false){
 if(!l.length)return
 if(D.r&&!confirm('另開練習會結束未完成的一輪。已計分的紀錄會保留，是否繼續？'))return
 D.r={l:ordered?l:pick(l,n),title,i:0,a:{},end:min?Date.now()+min*60000:0};save();play()
}
function mark(i,ok){let v=log(i);v.n=(v.n||0)+1;v.ok=(v.ok||0)+Number(ok);v.wrong=!ok;v.step=ok?Math.min(5,(v.step||0)+1):0;v.due=Date.now()+[0,1,3,7,14,30][v.step]*86400000;D.log[i]=v;D.days[day()]=(D.days[day()]||0)+1}
function exam(){
 show('<h1>限時模擬考</h1><p>自編選擇題，交卷後看解析。倒數包含離開頁面的時間，時間到自動交卷。每題等分，成績以答對率計。</p>'+[['綜合小考',20,20],['國文與英文',35,40],['企管與洗錢防制',50,60],['郵政三法與金融科技',60,60]].map(([s,n,m],i)=>item('time',s,n+' 題 · '+m+' 分鐘','mock('+i+')',i)).join('')+'<p class="muted">練習時間與配題為本站設定。短文另練，成績不等於正式加權分數。</p>',1)
}
function mock(i){let a=(j,n)=>pick(ids(subs[j]),n),l=[()=>pick(all,20),()=>[...a(6,10),...a(7,25)],()=>[...a(0,30),...a(1,20)],()=>[...a(2,15),...a(3,10),...a(4,15),...a(5,20)]][i]();start(l,l.length,[20,40,60,60][i],paperNames[i-1]||'綜合小考',true)}


function clock(end,done){
 function tick(){let n=Math.max(0,Math.ceil((end-Date.now())/1000));$('#time').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(T);done()}}
 T=setInterval(tick,500);tick()
}
function play(){
 let r=D.r;if(!r)return home()
 let {i,l,a,end}=r,j=l[i],[s,t,opts,ans,e]=Q[j],v=a[i],done=v&&!end
 show(`<div class="row">${btn('‹ 暫離','home()','minor')}<b id="time">${esc(r.title)}</b>${btn(D.stars.includes(j)?'★ 已收藏':'☆ 收藏','star('+j+')','minor')}</div><div class="bar"><span class="tag">${s} · 自編</span><b>${i+1} / ${l.length}</b></div>${meter(i+1,l.length)}<p class="stem">${esc(t)}</p>${opts.map((o,k)=>`<button class="choice ${done?ans==k+1?'good':v==k+1?'bad':'':v==k+1?'pick':''}" onclick="answer(${k+1})" ${done?'disabled':''}><b>${abc[k]}</b>${esc(o)}</button>`).join('')}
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
 show('<h1>練習紀錄</h1>'+stats([[Object.keys(D.days).length,'練習天數'],[Object.values(D.days).reduce((a,b)=>a+b,0),'累計作答'],[rate(all),'正確率']])+'<h2>各科表現</h2><div class="card">'+subs.map(s=>{let l=ids(s),n=l.filter(i=>log(i).n).length;return `<div class="bar"><b>${s}</b><small>已練 ${n}/${l.length}　${rate(l)}</small></div>${meter(n,l.length)}`}).join('')+'</div><h2>最近 30 輪</h2>'+D.runs.map((r,i)=>item('chart',esc(r.title),esc(r.day)+' · 答對 '+r.good+'/'+r.l.length,'result('+i+')')).join('')+'<h2>每日目標</h2><div class="wrap">'+[5,10,20,30,50].map(n=>btn(n+' 題','D.goal='+n+';save();record()','pill '+(D.goal==n?'active':''))).join('')+'</div><h2>進度備份</h2><p class="muted">使用同一瀏覽器會共用紀錄。清除資料前請備份。備份含作文和作答紀錄，不含試卷 PDF。</p>'+btn('匯出備份','backup()','outline')+'<p>還原本站備份</p><input type="file" accept=".json" onchange="restore(this.files[0])"><div class="note">自編題依一般考點設計，非命中保證。正式考科、配分與修法請以當期簡章和現行法規為準。</div>'+links,4)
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


let year=114,doc,pk,idx=1,P,token=0,zoom=790
function historyPage(){
 show(`<h1>歷屆試題</h1><div class="wrap">${[115,114,112,111,110].map(y=>btn(y==110?'更早':y+' 年','year='+y+';historyPage()','pill '+(year==y?'active':''))).join('')}</div>
 ${year==115?'<h2>115 年 · 外部試卷</h2><a href="https://www.public.com.tw/exampoint/2026-post" target="_blank" rel="noopener">公職王試題與解答 ↗</a>':year==110?'<h2>110 年 · 外部試卷</h2><a href="https://byone.tkb.com.tw/downloads/inside?str=7BA835B1752E3F9D6AD08F6D2EC28B43&year=110" target="_blank" rel="noopener">百官網試題（需登入） ↗</a>':`<h2>民國 ${year} 年 · ${year+1911}</h2><p class="muted">先下載台灣金融研訓院原卷，再選取同一份 PDF。本站會遮住答案，讓你逐題練習。檔案在裝置上處理，不會上傳。</p>${paperNames.map((s,i)=>{let k=year*10+i,[u,h,q]=papers[k],p=D['p'+k]||{},n=Object.keys(q).length;return `<section class="card"><div class="row"><b>${s}</b><small>已答 ${Object.keys(p).length}/${n}</small></div><div class="bar"><a href="${u}" target="_blank" rel="noopener">① 下載原卷 ↗</a>${btn('② 載入作答',"$('#f"+k+"').click()",'pill active')}</div><input hidden type="file" id="f${k}" accept="application/pdf,.pdf" onchange="loadPdf(this.files[0],${k})">${pk==k&&doc?btn('繼續原卷','paper('+idx+')','outline'):''}${Object.keys(p).length?btn('查看訂正紀錄','paperReport('+k+')','minor'):''}</section>`}).join('')}<p id="msg" role="status"></p>`}
 <div class="note">本站已核對 111、112、114 年共 9 份原卷的 435 題選擇題。其他年份連至外站，不支援自動計分。舊法規依當時答案訂正，請再核對現行法。</div>${links}`,2)
}
async function loadPdf(f,k){
 if(!f)return
 $('#f'+k).value=''
 let msg=$('#msg');msg.textContent='正在核對試卷…';msg.scrollIntoView({block:'nearest'})
 try{
 let data=await f.arrayBuffer(),h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
 if(h!=papers[k][1])throw Error('檔案不符，請選取本欄下載的原始 PDF，勿使用列印轉存。')
 let lib=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs')
 lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'
 let pdf=await lib.getDocument({data,isEvalSupported:false}).promise
 if(page!=2)return
 doc=pdf;pk=k;P=D['p'+k]??={};paper(+Object.keys(papers[k][2]).find(j=>!P[j])||1)
 }catch(e){msg.textContent=e.message.startsWith('檔案')?e.message:'無法開啟，請確認網路並使用新版 Safari 或 Chrome。';alert(msg.textContent)}
}
async function draw(col,y){
 let id=++token,view=$('.wide'),p=await doc.getPage(1+Math.floor(col/2)),scale=2.4
 let c=document.createElement('canvas');c.width=Math.ceil(596*scale);c.height=Math.ceil(843*scale);c.style.width=zoom+'px'
 let ctx=c.getContext('2d'),offset=col%2*595
 await p.render({canvasContext:ctx,viewport:p.getViewport({scale}),transform:[1,0,0,1,-offset*scale,0]}).promise
 if(id!=token||!view.isConnected)return
 ctx.scale(scale,scale);ctx.translate(-offset,0)
 for(let [j,[a,g,x,t,r,b]] of Object.entries(papers[pk][2])){
 if(g!=Math.floor(col/2))continue
 ctx.fillStyle=+j==idx?'#ffdb69':'#eaf2ef';ctx.fillRect(x-1,t-1,r-x+2,b-t+2)
 }
 view.replaceChildren(c);view.scrollTop=Math.max(0,y*zoom/596-35);view.scrollLeft=0
}
function paper(i){
 idx=i;let q=papers[pk][2],n=Object.keys(q).length,[a,g,x,y]=q[i],col=g*2+Number(x>595),v=P[i]
 show(`<div class="row">${btn('‹ 歷屆','historyPage()','minor')}<b>${Math.floor(pk/10)} 年 · 第 ${i} / ${n} 題</b>${btn('成績','paperReport(pk)','minor')}</div><small>黃色為本題位置。左右滑動看完整題目，題組可切換前欄。</small><div class="row">${[0,1,2,3].map((c)=>btn('第'+(c+1)+'欄','draw('+c+',0)','minor')).join('')}${btn('回本題','paper(idx)','minor')}${btn(zoom==790?'放大':'縮小','zoom=zoom==790?1040:790;paper(idx)','minor')}</div><div class="wide">載入中…</div><div class="bar">${[1,2,3,4].map(j=>btn(abc[j-1]+' '+['①','②','③','④'][j-1],"choose("+j+")",'outline '+(v?a.includes(j)?'good':v==j?'bad':'':''))).join('')}</div>${v?`<p class="card ${a.includes(v)?'good':'bad'}">已選 ${abc[v-1]} · ${a.includes(v)?'正確':'再複習'}　原卷答案 ${[...a].map(x=>abc[x-1]).join(' 或 ')}<br><b>解題重點</b>　${esc(lessons[pk][i-1])}。<br><small>自編提示 · 法規依當年試卷，請另核對現行條文。</small><br>${btn('重作','again()','minor')}</p>`:''}<div class="bar">${i>1?btn('上一題','paper(idx-1)','outline'):''}${i<n?btn('下一題','paper(idx+1)'):btn('查看成績','paperReport(pk)')}</div><div class="wrap">${numbers(pk)} </div>`)
 draw(col,y)
}
function choose(j){if(!P[idx]){P[idx]=j;save();paper(idx);$('.card')?.scrollIntoView({block:'nearest'})}}
function again(){if(confirm('清除此題的選擇，重新作答？')){delete P[idx];save();paper(idx)}}
function numbers(k){let p=D['p'+k]||{};return Object.entries(papers[k][2]).map(([j,[a]])=>btn(j,pk==k?'paper('+j+')':"alert('請先載入這份原卷')",'num '+(p[j]?a.includes(p[j])?'good':'bad':'')+(pk==k&&idx==j?' now':''))).join('')}
function paperReport(k){
 let p=D['p'+k]||{},q=papers[k][2],l=Object.keys(p),b=l.filter(j=>!q[j][0].includes(p[j]))
 show(btn('‹ 歷屆試題','historyPage()','minor')+'<h1>'+Math.floor(k/10)+' 年 · '+paperNames[k%10]+'</h1>'+stats([[l.length,'已作答'],[l.length-b.length,'答對'],[b.length,'答錯']])+'<p>綠色為正確，紅色為錯誤。載入同一原卷後，可按題號回看並重作。</p><div class="wrap">'+numbers(k)+'</div><h2>錯題訂正</h2>'+b.map(j=>'<p>第 '+j+' 題　作答 '+abc[p[j]-1]+'　正解 '+[...q[j][0]].map(x=>abc[x-1]).join(' 或 ')+'<br>解題重點　'+esc(lessons[k][j-1])+'。</p>').join(''),2)
}
if(D.r?.end&&D.r.end<=Date.now())finish(false);else home()


function teach(j,v){
 const [s,t,o,a,e,g,type]=Q[j],yes=v==a
 const linked=Q.find(q=>q[0]==s&&q[6]==0&&q[2][q[3]-1]==o[v-1])
 const other=Q.find(q=>q[0]==s&&q[6]==1&&q[2][q[3]-1]==o[v-1])
 let why=type===1?o[a-1]+'。'+e:e
 if(type===0&&s=='英文')why+='\n'+t.split('\n').pop().replace('___',o[a-1])
 let contrast=''
 if(!yes&&v&&linked)contrast=linked[4]
 if(!yes&&v&&other){let pair=Q.find(q=>q[5]===other[5]&&q[6]===0);contrast=pair[4];why=why.split('\n別混淆')[0]}
 let alt=type===0?Q.find(q=>q[5]===g&&q[6]===1):null
 if(alt&&yes)why+='\n'+alt[4].split('\n').pop()
 return `<div id="why" class="card ${yes?'good':'bad'}" role="status"><b>${yes?'✓ 答對了':v?'✗ 再看一次':'未作答'}　正解 ${abc[a-1]} · ${esc(o[a-1])}</b><p><b>怎麼判斷</b>　${esc(why)}</p>${contrast?'<p><b>你選的 '+abc[v-1]+'</b>　'+esc(contrast)+'</p>':''}</div>`
}
