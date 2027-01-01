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
const railNotes=handbook.pop()
for(const q of Q)if(q[6]===5){
 if(railNotes[q[5]])q[4]=railNotes[q[5]]
 if(q[5]==='106-40'&&q[1].startsWith('元賣出')){
 q[1]='假設你／妳年初以 30 元買進 X 股票一張，到了年中獲得配發 2 元現金股利與 2 元股票股利，隨後年底以 40 元賣出該張股票和所配發的 200 股零股，請問報酬率為何？'
 q[8][1]=50;q[5]='106-50'
 }
}
const sets={}
for(let [k,l] of Object.entries(decks)){
 sets[k]=l.map(([p,t,a,b,c,d,e,edited],z)=>{
 let n=z+1,id=k+'-'+n,ref=refs[id],i=k%10===0?n<=l.length-25?6:7:k%10===1?ref?1:0:ref?({'0':2,'1':3,'2':4,'3':1,'9':2,'10':2}[ref.split(':')[0]]??5):5
 return Q.push([subs[i],t,[a,b,c,d],papers[k][2][n][0],e,id,6,ref,[+k,n]])-1
 })
}

quizIds.push(...Object.values(sets).flat())
const practice=quizIds.filter(i=>Q[i][6]<3||Q[i][6]==4)
let page=0,T,mode=0
const tabs=['首頁','題庫','歷屆','複習','紀錄'],paperNames=['國文與英文','企管與洗錢防制','郵政三法與金融科技']
function show(h,p=-1,top=true){
 clearInterval(T);page=p;main.innerHTML=h;document.body.classList.toggle('taking',!!main.querySelector('.choice'))
 $('header').innerHTML=btn(icon('mail')+' 瑜瑜的郵局練習簿','go(0)','brand')+'<span class="tag">2027 內勤</span>'
 nav.hidden=p<0;nav.style.display=p<0?'none':'flex';nav.innerHTML=tabs.map((t,i)=>btn(icon(['home','book','paper','redo','chart'][i])+t,'go('+i+')',i==p?'on':'')).join('')
 if(top)scrollTo(0,0)
}
function go(i){[home,bank,historyPage,review,record][i]()}
const ids=s=>practice.filter(i=>Q[i][0]==s),log=i=>D.log[i]||{},wrong=()=>Object.keys(D.log).filter(i=>log(i).wrong).map(Number),due=()=>quizIds.filter(i=>log(i).due<=Date.now()),rate=l=>{let n=l.reduce((a,i)=>a+(log(i).n||0),0);return n?Math.round(l.reduce((a,i)=>a+(log(i).ok||0),0)*100/n)+'%':'—'}
Object.assign(paths,{lamp:'M9 18h6m-5 3h4M8 15c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7',target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-1 5h-4V4',check:'M5 12l4 4L20 5',next:'M4 12h16m-6-6 6 6-6 6',close:'M6 6l12 12M6 18 18 6'})
function recommendations(){
 let missed=wrong().sort((a,b)=>((log(b).n-log(b).ok)-(log(a).n-log(a).ok))||log(b).due-log(a).due)
 let queue=[...new Set([...missed,...due().sort((a,b)=>log(a).due-log(b).due)])]
 let weak=subs.map((s,i)=>{let l=quizIds.filter(j=>Q[j][0]===s&&log(j).n),n=l.reduce((u,j)=>u+log(j).n,0),ok=l.reduce((u,j)=>u+log(j).ok,0);return {s,i,n,score:ok/n}}).filter(x=>x.n>=5).sort((a,b)=>a.score-b.score)
 return {missed,queue,weak:weak[0]}
}
function coach(){
 let {missed,queue,weak}=recommendations()
 if(queue.length){
 let n=Math.min(queue.length,5)
 return item('redo',missed.length?'一起回顧 '+Math.min(n,missed.length)+' 題':'回想一下上次學的',missed.length?Q[missed[0]][0]+' · 再熟悉一下':n+' 題可以溫習','targetRound()',3)}
 if(weak&&weak.score<1)return item('target',weak.s+' · 練 5 題','換個角度，再看一次','trainWeak()',1)
 if(Object.keys(D.log).length)return item('paper','練一組歷屆題','優先選沒做過的題目',"start(quizIds.filter(j=>Q[j][6]===6),5,0,'歷屆精選')",0)
 return item('lamp','試做一題','練習看提示、找關鍵、辨別選項','tutorial()',1)
}
function targetRound(){
 let {queue,missed}=recommendations(),l=(missed.length?missed:queue).slice(0,5)
 if(l.length)start(l,l.length,0,missed.length?'錯題加強':'間隔複習',true)
 else home()
}
function trainWeak(){let {weak}=recommendations();if(weak)start(quizIds.filter(j=>Q[j][0]===weak.s&&Q[j][6]!==3),5,0,weak.s+'加強')}
function tutorial(){
 let j=quizIds.find(i=>Q[i][5]==='企業管理控制'&&Q[i][6]===1)??0
 openPreview(j,true)
}
const letters=[
 '如果今天只剩一點點力氣，\n我們就讀一題，慢慢讀。\n讀到懂的那一刻，就可以收書了。',
 '有些題目要遇見好幾次，才會變成老朋友。\n下次再見到它，說不定妳會笑著想：\n「啊，這題我記得。」',
 '好喜歡妳願意停下來問「為什麼」的樣子。\n那一小段想通的時間，很值得。',
 '今天的空白，留給散步、喝茶，\n或是好好睡一覺。\n書籤幫妳夾好了，想讀的時候再回來。',
 '想像未來的某一天，妳在郵局窗口，\n把一件複雜的事說得又清楚又溫柔。\n今天的妳，也值得被這樣對待。',
 '偶爾忘記，也很正常。\n這次再讀，試著用自己的話說一遍。\n說得出來的那一句，就是今天的收穫。',
 '寄給忙了一天的妳。\n肩膀放鬆一點，喝口水。\n這一刻，妳可以照自己的步調來。',
 '有一天，收到一直期待的那封信時，\n希望妳也會想起今天，\n想起自己是怎麼一點一點走過來的。'
]
let lastLetter=-1
function letter(next=false){
 let box=$('#postcard'),toggle=$('#mailbox')
 if(!next&&!box.hidden){box.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true});return}
 lastLetter=lastLetter<0?Math.floor(Math.random()*letters.length):(lastLetter+1+Math.floor(Math.random()*(letters.length-1)))%letters.length
 box.hidden=false;toggle.setAttribute('aria-expanded','true')
 $('#letterText').textContent=letters[lastLetter]
}
function mailbox(n){
 let hello=n>=D.goal?'今天的小心願達成了':n?'歡迎回來，瑜瑜':'嗨，瑜瑜'
 let word=n>=D.goal?'辛苦了，安心休息吧。':n?'今天已經讀了 '+n+' 題。':'今天，照妳的步調。'
 return `<button id="mailbox" aria-controls="postcard" aria-expanded="false" onclick="letter()">${art}<span class="salute">${hello}</span><span class="soft">${word}</span><span class="letterlink">${icon('mail')} 拆一封小信</span></button>
 <section id="postcard" hidden><div class="row"><strong>親愛的瑜瑜，</strong><span class="postmark">給妳 ♡</span></div><p id="letterText" aria-live="polite"></p><div class="row">${btn('再讀一封','letter(true)','minor')}${btn('收好小信','letter()','minor')}</div></section>`
}
function kindWord(j,correct){
 const r=D.r,fromPaper=document.body.dataset.from==='paper'
 let n=D.days[day()]||0,ids=fromPaper?sets[pk]:r.l,at=fromPaper?idx-1:r.i
 let pick=k=>fromPaper?P[k+1]:r.a[k]
 if(correct&&previousMiss)return '上次卡住的這一題，這次妳答對了。'
 if(n===D.goal)return '今天的小心願達成了。放鬆一下吧，瑜瑜。'
 if(correct&&at>=4&&ids.slice(at-4,at+1).every((id,t)=>Q[id][3].includes(pick(at-4+t)))) {
  let count=5
  while(count<=at&&Q[ids[at-count]][3].includes(pick(at-count)))count++
  if(count%5===0)return ['這幾題很順呢，給妳蓋一枚小郵戳。','越來越熟悉了，替妳開心。'][count/5%2===1?0:1]
 }
 if(!correct&&n%3===1)return ['這一題，陪妳慢慢看。','選項很像時，先找出不同的那幾個字。','先看懂一個重點就好。'][Math.floor(n/3)%3]
 return ''
}
let previousMiss=false
function showNote(j,v){
 let note=kindWord(j,Q[j][3].includes(v))
 if(note){let el=document.createElement('aside');el.className='softNote';el.innerHTML=(note.includes('郵戳')?'<span class="seal" aria-hidden="true">瑜 ♡</span>':icon('mail'))+'<span>'+note+'</span>';$('#why .rightAnswer')?.after(el)}
}
function signoff(total,right){
 return '<div class="signoff">'+icon('mail')+'<span>'+(right===total?'全答對了！瑜瑜，這一刻值得開心一下。':right===0?'先挑一題，陪妳一起看懂它。':'這一輪辛苦了。想晚點再看解析，也可以。')+'</span></div>'
}

function home(){
 if(D.r?.end&&D.r.end<=Date.now())return finish(false)
 let n=D.days[day()]||0,r=D.r,k=Number(D.lastDeck),l=sets[k],p=D['p'+k]||{},resume=l&&l.length>Object.keys(p).length&&(!r||D.resumePaper&&!r.end)
 let pos=resume?(+D.lastNum>=1&&+D.lastNum<=l.length?+D.lastNum:l.findIndex((_,i)=>!p[i+1])+1):null
 let title=resume?yearName(Math.floor(k/10))+' · '+pname(k):r?esc(r.title):'',act=resume?'openDeck('+k+','+pos+')':'play()'
 let at=resume?pos:r?.i+1,total=resume?l.length:r?.l.length
 let mainAction=title?btn((r?.end?'繼續考試':'繼續作答')+icon('next'),act,'yellow'):''
 let other=resume&&r?item('book','繼續'+esc(r.title),'第 '+(r.i+1)+' 題','play()'):'' 
 show(`<section class="hero">${mailbox(n)}
 ${title?'<div class="resume">'+title+'<small>第 '+at+' / '+total+' 題'+(r?.end?' · 計時中':'')+'</small></div>'+mainAction:''}
 </section>${other}
 <div class="quick"><div class="row"><h2>快速刷題</h2><small>選題數就開始</small></div><div class="sizes">${[5,10,20].map(v=>btn(v+' 題','quickRound('+v+')',v===10?'primary':'outline')).join('')}</div></div>
 <div class="grid shortcuts">${[['paper','歷屆試題','選年份、科目','historyPage()'],['book','分科練習','依考點選題','bank()'],['redo','錯題複習',wrong().length?wrong().length+' 題可回顧':'收藏與複習','review()'],['time','模擬考試','限時交卷','exam()']].map(([ic,t,u,f],i)=>btn('<span class="tile c'+[0,2,3,1][i]+'">'+icon(ic)+'</span><span>'+t+'<small>'+u+'</small></span>',f,'shortcut')).join('')}</div>
 <h2>也可以試試</h2>${coach()}<div class="row footlinks">${btn('法條速查','lawPage()','minor')}${btn('短文練習','essay(0)','minor')}${btn('操作教學','tutorial()','minor')}</div><p class="muted center">非官方練習平台 · 進度儲存在此瀏覽器</p>`,0)
}
function quickRound(n){start(quizIds.filter(j=>[0,1,2,4,6].includes(Q[j][6])),n,0,'快速刷題')}
function review(){
 let {missed,queue,weak}=recommendations(),later=queue.filter(i=>!log(i).wrong)
 let row=(ic,name,arr,i)=>item(ic,name,arr.length?arr.length+' 題 · 每輪最多 20 題':'尚無題目',arr.length?'start(['+arr.slice(0,20)+'],'+Math.min(arr.length,20)+',0,\''+name+'\',true)':'void 0',i).replace('<button ',arr.length?'<button ':'<button disabled ')
 show('<h1>我的複習</h1>'+row('redo','錯題重練',missed,3)+row('time','間隔複習',later,2)+row('star','我的收藏',D.stars,1)+(weak&&weak.score<1?'<h2>可以再看看的科目</h2>'+item('target',weak.s+' · 練 5 題','已答 '+weak.n+' 次，正確率 '+Math.round(weak.score*100)+'%','trainWeak()'):weak?'<p class="muted">目前已練滿 5 次的科目都全對，可以挑戰歷屆題。</p>':'<p class="muted">同一科累計作答 5 次後，這裡會推薦加強科目。</p>')+'<details class="card"><summary>怎麼安排複習？</summary>答錯的題目會先放進錯題，累計錯得越多越優先。答對後，依連續答對次數，間隔 1、3、7、14、30 天再複習。</details>',3)
}

function bank(){
 show(`<h1>分科刷題</h1><input type="search" placeholder="搜尋題目或關鍵字" oninput="findQ(this.value)" aria-label="搜尋題目"><div id="hits"></div><div class="wrap">${['全部','郵局歷屆','模擬題'].map((x,i)=>btn(x,'mode='+i+';bank()','pill '+(mode==i?'active':''))).join('')}</div><div class="cols">${subs.map((s,i)=>item(['chart','paper','mail','book','paper','bolt','pen','book'][i],s,scope(i).length+' 題 · 正確率 '+rate(scope(i)),'subject('+i+')',i)).join('')}</div><h2>專項練習</h2>${item("book","法條速查與填空","關鍵字與條號查詢","lawPage()")}${item('chart','企管計算特訓','10 種公式 · 每次各練一題',"start(quizIds.filter(i=>Q[i][8]==='calc'),10)",2)}${crossLink()}`,1)
}
function findQ(t){$('#hits').innerHTML=t.trim()?subs.flatMap((s,i)=>scope(i)).filter(i=>Q[i].slice(0,3).join().toLowerCase().includes(t.trim().toLowerCase())).slice(0,50).map(i=>item('book',esc(Q[i][1]),source(Q[i]),'start(['+i+'],1,0)')).join('')||'找不到符合的題目。':''}
const scope=i=>quizIds.filter(j=>Q[j][0]===subs[i]&&(!mode||(mode==1?Q[j][6]===6:Q[j][6]<3)))
function subject(i){let l=scope(i);show(btn('‹ 題庫','bank()','minor')+'<h1>'+subs[i]+'</h1>'+[...new Set([5,10,20,l.length].filter(n=>n<=l.length))].map(n=>item('bolt',n+' 題練習',n==l.length?'全科練習':'未練過的優先','start(scope('+i+'),'+n+',0)')).join('')+'<details class="card"><summary>重點整理</summary>'+ids(subs[i]).filter(j=>Q[j][6]==0).map(j=>'<p class="card">'+esc(Q[j][4])+'</p>').join('')+'</details>',1)}
function shuffle(l){l=[...l];for(let j=l.length-1;j;j--){let k=Math.floor(Math.random()*(j+1));[l[j],l[k]]=[l[k],l[j]]}return l}
function pick(l,n){let a=shuffle(l).sort((i,j)=>priority(i)-priority(j)),seen=new Set(),b=[],c=[];for(let i of a){let g=Q[i][5];(seen.has(g)?c:b).push(i);seen.add(g)}return b.concat(c).slice(0,n)}
function priority(i){let v=log(i);return v.due<=Date.now()?v.wrong?0:1:v.n?3:2}
function daily(){let n=D.goal-(D.days[day()]||0);start(practice,n>0?n:D.goal,0,'每日練習')}
function start(l,n,min=0,title='隨機練習',ordered=false){
 if(!l.length)return
 if(D.r&&!confirm('另開練習會結束未完成的一輪。已計分的紀錄會保留，是否繼續？'))return
 D.r={l:ordered?[...l]:pick(l,n),title,i:0,a:{},end:min?Date.now()+min*60000:0};save();play()
}
function mark(i,ok){let v=log(i);previousMiss=!!v.wrong;v.n=(v.n||0)+1;v.ok=(v.ok||0)+Number(ok);v.wrong=!ok;v.step=ok?Math.min(5,(v.step||0)+1):0;v.due=Date.now()+[0,1,3,7,14,30][v.step]*86400000;D.log[i]=v;D.days[day()]=(D.days[day()]||0)+1}
function exam(){
 show('<h1>限時模擬考</h1><p>自編選擇題，交卷後看解析。倒數包含離開頁面的時間，時間到自動交卷。每題等分，成績以答對率計。</p>'+[['綜合小考',20,20],['國文與英文',35,40],['企管與洗錢防制',50,60],['郵政三法與金融科技',60,60]].map(([s,n,m],i)=>item('time',s,n+' 題 · '+m+' 分鐘','mock('+i+')',i)).join('')+'<p class="muted">練習時間與配題為本站設定。短文另練，成績不等於正式加權分數。</p>',1)
}
function mock(i){let a=(j,n)=>pick(ids(subs[j]),n),l=[()=>pick(practice,20),()=>[...a(6,10),...a(7,25)],()=>[...a(0,30),...a(1,20)],()=>[...a(2,15),...a(3,10),...a(4,15),...a(5,20)]][i]();start(l,l.length,[20,40,60,60][i],paperNames[i-1]||'綜合小考',true)}


function clock(end,done){
 function tick(){let n=Math.max(0,Math.ceil((end-Date.now())/1000));$('#time').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(T);done()}}
 T=setInterval(tick,500);tick()
}
function prompts(j){
 const [s,t,o,a,e,g,kind,ref]=Q[j], neg=/不正確|錯誤|不符合|何者非|何者為非|不包括|不包含|不屬|不是|不適|不宜|有誤|\bNOT\b|\bEXCEPT\b/.test(t)
 const rules=[
 [/控制|規劃|領導|管理職能|管理功能|管理程序|組織工作/,'圈出主管實際做的動作。這件事發生在執行前，還是已經有結果之後？','試著把四個選項分成訂目標、分配工作、帶人，以及檢查落差。'],
 [/生命週期|成熟期|成長期|衰退期|導入期/,'先分開看銷售總量和成長速度。','假設銷量從 100 到 120 再到 125，成長變慢，總量有下降嗎？'],
 [/毛利率|成本加成/,'先寫出毛利等於售價減進價。','題目要求的百分比是占售價，還是占成本？先決定分母。'],
 [/損益兩平|損益平衡|邊際貢獻/,'先分出固定成本和每多賣一件才會發生的成本。','每件售價扣除單位變動成本後，還能拿多少來支付固定成本？'],
 [/償債|流動比率|速動比率/,'先判斷要衡量短期還款能力，還是長期負債結構。','想一想，存貨和現金能同樣迅速用來還款嗎？'],
 [/權力|職權/,'把職位、專業、個人認同分開。','如果主管卸下職務，這項影響力還會存在嗎？'],
 [/通路|配銷/,'先畫出商品從生產者到消費者的路線。','通路層級看中間商有幾層，配銷密度則看有多少據點。'],
 [/存貨|訂購點|訂購量/,'辨別在問何時下單、一次訂多少，還是持有成本。','統一天數與數量單位，檢查有沒有安全存量或交貨等待期。'],
 [/折現|利率|現值|年金|複利/,'畫出每筆金額發生的時間，先看期初或期末。','先讓所有金額換算到同一個時間點，再比較或相加。'],
 [/幾日|幾年|幾個月|多久|期限|期間|時效/,'找出期間從哪一件事開始起算。','逐一核對起算日、天數單位和是否有例外或延長條件。'],
 [/罰鍰|罰金|徒刑|拘役/,'先辨認違反規定的是哪個人或機構。','留意罰鍰與罰金的用字，再核對金額上下限。'],
 [/字音|讀音|注音/,'把字放回完整詞語中讀一遍。','分別比較聲母、韻母、聲調。多音字要用句意決定讀法。'],
 [/成語|錯別字|字形/,'把容易混淆的字拆出來，先想它在句中表達什麼。','試著用自己的話解釋整句，再比較同音字、形近字的意思。'],
 [/題辭|題詞|賀|書信/,'先找出收信人與寫信人的關係，以及使用場合。','確認是婚嫁、壽慶、喪禮或一般問候，別只看字面吉不吉利。']
 ]
 let match=rules.find(([re],i)=>(i>=10||s==='企業管理'||i>=8&&s!=='英文'&&s!=='國文')&&re.test(t))
 if(s==='企業管理'&&!match){
  let block=Object.keys(groups).includes(g)?groups[g].map(x=>x[0]).join(' '):o.join(' ')
  match=[
    [/規劃.*控制|控制.*規劃/,...rules[0].slice(1)],
    [/成長期|衰退期/,...rules[1].slice(1)],
    [/機會 O|劣勢 W/,'找出條件來自公司內部，還是外部環境。','再判斷這項條件對企業有利或不利，兩個方向交叉看。'],
    [/工作輪調|工作豐富化/,'先看工作內容有沒有改變，還是只換職位。','多做幾項工作和多出決定權，是兩種不同的改變。'],
    [/增強|懲罰/,'先看主管希望哪個行為增加或減少。','再分辨後果是加入一樣東西，還是拿掉一樣東西。'],
    [/市場開發|市場滲透|產品開發/,'先圈出顧客群，判斷是舊市場或新市場。','再看商品新舊，用兩個條件交叉判斷。'],
    [/價格 Price|產品 Product/,'把產品內容、費用、取得方式和宣傳分開。','找題目最後實際改變的項目，不要只看故事中出現了哪些名詞。']
  ].find(([re])=>re.test(block))
 }
 let pair=match?match.slice(1):s==='英文'?(/_+|第 \d+ 格/.test(t)?['先讀空格前後，分辨缺的是動詞、名詞或連接詞。','把選項代回句子，核對主詞、時態和常見搭配。']:['抓題幹的關鍵字，回到文章找同義表達。','回讀線索的前後各一句，檢查代名詞、轉折與否定。']):s==='國文'?['把題目換成白話，分辨是在問字義、作者態度或全文主旨。','對照前後文。選項若多加了原因、程度或結果，檢查是否有根據。']:ref||/法|防制/.test(s)?['先找行為人，再看規定要求他做什麼。','分清「得」「應」「不得」，並檢查但書是否改變一般規則。']:s==='金融科技'?['先問這項技術處理的是資料、交易還是身分。','比較每個選項描述的是工具、流程還是最後的效果。']:['先把題目中的情境換成一個動作，找出要判斷的管理概念。','逐項對照主詞、目的和行動，排除只符合部分條件的選項。']
 return neg?['這題要找例外。先確認否定詞修飾的是哪一段。',pair[0]+' '+pair[1]]:pair
}
function guide(j,auto){
 let [a,b]=prompts(j)
 return '<details class="guide" '+(auto?'open':'')+'><summary>'+icon('lamp')+'給我提示</summary><p>'+a+'</p><details><summary>再提示一步</summary><p>'+b+'</p></details></details>'
}
function remember(j,b){
 let has=D.stars.includes(j)
 D.stars=has?D.stars.filter(i=>i!==j):[...D.stars,j];save()
 b.textContent=has?'☆ 收藏':'★ 已收藏';b.setAttribute('aria-pressed',String(!has))
}
let preview=null
function openPreview(j,demo=false){
 preview={j,demo}
 renderPreview()
}
function renderPreview(){
 let {j,demo,v}=preview
 drawQuestion({j,v,i:0,n:1,label:demo?'操作教學':'再試一次',back:'leavePreview()',onPick:'tryChoice',after:btn(v?(demo?'回首頁':'回到解析'):'結束練習','leavePreview()'),demo,sample:true})
}
function leavePreview(){
 let demo=preview.demo;preview=null
 if(demo)home()
 else{if(document.body.dataset.from==='paper')paper(idx);else play();readWhy()}
}
function tryChoice(v){if(!preview||preview.v)return;preview.v=v;renderPreview();readWhy()}
function drawQuestion({j,i,n,label,v,end,back,onPick,after,sheet='',sample=false,demo=false}){
 const q=Q[j],[s,t,o,a]=q,done=v&&!end,starred=D.stars.includes(j)
 let src=source(q),warning=/不正確|錯誤|不符合|何者非|何者為非|不包括|不包含|不屬|不是|有誤|\bNOT\b|\bEXCEPT\b/g
 const directions=sample?'<p class="tip">'+(demo?(done?'看完解析，試著說出判斷關鍵。':'先看提示，再選一個答案。答完可以收藏，方便日後複習。'):'遮住解析，憑記憶再選一次。')+' 這次不計分。</p>':''
 let order=[0,1,2,3]
 let choices=order.map(k=>'<button class="choice '+(done?a.includes(k+1)?'good':v==k+1?'bad':'':v==k+1?'pick':'')+'" onclick="'+onPick+'('+(k+1)+')" '+(done?'disabled':'')+(end?' aria-pressed="'+(v==k+1)+'"':'')+'><b>'+abc[k]+'</b><span>'+esc(o[k])+'</span></button>').join('')
 let lesson=done?teach(j,v):''
 let action=done&&!sample?conceptTask(j)+btn(icon('redo')+' 遮住答案再試','openPreview('+j+')','retryBtn'):''
 show(`<div class="row qtop">${btn('‹ '+(sample?'返回':back==='historyPage()'?'歷屆':'暫離'),back,'minor')}<b id="time">${esc(label)}</b><button class="minor" aria-pressed="${starred}" onclick="remember(${j},this)">${starred?'★ 已收藏':'☆ 收藏'}</button></div>
 <div class="row qmeta"><small>${src}</small><b>${i+1} / ${n}</b></div>${meter(i+1,n)}
 ${directions}${contextHtml(q)}<p class="stem">${end?esc(t):esc(t).replace(warning,'<mark>$&</mark>')}</p>
 ${!end&&!done?guide(j,demo):''}<div class="answers">${choices}</div>
 ${lesson}${action}${sheet}
 <div class="bar dock">${after}</div>`)
 if(end)clock(end,()=>finish(false))
}
function play(){
 let r=D.r;if(!r)return home()
 D.resumePaper=false;save()
 document.body.dataset.from='run'
 let {i,l,a,end}=r,j=l[i],v=a[i],last=i===l.length-1
 let after=(i?btn('上一題','jump('+(i-1)+')','outline'):'')+(last?end?btn('交卷','finish(true)'):v?btn('看結果','finish(false)'):'':end||v?btn('下一題 →','jump('+(i+1)+')'):'')
 let sheet=end?'<details class="sheet"><summary>答題卡 · 已答 '+Object.keys(a).length+' / '+l.length+'</summary><div class="wrap">'+l.map((_,k)=>btn(k+1,'jump('+k+')','num '+(a[k]?'good ':'')+(i===k?' now':''))).join('')+'</div>'+btn('提前交卷','finish(true)','minor')+'</details>':''
 drawQuestion({j,v,i,n:l.length,label:r.title,end,back:'home()',onPick:'answer',after,sheet})
}
function paper(i){
 idx=+i;document.body.dataset.from='paper'
 D.lastDeck=pk;D.lastNum=idx;D.resumePaper=true;save()
 const l=sets[pk],j=l[idx-1],n=l.length,v=P[idx],next=idx<n?idx+1:l.findIndex((_,z)=>!P[z+1])+1
 let after=(idx>1?btn('上一題','paper(idx-1)','outline'):'')+btn('題號','paperReport('+pk+')','minor')+(next?btn(idx==n?'回未答題':v?'下一題 →':'先跳過 →','paper('+next+')'):btn('看成績','paperReport('+pk+')'))
 drawQuestion({j,v,i:idx-1,n,label:'歷屆練習',back:'historyPage()',onPick:'choose',after})
}
function nextConcept(j){
 const [s,t,o,a,e,g,kind,ref]=Q[j]
 if(groups[g]){
   const pattern=groups[g]
   return quizIds.find(k=>k!==j&&Q[k][6]===0&&Q[k][5]!==g&&pattern.some(([w])=>s+w===Q[k][5]))
 }
 if(ref)return quizIds.find(k=>k!==j&&Q[k][6]===3&&Q[k][7]===ref)
 if(Q[j][8]==='calc')return quizIds.find(k=>k!==j&&Q[k][5]===g)
 if(s==='企業管理'){
  let key=[...new Set(Object.keys(groups).filter(k=>k.startsWith(s)&&k.length>=s.length+3))].find(k=>[t,...o].some(line=>line.includes(k.slice(s.length))))
  if(key)return quizIds.find(k=>Q[k][5]===key&&Q[k][6]===0)
 }
}
function conceptTask(j){
 let k=nextConcept(j)
 if(k==null)return ''
 let q=Q[k]
 return '<details class="card checkup" ontoggle="if(this.open)this.scrollIntoView({block:\'nearest\'})"><summary>'+icon('target')+' 換一題試試</summary><small>相關練習 · 不計分</small><p>'+esc(q[1])+'</p><div class="miniopts">'+q[2].map((t,i)=>btn(abc[i]+'　'+esc(t),'respondMini(this,'+k+','+(i+1)+')','outline')).join('')+'</div><div aria-live="polite"></div></details>'
}
function respondMini(node,j,v){
 const list=node.parentElement,q=Q[j],a=q[3]
 Array.from(list.children).forEach((el,i)=>{el.disabled=true;if(a.includes(i+1))el.classList.add('good');else if(i+1===v)el.classList.add('bad')})
 const box=list.nextElementSibling
 box.innerHTML=teach(j,v).replace('id="why"','')
 box.scrollIntoView({block:'nearest'})
}

function jump(i){D.r.i=i;save();play()}
function answer(v){
 let r=D.r;if(!r||r.end&&Date.now()>=r.end)return finish(false)
 if(!r.end&&r.a[r.i])return
 r.a[r.i]=v;let j=r.l[r.i];if(!r.end)mark(j,Q[j][3].includes(v));save();play();if(!r.end)showNote(j,v);readWhy()
}
function finish(ask){
 let r=D.r;if(!r)return
 if(ask&&!confirm('還有 '+(r.l.length-Object.keys(r.a).length)+' 題未答，確定交卷？'))return
 let bad=r.l.filter((j,i)=>!Q[j][3].includes(r.a[i]));if(r.end)r.l.forEach((j,i)=>mark(j,Q[j][3].includes(r.a[i])))
 D.r=null;D.runs.unshift({...r,day:day(),good:r.l.length-bad.length});D.runs=D.runs.slice(0,30);save();result(0)
}
function result(k){
 let r=D.runs[k],l=r.l,bad=l.filter((j,i)=>!Q[j][3].includes(r.a[i]))
 show('<h1>'+esc(r.title)+' · 結果</h1>'+stats([[l.length,'總題數'],[r.good,'答對'],[Math.round(r.good*100/l.length)+'%','正確率']])+signoff(l.length,r.good)+(bad.length?btn('重練錯題 '+bad.length+' 題','retry('+k+')'):'')+'<div class="row"><h2>逐題回顧</h2>'+btn('下一組建議','home()','minor')+'</div>'+l.map((j,i)=>{let [s,t,o,a,e]=Q[j],v=r.a[i];return `<details class="card" ${!a.includes(v)?'open':''}><summary>${i+1}. ${a.includes(v)?'✓':'✗'}　${s}　${esc(t)}</summary><p>你的答案　${v?abc[v-1]+' '+esc(o[v-1]):'未作答'}</p>${teach(j,v).replace('id="why"','')}</details>`}).join(''),4)
}
function retry(k){let r=D.runs[k];start(r.l.filter((j,i)=>!Q[j][3].includes(r.a[i])),999,0,'訂正練習')}

function record(){
 show('<h1>練習紀錄</h1>'+stats([[Object.keys(D.days).length,'練習天數'],[Object.values(D.days).reduce((a,b)=>a+b,0),'累計作答'],[rate(quizIds),'正確率']])+'<h2>各科表現</h2><div class="card">'+subs.map(s=>{let l=quizIds.filter(j=>Q[j][0]===s),n=l.filter(i=>log(i).n).length;return `<div class="bar"><b>${s}</b><small>已練 ${n}/${l.length}　${rate(l)}</small></div>${meter(n,l.length)}`}).join('')+'</div><details class="card"><summary>最近 30 輪</summary>'+D.runs.map((r,i)=>item('chart',esc(r.title),esc(r.day)+' · 答對 '+r.good+'/'+r.l.length,'result('+i+')')).join('')+'</details><h2>每日小心願</h2><p class="muted">今天已練 '+(D.days[day()]||0)+' 題。這裡可以調整自己喜歡的步調。</p><div class="wrap">'+[5,10,20,30,50].map(n=>btn(n+' 題','D.goal='+n+';save();record()','pill '+(D.goal==n?'active':''))).join('')+'</div><details class="card"><summary>備份與還原</summary><p class="muted">使用同一瀏覽器會共用紀錄。清除資料前請備份。備份含作文和作答紀錄，不含試卷 PDF。</p>'+btn('匯出備份','backup()','outline')+'<p>還原本站備份</p><input type="file" accept=".json" onchange="restore(this.files[0])"></details><div class="note">自編題依一般考點設計，非命中保證。正式考科、配分與修法請以當期簡章和現行法規為準。</div>'+links,4)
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
 let old=D;try{D=v;pk=null;year=years.includes(+D.year)?+D.year:114;record();save()}catch{D=old;record();throw Error()}
 }catch{alert('無法讀取，請選擇本站匯出的備份。')}
}
const essays=['面對焦急的顧客，如何兼顧效率與同理心','一次從錯誤中學到的事','數位服務如何照顧不熟悉科技的長者','誠信在金融服務中的重要性','如果我是偏鄉郵局的櫃員','如何在忙碌中保持細心','從團隊合作談責任','遇到疑似詐騙的匯款人，我會如何溝通','便利與個人隱私之間的取捨','一封讓我難忘的信']
function essay(i){
 show('<h1>短文練習</h1><select aria-label="作文題目" onchange="essay(+this.value)">'+essays.map((s,j)=>`<option value="${j}" ${j==i?'selected':''}>${j+1}. ${s}</option>`).join('')+'</select><p class="stem">'+essays[i]+'</p><div class="bar"><span id="count"></span>'+btn('開始計時 20 分鐘',"this.disabled=true;clock(Date.now()+1200000,()=>alert('練習時間到，草稿已保留'))",'minor')+'<b id="time"></b></div><textarea placeholder="先寫出你的主張，再舉例說明。離開會保留草稿，計時會停止。"></textarea><details class="card"><summary>寫作架構與自評</summary><p>開頭用一個場景點出問題，中段說明具體行動、理由與結果，結尾回扣題目。\n\n檢查是否切題、有具體事例、段落清楚、沒有錯字。本站不對作文自動評分。</p></details><details class="card"><summary>第一題示範段落</summary><p>排隊的人愈來愈多，一位伯伯卻還在翻找單據。我先告訴他缺少哪一張，再請同事協助分流。對他而言，一句清楚的說明，比反覆催促更能節省時間。效率也可以來自讓人安心的溝通。</p></details>',1)
 let a=$('textarea');a.value=D.essay[i]||'';a.oninput=()=>{D.essay[i]=a.value;$('#count').textContent=a.value.replace(/\s/g,'').length+' 字';save()};a.oninput()
}


const years=[114,112,111,110,108,107,105,1042,104,102,101,1002,100]
let year=years.includes(+D.year)?+D.year:114,pk=0,idx=1,P
const crossLink=()=>item('paper','跨考試練企管','台電、國營聯招、鐵路佐級','crossPage()',1)
const yearName=y=>y>999?Math.floor(y/10)+' 年第二次':y+' 年',pname=k=>k%10==0?paperNames[0]:+String(k).slice(0,3)>=110?paperNames[k%10]:k%10==1?'企業管理大意':'郵政法規'
function historyPage(){
 const opts=years.map(y=>'<option value="'+y+'" '+(year==y?'selected':'')+'>'+yearName(y)+(y===100||y===104?'第一次':'')+'</option>').join('')
 let cards=[0,1,2].map(i=>{
 let k=year*10+i,n=sets[k].length,p=D['p'+k]||{},c=Object.keys(p).length
 return item(['book','chart','mail'][i],pname(k),(c==0?n+' 題':c==n?'已完成 · 查看成績':'繼續練習 · '+c+' / '+n+' 題'),c==n?'paperReport('+k+')':'openDeck('+k+')',i)
 }).join('')
 show('<h1>歷屆試題</h1><div class="pickYear"><label for="year">中華郵政</label><select id="year" onchange="year=D.year=+this.value;save();historyPage()">'+opts+'</select></div>'+cards+'<h2>其他練習</h2>'+crossLink()+item('pen','短文寫作','限時練筆與自評','essay(0)',2)+'<details class="law"><summary>收錄範圍與來源</summary><p>39 份試卷，共 2,050 題選擇題。選擇年度後直接點科目。閱讀材料有改寫，歷屆題依當年答案計分。尚未收齊所有年度。</p>'+[0,1,2].map(i=>'<p>'+ext(papers[year*10+i][0],pname(year*10+i)+' 原始資料')+'</p>').join('')+'<p>'+ext('https://www.public.com.tw/exampoint/2026-post','115 年外部資料')+'</p></details>',2)
}
function openDeck(k,n){
 year=D.year=Math.floor(k/10);pk=k;P=D['p'+k]??={};save()
 paper(n||sets[k].findIndex((v,j)=>!P[j+1])+1||1)
}
function contextHtml(q){
 if(q[6]!==6)return ''
 let [k,i]=q[8],row=decks[k][i-1],p=row[0]
 if(!p)return ''
 let cloze=p.includes('['+i+']')
 return '<details open class="pass"><summary>'+(cloze?'克漏字':k%10?'題目資料':'閱讀題組')+(row[7]?' · 材料改寫':'')+'</summary><p>'+esc(p).replace('['+i+']','<mark>第 '+i+' 格</mark>')+'</p></details>'
}
function choose(j){
 if(P[idx])return
 P[idx]=j;mark(sets[pk][idx-1],papers[pk][2][idx][0].includes(j));save();paper(idx);showNote(sets[pk][idx-1],j);readWhy()
}

function readWhy(){let w=$('#why');if(w)w.scrollIntoView({block:'start'})}

function paperReport(k){
 let l=sets[k],p=D['p'+k]||{},m=l.filter((j,i)=>p[i+1]),b=l.filter((j,i)=>p[i+1]&&!Q[j][3].includes(p[i+1]))
 show(btn('‹ 歷屆試題','historyPage()','minor')+'<h1>'+yearName(Math.floor(k/10))+' · '+pname(k)+'</h1>'+stats([[l.length-m.length,'未作答'],[m.length-b.length,'答對'],[b.length,'答錯']])+(m.length===l.length?signoff(l.length,l.length-b.length):'')+(m.length<l.length?btn('繼續作答','openDeck('+k+')'):btn('整份重練','start(sets['+k+'],'+l.length+',0,\'歷屆重練\',true)'))+(b.length?btn('重練錯題 '+b.length+' 題','start(['+b+'],'+b.length+',0,\'歷屆訂正\')','outline'):'')+'<h2>原卷作答紀錄</h2><p class="muted">點題號看題目與解析。重練成績另存於紀錄。</p><div class="wrap">'+l.map((j,i)=>btn((i+1),'openDeck('+k+','+(i+1)+')','num '+(p[i+1]?Q[j][3].includes(p[i+1])?'good':'bad':''))).join('')+'</div>',2)
}
function hint(k,i){
 let id=k+'-'+i
 return ({'1102-17':'第三人訂立契約須注意書面同意與約定保額。撤銷也要以書面通知保險人及要保人，電話通知不符法定形式。','1102-43':'先看第 7 條是否包含外文，再查第 41 條的罰鍰。應取得中華郵政公司同意，違反者的罰鍰範圍是新臺幣 2 萬至 10 萬元。','1102-13':'這題問的是存入款項的效力。第 5 條針對儲金、匯款行為有特別規定，不能把未成年人的其他契約規則直接套用。','1122-16':'以實收資本總額為基數，乘上 15%，勿使用保費收入。','1122-43':'郵政法第 38 條所列拘役或罰金屬刑罰。注意罰金和行政罰鍰不同。','1142-6':'此處核對郵政法第 4 條的定義，儲金和匯兌列入，勿自行加上壽險。','1141-50':'注意交易種類及索取資料的請求。第 5 條只供對照，跨境情形須一併查相關規定。','1011-1':specialControl,'1021-1':specialControl})[id]||lessons[k]?.[i-1]||''
}
const specialControl='題幹已經形成計畫，接著檢驗成果並修正，屬控制。例：目標 5 分鐘、實際 8 分鐘，超標 3 分鐘，調整排班再驗證。規劃是事前訂目標，組織是分配職責，領導則是激勵團隊。'
const names={'台':'台電 114','聯':'國營聯招 113'}
function source(q){
 if(q[6]===6)return yearName(Math.floor(q[8][0]/10))+' · '+q[0]+' 第 '+q[8][1]+' 題'

 if(q[8]==='calc')return '企業管理 · 計算變式'
 if(q[6]===5)return '鐵路佐級 '+q[8][0]+' 年 · 原題 '+q[8][1]
 if(q[6]===4)return names[q[8][0]]+' · 改編自第 '+q[8].slice(1)+' 題'
 return q[0]+' · '+['情境','觀念','應用','條文填空'][q[6]]
}
const ext=(u,t)=>'<a target="_blank" rel="noopener" href="'+u+'">'+t+' ↗</a>'
function crossPage(){
 const section=k=>{
 let l=quizIds.filter(i=>(Q[i][6]===4||Q[i][6]===5)&&Q[i][8][0]==k), paper=sources[k]
 return '<section class="card"><b>'+(names[k]||k+' 年 · 鐵路佐級')+'</b><p>'+l.length+' 題 · '+(k=='台'?'填充題改編為單選':k=='聯'?'企業概論考點改編':k==112?'原題附詳解':'原題附考點')+'<br>已練 '+l.filter(i=>log(i).n).length+' 題　正確率 '+rate(l)+'</p><div class="wrap">'+btn('依序練習','crossStart(\''+k+'\',false)','pill active')+btn('隨機 5 題','crossStart(\''+k+'\',true)','pill')+'</div><p>'+ext(paper[0],'看原卷')+(paper[1]?'　'+ext(paper[1],'考選部答案'):'')+'</p></section>'
 }
 show(btn('‹ 歷屆','historyPage()','minor')+'<h1>跨考試練企管</h1><p>國營與鐵路考題，練同一個企管考點。</p>'+btn('混合練習 10 題',"start(quizIds.filter(i=>(Q[i][6]===4||Q[i][6]===5)&&(Q[i][4]||notesFor(Q[i]))),10,0,\'企管詳解\')")+'<h2>國營事業 · 改編</h2>'+section('台')+section('聯')+'<details class="card"><summary>鐵路佐級 · 依年度練習</summary><p>鐵路人員佐級運輸營業類科。排除部分圖表、答案更正及辨識不全題，文字或排版疑義以考選部試卷為準。</p>'+Array.from({length:13},(_,i)=>section(112-i)).join('')+'</details>',2)
}
function crossStart(k,r){const l=quizIds.filter(i=>(Q[i][6]===4||Q[i][6]===5)&&Q[i][8][0]==k).sort((a,b)=>Q[a][8][1]-Q[b][8][1]);start(l,r?5:l.length,0,'同科練習',!r)}
function lawCard(ref,open=false){
 if(!ref)return ''
 let [i,n]=ref.split(':'),[code,name,date,art]=laws[i],u='https://law.moj.gov.tw/LawClass/'
 if(!art[n])return ''
 if(i==10)return '<details class="law" '+(open?'open':'')+'><summary>郵務營業規章 第 '+n.replace('-',' 條之 ')+(n.includes('-')?'':' 條')+'<small>民國 112 年 12 月 29 日版 · 請核對後續修訂</small></summary>'+art[n].map(v=>'<p>'+esc(v)+'</p>').join('')+ext(code,'中華郵政 · 政府資料開放平臺')+'</details>'
 return '<details class="law" '+(open?'open':'')+'><summary>'+esc(shortNames[i])+' 第 '+n.replace('-',' 條之 ') +(n.includes('-')?'':' 條')+'<small>'+articleDate(i,n)+'<br>全法最近'+([6,8].includes(+i)?'公布／發布':'修正')+'　'+date+'</small></summary><p>'+esc(name)+'</p>'+art[n].map(t=>'<p>'+esc(t)+'</p>').join('')+'<p>'+ext(u+'LawSingle.aspx?pcode='+code+'&flno='+n,'核對法條')+'　'+ext(u+'LawHistory.aspx?pcode='+code,'查修法沿革')+'</p></details>'
}
function lawPage(i=0){
 let l=quizIds.filter(j=>Q[j][6]==3&&Q[j][7].split(':')[0]==i)
 show(btn('‹ 題庫','bank()','minor')+'<h1>法條速查</h1><select aria-label="選法規" onchange="lawPage(+this.value)">'+shortNames.map((v,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+v+'</option>').join('')+'</select><p>'+laws[i][1]+'</p><p class="muted">'+(i==10?'採用中華郵政 112 年 12 月 29 日版本，請另核對後續修訂。':'本條日期按全國法規資料庫沿革逐條整理，含全文修正、增訂及刪除。公布或發布日與生效日可能不同。資料整編截止民國 115/12/24。應試請再核對生效日與最新簡章。')+'</p>'+(l.length?btn('練這部法規 · 5 題','start(['+l+'],5,0,\'條文填空\')'):'')+'<p><input id="lookup" type="search" placeholder="輸入條號或關鍵字，如 13、催告" oninput="filterLaw('+i+',this.value)"></p><div id="articles"></div>',1);filterLaw(i,'')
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
function notesFor(q){
 let [s,t,o,a]=q,ans=o[+a[0]-1],clean=v=>v.replace(/\s/g,''),ex=''
 if(s=='企業管理'){
  let rule=handbook.find(([r])=>new RegExp(r,'i').test(ans))||handbook.find(([r])=>new RegExp(r,'i').test(t))
  if(rule)ex=rule[1]+'\n'+rule[2]+'\n'+rule[3]
  else{
   let w=Object.values(groups).find(l=>l.some(([k])=>k.length>1&&clean(ans)===clean(k)))
   if(w)ex=w.map(([k,d,c])=>k+'｜'+d+'。例如'+c+'。').join('\n')
  }
 }
 return ex
}
function resolveArticle(r,t,o,a){
 let [i,n]=r.split(':'),parts=laws[i][3][n]
 let s=t+o[+a[0]-1],hits=parts.map(v=>{let rank=0;for(let j=0;j<s.length-2;j++)if(v.includes(s.slice(j,j+3)))rank++;return rank})
 let j=hits.indexOf(Math.max(...hits))
 return parts.length>2&&hits[j]>=3&&parts[j].length<240?'對照重點　'+parts[j]:''
}
function course(q,v){
 let [s,t,o,a,e,g,kind,ref,[k,i]]=q,row=decks[k][i-1],ok=a.includes(String(v)),ans=[...a].map(d=>abc[d-1]+'　'+esc(o[d-1])).join('<br>'),old=hint(k,i),key=k+'-'+i
 let heading=ok?'✓ 答對了':v?'你選了 '+abc[v-1]:'尚未作答',reason=[],append=''
 if(a.length>1)reason.push('本題原卷接受 '+[...a].map(d=>abc[d-1]).join('、')+'，選中其中一項就給分。')
 if(old&&!e)reason.push(old)
 if(e)reason.push(e)
 if(ref){
  let r=resolveArticle(ref,t,o,a)
  if(r)reason.push(r)
  let extras=({'1102-43':['0:41'],'1102-4':['0:3'],'1102-17':['2:8'],'1052-8':['0:19'],'1002-7':['0:6'],'1101-41':['4:3'],'1122-43':['0:11'],'1042-42':['0:38']})[key]||[]
  let oldrule=ref.startsWith('10:')||ref.startsWith('9:')
  append='<p class="muted">'+(oldrule?'舊制題 · 依關鍵字配對相關規章，請核對適用條次及版本。':'原題按當年答案計分。以下條文供對照，舊題可能適用不同版本。')+'</p>'+[...new Set([ref,...extras])].map(x=>lawCard(x,false)).join('')
 }else if(s==='英文'&&e&&(!row[0]||row[0].includes('['+i+']'))){
  let f=row[0]||t
  if(row[0])f=f.replace(/\[(\d+)\]/g,(_,n)=>{let a=papers[k][2][n][0];return decks[k][n-1][+a[0]+1]})
  else f=f.replace(/_+/g,()=>o[+a[0]-1])
  append='<details><summary>看完整英文</summary><p>'+esc(f)+'</p></details>'
 }else{
  let m=e||old?'':notesFor(q)
  if(m)reason.push(m)
  if(row[0])append='<details class="pass"><summary>回看題組'+(row[7]?' · 改寫':'')+'</summary><p>'+esc(row[0])+'</p></details>'
 }
 return feedback(q,v,reason,append)
}
function feedback(q,v,points,extra){
 const [s,t,o,a,e,g,kind,ref]=q,ok=a.includes(v),wrongPick=v&&!ok
 let keys=[...a].map(d=>abc[d-1]),title=ok?'✓ 答對了':wrongPick?'你選了 '+abc[v-1]:'未作答'
 let correct=[...a].map(d=>'<div class="rightAnswer"><b>'+abc[d-1]+'</b><span>'+esc(o[d-1])+'</span></div>').join('')
 let why=points.filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join('')
 let compare=''
 if(wrongPick&&groups[g]&&kind!==2){
 let row=groups[g].find(x=>x.includes(o[v-1]))
 if(row)compare='<div class="contrast"><b>你選的 '+abc[v-1]+' · '+esc(row[0])+'</b><p>'+esc(row[1])+'。例如'+esc(row[2].replace('___',row[0]))+'。</p></div>'
 }
 if(wrongPick&&/不正確|錯誤|不符合|何者非|不屬|不是|\bNOT\b|\bEXCEPT\b/.test(t))compare='<p class="caution">留意否定詞，題目要找的是例外。</p>'+compare
 if(!why&&ref){
  let [law,article]=ref.split(':'),parts=laws[law][3][article]
  if(parts.length===1&&parts[0].length<=160)why='<p>'+esc(parts[0])+'</p>'
 }
 if(!why&&ref)extra=extra.replace('<details class="law"','<details open class="law"')
 return '<section id="why" class="card feedback '+(ok?'good':'bad')+'" role="status"><div class="row"><b>'+title+'</b><small>'+(kind===6?'當年答案':'正解')+' '+keys.join('、')+'</small></div>'+correct+(why?'<h3>怎麼判斷</h3>'+why:'')+compare+extra+'</section>'
}

function teach(j,v){
 if(Q[j][6]===6)return course(Q[j],v)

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
 if(type===5&&!why)why=notesFor(q)
 if(type>=4){let [url,key]=sources[extra[0]];more='<p>'+source(q)+'<br>'+ext(url,'原始試卷')+(key?'　'+ext(key,'官方答案'):'')+'</p>'}
 if(type==3)more='<p>考點　'+esc(extra)+'。選項須逐字符合指定條文，其他選項可能適用於不同條件。</p>'
 if(more.startsWith('<h3>'))more=more.replace('<h3>','<details><summary>').replace('</h3>','</summary>')+'</details>'
 return feedback(q,v,[why],lawCard(ref,false)+more)
}

if(D.r?.end&&D.r.end<=Date.now())finish(false);else home()
function articleDate(i,n){
 if(i==9)return '本條最近發布　民國 '+(['48','48-1','52'].includes(n)?'111/05/27':'2 3 4 5 6 7 9 11 12 13 14 18-1 25 26 27 28 30 32 36 37 39 40 44 51 57 60 63 64 65 67 68 69 70'.split(' ').includes(n)?'108/10/30':['49','71'].includes(n)?'104/11/11':'091/12/30')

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
