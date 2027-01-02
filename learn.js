Q.push(...businessCases())
papers[1102]=["https://resources.3people.com.tw/RES/Files/938c7e06-6366-4adb-bbc7-56894376d707.pdf", "b0e65dc131d7a0ba9a5052cbd25529202041dc0b97cdcc16c58901443b7783e8", {"1": ["4"], "2": ["4"], "3": ["3"], "4": ["4"], "5": ["3"], "6": ["2"], "7": ["1"], "8": ["4"], "9": ["4"], "10": ["4"], "11": ["2"], "12": ["4"], "13": ["3"], "14": ["3"], "15": ["2"], "16": ["3"], "17": ["3"], "18": ["1"], "19": ["3"], "20": ["3"], "21": ["4"], "22": ["1"], "23": ["3"], "24": ["1"], "25": ["1"], "26": ["2"], "27": ["1"], "28": ["4"], "29": ["4"], "30": ["2"], "31": ["4"], "32": ["1"], "33": ["4"], "34": ["4"], "35": ["4"], "36": ["3"], "37": ["1"], "38": ["2"], "39": ["2"], "40": ["4"], "41": ["2"], "42": ["3"], "43": ["2"], "44": ["3"], "45": ["2"], "46": ["4"], "47": ["2"], "48": ["3"], "49": ["2"], "50": ["1"], "51": ["3"], "52": ["1"], "53": ["3"], "54": ["1"], "55": ["2"], "56": ["1"], "57": ["3"], "58": ["2"], "59": ["2"], "60": ["2"]}];Object.assign(refs,{"1102-1": "0:1", "1102-2": "0:4", "1102-3": "0:4", "1102-4": "0:14", "1102-5": "0:5-1", "1102-6": "0:4", "1102-7": "0:14", "1102-8": "1:2", "1102-9": "1:3", "1102-10": "1:18", "1102-11": "1:1", "1102-12": "1:29", "1102-13": "1:5", "1102-14": "1:11", "1102-15": "2:40", "1102-16": "2:1", "1102-17": "2:8", "1102-18": "2:13", "1102-19": "2:22", "1102-20": "2:4", "1102-41": "0:17", "1102-42": "0:16", "1102-43": "0:7", "1102-44": "1:19", "1102-45": "1:21", "1102-46": "1:26", "1102-47": "2:24", "1102-48": "2:27", "1102-49": "2:29", "1102-50": "2:42"})

const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),key='postal.quiz27.v1',subs=[...new Set(Q.map(q=>q[0]))],abc='ABCD',quizIds=Q.map((_,i)=>i)
let D={log:{},stars:[],days:{},essay:{},runs:[],goal:30},storeOk=true
try{Object.assign(D,JSON.parse(localStorage.getItem(key)))}catch{storeOk=false}
function save(){try{localStorage.setItem(key,JSON.stringify(D))}catch{if(storeOk)alert('此瀏覽器無法儲存進度，請先匯出備份。');storeOk=false}}
const day=()=>new Date(Date.now()+28800000).toISOString().slice(0,10),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const paths={mail:'M2 5h20v14H2z M2 5l10 8L22 5',home:'M3 10l9-8 9 8v11h-6v-7H9v7H3z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',time:'M9 2h6m-3 0v3m7 2 2-2M12 10v4l3 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',chart:'M4 20v-7m8 7V4m8 16V9',arrow:'M9 6l6 6-6 6',redo:'M3 4v6h6 M3 10a9 9 0 1 1 1 7',paper:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',bolt:'M14 2L4 14h7l-1 8 10-13h-7z'}
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const looks={rose:'奶油櫻花',tea:'奶茶日記',leaf:'森林晨光',sea:'晴空海洋',iris:'薰衣草',night:'靜謐星夜'}
const lookKey='postal.look.v1'
function setLook(k){
 document.documentElement.dataset.look=Object.hasOwn(looks,k)?k:'rose'
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--page').trim()
}
try{setLook(localStorage.getItem(lookKey))}catch{setLook('rose')}
function stylePicker(){
 const dlg=document.createElement('dialog')
 dlg.id='looks'
 dlg.innerHTML=`<div class="row"><h2>選個喜歡的風格</h2><button class="minor" id="cancelLook">取消</button></div>
 <div class="lookGrid">${Object.entries(looks).map(([k,title])=>`<button data-look="${k}" aria-pressed="${k===document.documentElement.dataset.look}"><span class="sampleLook"><i></i><i></i><i></i></span>${title}</button>`).join('')}</div>`
 document.body.appendChild(dlg)
 dlg.querySelector('#cancelLook').onclick=()=>dlg.close()
 dlg.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{
 const k=b.dataset.look
 setLook(k)
 try{localStorage.setItem(lookKey,k)}catch{alert('已套用風格，但瀏覽器無法記住這次選擇。')}
 dlg.close()
 })
 dlg.onclose=()=>dlg.remove()
 dlg.showModal()
}
paths.palette='M12 3a9 9 0 1 0 0 18c3 0 0-4 2-5s7 1 7-5c0-4-4-8-9-8ZM7 12h.4M9 8h.4M14 7.5h.4M17 11h.4'
paths.journal='M12 7Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 2v13M16 4V2m-4 1-1-2m9 2 1-1'
const art=`<svg class="art" viewBox="0 0 128 116" aria-hidden="true">
<circle cx="64" cy="60" r="53" fill="var(--surface)" opacity=".74"/>
<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><path d="M63 102Q70 74 54 46M63 96Q69 69 94 56M64 93Q54 74 31 75"/></g>
<g fill="currentColor"><path d="M63 92Q81 69 104 80Q89 99 63 92M61 84Q33 96 25 70Q46 66 61 84" opacity=".8"/><path d="M64 75Q39 75 39 56Q57 56 64 75M67 82Q60 61 76 56Q82 70 67 82" opacity=".48"/>
<g transform="translate(50 36)"><ellipse cy="-11" rx="8" ry="13"/><ellipse cy="-11" rx="8" ry="13" transform="rotate(72)"/><ellipse cy="-11" rx="8" ry="13" transform="rotate(144)"/><ellipse cy="-11" rx="8" ry="13" transform="rotate(216)"/><ellipse cy="-11" rx="8" ry="13" transform="rotate(288)"/><circle r="7" fill="#ffda89"/></g>
<path d="M86 60Q75 52 87 36L94 44L107 40Q108 65 86 60" opacity=".78"/><path fill="#dea64b" d="M84 9l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM18 45l2 6 5 1-5 2-2 5-1-5-6-2 6-1z"/></g></svg>`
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
 if(+k===1102)i=n<=7||n>=41&&n<=43?2:n<=14||n>=44&&n<=46?3:n<=20||n>=47&&n<=50?4:5
 return Q.push([subs[i],t,[a,b,c,d],papers[k][2][n][0],e,id,6,ref,[+k,n]])-1
 })
}

quizIds.push(...Object.values(sets).flat())
const tracks=[
 {t:'國文及英文',units:[6,7],w:30,desc:'閱讀、英文、短文寫作',slot:'14:35–15:35'},
 {t:'企業管理及洗錢防制',units:[0,1],w:35,desc:'企業管理大意、洗錢防制法大意',slot:'16:10–17:10'},
 {t:'郵政三法及金融科技',units:[2,3,4,5],w:35,desc:'郵政法、郵政儲金匯兌法、簡易人壽保險法、金融科技知識',slot:'13:00–14:00'}
]
const trackOf=j=>tracks.findIndex(t=>t.units.includes(subs.indexOf(Q[j][0])))
function inCounter(j){
 const [s,t,o,a,e,id,k,ref,p]=Q[j]
 if(!/^[1-4]$/.test(a)||/郵件處理規則|郵務營業規章/.test(t)||[4,5].includes(k))return false
 if(k===3)return +ref.split(':')[0]<=6
 if(k!==6)return k<3
 if(![110,111,112,114,115].includes(Math.floor(p[0]/10))||/^(9|10):/.test(ref))return false
 if(s===subs[1]&&![1141,1151].includes(p[0]))return false
 if([2,3,4].includes(subs.indexOf(s))&&![1142,1152].includes(p[0]))return false
 return true
}
const core=quizIds.filter(inCounter),coreSet=new Set(core),practice=core.filter(j=>Q[j][6]<3)
const pools=tracks.map((t,i)=>core.filter(j=>trackOf(j)===i))
function phase(date=day()){
 return date<'2027-02-01'?['打好基礎',30,0]:date<'2027-03-01'?['熟悉歷屆',50,1]:date<'2027-03-15'?['考前總複習',20,2]:date<'2027-03-21'?['輕鬆回顧',10,3]:date==='2027-03-21'?['瑜瑜，今天安心應考',0,4]:['自由練習',10,5]
}
function planHome(){
 const n=D.days[day()]||0
 return '<div class="row"><h2>三科混合刷題</h2><small>今天已練 '+n+' 題</small></div><div class="sizes">'+[5,10,20,50].map(x=>btn(x+' 題','quickRound('+x+')',x===10?'primary':'outline')).join('')+'</div><small>選題數直接開始，三科自動搭配，答完即看解析。</small>'
}
function planPage(){
 const p=phase()[2]
 show(btn('‹ 首頁','home()','minor')+'<h1>櫃台業務 · 讀書安排</h1><p>優先安排待複習、沒把握和常考弱項，也會挑同考點的新題。每次練一小組就好。'+(p===4?'今天安心應考，憲憲替妳加油。':'')+'</p>'+[
 ['1/2–1/31','打好基礎 · 每天 30 題','先看觀念和法條，再用題目確認自己懂了什麼。','quickRound(10)'],
 ['2/1–2/28','熟悉歷屆 · 每天 50 題','選近年題練手感，留意題幹裡的例外。',"brush28({source:'0',year:'all',mode:'random',subject:null,count:50})".replaceAll("'", '&quot;')],
 ['3/1–3/14','考前總複習 · 每天 20 題','先訂正弱項。有整段時間時，試著完成三節模考。','exam()'],
 ['3/15–3/20','輕鬆回顧 · 每天 10 題','看看收藏和曾經卡住的題目，早點休息。','review()']
 ].map(([date,t,h,f],i)=>item(i===2?'time':'book',(p===i?'目前 · ':'')+date+'<br>'+t,h,f,i)).join('')+btn('調整每日題數','record()','minor')+item('pen','短文練筆','每週挑一題，練習寫出觀點、例子與結尾。','essay(0)')+examInfo(),0)
}
// Correct the extracted text and article links without changing persisted IDs.
for(const [i,word,split] of [[12,'consequencescarefully','consequences carefully'],[13,'firstimpression','first impression'],[14,'noisyneighbors','noisy neighbors'],[18,'fromaround','from around']]){
 const row=decks[1140][i-1]
 Q[sets[1140][i-1]][1]=row[1]=row[1].replace(word,split)
}
for(const [k,i,law] of [[1141,48,'4:2'],[1142,14,'2:17']]){
 refs[k+'-'+i]=Q[sets[k][i-1]][7]=law
}
Q[sets[1140][10]][4]=decks[1140][10][6]='這裡 balance 是動詞。把時間分給工作、家庭與興趣，重點在三者兼顧。'
const reserved14=[["6", "閱讀推論", "「她把常見問題印在號碼牌背面。月底統計，詢問次數減少，平均候時卻沒縮短。」依文意，何者有直接證據支持？", "來客人數下滑", "詢問減少未伴隨候時縮短", "承辦人數不足", "印刷費高於效益", "2", "兩項觀察可以並列，不能據此判定原因。人數、成本與人力配置都未提供，不能自行補成結論。"], ["7", "英文文法", "By the time the branch opened yesterday, the courier ___ the documents at the front desk.", "leaves", "has left", "had left", "will leave", "3", "opened 是過去的時間點，文件在開門前就已放好。兩個過去動作中較早完成的動作用 had 加過去分詞，leave 的過去分詞為 left。"], ["7", "英文詞彙", "Please ___ your receipt until the refund appears on your statement.", "retain", "resign", "recruit", "reduce", "1", "until 表示保留到退款入帳為止。retain 是保留，resign 是辭職，recruit 是招募，reduce 是減少，後三者都不符合收據的用途。"], ["0", "管理功能", "主管先訂下等候八分鐘的標準。月底發現實際平均為十一分鐘，便查找瓶頸並調整流程。最後比對與修正屬於哪項管理功能？", "規劃", "組織", "領導", "控制", "4", "標準在事前就訂好了。最後一步把實績與標準比較，找出三分鐘差距再修正，屬控制。若問最初設定目標，才是規劃。"], ["0", "損益兩平", "某服務每筆收 85 元，每筆變動成本 55 元，每月固定成本 54,000 元。收支恰好相抵時，每月應完成幾筆？", "900", "1800", "1200", "2700", "2", "每筆能分攤固定成本的金額是 85 減 55，等於 30 元。54,000 除以 30 得 1,800 筆，驗算總收入和總成本皆為 153,000 元。"], ["1", "確認客戶身分", "有人希望用別名建立金融業務關係，主張只辦小額業務。依金融機構防制洗錢辦法，何者正確？", "主管核准即可", "限額後可匿名", "不得以假名建立關係", "首次交易可用假名", "3", "第 3 條把匿名或假名往來列為禁止事項。交易門檻另有用途，不能拿來免除建立業務關係時的身分確認。", "4:3"], ["2", "郵件分類", "同事整理「函件」清單，列出郵簡、包裹、明信片及小包。依郵政法第 4 條，哪一項應移出清單？", "郵簡", "包裹", "明信片", "小包", "2", "小包雖能裝物品，法定分類仍歸入函件。包裹另列，判題時要按法定名稱區分，不能只看內容物。", "0:4"], ["4", "保險費", "簡易人壽保險的保險人想向要保人追討保險費。依簡易人壽保險法第 12 條，哪種方式受明文禁止？", "提起訴訟請求交付保費", "提供繳費通知", "說明繳費管道", "提醒繳費期限", "1", "第 12 條限制的是以訴訟請求保險費。不要把這項限制擴大為不能通知或催告，保費未繳對契約效力的影響還要另查相關條文。", "2:12"], ["5", "雲端運算", "金融機構租用虛擬主機，自行安裝作業系統、資料庫與應用程式。供應商主要提供哪一層服務？", "SaaS", "PaaS", "BaaS（銀行即服務）", "IaaS", "4", "判斷誰管理作業系統。客戶自己維護系統，只向外租基礎運算資源，符合 IaaS。PaaS 連平台環境也代管，SaaS 則直接使用軟體。"], ["5", "生物辨識", "本人使用人臉驗證，因光線不足而被系統判為他人。此例最直接影響哪一指標？", "錯誤接受率", "交易周轉率", "錯誤拒絕率", "資本適足率", "3", "本人遭拒是錯誤拒絕。冒名者通過才是錯誤接受。先分清受測者身分，再核對系統結果。"], ["6", "閱讀推論", "「好的指引像扶手，需要時伸手就能碰到，卻不替人走路。」這句話最強調何者？", "協助應保留自主性", "標準化可取代判斷", "凡事都應代辦", "熟練後不得求助", "1", "扶手提供支持，走路的仍是使用者。後半句排除全程代辦，前半句也沒有禁止熟練的人求助。"], ["7", "英文文法", "Neither the manager nor the two assistants ___ available at the moment.", "is", "was", "has been", "are", "4", "neither A nor B 連接主詞時，動詞通常與較近的 B 一致。此處是複數 assistants，且 at the moment 表示現在，所以選 are。"], ["7", "英文閱讀", "Notice: Parcels collected after 4 p.m. on Friday will be dispatched on Monday. A parcel is collected at 4:20 p.m. on Friday. What does the notice establish?", "It will arrive on Friday.", "It will be sent on Monday.", "It will arrive on Monday.", "It must be collected again.", "2", "4:20 晚於四點，符合公告條件。dispatch 指寄發，並未保證送達日期，也沒有要求重新收件。"], ["0", "產品生命週期", "某服務連三年使用量為 80、110、112 萬次，市場已趨飽和，企業主要靠差異化維持市占。最符合哪個階段？", "導入期", "成長期", "成熟期", "衰退期", "3", "使用量仍上升，但增量由 30 萬縮至 2 萬。市場飽和與成長放緩共同支持成熟期，不能把成長變慢誤認為銷量下降。"], ["0", "存貨管理", "某據點每個工作日平均使用 42 個紙箱，補貨需 6 個工作日，另留安全存量 36 個。連續盤存下，存貨位置降至多少個應下單？", "216", "252", "288", "324", "3", "前置期間需求為 42 × 6 ＝ 252 個，還要加 36 個安全存量。252 只夠平均需求，216 則誤把安全存量扣掉。"], ["1", "持續審查", "已往來多年的客戶，其身分與背景資訊發生重大變動。依金融機構防制洗錢辦法，應採取何種作法？", "等客戶結清後再審查", "僅新客戶需審查", "一定等到年度定期審查", "將重大變動視為審查時機", "4", "第 5 條的持續審查兼有定期與事件觸發兩種時機。已知重大變動時要檢視既有資料是否足夠，不能一律等到下個固定日期。", "4:5"], ["2", "郵件補償", "快捷郵件遞送延誤，寄件人僅就延誤請求補償。依郵政法第 29 條第 1 項第 3 款，須查明何事？", "內裝物價值超過郵資", "延誤係中華郵政公司過失所致", "收件人已支付郵資", "寄件人已另辦保價", "2", "該款處理限時及快捷郵件的延誤，要查明延誤原因。保價與物品價值涉及別的問題，不能代替過失要件。", "0:29"], ["3", "立法目的", "某份簡報要在「郵政儲金匯兌法第 1 條」下列出一項明文立法目的。哪句最合適？", "鼓勵國民儲蓄並促進資本形成", "制定印花稅率", "統一各銀行的存款利率", "規範快遞車輛路線", "1", "先看規範對象是儲金與匯兌。第 1 條兼顧儲蓄、資本形成、便利與安全，並未授權統一銀行利率，也不處理稅率或運輸路線。", "1:1"], ["5", "開放銀行", "顧客授權記帳服務透過銀行指定介面讀取交易明細，不授權轉帳。此模式最符合何者？", "工作量證明", "現金代收", "封閉式電子票證", "開放銀行 API", "4", "重點在授權範圍與標準介面。讀取資料不代表取得付款權限，區塊鏈共識和票證都無法解釋這種分項授權。"], ["5", "人工智慧", "研究人員用已標記「詐騙」與「正常」的歷史交易訓練模型，預測新交易的類別。屬何種方法？", "非監督式分群", "監督式分類", "資料壓縮", "隨機抽樣", "2", "訓練資料已有正確類別，模型從標記學習。若只有交易特徵，要自行找相似群體，才更接近非監督式分群。"], ["6", "閱讀推論", "「公告寫得愈短，來電卻愈多。原來刪去的那行，正是大家想知道的例外。」作者最可能同意何者？", "例外應一律另行收費", "來電多表示服務更好", "文字精簡仍須保留關鍵條件", "公告應盡量增加字數", "3", "來電增加的原因是漏掉必要條件，不能推出文字愈多愈好。重點是資訊是否完整，以及讀者能否據以判斷。"], ["7", "英文文法", "The clerk suggested ___ a copy of the receipt for future reference.", "keeping", "to keep", "keep", "kept", "1", "suggest 後面直接接動作時可用動名詞 keeping。也能用完整的 that 子句，但此處沒有子句主詞，不能直接接 to keep。"], ["7", "英文詞彙", "The second notice replaces the first one. Which word is closest in meaning to replaces here?", "confirms", "delays", "supersedes", "copies", "3", "supersede 表示新文件取代舊文件。confirm 是確認，delay 是延後，copy 是複製，都沒有舊版被取代的意思。"], ["0", "激勵理論", "主管承諾達成目標就能獲獎。員工相信自己能達標，也渴望獎品，卻不相信主管會兌現。按期望理論，哪項最弱？", "努力帶來績效的期望", "績效帶來報酬的工具性", "報酬對自己的價值", "完成工作所需的技能", "2", "員工相信努力能有成果，且重視獎品。斷在績效與獎勵之間，代表工具性低。把努力、績效、報酬依序連起來即可判斷。"], ["0", "管理功能", "主管把窗口工作分成諮詢、收件與覆核，並明訂各職位可以核准的事項。最直接屬於哪項管理功能？", "控制", "領導", "規劃", "組織", "4", "題幹的動作是分工與授權，兩者都在建立工作結構。規劃著重目標與方案，領導著重激勵，控制則需比較實績與標準。"], ["1", "確認客戶身分", "客戶辦理數筆顯有關聯的臨時性交易，單筆均低於身分確認門檻，合計已達法定門檻。依金融機構防制洗錢辦法第 3 條，如何判斷？", "合計已達門檻，應確認身分", "僅看最大一筆", "必須每筆都達門檻", "等年度結算才合計", "1", "關鍵是交易顯有關聯，這時須考慮合計金額。若只看單筆，會漏掉條文明定的合併判斷條件。", "4:3"], ["2", "郵費與郵票", "中華郵政公司已擬訂新郵票的式樣、圖案及價格。依郵政法第 16 條，報請主管機關層轉後，由何機關核定？", "立法院", "行政院", "考試院", "地方政府", "2", "把擬訂、層轉、核定分開。公司負責擬訂，主管機關負責層轉，最後由行政院核定；題目只問最後一站。", "0:16"], ["2", "郵件補償", "某保價郵件一部毀損，收件人收下剩餘部分並聲明保留求償權。依郵政法第 29 條，何者正確？", "收下即一律放棄權利", "須等全部遺失才可請求", "僅主管機關能請求", "收件人得依該情形行使求償權", "4", "第 2 項另列收件人能行使權利的情形。本例同時具備一部毀損、收受其餘部分及聲明保留，無須把另一款的授權證據也當成必要條件。", "0:29"], ["5", "支付科技", "手機付款時，商店收到替代卡號的代碼，原始卡號未直接交給商店。此設計最符合何種技術？", "代碼化（Tokenization）", "光學辨識", "資料分群", "語音辨識", "1", "代碼化用替代值降低原始卡號在交易環境中的暴露。辨識技術負責讀取或判別資料，分群則找相似樣本，目的都不同。"], ["5", "資訊安全", "某系統原本只用密碼登入。再增加下列哪一項，最明確構成兩種不同類別的驗證因素？", "再輸入一組固定密碼", "回答兒時住址", "以指紋辨識本人", "再輸入自訂提示答案", "3", "密碼、住址與提示答案都屬知識因素。指紋屬生物特徵，和密碼分屬兩類。要看因素種類，不能只數輸入次數。"]].map(([u,name,t,a,b,c,d,key,e,ref],i)=>Q.push([subs[+u],t,[a,b,c,d],key,e,'cold14-'+i,7,ref,name])-1)
// Append after reserved questions to preserve every saved numeric id.
decks[1000][4][1]=Q[sets[1000][4]][1]=decks[1000][4][1].replace(/\uf3fe/g,'').trim()
const plain15={"0:4": "函件是大類，信函是其中一種。先看有沒有交寄，再比對用途、包裝和是否指定收件人。", "0:17": "廢止前一個月公告並停售，廢止後六個月內換新票。前後兩段都以廢止日為界。", "0:14": "先看是否屬第 6 條第 1 項限定遞送的文件。這類資費由公司擬、主管機關核定，其他郵件由公司自訂。舊題要對照當年的範圍。", "0:16": "郵票只是已付郵資的證明之一。問到郵票發行，則依序看公司擬訂、主管機關轉報、行政院核定。", "0:12": "五歲孩子自己寄信，郵局可以受理。關鍵是對中華郵政辦理郵政事務，不能把這個例外推到一般買賣。", "0:5": "先認六類本業，再看受託或相關投資。後者須經交通部核定，不能只因事業和郵政有關就直接辦理。", "0:13": "先查有無公約或協定。若與郵政法衝突，國際郵件事務是例外，其他情形優先用郵政法。", "0:9": "免稅要看是否用於遞送郵件，不能推到公司所有業務。若問海難，另記郵件不分擔共同海損。", "0:22": "先按址投遞，法定例外另看。無法投遞先退寄件人，連退還也做不到才公告招領。", "0:36": "把製造假符誌和使用假符誌分開。前者看偽造、變造，後者看行使或為行使而收集、交付，刑度不同。", "0:34": "要求補償從交寄日起算六個月。這段時間內曾向中華郵政查詢該郵件，也算已經提出請求。", "0:35": "補償金已確定，接下來是領錢。從受領人收到通知起算五年，別從寄件日開始算。", "1:19": "分開記戶數與利息。存簿儲金原則上一人或一團體一戶，超過計息限額的部分不給利息。另查特殊機構的例外。", "1:11": "第三人想凍結交易，要有法院裁判、檢察機關書面通知或其他法律依據。若題目改問資料保密，另看法律或金管會的例外規定。", "1:26": "先確認被處罰的是中華郵政公司，再對照列舉違規行為。這一條的罰鍰區間是新臺幣 30 萬到 150 萬元。", "1:18": "看資金來自郵政儲金還是簡易壽險。儲金可轉存、投資特定證券等，逐項核對標的，別直接套用壽險規定。", "1:21": "國內和國際匯兌都有票匯、電匯。電匯是憑證規則的例外，其他情況要認郵政匯票或郵政禮券。", "1:3": "存簿看隨時存提，定期看期間限制，劃撥看帳戶能做的交易。遇到「只能憑紙本」時，留意是否也允許約定方式。", "1:22": "先找匯票發票日，從那天算三年。收到匯票、第一次去郵局都不會改變起算點。", "1:25": "國際匯兌先找萬國郵政聯盟的協定與細則，或雙邊協定。沒有規定的地方再回到郵政儲金匯兌法。", "1:4": "分辨匯款往哪裡走。國際匯兌包括匯至國外和從通匯國匯入兩個方向，別漏掉後者。", "1:1": "立法目的分成儲蓄與資本形成、民眾便利與安全。遇到本法沒規定的事項，再看其他法律。", "1:9": "比較利率要用同一把尺，所以以年率為準。再看揭示地點，條文要求在營業場所公開。", "2:7": "看清楚是被保險人還是要保人。未滿十五歲要分開看健康、喪葬費用與其他死亡給付，早期題目的給付規定可能已改變。", "2:13": "同一個繳費日開始算。一個月沒繳，保險人應在十日內催告。三個月寬限期也從當期繳費日起算，不能再多加一個月。", "2:5": "保額上下限由交通部會同金管會訂定。超過限額只影響超過部分，該部分保費無息退還。", "2:27": "先認明是簡易壽險資金。存款以外要看本條引用的保險法範圍和另行核可的用途，別套用郵政儲金的投資清單。", "2:8": "第三人投保要有被保險人書面同意並約定保額。撤銷時也要書面通知，兩個收件人是保險人及要保人。", "2:18": "看是誰主動結束契約。要保人隨時能聲明終止，效力只往後，先前有效的期間仍然算數。", "2:23": "先檢查保費是否付足一年，再看能借多少。上限看保單價值準備金，未清償本息會從應給付金額扣抵。", "2:4": "主約分生存、死亡、生死合險。健康和傷害可以用附約辦理，判斷時先圈出題目問主約還是附約。", "2:2": "中華郵政經營時由交通部主管，金管會監督業務。若換其他保險業者，主管機關改看金管會。", "2:14": "停效後兩年內可申請復效。獲同意後，回到繳清應繳保費和利息的那天生效，別選申請日。", "2:16": "解除權有兩個時間點。知道解除原因後一個月內要行使。訂約或復效到事故發生已滿兩年，即使有原因也不能解除。"}
const supplement15={"1150":{"paper":["https://svc.tabf.org.tw/_File/Download/116post02/HistoryPaper/15657518220.pdf","a4e1b1a1f6ce3d214ef2196c68eefef58c77cd9435dd4ee540fd39066daa1069",{"1":["4"],"2":["2"],"3":["1"],"4":["3"],"5":["3"],"6":["3"],"7":["2"],"8":["4"],"9":["2"],"10":["3"],"11":["2"],"12":["4"],"13":["2"],"14":["4"],"15":["4"],"16":["4"],"17":["1"],"18":["1"],"19":["1"],"20":["3"],"21":["2"],"22":["3"],"23":["1"],"24":["3"],"25":["1"],"26":["3"],"27":["2"],"28":["2"],"29":["4"],"30":["1"],"31":["1"],"32":["2"],"33":["3"],"34":["4"],"35":["2"]}],"rows":[["生乎吾前，其聞道也，固先乎吾，吾從而師之；生乎吾後，其聞道也，亦先乎吾，吾從而師之。吾師道也，夫庸知其年之先後生於吾乎？是故無貴、無賤、無長、無少，道之所存，師之所存也。嗟乎！師道之不傳也久矣！欲人之無惑也難矣！古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師。是故聖益聖，愚益愚，聖人之所以為聖，愚人之所以為愚，其皆出於此乎？愛其子，擇師而教之，於其身也則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道、解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。（節錄自韓愈〈師說〉）","由「是故無貴、無賤、無長、無少，道之所存，師之所存也。」可知韓愈認為擇師問學的標準是什麼？","職業貴賤","年齡大小","品行好壞","聞道與否","擇師看誰先懂。|把「無貴、無賤、無長、無少」逐一消去，身分和年齡都不能當標準；剩下的「道」就是學問所在。",false],["生乎吾前，其聞道也，固先乎吾，吾從而師之；生乎吾後，其聞道也，亦先乎吾，吾從而師之。吾師道也，夫庸知其年之先後生於吾乎？是故無貴、無賤、無長、無少，道之所存，師之所存也。嗟乎！師道之不傳也久矣！欲人之無惑也難矣！古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師。是故聖益聖，愚益愚，聖人之所以為聖，愚人之所以為愚，其皆出於此乎？愛其子，擇師而教之，於其身也則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道、解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。（節錄自韓愈〈師說〉）","韓愈認為「聖人之所以為聖，愚人之所以為愚」的關鍵何在？","天資決定成就","是否從師問學","家庭教育影響","學校升學比率","差別在肯不肯問。|聖人本已高明，仍向老師請教；一般人反而以求教為恥。兩組人物對照，關鍵是學習態度。",false],["生乎吾前，其聞道也，固先乎吾，吾從而師之；生乎吾後，其聞道也，亦先乎吾，吾從而師之。吾師道也，夫庸知其年之先後生於吾乎？是故無貴、無賤、無長、無少，道之所存，師之所存也。嗟乎！師道之不傳也久矣！欲人之無惑也難矣！古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師。是故聖益聖，愚益愚，聖人之所以為聖，愚人之所以為愚，其皆出於此乎？愛其子，擇師而教之，於其身也則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道、解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。（節錄自韓愈〈師說〉）","下列甲、乙、丙三句中「師」字的詞性，依序何者正確？ \n甲、吾「師」道也，夫庸知其年之先後生於吾乎\n乙、「師」道之不傳也久矣\n丙、或「師」焉，或不焉","動詞／形容詞／動詞","名詞／名詞／動詞","動詞／名詞／名詞","名詞／形容詞／動詞","先找動作，再看修飾。|「吾師道」是我學道；「師道」的師修飾道，依本題判為形容詞；「或師焉」指跟老師學，又是動詞。",false],["生乎吾前，其聞道也，固先乎吾，吾從而師之；生乎吾後，其聞道也，亦先乎吾，吾從而師之。吾師道也，夫庸知其年之先後生於吾乎？是故無貴、無賤、無長、無少，道之所存，師之所存也。嗟乎！師道之不傳也久矣！欲人之無惑也難矣！古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師。是故聖益聖，愚益愚，聖人之所以為聖，愚人之所以為愚，其皆出於此乎？愛其子，擇師而教之，於其身也則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道、解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。（節錄自韓愈〈師說〉）","下列成語何者最適合形容士大夫「句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也」的行為？","以身作則","不求甚解","本末倒置","嚴師為難","抓小放大，本末倒置。|肯學斷句，卻放著真正的疑惑不解。題幹強調輕重顛倒，比單說學得不透徹更準確。",false],["生乎吾前，其聞道也，固先乎吾，吾從而師之；生乎吾後，其聞道也，亦先乎吾，吾從而師之。吾師道也，夫庸知其年之先後生於吾乎？是故無貴、無賤、無長、無少，道之所存，師之所存也。嗟乎！師道之不傳也久矣！欲人之無惑也難矣！古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師。是故聖益聖，愚益愚，聖人之所以為聖，愚人之所以為愚，其皆出於此乎？愛其子，擇師而教之，於其身也則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道、解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。（節錄自韓愈〈師說〉）","下列「」中詞語的古今義，何者前後意義相同？","「小學」而大遺／「小學」教育是奠定兒童品格的最佳時機","阡陌「交通」，雞犬相聞／遵守「交通」規則，生命才有保障","結髮為「妻子」，席不暖君床／他和「妻子」伉儷情深，令人稱羨","若舍鄭以為東道主，「行李」之往來，共其乏困／搭機時要注意手提「行李」的相關規範","同一個詞要放回原句。|「結髮」和「伉儷」都指夫妻，兩處妻子都指配偶。古文的行李可指使者，交通指交錯相通，小學則指小處學習。",false],["從《紅樓夢》裡的「靠色」說起，我想到青的種種模樣。雨停雲散，天空正是「□□□□」。李白用「□□□□暮成雪」形容黑髮轉白。想到色彩，也記起藤椅上的微風、花生的鹹香和雨夜流動的霓虹。我讀《夜航船》也隨興，一次翻一小段便能放下，想想這是否也接近「應無所住」。不拘泥於次序，留心生活，平凡小事也有美。","閱讀上文，文中□□□□處，依次應填入的詞語應為：","受到青睞／丹青妙手","青黃不接／青出於藍","雨過天青／朝如青絲","黃卷青燈／青梅竹馬","先看天空，再看頭髮。|雨後天空對應雨過天青；李白以青絲比喻黑髮。兩個空格各自有線索，不能只挑含「青」的詞。",true],["從《紅樓夢》裡的「靠色」說起，我想到青的種種模樣。雨停雲散，天空正是「□□□□」。李白用「□□□□暮成雪」形容黑髮轉白。想到色彩，也記起藤椅上的微風、花生的鹹香和雨夜流動的霓虹。我讀《夜航船》也隨興，一次翻一小段便能放下，想想這是否也接近「應無所住」。不拘泥於次序，留心生活，平凡小事也有美。","有關本文寫作手法的分析，下列敘述何者正確？","引用《紅樓夢》中對顏色的描述，帶出文字未能完整呈現生活感受的無奈與遺憾","先由形容青色開展，轉入生活的感官經驗，進而引發在自然、日常中體悟的哲思","以孟子之言對比今人語言乏味，生活充斥著貧乏文字，使人難以感受自然的美好","以大量激問，促使讀者省思唯有放下名利，才能感受季節變化及悠閒生活的充實","看文章怎麼轉彎。|先談顏色，再寫日常感受，最後才是生活體悟。只抓開頭的小說，會忽略後半段的主旨。",true],["從《紅樓夢》裡的「靠色」說起，我想到青的種種模樣。雨停雲散，天空正是「□□□□」。李白用「□□□□暮成雪」形容黑髮轉白。想到色彩，也記起藤椅上的微風、花生的鹹香和雨夜流動的霓虹。我讀《夜航船》也隨興，一次翻一小段便能放下，想想這是否也接近「應無所住」。不拘泥於次序，留心生活，平凡小事也有美。","有關「一段一段，隨時可以拿起，也隨時可以放下，沒有一定的章法連貫，不知道能不能多懂一點『應無所住』」說明，下列何者最符合作者的用意？","沒有一定的章法，除了指《夜航船》一書的特色，也指脫離城市章法的鄉居生活","拿起、放下是隨興所至的閱讀習慣，唯有隨意，才能感同身受書籍蘊含真情實意","作者以不確定的語氣，呈現自然、文學薫陶之中，逐漸養成求知所渴的學習態度","由「應無所住」可知作者不執著於形式、規律，閱讀已化為一種生活哲學的實踐","拿得起，也放得下。|閱讀不必拘泥固定次序，這種自在延伸到生活態度。「唯有」把個人經驗說成唯一方法，語氣太滿。",true],["從《紅樓夢》裡的「靠色」說起，我想到青的種種模樣。雨停雲散，天空正是「□□□□」。李白用「□□□□暮成雪」形容黑髮轉白。想到色彩，也記起藤椅上的微風、花生的鹹香和雨夜流動的霓虹。我讀《夜航船》也隨興，一次翻一小段便能放下，想想這是否也接近「應無所住」。不拘泥於次序，留心生活，平凡小事也有美。","下列哪一句話最能呼應本文作者的想法？","當你開始踏上旅途，路就會自己展開","人生在世，若有閒情逸致，處處皆風景","把臉一直向著陽光，這樣就不會見到陰影","對未來的最好準備，就是以積極態度面對現在","景色就在日常。|文中不必遠行就能感受身邊的美。選項也要同時說出「有閒心」和「日常處處可欣賞」。",true],["從《紅樓夢》裡的「靠色」說起，我想到青的種種模樣。雨停雲散，天空正是「□□□□」。李白用「□□□□暮成雪」形容黑髮轉白。想到色彩，也記起藤椅上的微風、花生的鹹香和雨夜流動的霓虹。我讀《夜航船》也隨興，一次翻一小段便能放下，想想這是否也接近「應無所住」。不拘泥於次序，留心生活，平凡小事也有美。","有關甲、乙二項看法是否符合本文觀點，最適當的研判選項是：\n甲、在微風中，享受坐在藤椅上吃著鹽水花生的時光；或是欣賞雨夜的霓虹燈，既充實了感官，也充實了心靈。\n乙、正因有花落的遺憾，才顯出花開的美好，唯有感謝可憎與乏味的存在，才能發現日常隱而不顯的美好價值。","甲、乙皆符合","甲、乙皆不符合","甲符合，乙不符合","甲不符合，乙符合","甲是舉例，乙多加了條件。|甲把感官享受延伸至心靈，符合文意。乙用「唯有」添加必要條件，文中沒有這項限制。",true],["","Many parents hope that going to university might broaden their children’s _____.","composers","horizons","facilities","pioneers","開拓眼界用 broaden horizons。|horizon 本指地平線，複數可指眼界。大學教育讓人接觸更多可能，和 broaden 搭配最自然。",false],["","Every year, students in Taiwan are required to have an earthquake drill to learn how to keep safe during _____.","resolutions","comments","proposals","emergencies","先想演練為了什麼。|emergency 是緊急狀況，複數變成 emergencies。題意是事先準備，以便真正有狀況時能應對。",false],["","Lisa has trouble _____ to her new life in France due to cultural differences and language barriers.","appealing","adapting","undergoing","involving","適應新生活用 adapt to。|have trouble 後面接動名詞，所以用 adapting；後面的 to 連接要適應的環境。",false],["","With the rise of AI, some worry that machines may one day _____ human jobs in certain industries.","induce","repair","export","replace","機器接手人的工作。|replace 表示取代，後接被取代的人或事物。情態動詞 may 後用原形，one day 只是時間提示。",false],["","More and more young people are choosing a vegetarian diet because of their attention to animal _____.","coupon","wonder","fortune","welfare","動物福祉是 animal welfare。|welfare 指健康與生活狀況。從選擇素食的動機判斷，題目關心的是動物如何被對待。",false],["","The rapid spread of misinformation on social media has raised concerns about its negative _____ on young people’s critical thinking.","schedule","conflict","budget","impact","影響某事用 have an impact on。|先找動詞 have 和介系詞 on，中間需要表示影響的名詞。把整組搭配一起記。",false],["","Instead of throwing away old clothes, many people choose to donate them, showing their growing awareness of _____ consumption.","sustainable","traditional","fashionable","temporary","舊衣再使用，減少浪費。|sustainable 表示可持續的。前文以再利用取代丟棄，提示的是長期減少資源消耗。",false],["","John sounded very _____ when we spoke on the phone yesterday.","sad and depressed","sadly and depressed","sad and depress","sadly and depressing","sound 後面描述人的狀態。|sound 在這裡是連綴動詞，後面用形容詞。sad 和 depressed 平行，描述電話那頭的人聽來如何。",false],["","_____ the map upside down, Cindy couldn’t figure out where to go.","Holding","To hold","Held","Hold","地圖是 Cindy 拿的。|主詞主動拿著地圖，分詞用 Holding。Held 會讓主詞變成被拿著的對象。",false],["","The biggest library _____ our city owns is located on the main campus of our university.","who","what","that","whose","最高級後常用 that。|先行詞是被 biggest 修飾的 library，後面 our city owns 缺受詞；關係代名詞代回去就是城市擁有的圖書館。",false],["","_____ sunglasses are often regarded as a fashionable addition, they have a purpose that goes beyond just appearance.","Thanks to","While","As soon as","Unless","前後是讓步關係。|前半說墨鏡是時尚配件，後半說它還有實用功能。While 在這裡可譯成「雖然」，並連接完整子句。",false],["","_____ up in a small village near the sea, Tom is very good at water sports.","Grew","To grow","Growing","Grown","長大的人是 Tom。|把開頭還原成 Tom grew up。改成主動分詞片語用 Growing up，單獨用 grew 會多出一個沒有連接詞的動詞。",false],["","At the zoo, the children gazed at the cute pandas with their eyes _____.","wide open","to open wide","widely opening","opened widely","眼睛睜大用 wide open。|with 加名詞再加狀態。open 描述眼睛，wide 表示張開的程度；widely 常用來表達範圍廣泛。",false],["","Jason prefers _____ at home and reading a book to going out on weekends.","stay","to stay","staying","stayed","prefer A to B，兩邊形式平行。|後面是 going，前面與 reading 並列也應是 staying。這裡的 to 是介系詞。",false],["","Having _____ the novel before, she was able to give a detailed presentation in class.","read","reading","reads","to read","Having 後接過去分詞。|先讀完小說，才做報告。read 的原形和過去分詞拼法相同，此處發音同 red。",false],["It was in the sixteenth century [26] coffee became popular in the city. At first only the wealthy could enjoy it. Soon, [27], the drink was within everyone’s reach. In a wedding custom the bride puts salt in the groom’s cup, [28] the coffee unpleasant. Some readers of fortunes turn the cup over. [29] the grounds dry, they study the patterns. Are you [30] for a cup?","請選出第 26 格最合適的答案。","which","where","that","then","強調時間用 It was … that。|先拿掉強調句框架，剩下的句子仍完整。時間雖然是焦點，空格仍用 that 接續。",true],["It was in the sixteenth century [26] coffee became popular in the city. At first only the wealthy could enjoy it. Soon, [27], the drink was within everyone’s reach. In a wedding custom the bride puts salt in the groom’s cup, [28] the coffee unpleasant. Some readers of fortunes turn the cup over. [29] the grounds dry, they study the patterns. Are you [30] for a cup?","請選出第 27 格最合適的答案。","in addition","however","for instance","by the way","從少數人到大眾，語意轉折。|起先只有上層人士能喝，後來人人都能享用。however 放在逗號之間，提示前後不同。",true],["It was in the sixteenth century [26] coffee became popular in the city. At first only the wealthy could enjoy it. Soon, [27], the drink was within everyone’s reach. In a wedding custom the bride puts salt in the groom’s cup, [28] the coffee unpleasant. Some readers of fortunes turn the cup over. [29] the grounds dry, they study the patterns. Are you [30] for a cup?","請選出第 28 格最合適的答案。","makes","making","that makes","and made","前面加鹽，後面寫結果。|逗號前已是完整子句，making 接續表示前一動作造成的結果，意為使味道變差。",true],["It was in the sixteenth century [26] coffee became popular in the city. At first only the wealthy could enjoy it. Soon, [27], the drink was within everyone’s reach. In a wedding custom the bride puts salt in the groom’s cup, [28] the coffee unpleasant. Some readers of fortunes turn the cup over. [29] the grounds dry, they study the patterns. Are you [30] for a cup?","請選出第 29 格最合適的答案。","Only when","Because of","Upon","Once","一旦乾了，就能看。|空格後是完整的主詞和動詞，Once 可引導時間子句。Upon 和 Because of 後面通常要接名詞或動名詞。",true],["It was in the sixteenth century [26] coffee became popular in the city. At first only the wealthy could enjoy it. Soon, [27], the drink was within everyone’s reach. In a wedding custom the bride puts salt in the groom’s cup, [28] the coffee unpleasant. Some readers of fortunes turn the cup over. [29] the grounds dry, they study the patterns. Are you [30] for a cup?","請選出第 30 格最合適的答案。","in the mood","around the corner","in comparison","on the basis","想來點什麼用 in the mood for。|先看到後面的 for，再代入「有興致喝咖啡」。整組片語一起記，比單背 mood 容易。",true],["Free plastic bags once polluted Taiwan’s waterways and harmed wildlife because they took so long to break down. Shoppers initially objected when stores started charging for bags in 2002. They later brought reusable bags and disposable bag use fell by more than half. Another goal was to generate 20% of electricity from renewable sources by 2025. The actual share is not given here. Many small choices such as saving energy or carrying a cup can together protect the environment.","What environmental issue did Taiwan face before the plastic bag policy?","Plastic bags caused serious pollution.","Shoppers lacked reusable bags.","Renewable energy was too expensive.","Shops refused to sell plastic products.","先找收費前的情況。|問題問過去的環境問題，免費袋子大量遭丟棄，且難分解。後來的能源目標不是當時的污染原因。",true],["Free plastic bags once polluted Taiwan’s waterways and harmed wildlife because they took so long to break down. Shoppers initially objected when stores started charging for bags in 2002. They later brought reusable bags and disposable bag use fell by more than half. Another goal was to generate 20% of electricity from renewable sources by 2025. The actual share is not given here. Many small choices such as saving energy or carrying a cup can together protect the environment.","How did many people feel when the government first charged for plastic bags?","They welcomed the idea right away.","They resisted it at first.","They were completely indifferent.","They immediately stopped using plastic bags.","先抗拒，後習慣。|題目限定一開始的反應。後來自備袋子的行為不能倒推成政策剛推動就受到歡迎。",true],["Free plastic bags once polluted Taiwan’s waterways and harmed wildlife because they took so long to break down. Shoppers initially objected when stores started charging for bags in 2002. They later brought reusable bags and disposable bag use fell by more than half. Another goal was to generate 20% of electricity from renewable sources by 2025. The actual share is not given here. Many small choices such as saving energy or carrying a cup can together protect the environment.","According to the passage, what is Taiwan’s renewable energy goal for 2025?","To replace all electricity with solar power.","To stop building wind turbines along the coast.","To produce 20% of electricity from renewable sources.","To close down all nuclear power plants.","目標不等於已達成。|文中把 20% 當成當時設定的發電占比目標。這是閱讀題，不能把目標當作實際發電統計。",true],["Free plastic bags once polluted Taiwan’s waterways and harmed wildlife because they took so long to break down. Shoppers initially objected when stores started charging for bags in 2002. They later brought reusable bags and disposable bag use fell by more than half. Another goal was to generate 20% of electricity from renewable sources by 2025. The actual share is not given here. Many small choices such as saving energy or carrying a cup can together protect the environment.","What does the passage suggest about small individual actions, such as bringing a reusable cup?","They are meaningless compared to government policies.","They are unnecessary if renewable energy is developed.","They save money but have no effect on the environment.","They can contribute to larger environmental change.","小行動累積成大改變。|自備杯子、隨手節電是例子。結論要能涵蓋兩者，重點是許多人持續做帶來的共同效果。",true],["Free plastic bags once polluted Taiwan’s waterways and harmed wildlife because they took so long to break down. Shoppers initially objected when stores started charging for bags in 2002. They later brought reusable bags and disposable bag use fell by more than half. Another goal was to generate 20% of electricity from renewable sources by 2025. The actual share is not given here. Many small choices such as saving energy or carrying a cup can together protect the environment.","Which of the following is true based on the passage?","Plastic bags quickly decompose in nature.","Plastic bag usage in Taiwan has decreased since 2002.","Citizens in Taiwan are not encouraged to change their lifestyles.","Taiwan already produces 20% of its energy from renewable sources.","找文中明說的結果。|收費後塑膠袋用量下降有文字支持。再生能源部分只提出目標，沒有提供已達標的證據。",true]],"subs":[6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],"refs":{}},"1151":{"paper":["https://svc.tabf.org.tw/_File/Download/116post02/HistoryPaper/15663978401.pdf","7eaa16abeacc71b3e1d6e1cfd35228395e06c40aa5c43f832610a9797da336b9",{"1":["2"],"2":["1"],"3":["3"],"4":["1"],"5":["3"],"6":["4"],"7":["4"],"8":["3"],"9":["1"],"10":["4"],"11":["1"],"12":["3"],"13":["2"],"14":["4"],"15":["3"],"16":["2"],"17":["2"],"18":["3"],"19":["3"],"20":["2"],"21":["4"],"22":["3"],"23":["4"],"24":["1"],"25":["3"],"26":["1"],"27":["1"],"28":["2"],"29":["2"],"30":["1"],"31":["4"],"32":["4"],"33":["1"],"34":["1"],"35":["4"],"36":["3"],"37":["1"],"38":["4"],"39":["3"],"40":["3"],"41":["2"],"42":["4"],"43":["3"],"44":["1"],"45":["1"],"46":["4"],"47":["2"],"48":["4"],"49":["2"],"50":["2"]}],"rows":[["","有關效率(Efficiency)的定義，下列何者錯誤？","指正確地執行任務(Doing Things Right)","指做到正確的事(Doing the Right Things)","關乎以最少的投入取得最多的產出","關乎資源的有效使用","效率看資源，效能看方向。|題目找錯誤。做對的事是效能；同樣成果用更少時間或成本，才是效率。",false],["","有關四項管理功能的敘述，下列何者正確？","規劃(Planning)：訂定目標，建立策略，發展子計畫以協調所有活動","組織(Organizing)：指揮與協調一個組織內所有人員的工作活動","領導(Leading)：監控活動以確保所有活動如先前規劃內容般地完成","控制(Controlling)：決定應要完成的事項、如何完成這些事項及由誰來完成","規劃先定方向。|設定目標、建立策略、拆成子計畫都在決定要怎麼做。實際分工才是組織，事後比較才是控制。",false],["","有關組織的內外部分析，下列敘述何者錯誤？","可以利用SWOT 分析為之","任何組織拿手擅長的活動，或者擁有的獨特資源都稱為優勢(Strengths)","機會(Opportunities)是組織內部環境中的正面趨勢，威脅(Threats)則是負面趨勢","劣勢(Weaknesses)是指組織不擅長的活動，或者其所需要但卻沒有擁有的資源","SW 在內，OT 在外。|優劣勢看組織本身，機會和威脅看外部趨勢。錯項把機會放進內部。",false],["","有關目標管理(Management by Objectives, MBO)的敘述，下列何者錯誤？","強調由管理者設定中等難度的目標，並以此來衡量員工績效的方法","MBO 的目的是使用目標來激勵員工","目標必須明確，是指要使用可衡量的評估指標","目標必須被定期地評估進度，並進行績效回饋","目標管理要一起訂。|主管和成員共同確認可衡量的成果，定期檢視進度。只由主管指定中等難度，漏掉參與和回饋。",false],["","工作特性模型(Job Characteristics Model, JCM)中強調的核心工作構面不包含下列何者？","技能多樣性","任務重要性","任務安全性","回饋性","多樣、完整、重要、自主、回饋。|前三項讓工作有意義，自主產生責任，回饋讓人知道成果。任務安全性不在五個核心構面內。",false],["","當我們基於單一特質為基礎，例如智力或外表，來建立對一個人的一般印象，表示我們受到下列何者的影響？","刻板印象(Stereo Typing)","自利偏差(Self-Serving Bias)","選擇性知覺(Selective Perception)","月暈效果(Halo Effect)","一個亮點蓋過全部。|從外貌或智力推論整個人，就是月暈效果。若按所屬群體下判斷，則較接近刻板印象。",false],["","Porter 的競爭策略(Competitive Strategy)架構中，有關成本領導策略(Cost Leadership Strategy)的特徵，下列敘述何者錯誤？","已擁有產業中的低成本，並以廣大的市場為目標","組織須保持高度效率","組織須保持最低的經常開支","強調產品的卓越品質與差異性必須被認為可與競爭者的產品抗衡","低成本也要有可接受的品質。|題目問錯項。成本領導靠成本優勢競爭，並不要求用卓越差異作賣點；後者較接近差異化。",false],["","有關赫茲伯格(Herzberg)的雙因子理論(Two-Factor Theory)的敘述，下列何者錯誤？","成就感屬於激勵因子(Motivation Factors)","監督屬於保健因子(Hygiene Factors)","沒有激勵因子(Motivation Factors)將感到不滿足","沒有保健因子(Hygiene Factors)將感到不滿足","沒成就感和感到不滿是兩條軸。|缺激勵因子會缺少滿足感；保健因子不足才容易產生不滿。錯項把兩者視為同一條線。",false],["","有關工作專業化(Job Specialization)的敘述，下列何者錯誤？","增加規劃與評估的職責來垂直地擴展工作","是組織結構設計時需要考量的因素之一","決定工作活動如何被分成數個工作任務","為了提升工作產出，個別員工必須在簡單的工作內容中精進技術能力","專業化切細，豐富化加深。|分工後重複做特定任務是專業化。把規劃、評估權交給員工是增加自主責任，屬工作豐富化。",false],["","下列哪一種企業類型，具有「有限清償責任、資金來源廣泛、企業存續時間較長」的優點？","獨資","合夥","無限公司","股份有限公司","看出資責任與延續性。|股份能集合多人資金，股東責任原則上以出資為限。股東變動也不等於公司終止。",false],["","中華郵政推出的行動郵局App，提供儲匯、壽險、郵務、集郵…等各項查詢服務功能，是屬於下列哪一種型態？","B to C","B to B","C to C","C to B","先看服務兩端。|郵政公司是企業 B，使用 App 的一般消費者是 C。用網路提供服務不會把消費者變成另一家企業。",false],["","下列哪一個學派最聚焦於計量模型，並善用統計方法？","行為科學(Behavioral Science)","科學管理(Scientific Management)","管理科學(Management Science)","古典學派(Classical School)","看到模型與統計，想到管理科學。|管理科學用數量方法支援決策。若重點是動作與工時標準化，才更貼近科學管理學派。",false],["","Porter 的鑽石模型(Diamond Model)分析國家競爭力來源，若市場上有講理但挑剔的消費者，將有助於服務業提升服務品質，這是屬於下列哪一種要素？","生產要素","需求條件","相關與支持性產業","企業策略、結構和競爭","挑剔的顧客屬需求端。|國內買方要求高，會促使廠商提早改進。人才與設備才屬生產要素條件。",false],["","在這個知識經濟的時代，組織鼓勵大家能夠不斷學習知識、創造知識並加以應用，這樣的發展概念與組織運作稱之為下列何者？","矩陣式組織(Matrix Organization)","跨域專案團隊(Cross-Functional Project Team)","扁平式組織(Flat Organization)","學習型組織(Learning Organization)","知識要能成為組織的做法。|持續學習、創造、分享並應用知識，是學習型組織的核心。只辦一次課程並不足以說明這種能力。",false],["","近年來許多企業與組織應用平衡計分卡(Balanced Scorecard)建立績效衡量系統，分為四個構面；若將精實管理及5S 的概念應用在效率提升，是偏向下列哪一個構面的表現？","財務","顧客","內部流程","學習成長","5S 改的是工作流程。|整理現場、減少等待及浪費，直接改善內部流程。顧客滿意或獲利可能隨之提升，但屬後續結果。",false],["","根據赫賽(Hersey)和布蘭查(Blanchard)的情境領導理論(Situational Leadership Theory)，新進同仁阿信熱愛這份工作，能力潛質佳，已經準備要好好貢獻己力，建議領導者可以採取下列哪一種領導方式來與他互動？","告知式領導(Telling/Directing)","授權式領導(Delegating)","推銷式領導(Selling/Coaching)","參與式領導(Participating/Supporting)","能做也願意做，就放手。|部屬能力和意願都高時，可降低任務指示與關係支持，由成員自主執行。能力不足才需更多指導。",false],["","組織依據不同的顧客群，針對能對應企業商品特性、可觸及且具有足量性的族群作為切入的起點，這是行銷策略的哪一個階段？","市場區隔(Segmentation)","選定目標市場(Targeting)","定位(Positioning)","定價(Pricing)","STP 的 T 是挑選客群。|先區隔市場，再挑出規模足夠、接觸得到的群體，最後才建立定位。題目正在選擇服務誰。",false],["","依據波士頓公司發展的BCG 矩陣(BCG Matrix)，可從事業部屬性（金牛、明星、問題兒童、狗）決定金流流向，此時管理者扮演的是十大角色中的哪一個？","頭臉人物(Figurehead)","衝突處理者(Disturbance Handler)","資源分配者(Resource Allocator)","創業者(Entrepreneur)","把錢分給誰，是資源分配。|BCG 矩陣是判斷工具，題目問的是主管扮演的角色。決定資金流向就屬資源分配者。",false],["","面對數位時代的發展趨勢，為了鼓勵同仁多多使用數位工具提升工作效能，在數位培訓課程之後，主管願意容忍員工暫不適應新方法而造成的效率下降，並提供嘗試數位工具的獎勵機制，這是有助於Lewin 變革模式三階段的哪個階段？","解凍(Unfreezing)","改變(Change)","再凍結(Refreezing)","回復(Recovery)","解凍、改變、再凍結。|本題依原卷著重培訓後用獎勵鞏固新做法，故選再凍結。若只描述嘗試新工具，則較接近改變階段。",false],["","有關薪資設計的制定基礎中，以工作條件及任務本身來做為衡量基礎，例如某工作必須要在海外的工廠外派兩年，所給予的外派加給是屬於什麼基礎？","法律基礎(Legal-Based)","職務基礎(Job-Based)","績效基礎(Performance-Based)","職能基礎(Competency-Based)","薪資跟著職務走。|外派地點與工作條件是職務本身的要求。若改按個人技能或成果給薪，才是別種計酬基礎。",false],["","企業推出年度紀念公仔，預計於周年慶時販售，其售價每件$300，此產品打樣開模的固定成本為$90,000，生產單一一個公仔的製造成本為$200，試計算其損益平衡點之銷售量為多少？","180 個","300 個","450 個","900 個","先算一個公仔能分攤多少。|售價 300 減單位變動成本 200，每件貢獻 100 元。固定成本 90,000 ÷ 100＝900 件，不能直接除以售價。",false],["","在郵政服務中，多半會將郵務及儲匯分開，民眾將依據需求抽取號碼牌，這樣的服務設計偏向下列哪一種作業佈置(Layout)？","產品佈置(Product Layout)","固定位置佈置(Fix-Position Layout)","程序佈置(Process Layout)","群組技術佈置(Group Technology Layout)","同功能放一起。|郵務和儲匯各設窗口，民眾依需求選擇服務站，屬程序佈置。產品佈置則按固定加工順序排列。",false],["","ABC 健康餐盒主打食材有機且風味獨特的「差異化」(Differentiation)路線，生意蒸蒸日上，預計明年也要經營有機農場，進行「垂直整合」(Vertical Integration)，請問「差異化」及「垂直整合」分別屬於什麼層級的策略？","功能策略(Functional Strategy)與事業策略(Business Strategy)","功能策略(Functional Strategy)與行銷策略(Marketing Strategy)","總體策略(Corporate Strategy)與事業策略(Business Strategy)","事業策略(Business Strategy)與總體策略(Corporate Strategy)","怎麼競爭看事業，進哪個領域看總體。|餐盒以特色競爭是事業策略。後段改變企業經營範圍，決策層級上升到總體策略。",false],["","依據波士頓諮詢公司發展的BCG 矩陣(BCG Matrix)，高市場占有率與低預期市場成長率是屬於下列何種事業？","金牛事業(Cash Cows)","問題事業(Question Marks)","狗事業(Dogs)","明星事業(Stars)","高占有、低成長，現金牛。|占有率高代表地位穩，市場成長慢代表追加投資需求較低。若兩軸都高才是明星。",false],["","下列何者是有機式(Organic)組織的敘述？","高度正式化","小的控制幅度","分權","清楚的指揮鏈","有機式讓決策靠近現場。|環境多變時，分權和橫向溝通能提高彈性。集權、明確層級與高度正式化較偏向機械式。",false],["","下列何者為工作團隊(Work Team)的正確敘述？","領導權是共有的","只須對自我負責","群體目標與組織整體目標相同","工作由領導者決定並分配給成員","團隊可以共享領導。|成員為共同成果負責，能依專長輪流帶領。若只由固定主管指派並個別考核，較接近傳統工作群體。",false],["","下列何種招募管道可能無法增加員工的多樣性？","員工推薦","網路","公司網站","專業招募機構","推薦容易沿用原有人脈。|員工的熟人可能與自己背景相近，過度依賴推薦可能限制多樣性。題目問可能性，不代表每次推薦都如此。",false],["","認為管理者唯一的社會責任是追求最大利益是屬於下列何種觀點？","採取行動來面對重要的社會需求","古典觀點","社會經濟觀點","社會回應","只看利潤是古典觀點。|把社會責任限在追求最大利益，是古典立場。若也考量社區、員工及環境，範圍便更廣。",false],["","在Harold Kelley 歸因理論(Attribution Theory)中，「其他人在類似情況下是否有同樣行為」屬於下列何者判斷標準？","特殊性(Distinctiveness)","共識性(Consensus)","一致性(Consistency)","合法性(Legitimacy)","換人看共識，換情境看區別。|問其他人遇到相似情境是否也這樣，就是共識性。若問同一人不同時間是否一致，才看一致性。",false],["","授權其他組織使用母公司的名義及經營手法是屬於下列何者？","加盟(Franchising)","策略聯盟(Strategic Alliance)","合資(Joint Venture)","全球搜源(Global Sourcing)","品牌加整套做法，想到加盟。|除了名稱還提供經營方式、規範與支援，重點是複製商業模式。單純授權商標的範圍較窄。",false],["","依洗錢防制法規定，下列何者不是洗錢防制法的立法目的？","防制洗錢，打擊犯罪","穩定金融秩序","促進金流之透明","增加國庫收入","看法律想防什麼。|母法重點是防制洗錢、打擊犯罪與維護金融秩序。罰鍰可能帶來收入，但增加國庫收入並非立法目的。",false],["","依金融機構防制洗錢辦法規定，所稱「一定金額」係指新臺幣多少元？","三萬元","十萬元","三十萬元","五十萬元","一定金額先記五十萬。|題目限定辦法的定義用語。其他交易可能另有門檻，不能把五十萬元套用到所有身分確認情境。",false],["","銀行業之防制洗錢及打擊資恐內部控制制度，應經下列何者通過？","董（理）事會","股東會","工會","勞資會議","內控制度看董事會。|訂定和修正都要由董（理）事會通過。負責日常執行的單位不等於最後通過制度的機關。",false],["","金融監督管理委員會對於保險公司防制洗錢及打擊資恐內部控制及稽核制度之執行情形，得隨時查核。而下列敘述何者錯誤？","採隨機抽樣方法隨時派員查核","查核方式包括現地查核及非現地查核","查核時得命保險公司提示有關帳簿、文件、電子資料檔或其他相關資料","保險公司不得以任何理由規避、拒絕或妨礙查核","隨時查，不等於隨機查。|前者是時點，後者是選樣方式。規定採風險基礎方法，可派員或委託適當機構查核。",false],["","依洗錢防制法規定，金融機構對於疑似洗錢交易，應向下列哪個機關通報？","中央銀行","行政院洗錢防制辦公室","金融監督管理委員會","法務部調查局","可疑交易向調查局申報。|題目問接收疑似洗錢交易資訊的機關。金融監理和接收申報的職責要分開記。",false],["","依洗錢防制法規定，金融機構未依規定確認客戶身分或進行加強審查，最重可處新臺幣多少罰鍰？","50 萬元","500 萬元","1,000 萬元","5,000 萬元","先認身分，再找上限。|受罰主體是金融機構，對應五十萬元到一千萬元。題目問最重，取上限；指定非金融事業另有區間。",false],["","下列何者為「實質受益人」的定義？","對客戶具最終所有權或控制權之自然人","金融機構的負責人","申請帳戶之公司董事長","負責文件簽署之業務人員","一路找到最後的自然人。|股東名冊上的公司未必是終點。要追到實際掌握所有權或控制權的人，不能停在名義代表。",false],["","下列哪一類客戶，依金融機構防制洗錢辦法規定「不適用」辨識及驗證其實質受益人身分？","外國自然人","控制股份超過25%的股東","未發行無記名股票之國內企業","員工持股信託","例外要對準審查項目。|本題只問實質受益人的辨識與驗證，員工持股信託是辦法列舉的情形之一。不能推成完全不用確認客戶身分。",false],["","依銀行業及其他經金融監督管理委員會指定之金融機構防制洗錢及打擊資恐內部控制與稽核制度實施辦法規定，防制洗錢及打擊資恐專責主管、專責人員及國內營業單位督導主管，每年應至少參加多少小時的教育訓練？","6 小時","8 小時","12 小時","24 小時","銀行專責人員記一年十二小時。|先圈出專責主管、人員及國內營業單位督導主管，再找每年最低教育訓練時數。不要與報告頻率混記。",false],["","依保險公司與辦理簡易人壽保險業務之郵政機構及其他經金融監督管理委員會指定之金融機構防制洗錢及打擊資恐內部控制與稽核制度實施辦法規定，保險機構對個人執業之保險代理人或保險經紀人應依其業務性質，進行洗錢與打擊資恐相關訓練，其最低頻率要求為何？","每季一次","每半年一次","每年一次","每兩年一次","個人執業看次數。|題目指定保險機構對個人執業代理人或經紀人辦訓，至少每年一次。銀行專責人員的十二小時是另一題。",false],["","依保險公司與辦理簡易人壽保險業務之郵政機構及其他經金融監督管理委員會指定之金融機構防制洗錢及打擊資恐內部控制與稽核制度實施辦法規定，有關「防制洗錢及打擊資恐之內部控制制度聲明書」之申報，下列敘述何者正確？","外國保險公司在臺分公司免辦理「防制洗錢及打擊資恐之內部控制制度聲明書」申報","保險公司、辦理簡易人壽保險業務之郵政機構應於會計年度終了後三個月內，由董事長（理事主席）、總經理、總稽核（稽核人員）、防制洗錢及打擊資恐專責主管聯名出具「防制洗錢及打擊資恐之內部控制制度聲明書」，並揭露於公司網站及金管會指定網站","保險公司、辦理簡易人壽保險業務之郵政機構應於每年六月底前完成申報「防制洗錢及打擊資恐之內部控制制度聲明書」","保險代理人公司或保險經紀人公司董事長應督導各單位審慎評估及檢討防制洗錢及打擊資恐內部控制制度執行情形，由董事長（理事主席）、總經理、稽核人員、防制洗錢及打擊資恐專責主管聯名出具「防制洗錢及打擊資恐之內部控制制度聲明書」","年度終了後三個月內。|保險公司和辦理簡壽的郵政機構須由董事長、總經理、總稽核及洗防專責主管等聯名，並依規定在網站揭露。",false],["","依洗錢防制法規定，有關所稱特定犯罪所得，下列敘述何者錯誤？","特定犯罪而取得或變得之財物","特定犯罪而取得或變得之財產上利益","不以其所犯特定犯罪經有罪判決為必要","不包括孳息","犯罪所得也會生出孳息。|原本取得或變得的財物、財產利益及其孳息都算。例如利息不會因為後來才產生就自動排除。",false],["","依洗錢防制法規定，下列敘述何者正確？","金融機構及指定之非金融事業或人員應進行確認客戶身分程序，並留存其確認客戶身分程序所得資料；其確認客戶身分程序應以風險為基礎，不包括實質受益人之審查","客戶身分所得資料，應自業務關係終止時起至少保存五年；臨時性交易者，應自臨時性交易終止時起至少保存三年","金融機構及指定之非金融事業或人員對現任或曾任國內外政府或國際組織重要政治性職務之客戶或受益人與其家庭成員及有密切關係之人，應以風險為基礎，執行加強客戶審查程序","違反有關確認客戶身分、留存確認資料、加強客戶審查之範圍、程序、方式之規定者，負有刑事責任","重要政治職務看風險。|先辨認現任或曾任的重要政治性職務及關聯人，再依風險採相應審查。不能因已卸任就直接忽略。",false],["","金融機構確認客戶身分時，有下列何種情形者，應予以婉拒建立業務關係或交易？ A.藝人可以使用藝名開戶 B.拒絕提供審核客戶身分措施相關文件 C.有其他異常情形，客戶無法提出合理說明 D.由代理人辦理開戶而其查證代理之事實及身分資料有困難","ABCD","僅ABC","僅ACD","僅BCD","看能不能查證本人與代理。|題中 A 按以藝名代替真實身分理解；拒給文件、異常無法解釋、代理不易查證也都觸及婉拒條件。四種情形都涵蓋，所以選包含 ABCD 的第一個選項。",false],["","依金融機構防制洗錢辦法規定，有關國內重要政治性職務之人，其範圍為何？ A.總統府秘書長、副秘書長 B.中央研究院院長、副院長 C.立法委員、考試委員及監察委員 D.編階少將人員","僅ABC","僅BCD","僅ACD","僅ABD","軍階是這題的陷阱。|依原卷所列範圍，前三組職務符合，少將不符中將以上門檻。職務名單要另核對重要政治性職務之人與其家庭成員及有密切關係之人範圍認定標準。",false],["","依銀行業及其他經金融監督管理委員會指定之金融機構防制洗錢及打擊資恐內部控制與稽核制度實施辦法規定，所稱銀行業包括下列何者？ A.信用合作社 B.辦理儲金匯兌之郵政機構 C.電子支付機構 D.信託業","僅ABC","僅BCD","僅ACD","僅ABD","先分銀行業與其他指定機構。|信用合作社、辦儲匯的郵政機構及信託業在銀行業定義內。電子支付機構另有分類，排除 C。",false],["","銀行業及經金融監督管理委員會指定之金融機構所配置適足之防制洗錢及打擊資恐專責人員，應多久向董（理）事會及監察人（監事、監事會）或審計委員會報告？","一年","半年","三個月","不定期","例行半年，重大即時。|專責主管至少每半年報告一次。若發現重大違法，不能等固定報告時間才處理。",false],["","下列何者不是銀行業洗錢及資恐風險之辨識、評估及管理，應至少涵蓋的面向？","客戶、地域","產品、服務","交易或支付管道","市場之規模大小","辨認風險從客戶與業務切入。|應考量客戶、地域、產品服務、交易與通路等。市場規模大小不是這題指定的最低涵蓋面向。",false],["","保險代理人公司、保險經紀人公司及個人執業之保險代理人或保險經紀人防制洗錢及打擊資恐計畫得不包括下列何者？","確認客戶身分","交易之持續監控","紀錄保存","疑似洗錢或資恐交易申報","先看是保險公司還是代理經紀。|本題問代理人及經紀人計畫得省略的項目，原卷選交易持續監控。不能把例外擴大到所有保險機構。",false],["","有關保險公司應訂定集團層次之防制洗錢及打擊資恐計畫，於集團內之分公司（或子公司）施行之規定，下列敘述何者錯誤？","應確保其國外分公司（或子公司），在符合當地法令情形下，實施與總公司（或母公司）一致之防制洗錢及打擊資恐措施","只須確保其國外分公司（或子公司）符合當地法令即可，無須考慮與總公司（或母公司）之防制洗錢及打擊資恐措施是否一致","當總公司（或母公司）與分公司（或子公司）所在國之最低要求不同時，分公司（或子公司）應就兩地選擇較高標準者作為遵循依據","就標準高低之認定有疑義時，以保險公司所在國之主管機關之認定為依據","跨國分支要比較兩地標準。|只遵守當地規範的說法漏了集團要求。最低要求不同時原則上採較高標準，並注意當地法令限制。",false]],"subs":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"refs":{"31":"3:1","32":"4:2","33":"5:6","34":"6:9","35":"3:13","36":"3:8","37":"4:2","38":"4:3","39":"5:9","40":"6:8","41":"6:7","42":"3:4","43":"3:8","44":"4:4","45":null,"46":"5:2","47":"5:7","48":"5:6","49":"6:5","50":"6:5"}},"1152":{"paper":["https://svc.tabf.org.tw/_File/Download/116post02/HistoryPaper/15660264093.pdf","7b26c7a632d092037f6fd33f1e7242344fe7240a9288e666626537022b397712",{"1":["2"],"2":["1"],"3":["3"],"4":["1"],"5":["1"],"6":["4"],"7":["4"],"8":["3"],"9":["2"],"10":["3"],"11":["4"],"12":["3"],"13":["3"],"14":["2"],"15":["1"],"16":["2"],"17":["1"],"18":["2"],"19":["4"],"20":["3"],"21":["2"],"22":["1"],"23":["4"],"24":["1"],"25":["2"],"26":["4"],"27":["3"],"28":["2"],"29":["1"],"30":["2"],"31":["1"],"32":["2"],"33":["2"],"34":["2"],"35":["4"],"36":["2"],"37":["3"],"38":["1"],"39":["2"],"40":["3"],"41":["2"],"42":["2"],"43":["3"],"44":["4"],"45":["1"],"46":["1"],"47":["4"],"48":["3"],"49":["4"],"50":["3"],"51":["4"],"52":["2"],"53":["3"],"54":["4"],"55":["4"],"56":["1"],"57":["3"],"58":["3"],"59":["3"],"60":["3"]}],"rows":[["","依郵政法規定，寄件人或收件人之補償請求權，自郵件交寄之日起，經過多久不行使而消滅？","3 個月","6 個月","1 年","5 年","交寄起算六個月。|先看題目問的是提出補償請求，從交寄日算。期間內曾查詢該郵件，視為已請求。五年是補償金確定並收到通知後的另一項期限。",false],["","依郵政法規定，郵費之交付如何證明之？","以郵票或其他表示郵資已付之符誌","依寄件人口頭說明","依郵局開立之統一發票","依寄件人之刷卡紀錄","認郵資已付的證明。|郵票是常見形式，其他能表示郵資已付的符誌也可以。只限郵票的選項把範圍縮小了。",false],["","下列何者非屬郵政法所稱之「郵件」？","函件","包裹","社群平台發佈之訊息","客戶以電子處理方式交寄者","網路發文不等於交寄。|判斷是否交給郵政系統遞送。社群貼文本身沒有交寄的文件或物品，不屬郵政法定義的郵件。",false],["","依郵政法規定，收件人有二人以上者，如何投遞？","得向其中任何一人投遞","直接送指定郵局招領","依寄件人指示投遞","應向所有收件人投遞","多人收件，原則上交一人即可。|法條用「得」，無須全體簽收。若投遞前已就收受起訴並向公司聲明，另依確定判決或訴訟結果處理。",false],["","依郵政法規定，中華郵政公司或其服務人員因職務知悉他人秘密者，有關保密義務如何規定？","有保密之義務，其服務人員離職者，亦同","有保密之義務，其服務人員離職者3 年內負有保密義務","有保密之義務，其服務人員離職者5 年內負有保密義務","有保密之義務，其服務人員離職者解除保密責任","離職後仍須保密。|義務源自因職務得知他人的秘密。離開工作崗位不會讓已知的秘密失去保護。",false],["","依郵政法規定，補償金請求權，自受領補償人收到通知之日起，經過多久不行使而消滅？","3 個月","6 個月","1 年","5 年","收通知起算五年。|這時補償金已確定，問題是何時去領。和第 34 條從交寄日起算六個月的請求階段分開記。",false],["","依郵政儲金匯兌法規定，中華郵政公司辦理郵政儲金匯兌業務違反法令、章程或有礙健全經營時，下列何者非金融監督管理委員會所為之處分？","糾正","命其限期改善","停止部分郵政儲金匯兌業務","撤換辦理該項郵政儲金匯兌業務之負責人","命令解除職務和直接撤換不同。|法條列有命令解除職務或停止執行職務，題目要找未列的處分。直接代公司撤換負責人超出這段文字。",false],["","甲今年14 歲帶著6 歲的弟弟乙，攜帶郵政儲金簿到郵局把壓歲錢存到帳戶，依郵政儲金匯兌法規定，甲乙兩者對中華郵政公司所為之行為，其法律效力如何？","經父母同意始生效力","甲乙兩者均無效","甲乙兩者皆有效","甲無效、乙有效","兩個年齡，這件事都有效。|本法對郵政儲金及匯兌事務有特別規定。六歲與十四歲對中華郵政辦理題述存款，均視為有行為能力，不可推及其他契約。",false],["","依郵政儲金匯兌法規定，中華郵政公司辦理下列何者業務，準用票據法有關支票之規定？","美金旅行支票","劃撥儲金之劃撥支票業務","劃撥儲金之活期支票業務","存簿儲金之活期支票業務","看到劃撥支票就找票據法。|題目問準用支票規定的業務。一般存簿存提款沒有使用劃撥支票，不能只因同是儲金就一併選入。",false],["","依郵政儲金匯兌法規定，儲戶提取存款之印鑑遺失，未辦理掛失止付，帳戶存款遭冒領，中華郵政公司應負責任為何？","如確實遭冒領，中華郵政公司應負賠償責任","不論是否冒領，中華郵政公司應負一切責任","中華郵政公司依規定程序並已盡善良管理人注意義務所為之給付，縱係冒領，亦不負責任","依法院裁判","未掛失還須看郵局是否盡責。|同時符合程序並盡善良管理人注意義務，才有題述免責效果。只寫未掛失就一概免責，少了條件。",false],["","依郵政儲金匯兌法規定，中華郵政公司經營之郵政儲金匯兌業務，下列何者應獨立處理之？","法令遵循","人事管理","防制洗錢","會計帳務","獨立的是會計帳務。|題目問業務如何分帳管理。會計帳務獨立處理，不等於郵局要另外成立一家企業。",false],["","依郵政儲金匯兌法規定，下列敘述何者錯誤？","存簿儲金指存款人憑郵政儲金簿或依約定方式，隨時存入或提取之儲金","存簿儲金，每一人僅得為一戶","存簿儲金，自然人儲戶不論存款多寡，皆給利息","存簿儲金之利息，應免一切稅捐","超過限額的部分不給息。|一般自然人存簿儲金有最高計息存款額。超額部分不計息，也不是整戶失去利息。",false],["","依簡易人壽保險法規定，其主要立法目的為何？","提高壽險資金投資效益","增加郵局營業收入","提供國民基本經濟保障","提升壽險業務競爭力","簡壽先記基本保障。|立法要讓國民有基本經濟保障。促進儲蓄、普遍遞送等是其他郵政法規的考點。",false],["","依簡易人壽保險法規定，有關簡易人壽保險對於被保險人之健康檢查，下列敘述何者正確？","視投保金額決定","免施以健康檢查","視年齡或險種決定","強制健康檢查","免體檢，不等於免告知。|簡易人壽保險免健康檢查。遇到保險人的書面詢問，仍要依規定據實說明。",false],["","依簡易人壽保險法規定，續期保險費自繳費日起一個月未交付者，保險人應於幾日內催告？","十日","十二日","十五日","二十日","一個月未繳，十日內催告。|三個數字分開記：一個月是觸發條件，十日是催告期限，三個月是從當期繳費日起算的寬限期間。",false],["","依簡易人壽保險法規定，郵政簡易人壽保險之資本經核定後，應按實收資本總額百分之幾繳存保證金於國庫？","百分之十","百分之十五","百分之二十","百分之三十","保證金看實收資本的 15%。|分母是實收資本總額，繳存地點是國庫。公共建設融資用的是另一個分母和比例。",false],["","依簡易人壽保險法規定，以受監護宣告尚未撤銷者為被保險人，除健康保險及喪葬費用之給付外，其餘死亡給付部分之效力為何？","無效","有效","一定金額以內有效","滿十五歲時有效","看死亡給付的範圍。|訂約時受監護宣告尚未撤銷，除健康保險及喪葬費用給付外，其餘死亡給付部分無效。題目沒有說整份契約一律無效。",false],["","依簡易人壽保險法規定，中華郵政公司得經交通部核可，提供重大公共建設計畫之融資所需款項。但其提供總額，不得超過資金總額百分之幾？","百分之三十五","百分之三十","百分之二十","百分之十五","公共建設融資上限三成。|需經交通部核可，分母是資金總額。若題目換成實收資本與繳存國庫，就改看保證金規定。",false],["","有關國際銀行業金融科技之因應趨勢，下列敘述何者正確？","類比轉型：提升申辦文件的精緻、活潑與人性化體驗","分行轉型：擴大超額招募行員以因應少子化趨勢","零售金融即服務：確保所有分行都能銷售食衣住行零售商品與服務","線上服務更豐富：網路銀行已成為銀行提供金融服務的重要通路","金融服務增加線上通路。|銀行能用網路延伸服務時間與範圍。數位化不必然代表實體服務或原有風險完全消失。",false],["","有關我國金融科技之發展政策，下列敘述何者錯誤？","金融科技產業範圍包括：雲端科技、機器學習、行動支付","金融科技產業範圍包括：生物辨識、自動化投資理財顧問","監理沙盒：以投資報酬率為基礎的監理政策，確保銀行能絕對獲利","開放成立純網銀：因應銀行數位化服務之發展趨勢，開放純網路銀行之設立申請","沙盒讓創新受控測試。|在限制範圍內試驗並觀察風險，和保證投資報酬無關。看到「絕對獲利」要先檢查是否過度承諾。",false],["","有關臺灣純網銀的定義，下列敘述何者正確？","純網銀通常指沒有區域實體客服中心的銀行","純網銀通常指沒有實體分行，所有金融服務均透過網路或行動管道進行之銀行","純網銀的經營時間比照傳統銀行於下午三點半結束營業","純網銀平日經營時間為24 小時制，假日為系統停機維護時段","純網銀看通路架構。|主要透過網路或行動管道營運，不設一般實體分行。傳統銀行有 App 也不因此變成純網銀。",false],["","有關人工智慧對社會的挑戰等議題，下列敘述何者錯誤？","人工智慧降低大型科技企業（如Google）獨佔數據的支配權力","人工智慧必須倚賴大量的數據資料，個人隱私暴露的風險也隨之劇增","大量且重複性的工作機會，將逐漸被人工智慧和機器取代","人工智慧參與各種決策問題，將逐漸代替人工決定誰獲得重要機會或被拋棄","資料優勢可能繼續集中。|既有平台掌握大量資料，可用來改善模型並吸引更多使用者。不能直接推論人工智慧必然削弱大型平台的資料支配力。",false],["","造假新聞和假消息的出現，往往會對社會甚至企業造成深遠影響，透過對大數據的整理和彙整，能得到具有真實性和預測力的訊息，指的是下列哪一種大數據的特徵？","Volume","Variety","Velocity","Veracity","真假看 Veracity。|題幹問可信程度。Volume 是量、Velocity 是速度、Variety 是多樣性，和資料真實性分屬不同面向。",false],["","在區塊鏈的運作機制中，「區塊」之間是透過什麼技術產生的值來串接的？","雜湊函數","位移密碼","對稱式密碼","非對稱式密碼","前後區塊靠雜湊值連結。|後一區塊記錄前一區塊的雜湊值，形成順序關聯。題目問用什麼值串接，不是問誰有權記帳。",false],["","金融機構在風險的管控大致可分為數道防線，其中哪一道防線包含風險管理及法令遵循等單位？","第一道防線","第二道防線","第三道防線","第四道防線","風管、法遵在第二道。|第一道是執行業務的單位，第二道監督風險與法遵，第三道由內部稽核獨立檢視。",false],["","根據德勤《RegTech is the new FinTech》的報告，透過ETL 技術（提取、轉移、載入），紊亂及互相交織在一起之數據集，可以進行快速解析和組合，是監理科技的何種特性？","速度","整合","分析","敏捷性","看「快速整合」這個動作。|分散資料能迅速整理和重新組合，原卷歸為敏捷性。ETL 的 T 通常指 Transform，也就是轉換。",false],["","生物辨識系統中「冒用被接受率(False Acceptance Rate, FAR)」的意義是什麼？","將非法用戶當成非法拒絕","將合法用戶當成非法拒絕","將非法用戶當成合法接受","用來記錄用戶登入次數的指標","冒名者通過是 FAR。|先問來的人是不是本人，再問系統放行還是拒絕。放錯人是錯誤接受，擋錯本人則是錯誤拒絕。",false],["","使用QR Code 進行付款的過程中，下列何者為關鍵步驟？","開啟藍牙","掃描圖像以獲取付款資訊","撥打電話確認","刷卡感應","QR Code 先傳遞付款資料。|掃描後取得代碼中的付款資訊，再由支付系統完成後續處理。掃描圖像本身不代表款項已入帳。",false],["","下列敘述何者是傳統金融存貸之優點？","因金融機構的資金來源與放款對象多角化，可有效降低個別違約風險","貸款人沒有機會選擇風險與報酬","主要集中於低風險貸款，排除中高風險的借款人","借貸雙方貸款流程與事前風險是透明的","分散借款人，降低個別衝擊。|金融機構能把資金配置給多個借款人。某一戶違約的影響因此分散，但整體經濟風險仍存在。",false],["","金融機構導入線上客服機器人，是為了達成什麼目的？","降低職員薪資","提升服務自動化與即時性","增加現金流出","減少網站維護成本","機器人先處理重複問題。|常見問題能自動即時回應，縮短等待時間。需個案判斷的問題仍可由真人接手。",false],["","依保險業設立許可及管理辦法第29 條之1 第1 項規定，運用金融科技或數位技術提供創新型保險商品或服務達一定比例之保險公司，為下列何種組織？","數位保險公司","創新保險公司","純網路保險公司","數位網路保險公司","原卷的法定名稱是數位保險公司。|抓住以數位技術提供創新保險商品或服務及一定比率等條件。依本題所引保險業設立許可及管理辦法第 29 條之 1 作答。",false],["","有關保險科技可能對保險業帶來效益之敘述，下列何者錯誤？","解決資訊不對稱問題以貼近顧客需求","提高服務效率但同時也增加保險業人力成本","增加行銷通路即時行銷","提高投保作業效率","自動化減少重複人工作業。|題目要找不適合作為效益的敘述。提高效率不必然增加人力成本；系統投資和人事支出也應分開看。",false],["","攻擊者針對被攻擊者的弱點或缺點，使用讓人誤信的話術取得個資秘密等資訊，或是誘導被攻擊者點擊攻擊者發送之網路連結（例如網頁廣告、通訊軟體發送訊息），是下列何種攻擊手段之敘述？","中間人攻擊(Man-in-the-middle attack, MitM)","社交工程(Social Engineering)","零時差攻擊(Zero-Day Vulnerability)","跨網站指令碼攻擊(Cross-site scripting, XSS)","利用人的信任，屬社交工程。|題幹重點是話術誘導當事人提供資料或點擊連結。辨認這類訊息時先停下，另從已知官方管道查證。",false],["","有關「金融資安行動方案2.0」之敘述，下列何者錯誤？","因應數位轉型及網路服務開放，增修訂自律規範","擴大法遵長設置、定期辦理法遵長聯繫會議","擴大導入國際資安管理標準及建置資安監控機制","鼓勵資安監控與防護之有效性評估","資安長和法遵長差一個職責。|這份方案主題是金融資訊安全。錯項把資安治理的職位和聯繫機制改成法遵，名稱相近但任務不同。",false],["","有關公有雲(Public Cloud)提供的服務模式，下列敘述何者正確？","僅能提供基礎架構即服務(Infrastructure as a Service, IaaS)模式","僅能提供平台即服務(Platform as a Service, PaaS)模式","僅能提供軟體即服務(Software as a Service, SaaS)模式","不論是IaaS、PaaS 或SaaS 模式，公有雲皆可提供服務","公有雲與服務層級是兩個問題。|公有雲描述部署方式；IaaS、PaaS、SaaS 描述供應商管理到哪一層，三種都能在公有雲提供。",false],["","有關邊緣運算(Edge Computing)的敘述，下列何者錯誤？","邊緣運算可避免網路傳輸引起的「延誤對反應效率的影響」","傳統雲端大廠與邊緣廠商壁壘分明、彼此不讓，激烈爭奪市場","邊緣運算甚至沒有網路也可以運算，成為雲端運算無法取代的優勢","對於金融業而言，邊緣運算相對於雲端運算，可能容易降低成本、提升客戶體驗","邊緣和雲端可以合作。|靠近裝置處理可降低延遲，雲端仍能集中儲存與分析。把業者說成壁壘分明、只能競爭，過度絕對。",false],["","由一個領投人發起，其他已經認證的投資人對其進行跟投，領投人將所有資金彙總一起投到項目上，係指下列何種群眾募資模式？","自發合投模式","回饋型群眾募資模式","聯合投資模式","基金模式","領投加跟投，資金一起投入。|由領投人發起並彙集跟投資金共同投資，是聯合投資。若只換取商品或贈品，就不是這個模式。",false],["","有關臺灣群眾募資法規規範的敘述，下列何者正確？","股權性質群眾募資的募資公司每年度透過所有平台辦理募資金額上限為新臺幣3,000 萬元","除特殊條件，否則股權群眾募資的投資人透過所有證券商募資平台一個會計年度內認購的投資金額不得逾新臺幣15 萬元","捐款者為了獲得回饋而捐款的群眾募資，法律基礎為民法的通訊交易","捐款者沒有回饋的捐贈行為之群眾募資，法律基礎為消費者保護法的贈與","先圈出「公司、每年、所有平台」。|原卷答案為合計三千萬元，題目不是問單一投資人的額度。這是當年制度數字，準備新年度時請再核對最新規定。",false],["","有關A~D 四個流程： A.自動化管理與風險監控 B.提供投資組合建議 C.認識客戶 D.進行投資組合，執行交易； 下列哪個是「理財機器人服務流程」最建議的排列順序？","ACBD","CBDA","BCDA","CBAD","先認識人，再決定如何投資。|C 了解客戶，B 提出建議，D 執行交易，A 持續監控。把風險偏好弄清楚後才有依據配置資產。",false],["","有關臺灣機器人理財業者實行的AUM(Assets Under Management)制度，下列敘述何者錯誤？","機器人理財若採行AUM 制度，其收費一般相較於傳統以銷售額來計算銷售額獎勵金的服務費率來的低","投資顧問公司依客戶在此投顧公司投入的資產淨值來計算，以收取顧問管理費用","人身保險業經許可，可親身執行自動化投資顧問服務，並提供保費之投資組合及再平衡建議，收取AUM","2025 年4 月止，臺灣目前投入機器人理財業務者，有銀行、投資信託與投資顧問公司，而其AUM 也有所成長","AUM 看受管理的資產。|題目要找錯誤敘述。以資產規模為費用基礎，不能直接推論壽險業者可親自從事題述自動化投顧業務。",false],["","依郵政法規定，有關民營運送業者得遞送之函件，下列敘述何者錯誤？","附送與貨物有關之通知","交通部寄交特定人以傳達訊息，重量650 公克之文件","小包","印刷物","先看寄件人，再看重量。|交通部屬政府機關，題述信函不能因超過五百公克就直接排除專營限制。先分寄件人類別，再判斷重量或資費條件。",false],["","依郵政法規定，以竊取、毀壞或其他非法方法危害郵政核心資通系統設備之功能正常運作，致損及金融市場穩定者，有關科刑之規定為何？","加重其刑至三分之一","加重其刑至二分之一","視情節輕重酌增其刑","未有相關規定","重要結果會加重刑度。|題目已給出損及金融市場穩定的結果。條文用「加重其刑至二分之一」，不是一律固定加一半。",false],["","專供盲人使用之特製紙張，依郵政法規定，符合下列何種要件，視同盲人文件？","重量在1 公斤以下","單件資費不逾13 倍基礎郵資","寄交立案之盲人學校","經中華郵政公司認可者","特製紙張還要看寄件或收件單位。|專供盲人使用，且發自或寄交立案的盲人學校，才符合題述視同盲人文件的條件。",false],["","依郵政法規定，有關郵件開拆查驗之規定，下列敘述何者錯誤？","中華郵政公司不得任意開拆他人之郵件","有事實足認內裝之物為郵政禁寄物品，經寄件人或收件人同意開拆者，得開拆查驗","郵件經依規定開拆查驗後，應予驗訖之證明","寄件人或收件人不同意開拆時，中華郵政公司仍不得拒絕接受該郵件","不同意查驗，可以拒收或拒遞。|依法定事由、經同意才能開拆查驗。對方不同意時，規定允許拒絕接受或遞送，所以「仍不得拒絕」錯。",false],["","依郵政儲金匯兌法規定，下列何者為郵政儲金運用範圍？ A.轉存中央銀行 B.投資金融債券 C.投資上櫃股票 D.個人房屋貸款 E.參與金融同業拆款市場","僅ABCE","僅ABE","僅ABD","僅ACD","逐項找資金能投向哪裡。|轉存央行、金融債券、上櫃股票及金融同業拆款在列。個人房屋貸款不在題述列舉範圍，刪 D 留 ABCE。",false],["","依郵政儲金匯兌法規定，中華郵政公司有下列何者情事，處新臺幣50 萬元以上250 萬元以下罰鍰？","規避、妨礙或拒絕檢查","未依規定建立內部控制及稽核制度","未經中央銀行許可而辦理外匯業務","任意洩露顧客匯款資料","妨礙檢查看第 27 條。|原卷問五十萬至二百五十萬元的裁罰區間。先認行為是阻礙監理檢查，再和第 26 條其他違規區分。",false],["","依郵政儲金匯兌法規定，國際匯兌之處理依據，包含下列何者？ A.郵政儲金匯兌法 B.國際商法 C.萬國郵政聯盟所定郵政匯兌協定 D.我國與國外雙邊郵政匯兌協定","僅ABC","僅BCD","僅ABD","僅ACD","本國法律加多邊與雙邊協定。|本法、萬國郵政聯盟郵政匯兌協定及我國與國外的雙邊協定對應 A、C、D。泛稱國際商法不是這裡列出的依據。",false],["","依郵政儲金匯兌法規定，下列敘述何者正確？","郵政匯票受款人之兌領請求權，自發票日起算，五年間不行使，因時效而消滅","郵政匯票逾兌領時效者，中華郵政公司應通知受款人領回，受款人不得要求退還匯費","郵政匯票業經兌領或領回匯款時，中華郵政公司應拒絕受理申請掛失或繳回毀損匯票","郵政匯票毀損，應由匯款人申請繳回，受款人不得申請","先確認款項是否已經結清。|郵政匯票已兌領或已領回匯款，就不能再循遺失、毀損程序重複辦理。題目問公司應如何處理申請。",false],["","依簡易人壽保險法規定，有關受益人之敘述，下列何者錯誤？","受益人故意致被保險人於死者，無請求死亡人壽保險金額之權","受益人故意傷害被保險人者，無請求傷害保險金額之權","由第三人訂立之保險契約，於指定或變更受益人時，應先得被保險人書面同意","未指定受益人時，非以被保險人死亡為保險給付事由者，以要保人為受益人","未指定時先分是不是死亡給付。|非死亡給付原則上以被保險人為受益人，錯項偷換成要保人。死亡給付則要看遺產規定。",false],["","依簡易人壽保險法規定，保險契約停止效力後，得由何人於多久期限內申請恢復契約效力？","被保險人；一年","要保人；一年","要保人；二年","受益人；二年","申請復效找要保人，期限兩年。|申請期間從停效後算。經同意後的復效日期另看繳清應繳保費及利息之日，不等同申請日。",false],["","中華郵政公司經依簡易人壽保險法規定處罰並限期令其改正後，屆期仍不改正者，得如何處置？","口頭警告","暫停營業","先移送法院審理後再處罰","按次處罰","限期未改，可以按次處罰。|先前已處罰且限期改正，屆期仍不改正才是這題的觸發條件。按次與按日不能混用。",false],["","依簡易人壽保險法規定，下列敘述何者正確？ A.保險契約停止效力後，被保險人發生之保險事故，保險人不負保險責任 B.要保人或被保險人故意隱匿，足以變更或減少保險人對於危險之估計者，保險人得解除保險契約 C.解除權之行使，自保險人知有解除之原因後，經過三個月不行使而消滅 D.保險人依規定解除保險契約時，要保人得申請應得之保單價值準備金及所繳保費差額","僅ABC","僅AB","僅BD","僅ACD","先看停效，再看告知與解除。|停效後事故不負責，重大隱匿符合要件可解除。C 把知悉後一個月寫成三個月，D 多加了保費差額的請求，留下 AB。",false],["","開放銀行牽涉到金融數據資訊的共享，有關金融數據類型，下列敘述何者錯誤？","帳戶及交易數據：包含客戶和銀行進行交易所產生的數據（例如：利息及其他費用等）","帳戶及交易數據：包含客戶向銀行提供的各類資訊","聚合數據：指單一帳號、單一交易與單一客戶的所有紀錄（例如：單筆刷卡交易簡訊通知）","公開數據：所有人均可接觸、使用和共享的數據類型","聚合要彙整多筆。|單筆交易通知是個別資料，和將多筆交易合計為月支出不同。把單筆紀錄說成聚合資料就是錯項。",false],["","針對人工智慧課題中有關「機器如何學習」的敘述，下列何者正確？","機器學習的種類包含大數據學習、半數據學習、非結構化學習","機器學習的種類包含稽查學習、百分比稽查學習、無數據稽查學習","機器的訓練與預測包含清洗、歸納、潤模、回收","機器的訓練與預測包含收集、分析、建模、預測","先有資料，才有預測。|收集與分析資料後建立模型，再用模型預測新案例。題目考的是訓練與使用的基本順序。",false],["","有關歐盟個資法(GDPR)的規範中，金融機構提供線上貸款時採用機器學習、深度學習等演算法技術時，有責任解釋並告知消費者借貸評分系統的標準是如何計算而來，而消費者也有權利拒絕承諾該系統評分標準的權利，這是屬於GDPR 賦予資料當事人的哪一項權利？","更正權","被遺忘權","處理限制權","自動化個人決策","看系統是否直接作出個人決定。|自動判定個人貸款結果，是這題辨識自動化個人決策的線索。題目考制度名稱，實際適用仍須看決策方式和影響。",false],["","依據臺灣中央銀行相關說明，由我國的中央銀行發行之CBDC，可區分為哪兩種類型？","批發型（躉售型）與通用型（零售型）","現金型與黃金型","加密貨幣與代幣貨幣","傳統貨幣與虛擬貨幣","批發給機構，零售給一般使用者。|CBDC 按使用對象可區分金融機構間使用的批發型，以及一般民眾可使用的通用型。不要和發行技術混淆。",false],["","本人被拒次數為分子，本人嘗試次數為分母，所得之評估生物辨識系統便利性之方法，為下列何者？","冒用被接受率","冒用被誤拒率","本人被誤拒率","本人被接受率","本人被擋是 FRR。|分子是本人被拒次數，分母是本人嘗試次數。若試十次被誤拒一次，比例是 10%；冒名者成功則屬 FAR。",false],["","若某支付平台強制使用動態密碼(OTP)驗證身分，其目的為何？","加快交易處理速度","增加系統操作便利性","強化使用者身分驗證安全","降低行動支付覆蓋範圍","OTP 的關鍵是一次有效。|用一次性密碼加強身分確認，降低重複使用舊密碼的風險。它不會保證付款對象可靠，也不能代替核對交易內容。",false],["","依中央銀行(2019)之分類，在P2P 借貸的營運模式中，「公證模式(Notary Model)」的主要運作方式為下列何者？","平台直接將資金借給借款人，再將債權轉賣給投資人","借貸雙方直接在平台上簽署借據，完全不經過金融機構","平台與銀行合作，由銀行撥貸，而後將債權轉讓予投資人","平台僅提供廣告看板，由借款人與投資人自行線下相約見面簽約","公證模式先找銀行。|依題目採用的分類，由銀行撥貸，再把債權移轉給投資人。判斷關鍵是誰先發放貸款。",false],["","若金融機構將傳統核心系統遷移至微服務架構，其可能優點為？","系統維護困難","降低系統模組化程度","提升系統彈性與維運效率","增加系統耦合性","拆成服務，分開維護。|微服務讓功能模組可分別更新、部署或擴充，因而可能提升彈性。仍需處理跨服務協調，並非必然免除維運成本。",false]],"subs":[2,2,2,2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,5,5,5,5],"refs":{"1":"0:34","2":"0:16","3":"0:4","4":"0:23","5":"0:11","6":"0:35","7":"1:12","8":"1:5","9":"1:16","10":"1:15","11":"1:7","12":"1:19","13":"2:1","14":"2:6","15":"2:13","16":"2:29","17":"2:7-1","18":"2:27","41":"0:6","42":"0:35-1","43":"0:4","44":"0:10","45":"1:18","46":"1:27","47":"1:25","48":"1:24","49":"2:17","50":"2:14","51":"2:39","52":"2:13"}}}
for(const [k,book] of Object.entries(supplement15)){
 papers[k]=book.paper
 decks[k]=book.rows
 sets[k]=book.rows.map(([p,t,a,b,c,d,e],z)=>{
  const num=z+1,id=k+'-'+num,ref=book.refs[num]||undefined
  if(ref)refs[id]=ref
  const j=Q.push([subs[book.subs[z]],t,[a,b,c,d],papers[k][2][num][0],e.split('|')[1],id,6,ref,[+k,num]])-1
  quizIds.push(j)
  if(inCounter(j)){core.push(j);coreSet.add(j);pools[trackOf(j)].push(j)}
  return j
 })
}
const notes16={"1051-3":["看產品｜手機部、電腦部各自做產銷。同樣做行銷的人，會分在不同產品部門。","看專業｜把手機和電腦的行銷人員放在同一個行銷部。「基本功能與活動」就是在問大家做什麼工作。","看不同單位怎麼分｜總部按人資、財務分工，旗下事業部按手機、電腦劃分。題目只提到功能這一種分法。","看向誰報告｜同一位設計師同時向設計主管和手機專案經理負責。題幹沒有兩條指揮線。"],"1141-2":["矩陣要看雙重管理，例如同時向鞋材主管和專案經理報告。","功能別把設計、生產和行銷各分一部，同類工作放一起。","每類鞋各有部門。判斷時問自己，分組名稱是不是公司賣的東西？","程序別按製作步驟分，例如裁剪、車縫、成型。"],"1101-10":["矩陣把職能與專案兩條管理線交叉起來，專業人力可以跨專案運用。","同事因共同興趣自發組成讀書會，關係來自互動。","虛擬組織靠合作夥伴與資訊系統協作，例如品牌把製造委外。","學習型重視分享與實踐，例如把客訴經驗轉成服務教材。"],"1001-31":["網路式串起外部夥伴，例如品牌委託物流商配送。","跨功能團隊強調不同部門一起工作。只提到跨部門，還不能推定有兩個主管。","矩陣把原部門與專案指揮線交叉，注意原卷採用的組織模式。","官僚式靠正式層級、職權和規則協調，例如逐級簽核。"],"1011-54":["同一人要對兩條指揮線負責，例如產品主管和工程主管。","網路式靠各合作夥伴分工，例如外包生產。","團隊式以成員共同負責成果為主，不一定有兩條指揮線。","產品式依商品分部，各部有自己的產品任務。"],"1151-1":["做事的方法正確，能減少重工，符合效率。","做對的事重在目標選對，屬於效能。本題要找錯項。","相同資源能服務更多人，投入產出比提高。","省下時間、材料和人力，都是提高資源使用效率。"],"1151-2":["規劃先訂目標再排路線，例如訂出縮短候客時間的方案。","指揮人員偏向領導。組織的重點是分工與權責。","監控達成狀況是控制。領導看溝通、激勵和帶人。","決定由誰負責偏向組織。控制要有標準、實績與修正。"],"1151-3":["SWOT 同時查內外部。先畫內外兩欄，再分有利與不利。","優勢看自己擁有的能力，例如遍布各地的服務據點。","機會與威脅來自外部。錯在把機會放進公司內部。","缺少關鍵資源屬內部劣勢，例如人手或技術不足。"],"1151-4":["只由主管指定難度，少了主管與部屬共同訂目標的過程。","有明確成果可追求，讓員工知道努力方向。","「縮短等候」還不夠明確，改成平均五分鐘內就能衡量。","每週看數據再討論改善方法，符合定期回饋。"],"1151-5":["一份工作能否用到多種能力，例如核對帳務也需要溝通。","工作對別人的影響有多大，例如正確匯款關係到收款人的生活。","安全很重要，但五構面是技能多樣性、任務完整性、重要性、自主性、回饋性。","做完能知道成效，例如當日結帳後可核對差額。"],"1151-6":["先看他屬於哪個群體，再套用對這群人的印象。","成功歸功自己，失敗怪環境，重點是怎麼解釋成敗。","只注意符合期待的資訊，例如只讀支持自己看法的評論。","從單一特質推論整個人，例如因口才好就認定他做帳也細心。"],"1151-7":["廣大市場加低成本，是成本領導的競爭方向。","用較少資源做出相同產量，能壓低單位成本。","降低日常開銷是維持成本優勢的一種方式。","用顧客感受到的獨特性取勝偏向差異化。成本領導也要顧品質，但重點在成本優勢。"],"1151-8":["成就感來自工作本身，例如獨力解決客訴帶來滿足。","監督方式屬工作環境，管理失當容易引起不滿。","缺少激勵時，可能沒有成就感。原卷把它和積極的不滿區分開。","保健不足容易引發不滿，例如長期處在不合理的監督下。"],"1151-9":["增加規劃和評估權，工作深度增加，叫工作豐富化。","設計組織結構時，要決定分工細到什麼程度。","把完整流程拆成核件、登錄與覆核，是專業化的起點。","重複處理特定任務可提升熟練度，但過度細分也可能造成單調。"],"1151-10":["一人出資，資金多靠自己，業主負無限責任。","一般合夥由多人出資，仍有合夥人負擔的債務風險。","名稱中的無限是責任範圍，和題目的有限責任相反。","發行股份可集合資金，股東變動時公司仍能存續。"],"1151-11":["企業服務消費者，例如郵局用 App 服務個人客戶。","企業服務企業，例如物流公司替電商配送。","個人對個人，例如兩位使用者在二手平台交易。","個人向企業提供價值，例如攝影師授權照片給公司。"],"1151-12":["關注人與團體行為，例如激勵和士氣。","研究工時和動作，尋找標準化作業方式。","用模型與統計做決策，例如算尖峰時段要開幾個窗口。","重視分工、層級與管理原則，範圍比計量模型廣。"],"1151-13":["看生產需要的資源，例如技術人員與交通設施。","買方愈挑剔，廠商愈需要改進，從顧客端判斷。","看供應商和周邊產業是否強，例如零件產業協助研發。","看企業如何組織、經營，以及同業競爭強度。"],"1151-14":["一名員工向職能及專案兩邊負責，重點是指揮關係。","不同專長的人共同解決問題，例如資訊與櫃台合作改版。","減少主管層級，讓第一線更接近決策者。","把個人經驗分享、整理，再用於改善工作，形成持續循環。"],"1151-15":["財務看成本、收入和利潤，例如每件郵件的處理成本。","顧客看使用者感受，例如滿意度或抱怨率。","內部流程看怎麼把事做好，例如整理現場、減少等待。","學習成長看未來能力，例如員工培訓和資訊系統。"],"1151-16":["還不會做且需要明確方向，主管逐步指示。","有能力也有意願，交由成員自行執行。","願意學但技巧不足，主管既示範也解釋原因。","會做但信心或意願不足，讓他參與決策並給予支持。"],"1151-17":["先依需求把顧客分群，例如學生與上班族。","從分好的群體選出要服務的對象，看規模與可觸及性。","想讓顧客如何記得品牌，例如最便利的寄件服務。","決定收費多少，屬行銷組合的價格決策。"],"1151-18":["對外代表組織，例如出席典禮剪綵。","處理危機和突發衝突，例如協調罷工。","決定哪個事業部取得多少預算，關鍵動作是分配。","主動推動新機會，例如發起一種新服務。"],"1151-19":["先鬆動舊習慣，例如說明手寫流程造成的困擾。","實際學習和試用數位工具，是開始改變。","培訓後持續獎勵新行為，讓它成為日常習慣。","回到舊做法與穩定新習慣方向相反，也不在三階段內。"],"1151-20":["看法定要求，例如最低工資。","看職位本身的工作環境與責任，例如外派津貼。","看做出多少成果，例如依達標率發獎金。","看個人擁有的能力，例如具備特定專業技能。"],"1151-21":["180 件貢獻 18,000 元，還差 72,000 元。","300 件營收有 90,000 元，扣掉變動成本後只貢獻 30,000 元。","450 件貢獻 45,000 元，只補回一半固定成本。","900 件乘每件貢獻 100 元，剛好補回 90,000 元固定成本。"],"1151-22":["依加工先後排成生產線，每件產品走相近的路線。","產品留在原地，人和設備移過去，例如造船。","同類服務集中，顧客依需求前往郵務或儲匯窗口。","把處理相似產品所需的多種設備集中成一個工作單元。"],"1151-23":["差異化決定如何競爭，層級高於單一部門。投資上游也超出原事業。","買下或經營上游農場改變經營範圍，單靠行銷策略無法涵蓋。","先問如何贏，再問做哪些事業。這組順序顛倒。","用特色餐盒競爭屬事業策略，向上游整合屬總體策略。"],"1151-24":["高市占、低成長，地位穩定，可供應其他事業資金。","低市占、高成長，市場有機會，但自己還不夠強。","低市占、低成長，市場和相對地位都弱。","高市占、高成長，地位強也可能需要繼續投資。"],"1151-25":["高度正式化靠規章約束，比較偏機械式。","一位主管只帶少數人，常形成較多管理層級。","把決策權交給接近問題的人，能快速因應變化。","指揮鏈清楚強調上下層級，有機式更強調橫向協作。"],"1151-26":["成員可依專業分擔領導責任，例如由最熟系統的人帶領改版。","團隊也要共同承擔成果，光顧個人績效不夠。","團隊有具體任務，應支援組織方向，但兩者目標不必完全相同。","由一人決定與分派所有工作，更接近主管主導的工作群體。"],"1151-27":["熟人網絡容易接觸背景相近的人，過度依賴可能縮小來源。","公開網路職缺可接觸現有人脈以外的求職者。","公司公開招募頁讓外部人士也有機會主動投遞。","專業機構能從外部人才庫尋找不同背景的候選人。"],"1151-28":["主動處理社會需求，關注範圍已超過利潤。","古典觀點把追求企業利益視為管理者主要責任，題眼是「唯一」。","兼顧員工、社區和環境等利害關係人。","重點在企業如何回應社會期待，例如調整減塑措施。"],"1151-29":["同一人換到別種情境，還會不會這樣？","換成其他人在相同情境，會不會也這樣？","同一人在相同情境，隔一段時間還會不會這樣？","是否合法不在這三個歸因線索中。"],"1151-30":["取得品牌與整套經營方式，例如使用連鎖店名並依標準營運。","企業合作共享資源，不一定沿用對方的品牌與經營模式。","雙方共同投資經營新事業，重點是出資與共同控制。","到世界各地找供應商，重點是採購來源。"],"1150-11":["作曲家，指創作音樂的人。","視野。broaden one’s horizons 合起來記，就是開拓眼界。","設施，例如學校的運動場館。","先驅者，指率先開拓某領域的人。"],"1150-12":["決心或決議，例如新年新希望。","評論、意見，例如文章底下的留言。","提案，例如改善校園安全的計畫。","緊急情況。地震演習練的是緊急時如何保護自己。"],"1150-13":["appeal to 可指吸引或訴諸，和適應新環境不同。","adapt to 是適應。have trouble 後面接動名詞，所以用 adapting。","undergo 是經歷，通常直接接事情，例如 undergoing changes。","involve 表示涉及，例如 a job involving travel。"],"1150-14":["誘發或促使，例如 induce sleep，誘人入睡。","修復，例如 repair a machine。","出口，例如 export goods。","取代。從機器與人類工作的關係，判斷人們擔心的是被替代。"],"1150-15":["折價券，例如 discount coupon。","驚奇或奇觀，例如 a natural wonder。","財富或運氣，例如 good fortune。","福祉。animal welfare 指動物福利，能解釋選擇素食的動機。"],"1150-16":["時間表，例如 a train schedule。","衝突，常見搭配是 conflict between A and B。","預算，例如 a limited budget。","影響。把 negative impact on 記成「對……的負面影響」。"],"1150-17":["永續的。捐贈舊衣能延長使用時間，減少浪費。","傳統的。題意沒有強調沿用習俗。","時髦的。題意沒有談流行趨勢。","暫時的。題意重點是減少丟棄，與時間長短無關。"],"1150-18":["sounded 在這裡像「聽起來」，後面兩個形容詞都描述 John 的心情。","sadly 是副詞，和後面的形容詞 depressed 不平行。","depress 是動詞，描述人的低落情緒應用 depressed。","sadly 是副詞，depressing 則指令人沮喪，無法表達 John 本人心情低落。"],"1150-19":["Cindy 主動拿地圖，分詞片語描寫她當時的動作。","不定詞常表示目的。讀不懂方向並非為了把地圖拿反。","過去分詞會把主詞理解為被拿著的東西，與 Cindy 的角色不合。","原形開頭像命令句，無法這樣用逗號接另一完整句。"],"1150-20":["who 通常指人，這裡修飾的是圖書館。","what 本身含「所……的事物」，前面已有 library。","that 代替 library 作 owns 的受詞，還原成 our city owns the library 就看得出來。","whose 表所有關係，後面通常要接被擁有的名詞。"],"1150-21":["多虧、由於，後面通常接名詞或動名詞。","雖然。前半談時尚，後半補充實用性，形成讓步。","一……就……，用來連接兩個有先後的事件。","除非，表示條件。文中沒有設定條件。"],"1150-22":["過去式需要主詞，不能直接當句首分詞。","不定詞表示目的時會變成「為了長大」，文意不通。","Tom 自己在海邊長大，用主動分詞片語交代背景。","grown 可形容已長大的狀態，此處要表達成長過程，用 growing up。"],"1150-23":["wide open 指大大張開的狀態。with 加名詞再加狀態，描述眼睛睜得很大。","to open 表待做的動作，此處需要眼睛當下的狀態。","widely 常指範圍廣。眼睛睜大慣用 wide。","表達眼睛睜大的自然搭配是 eyes wide open，這裡不強調被打開的動作。"],"1150-24":["原形無法與後面的 reading 平行。","prefer to stay 單獨可以用，但這裡要配合 reading 和 to going out。","staying 和 reading 同為動名詞，與 going out 比較。記成 prefer A to B。","過去式無法接在 prefers 後面表示偏好的活動。"],"1150-25":["Having 後接過去分詞。read 拼法不變，讀音同 red，表示簡報前已讀完。","reading 是現在分詞，不能直接接在 Having 後構成完成式。","reads 是第三人稱單數現在式，不能用在這個分詞片語。","having to read 會變成「不得不讀」，無法表達已讀完的經驗。"],"1150-1":["「無貴、無賤」已排除身分高低。","「無長、無少」已排除年齡大小。","品行可能重要，但引文沒用它作擇師標準。","「道之所存」指誰懂得道理，就能向誰請教。"],"1150-2":["若只看天資，無法解釋聖人為何還要求教。","聖人願意向人學，一般人卻以請教為恥，差別就在行動。","父母為孩子找老師是另一段例子，重點在自己卻不肯學。","升學率是現代指標，文中沒有相關比較。"],"1150-3":["甲是學習，乙修飾「道」，丙是從師學習。依原卷，兩個動作夾一個修飾語。","甲可以讀成「我學習道理」，師在這裡表動作。","丙是有人去請教，師表動作。乙按本卷判為修飾語。","乙、丙符合原卷判法，但甲的師是學習的動作。"],"1150-4":["以身作則是自己先示範。文中反而是教孩子學，自己卻恥於問人。","不求甚解偏向不深入追究，沒有說明為何小處肯學、大處卻放掉。","把句讀看得比解惑還重，次要的擺前面、主要的反而丟了。","重點不在老師嚴格或難找，而在學生選擇學什麼。"],"1150-5":["古文指小處肯學，現代指初等教育的學校。","阡陌交通指田間道路交錯相通，交通規則則關乎人車通行。","兩句都以妻子指妻。古文也有妻兒的用法，要從「結髮」辨認這一句。","行李在古文指外交使者，搭機時則指隨身或託運的物品。"],"1150-6":["青睞指賞識，丹青妙手指高明畫家，都跟題中的天色和頭髮不合。","青黃不接指前後銜接不上，青出於藍常比喻學生超越老師。","雨停雲散看天青，頭髮從青絲變成雪白，兩格都能接上。","黃卷青燈是苦讀的場景，青梅竹馬指一起長大的兒時玩伴。"],"1150-7":["開頭確實提小說，後文卻轉向欣賞生活，沒有以遺憾收尾。","從青色寫到風、滋味、光影，再轉入自在的生活態度，能串起全文。","文段沒有靠批判現代人詞彙貧乏來立論。","作者分享個人感受，沒有要求人人先放下名利才可感受生活。"],"1150-8":["不拘章法是在說閱讀，推到搬離城市便超出文意。","前半說隨興有根據，後半「唯有」卻把偏好變成必要條件。","隨手讀、隨時放下的重點在自在，無法推得急切求知。","由不拘閱讀順序，進一步理解不執著形式的態度。"],"1150-9":["這句鼓勵先出發，文章反而說留在日常裡也能欣賞美。","有閒心就能欣賞眼前景色，對應微風和雨夜的例子。","向著陽光側重樂觀看待困難，文中重點是感官與體會。","這句談為未來準備，文章著眼於當下的欣賞。"],"1150-10":["甲有日常情境支持，但乙增加了必須先感謝負面事物的條件。","甲寫風、花生和燈光，正好呼應文中的感官體驗。","甲能從文中舉例驗證，乙的「唯有」缺少依據。","方向反了。甲有例子，乙卻把一種可能說成唯一方法。"],"1150-26":["which 作關係代名詞時需要對應句中成分，後面 coffee became popular 已完整。","where 引出地點，前面強調的是世紀。","拿掉 It was 和 that，能還原完整句子。這是強調時間的句型。","then 是「然後」或「那時」，不能連起這個強調句。"],"1150-27":["in addition 表補充，前後卻從少數人享用轉為人人喝得起。","however 表轉折，放在兩個逗號之間，呼應前後的改變。","for instance 要引出例子，普及並非富人專享的例子。","by the way 用來換話題，此處仍在講咖啡的普及。"],"1150-28":["makes 是限定動詞，前面已有 puts，兩者不能只用逗號接起來。","making 表示前面加鹽所造成的結果，可譯為「使咖啡變得難喝」。","逗號後不能用 that 引導這種補充說明的關係子句。","made 是過去式，和前面敘述習俗的一般現在式 puts 不一致。"],"1150-29":["Only when 放句首時，主句通常要倒裝成 do they study。","Because of 後接名詞性成分，這裡 the grounds dry 是完整子句。","Upon 可接名詞或動名詞，例如 upon arrival，不能直接接這個子句。","Once 表「一旦」，後面可以直接接主詞 the grounds 和動詞 dry。"],"1150-30":["in the mood for 加名詞表示有興致，放回句子就是想喝杯咖啡嗎？","around the corner 表就在附近或即將到來，沒有想喝的意思。","in comparison 常搭配 with 或 to，用來比較兩件事。","on the basis of 指以某事為依據，搭配和語意都不合。"],"1150-31":["找收費前的問題。水道污染和野生動物受害都指向塑膠袋污染。","後來改用環保袋，不代表原先買不到環保袋。","能源目標出現在後段，文章沒有把電價列為塑膠袋問題。","商店改成收費，沒有說停止販售塑膠產品。"],"1150-32":["right away 表立刻，和 initially objected 的反對態度相反。","resisted 和 objected 都有反對之意，at first 對應 initially。","indifferent 是漠不關心，反對表示已有明確態度。","後來用量減少不等於當下完全停用，留意 immediately。"],"1150-33":["太陽能只是再生能源的一種，且目標並非百分之百。","文章沒有說要停建風機。","找 goal 旁的數字。20% 指再生能源占發電量的目標比例。","關閉核電廠並非段落中寫出的目標。"],"1150-34":["meaningless 全盤否定小行動，與結尾相反。","文章同時談能源目標和日常行動，沒有說兩者只能選一個。","省錢不是段落的重點，沒有環境效果也違反文意。","把自備杯子、節電兩個例子合起來看，共同指向小行動累積成大改變。"],"1150-35":["文章提到塑膠袋很難分解，quickly 把速度說反了。","收費之後用量下降，decreased 是原文 fell 的同義改寫。","結尾鼓勵個人行動，並非不鼓勵改變習慣。","把目標誤當成果。文中沒有提供實際達成比例。"],"1151-31":["減少洗錢、打擊犯罪是這部法律直接處理的問題。","不法資金會干擾金融秩序，因此穩定秩序也在目的之內。","提高金流透明度有助釐清資金來去，屬明列目的。","罰鍰可能產生收入，但收錢並非立法目的。題目要找未列項目。"],"1151-32":["三萬元只有本題門檻的百分之六，別把其他業務限額帶進來。","十萬元少了四十萬元。題目問辦法定義的專有名詞。","三十萬元仍低於本條的一定金額。","新臺幣五十萬元，含等值外幣。疑似洗錢通報另有規定，別把此數當作通報底線。"],"1151-33":["內控制度要由董、理事會通過，辨認負責監督經營的層級。","股東會處理股東權益等重大事項，本題指定的是董事會層級。","工會代表勞工權益，不是通過洗防內控的機關。","勞資會議用於勞資溝通，不能代替董事會決議。"],"1151-34":["錯在隨機抽樣。可隨時查是時間彈性，選擇查核對象則以風險為基礎。","人員到場和遠端審閱資料都是查核方式。","電子檔與紙本帳簿都可要求提供，文件形式不構成限制。","受查機構有配合義務，不能藉故阻礙查核。"],"1151-35":["央行處理貨幣與外匯等業務，本題問可疑交易資料送到哪裡。","政策協調與接收個別交易申報是不同工作。","金管會監理金融機構，不能把監理者直接當成申報收件人。","把流程記成金融機構發現疑點，向法務部調查局申報。"],"1151-36":["五十萬元是金融機構這段罰鍰的下限，題目問最重。","五百萬元是指定非金融事業或人員的上限，對象不同。","金融機構的範圍是五十萬元至一千萬元，取上限。","五千萬元超出第 8 條此項罰鍰範圍。"],"1151-37":["沿著持股或控制關係追到最後，找真正掌控客戶的自然人。","金融機構負責人管理的是金融機構，不必然控制這名客戶。","董事長是職稱，仍要查誰有最終控制權。","經手簽名可能只是代理，不能據此認定有最終所有權。"],"1151-38":["外國籍本身不構成這項例外。","持股程度是追查控制權的線索，不能因此免查。","未發行無記名股票只是其中一個條件，仍要看是否屬列舉類別。","員工持股信託是列舉類別之一。另須核對高風險等例外限制，並非全面免做身分確認。"],"1151-39":["六小時只達年度最低要求的一半。","八小時即使相當於一天課程，仍少四小時。","題列專責及督導人員每年至少十二小時，另有證照抵免規定。","二十四小時可以超過要求，但題目只問最低時數。"],"1151-40":["每季一次是一年四次，高於題定最低頻率。","半年一次是一年兩次。別和銀行專責主管的例行報告混淆。","看清對象為個人執業代理人或經紀人，本題每年至少一次。","兩年一次會有一年沒受訓，無法滿足每年的要求。"],"1151-41":["在臺分公司有特定聯名人員安排，並非整份聲明書免辦。","先由相關主管聯名、提報董理事會通過，再於會計年度結束後三個月內揭露申報。","法規從會計年度終了起算，不能直接背成每年六月底。","錯在督導人。適用規定的保代、保經公司由總經理督導，董事長是聯名人之一。"],"1151-42":["直接取得或轉換而來的財物都在範圍內。","不只看實體物品，具有經濟價值的財產利益也算。","認定所得不必先等特定犯罪有罪判決。","例如犯罪所得衍生的利息也可能屬孳息，說完全排除就錯。"],"1151-43":["前段留存資料正確，後段卻排除實質受益人，應納入審查。","臨時交易終止後也至少保存五年，三年太短。","現任或曾任重要政治職務及相關人士都要留意，按風險加強審查。","本條規定的是行政罰鍰，不能直接推論必負刑責。"],"1151-44":["原卷把 A 解作以藝名代替可核實的真名。其餘三項也都妨礙確認身分。","漏了 D。連代理事實或身分都難查證，不能逕行開戶。","漏了 B。拒交必要文件會阻礙審核。","依原卷少了 A。關鍵是能否確認真實身分，不是藝人的職業。"],"1151-45":["總統府正副秘書長、中研院正副院長及題列三種委員均在範圍內。","少了總統府正副秘書長，又把少將列入。","漏掉中研院正副院長。軍階門檻是中將以上。","漏掉立法、考試、監察委員。少將也未達門檻。"],"1151-46":["電子支付機構另列，這組還少了信託業。","漏了信用合作社，並誤放電子支付機構。","郵政機構辦理儲金匯兌時也在本題範圍，這組漏掉它。","信用合作社、辦儲匯的郵政機構與信託業都被本辦法列入銀行業。"],"1151-47":["一年一次太疏，例行報告每年至少兩次。","至少每半年一次。若有重大違法情事還要即時報告。","每季一次比最低要求更頻繁，題目要找法定間隔。","不定期無法取代最低例行報告頻率。"],"1151-48":["要看服務誰，也看客戶或業務涉及哪些地域。","不同產品與服務引起的風險不同，兩者都須評估。","同一筆錢走不同交易或支付管道，風險可能改變。","市場大小可作經營參考，卻不是本題條文明列的最低面向。"],"1151-49":["建立關係時仍要確認服務的對象。","本題指定的代理人、經紀人計畫得省略交易持續監控，不能套到所有保險公司。","紀錄提供日後查核依據，仍須保留。","發現疑似洗錢或資恐交易仍要依規定申報。"],"1151-50":["集團要在符合當地法令的前提下落實一致的防制要求。","「只須」漏掉集團層級要求。當地守法不代表其他標準一概免看。","兩地最低要求不同，原則上執行較高者，並注意當地法令限制。","判斷標準高低有疑義時，回到保險公司所在國的主管機關認定。"],"1152-1":["三個月用在補償後又找到郵件，收到通知後退還補償金、請求交付原件的情形。","從交寄日起六個月。期間內向中華郵政查詢該郵件，也算提出補償請求。","等一年才首次請求，已超過本題六個月期限。","五年要先有確定的補償金，從收到通知起算。這題還在提出請求。"],"1152-2":["郵票和其他郵資已付符誌都能證明，關鍵在郵件已付郵費。","口頭說明沒有題目要求的符誌。","發票能記錄交易，本條指定的則是郵資已付的證明。","刷卡只看得出付款紀錄，不能直接代替郵資符誌。"],"1152-3":["函件是郵件的一大類，例如信函、明信片。","包裹也屬郵件，不限於傳遞文字的信件。","在社群平台發文沒有交由中華郵政遞送，缺少交寄這一步。","客戶以電子處理方式交寄也可納入。關鍵是有無交寄，不能只看是否電子化。"],"1152-4":["「得」表示可以交給其中任一位，例如兩位共同收件人有一位在場即可。","人數多並不等於無法投遞，不能直接跳到招領。","題目未要求寄件人另外指定其中一人，法律已有處理方式。","一件郵件不用等每個人都到齊，「應向所有」多加了義務。"],"1152-5":["因工作得知的秘密，離開職位後仍須保密。","條文沒有設定離職三年就到期。","五年是自行加上的期限。別把其他資料保存年限移到保密義務。","離職只結束任職關係，沒有解除這項義務。"],"1152-6":["三個月對應補償後找回原件，退還補償金請求交付的情境。","六個月是交寄後提出補償請求的期限。此時補償金已確定。","一年並非本條所定期間。先圈出收到通知，再找領款期限。","補償金確定並收到通知後才開始算五年。和交寄日無關。"],"1152-7":["金管會可以糾正，指出違失並要求回到正確作法。","限期改善會指定完成期限，也是條文明列的處理方式。","可視情節停止部分儲匯業務，注意範圍是部分。","可以命令解除職務或停止執行職務；由金管會直接撤換負責人是另一回事。"],"1152-8":["本題有儲匯的特別規定，不能直接套用一般未成年人須同意的判斷。","忽略了郵政儲匯事務的例外，不能只按年齡判兩人無效。","甲和乙雖年齡不同，對中華郵政辦理題述存款都視同有行為能力人的行為。","十四歲的甲也在規定範圍，不能只承認弟弟的行為。"],"1152-9":["旅行支票名稱雖然有支票，並非本條指定的業務。","兩個關鍵詞要一起出現，劃撥儲金搭配劃撥支票。","前半劃撥儲金正確，後半把劃撥支票換成活期支票。","存簿儲金與劃撥儲金是不同種類，不能互換。"],"1152-10":["只有遭冒領這個結果，還不足以判定中華郵政要賠。","「一切責任」漏了付款程序與注意義務兩個判斷條件。","尚未辦妥掛失止付時，要看有無依程序付款且盡善良管理人的注意義務。兩者具備，縱遭冒領也不負責。","法律已明定責任判準，僅寫法院裁判沒有回答判斷條件。"],"1152-11":["法遵在檢查是否遵守規定，本題問哪一類事務須獨立處理。","人事涉及任用與考核，並非本條指定項目。","洗防另有專責制度，別把專責人員和帳務獨立混在一起。","儲匯業務的會計帳務要分開處理，才看得出這項業務本身的收支。"],"1152-12":["第 3 條允許憑存簿或依約定方式存提，並不限紙本。","第 19 條規定存簿儲金一人一戶，問的是戶數。","自然人有計息上限，超出部分不計息。可存入與能計息要分開。","第 20 條談存簿儲金利息免稅。免稅不代表所有本金都能生息。"],"1152-13":["投資效益屬資金運用議題，和保障誰是兩個層次。","增加郵局營收是企業經營目標，題目問國民能得到什麼。","簡易壽險的核心是讓國民有基本經濟保障。","競爭力是市場表現，並非第 1 條所列的主要目的。"],"1152-14":["保額大小另有規範，本條未用保額區分是否體檢。","簡易壽險免健檢。遇到保險人的書面詢問，仍要據實說明。","年齡可能影響給付條件，但不能據此推定需要體檢。","把免體檢說成強制體檢，方向相反。"],"1152-15":["一個月未繳後，保險人應在十日內催告。","十二日比規定多兩日，別把一年十二個月當成催告天數。","十五日是半個月的直覺，這裡以十日計。","二十日是規定的兩倍。寬限期間另從當期繳費日起算三個月。"],"1152-16":["實收資本一百萬元時，十萬元只占一成，還少五萬元。","實收資本乘 15%，一百萬元就要繳十五萬元到國庫。","按兩成會多算五個百分點。","三成是另一題重大公共建設融資的上限，分母也換成資金總額。"],"1152-17":["受監護宣告尚未撤銷，先排除健康保險和喪葬費用給付，其餘死亡給付約定無效。","不能把例外可給付的項目推及所有死亡給付。","喪葬費用有額度限制，不等於其他死亡給付在一定額內就有效。","滿十五歲是另一條未成年被保險人的判斷條件。"],"1152-18":["資金一百萬元，三十五萬元會比上限多五萬元。","經交通部核可後，以資金總額三成為上限。資金包含業主權益與各種準備金。","兩成雖未超限，但題目問最高比例。","十五趴用在按實收資本繳存保證金，和公共建設融資不同。"],"1152-19":["把紙張設計得精緻，仍沒有改變申辦管道或流程。","增聘人員只改變人數，不能據此判定分行完成轉型。","零售金融服務個人客戶，和在分行販售日用品不同。","網路銀行讓客戶在線上查詢、轉帳，說明通路數位化。"],"1152-20":["雲端供應運算資源，機器學習分析資料，行動支付處理付款，都是金融科技應用。","辨識身分與自動化理財分別改善驗證和提供建議的流程。","沙盒讓創新服務在受控條件下測試，不能保證收益。看到「絕對獲利」就要警覺。","純網銀透過數位管道提供服務，符合開放新型態銀行的方向。"],"1152-21":["客服中心提供協助，是否設有區域客服中心並非分類標準。","題目看對客戶提供金融服務的主要管道，不靠傳統實體分行。","把臨櫃營業時間搬到網路服務，混淆兩種管道。","假日固定停機是額外假設，系統維護時間依各服務而異。"],"1152-22":["大量資料可能鞏固既有優勢，不能推定 AI 必然削弱資料集中。","蒐集與連結大量資料會帶來辨識個人和隱私外洩風險。","規則固定、反覆執行的任務比較容易自動化，可能改變工作需求。","例如用模型篩選申請資格，結果可能影響一個人得到機會的機率。"],"1152-23":["Volume 看有多少資料，例如收了幾百萬則貼文。","Variety 看形式多少，例如文字、照片、影音。","Velocity 看資料抵達或處理多快，例如每秒更新幾次。","Veracity 看可信度。假消息即使傳得快、數量多，核心問題仍是真偽。"],"1152-24":["雜湊值像資料摘要。新區塊記錄前一區塊的雜湊值，讓順序可以核對。","位移密碼是將字元依規則換位的古典加密方式，題目要找區塊的連結值。","對稱式加密用共享金鑰保護內容，重點是保密。","非對稱技術可用於數位簽章，驗證簽署者和串接前後區塊是不同任務。"],"1152-25":["第一線業務單位在承作交易時直接管理風險。","風管與法遵提供規範、監督及協助，屬第二道。","第三道是內部稽核，獨立檢查前兩道是否有效。","題目採三道防線的分工，風管法遵已有明確位置。"],"1152-26":["速度著重產出有多快。題目還要求把散亂資料靈活拆開重組。","整合著重解決方案能否接進現有系統，不能只看到「組合」就選它。","分析側重從資料找意義，例如辨識趨勢，題目描述的是整理資料的能力。","依題引報告，快速梳理並重組混雜資料屬敏捷性。ETL 的 T 通常譯為轉換。"],"1152-27":["冒用者被擋下是正確拒絕，沒有誤判。","本人被擋下是誤拒，衡量使用上的不便。","不該通過的人卻通過。看英文 acceptance 就知道結果是接受。","登入次數沒有區分本人與冒用者，也沒有算誤判比例。"],"1152-28":["藍牙可供裝置通訊，但讀取條碼不必靠它。","讀取圖像中的付款資訊，才是 QR Code 付款的辨識步驟。","電話並非付款碼的讀取方式。","靠近讀卡設備是感應式支付的常見動作，與掃描圖像不同。"],"1152-29":["資金分散到不同借款人，單一人違約對整體的影響較小，仍可能有整體風險。","不能自行挑選借款人描述的是選擇限制，沒有說明風險分散。","排除較高風險者可能使部分人難以取得資金，並非本題所問優點。","銀行居中評估風險，並不代表存戶看得見每筆借款的全部風險。"],"1152-30":["薪資由人事制度決定，導入工具不能推得降薪。","常見問題可立即回覆，複雜需求再轉真人，改善等候時間。","現金流出是財務結果，無法描述客服改善的目的。","機器人也要更新與維護，網站維護費未必下降。"],"1152-31":["第 29 條之 1 採用「數位保險公司」，看科技應用及創新商品或服務的比例。","創新描述商品或服務，不能直接拿來當法定公司名稱。","別套用純網銀的名稱。題幹強調科技運用比例。","把數位和網路拼在一起，反而多出法定名稱沒有的字。"],"1152-32":["資料整合有助雙方掌握需求與風險，可能減輕資訊落差。","提升效率是好處，但增加人力成本不是這題要找的效益，也非必然結果。","數位通路讓業者能依情境即時傳達商品資訊。","線上填寫與自動檢核可以減少來回補件時間。"],"1152-33":["中間人攻擊的辨識重點是通訊被第三方介入。","利用信任、緊張或權威感使人透露資料，重點是操弄人的判斷。","零時差議題關注尚未有修補措施的漏洞，題中強調的是話術。","跨網站指令碼涉及網頁執行不受信任的指令碼，與題目的心理誘導不同。"],"1152-34":["網路服務擴大，配套的自律規範也要跟著調整。","把資安長換成法遵長。題目考資訊安全治理，注意職稱。","國際標準讓管理有一致依據，監控用來掌握異常。","檢視防護是否真的有效，是資安治理的一環。"],"1152-35":["IaaS 提供運算、儲存等基礎資源。「僅能」排除了另外兩種。","PaaS 讓開發者在平台部署應用，公有雲不限於這一層。","SaaS 直接使用完成的軟體，仍只是其中一種。","公有雲回答如何部署，三種服務模式回答供應者提供到哪一層，兩者能並存。"],"1152-36":["就近處理可減少來回傳輸的等待，適合需要即時回應的設備。","雲端可集中管理，邊緣端可就地運算，兩者可以互補。錯在說雙方只能競爭。","具備本地資料和運算能力的設備可離線執行部分工作。","減少資料往返可能降低傳輸成本、縮短等待。注意題目用的是「可能」。"],"1152-37":["自發合投著重參與者自行組合，沒有凸顯由一人領投的安排。","回饋型通常以商品或服務回饋支持者，和跟投取得投資權益不同。","圈出領投人、跟投人和匯集資金三個線索，對應聯合投資。","基金多由管理人依約管理資金，不能僅憑資金集中就忽略領投關係。"],"1152-38":["原卷考募資公司，一年內跨平台加總的上限為三千萬元。先看主體再記數字。","錯在「所有平台」。投資人的認購限額要看單一證券商募資平台，並留意例外資格。","回饋若具有商品交易性質，要檢視消保法的通訊交易規範，選項把法律名稱放錯。","純粹無償給與先看民法贈與，不能說是消保法上的贈與。"],"1152-39":["把持續管理擺最前面，此時連客戶需求與投資組合都尚未確認。","先認識客戶，再提建議，接著交易，最後持續監控，依序為 C、B、D、A。","先給建議才了解客戶，缺少判斷建議是否合適的依據。","前兩步正確，但執行組合交易應排在後續管理之前。"],"1152-40":["原卷談一般費率比較，實際費率仍依契約，不能背成一定較低。","AUM 看管理中的資產規模，與每筆銷售額分開理解。","題目錯在直接把題述自動化投顧服務及收費方式套到壽險業者身上。","選項描述的是截至 2025 年 4 月的情況，不可當作今天的業者名單。"],"1152-41":["貨物附帶的相關通知屬明列例外，關鍵字是「附送」。","交通部是政府機關。這類國內信函先看寄件人，不能用超過五百公克排除限制。","小包雖屬函件，卻不在本條限定遞送的文件清單內。","印刷物也屬函件，和受限制的明信片、郵簡及特定信函分開看。"],"1152-42":["三分之一低於本條明定的加重上限。","造成金融市場穩定受損時，加重至二分之一。「至」表示幅度上限。","僅說酌量增加，漏掉條文明確設定的上限。","第 35 條之 1 已特別規定此結果，不能選沒有規定。"],"1152-43":["重量沒有說明紙張從何處寄出或寄往哪裡。","十三倍基礎郵資是部分信函遞送限制的判準，和特製紙張不同。","看交寄雙方。專用紙張發自或寄交立案盲人學校，才符合此處視同文件的條件。","泛稱公司認可不能替代立案學校這項要件。"],"1152-44":["郵件原則上不得任意開拆，後面才看例外。","有事實足認是禁寄物，加上寄件人或收件人同意，符合查驗條件。","依法查驗完成後要給驗訖證明，這是查驗後的程序。","不同意開拆時可以拒絕接受或遞送，選項把「得拒絕」寫反。"],"1152-45":["轉存央行、金融債券、上櫃股票和同業拆款都在列。去掉個人房貸即可。","漏了 C。條文包含上市及上櫃股票。","多選了個人房貸，還漏掉上櫃股票與同業拆款。","誤收個人房貸，也少了金融債券和同業拆款。"],"1152-46":["妨礙檢查影響主管機關查核，落在第 27 條五十萬至二百五十萬元級距。","未建內控與稽核屬第 26 條，罰鍰為三十萬至一百五十萬元。","未經央行許可辦外匯也在第 26 條，和拒絕檢查不同。","洩漏匯款資料違反保密要求，裁罰看第 26 條。"],"1152-47":["多了泛稱的國際商法，漏掉我國與國外的雙邊協定。","保留兩種協定，卻用國際商法換掉郵政儲金匯兌法。","漏掉萬國郵政聯盟的郵政匯兌協定，又多列國際商法。","先看聯盟協定及細則、雙邊協定，其餘依本法。留下 A、C、D。"],"1152-48":["第 22 條規定受款人從發票日起算三年，五年太長。","逾期要通知原先出錢的匯款人領回，選項把人換成受款人。","款項已兌領或領回，不能重複受理掛失或繳回。","匯款人和受款人都能申請，不能把受款人排除。"],"1152-49":["受益人故意致被保險人死亡，會失去請求死亡保險金的權利。","故意傷害對應喪失傷害保險金請求權，留意給付種類。","被保險人為第三人時，要先取得其書面同意，不能只問要保人。","未指定且非死亡給付時，原則上以被保險人為受益人。選項誤寫為要保人。"],"1152-50":["申請人和期限都錯。受保障的人不一定是有權申請復效的人。","要保人正確，但一年只算了法定期間的一半。","從停效後算兩年內由要保人申請。復效生效日另看繳清保費與利息的日期。","期限正確，受益人負責領取給付的身分不等於申請復效的身分。"],"1152-51":["已經限期改正而逾期未改，條文另有處罰手段。","停止營業不是這條所列的後續措施。","本條沒有要求先交由法院審理才可再處罰。","屆期仍未改正，得按次處罰。記住先限期，再看有沒有改。"],"1152-52":["多了 C。知道解除原因後是一個月，不是三個月。","A 看事故發生時契約是否停效，B 看隱匿是否影響風險估計。另須留意第 15 條因果關係例外。","少了 A，又多了 D。不能因解除就另請求保費差額。","漏掉 B，C 的期間過長，D 又多列保費差額。"],"1152-53":["交易產生的利息等紀錄，可以連回特定帳戶。","客戶提供給銀行的資料也是題述帳戶資料的一部分。","一筆刷卡仍是個別紀錄。多筆彙總成每月某類消費總額，才看得出聚合。","公開資料的重點是大眾可取得與共享，例如公開據點資訊。"],"1152-54":["大數據強調規模，非結構化描述資料形態，不能當學習方式的分類。","常見分類是監督、非監督和強化學習，與稽查百分比無關。","清洗是資料準備工作之一，整串卻缺少明確建模與預測步驟。","先蒐集分析，再建立模型，最後用模型對新資料作預測。"],"1152-55":["更正權處理的是資料有錯，例如收入被登錯。","被遺忘權關乎符合條件時要求刪除資料。","限制處理著重暫停或限制資料的使用，與誰決定貸款結果不同。","題目線索是演算法作成貸款決定。第 22 條重點在完全自動且具法律或類似重大影響的決策，另有例外。"],"1152-56":["按使用對象分。金融機構間清算看批發型，民眾日常支付看通用型。","現金或黃金著重資產型態，沒有區分誰能使用。","是否採代幣設計是技術選擇，與使用對象是兩個問題。","傳統和虛擬無法區分金融機構與一般民眾的用途。"],"1152-57":["冒用被接受看的是外人闖關成功，分母要用冒用嘗試次數。","冒用者遭拒是正常防護，談不上把本人誤拒。","本人試一百次被誤拒三次，誤拒率就是 3%。","本人成功通過才算被接受，題目分子卻是被拒次數。"],"1152-58":["多一個驗證步驟未必更快。","便利性和驗證強度是不同目標，使用者可能還要多輸入一次。","一次性密碼用來加強身分確認，減少固定密碼外洩後被重複利用的風險。","支付涵蓋多少商戶是通路問題，和驗證目的無關。"],"1152-59":["先放款的是平台，與題述模式由銀行撥貸不同。","借貸雙方直接簽約，少了銀行先撥款的環節。","依題引分類，銀行先撥貸，之後再轉讓債權。先問誰放款就好辨認。","單純刊登資訊沒有銀行撥貸與後續債權移轉的安排。"],"1152-60":["跨服務協調可能增加難度，但題目要找可能的好處。","拆成獨立功能會增加模組化程度，這項方向相反。","例如單獨更新通知服務，其他服務可繼續運作，有助維護與擴充。","設計上期望降低相互依賴，讓改動一處不必連帶重做其他服務。"],"1141-1":["生產把投入轉為商品或服務，是企業的一項職能。","規劃是各部門都要做的管理動作，本題要找這一項。","行銷負責了解顧客、推廣產品，是企業職能。","人資負責招募、訓練與留才，屬專業職能。"],"1141-3":["差異化看如何做得與眾不同，題目更強調只鎖定一群人。","同一套方案面向整體市場，與特定區隔相反。","把有限資源投入特定客群，例如專做長跑選手的鞋。","客製化是替個別顧客調整規格，鎖定一群人未必逐人訂做。"],"1141-4":["選對事情做指向效能，標成效率就顛倒了。","把事情做得有效率，關心執行方法，不等於目標達成。","同樣完成一百件，花費工時更少，表示資源用得更有效率。","效能先看是否達成目標，這句卻只看資源使用。"],"1141-5":["策略地圖連接目標間的因果關係。","任務清單只要列工作，題目還指定時間軸。","甘特圖用水平條的位置表示起訖，長度表示工期。","要徑著重相依關係與決定總工期的路徑。"],"1141-6":["目標市場是分群後選出來要服務的群體。","把需求各異的人分成群內需求接近的幾組，就是區隔。","定位關注顧客如何看待商品和競爭者的差異。","客製化為個別顧客調整產品，題幹只做到分群。"],"1141-7":["第一線直接操作設備或服務客戶，常用技術能力。","基層主管負責現場安排和指導，常需熟悉作業細節。","中層需把策略轉成部門行動，已需要概念能力。","高層要整合各部門、預判環境和決定方向，最強調全局思考。"],"1141-8":["兩家都經營外送平台，屬同一產業階段。題目考擬議交易的類型，不代表交易完成。","若平台買下上游供應商，才需要考慮垂直整合。","兩家都做外送，業務直接相關。","加盟重點是授權品牌和經營模式，和收購同業不同。"],"1141-9":["品牌槓桿著重運用既有知名度推展業務。","發債與借款要償還，沒有透過增發股份籌資。","營運槓桿來自固定營運成本，例如廠房租金。","借款帶來固定利息，使股東報酬對營業利益變化更敏感。"],"1141-10":["E 是 Environment，例如節能減碳，並非經濟。","服務只是活動之一，S 的範圍包括勞工與社區。","G 是 Governance，關乎治理與監督，別和政府混淆。","S 指 Social，例如員工安全、平等與社區關係。"],"1141-11":["財務資本看可以投入的資金。","勞資關係看雇主與員工如何互動。","工作規劃是安排任務的方法。","人力資本是員工累積的知識、經驗與技能，例如訓練後能獨立辦理新業務。"],"1141-12":["確認與追蹤是一般專案用語，少了打破慣性和鞏固做法。","先說明舊流程的問題，再導入新流程，最後把新流程寫成日常規範。","確認問題還不足以代表成員願意放掉舊習慣。","追蹤可以協助鞏固，但模型最後一階段稱為再凍結。"],"1141-13":["飽和常是成熟期現象，這組把它獨立列出，漏了衰退。","導入後通常先成長再趨穩，這組把穩定放得太早。","缺少銷量快速增加的成長期。","導入建立認知，成長擴量，成熟增速趨緩，衰退銷量下滑。"],"1141-14":["把工作歸到不同單位，說的是部門化。","例如一人核件、一人登錄，各自專精完整流程的一部分。","由上往下的職權線描述指揮鏈。","向誰報告是上下隸屬關係，和每人做幾個步驟不同。"],"1141-15":["把員工、社區等納入考量，符合兼顧不同群體的方向。","獲利能支持經營，但只把利潤最大化當作永續定義，漏掉社會、環境與後代。","兼顧當代需求與後代發展可能，是核心判斷點。","減少生態破壞能保留未來發展需要的資源。"],"1141-16":["關注生產衡量領導者多重視任務與成果，與關心人配對。","外在環境影響管理決策，但不是方格的另一軸。","利潤只是績效的一種，生產面涵蓋更廣。","誠信是領導素養，並非這套方格的評分軸。"],"1141-17":["身處公司圖書館，不代表讀者由公司正式編組。","功能部門有正式名稱、主管與工作任務，能在組織圖上找到。","出席婚禮出自人際關係，沒有正式分工。","同事下班相聚源於共同興趣，屬非正式往來。"],"1141-18":["公益組織的宗旨就不一定是獲利，「所有」過度概括。","單看利潤會漏掉品質、顧客和員工等面向。","例如只獎勵銷售利潤，可能有人隱瞞風險以衝高數字。注意用語是可能。","單一目標無法保證長期成功，還需看風險與環境變化。"],"1141-19":["資訊透明有助股東和外部人士了解公司運作。","保障股東利益是治理考量之一。","董事會有效監督能降低經營者偏離職責的風險。","多數持股不是獨立董事的定義，獨立監督才是重點。"],"1141-20":["分清誰負責哪一段、交付什麼，個人努力比較容易辨認。","只看團體成果，可能讓個人貢獻更難分辨。","人愈多，每人的努力可能愈不容易被看到。","凝聚力可能有幫助，但背景相似不保證每個人都盡責。"],"1141-21":["過去利潤率低是公司本身的績效弱點。","缺乏進入市場所需的資源，屬內部劣勢。","該國法令來自外部，又增加進入難度，兩個條件都符合。","服務能力有待加強，仍是企業內部能改善的問題。"],"1141-22":["現金只交代發放形式，沒有說明如何算出獎金。","股利依股東身分分配，題目指定全體員工。","此處利益分享側重效率提升、節省成本等帶來的改善收益。","直接取一定期間利潤的一定百分比給員工，符合利潤分享。"],"1141-23":["決策成本指蒐集資訊、評估方案等花費。","機會成本是放棄的最佳替代選擇能帶來的價值。","不管繼不繼續都拿不回來的錢屬沉沒成本。判斷去留要比較未來增量。","管理成本著重行政管理的花費，沒說明是否不可回收。"],"1141-24":["用負債支應多少資產看的是負債比率。","按本題選項，重點是投入資產產生多少利潤。","只看資產運用未提利潤，例如周轉快仍可能虧損。","產值沒有扣除成本，也沒有和投入金額比較。"],"1141-25":["飲食、睡眠等基本維生需求屬生理。","在意成就與他人認可較接近尊重需求。","想被團隊接納、建立友誼屬歸屬。","追求個人成長、把潛力發揮出來，是自我實現。"],"1141-26":["技能多樣性看自己要會多少種技能。","任務重要性看工作影響誰，例如匯款作業會影響他人生活。","回饋性看自己能不能知道做得好不好。","自主性看自己有多少空間決定方法與順序。"],"1141-27":["反應看學員對課程的感受。","程序可以檢討，但四層次中的第二項是學習，檢查有沒有學會。","成果看組織表現，例如受訓後錯帳率下降。","行為看回到工作後是否真的採用新做法。"],"1141-28":["現做水餃延伸到冷凍水餃，有明顯關聯，不宜稱為不相關的複合多角化。","依本卷分類，咖啡與茶同在飲品市場，可向相近客群提供另一類商品。","面板和電信沒有題幹明示的直接上下游關係，不能只因併購就判為垂直。","製鞋和家具沒有明確的產品或市場關聯，缺少判為相關多角化的線索。"],"1141-29":["員工導向重視人際關係與需求。","只強調程序與分工，卻較少關心部屬感受，滿意度可能受到影響。","民主型讓成員參與決策，有機會提升認同。","團隊管理同時高度關心人和生產，兼顧成員與任務。"],"1141-30":["少了售價，又把要求的損益兩平點當成輸入。","售價減單位變動成本得到每件貢獻。固定成本除以它，就知道要賣幾件才能打平。","沒有固定成本總額，就不知道一共要補回多少。","漏掉每件變動成本，不能把售價整筆都拿來抵固定成本。"],"1140-1":["拿動物比喻植物的形狀，沒有改變物種分類。","若談食物，應有鳥類覓食的描述。","雞冠花頂端像公雞的冠，名稱借用了禽鳥的外形。","築巢是鳥的生活習性，無法解釋花名。"],"1140-2":["胭脂比喻鮮紅，不能當作人工染色的紀錄。","原先鮮紅，今天顏色淡了。「淡妝」把花比作人。","報曉借用了公雞的習性，並未交代開花時間。","滿頭霜是花色的想像，沒有說花將凋謝。"],"1140-3":["缺糧時可食用的是嫩葉，對應救荒菜。","有提到充飢，但選項把嫩葉換成種子。","沒有根部加工或吸濕用途的資料。","題目問文中提到的用途，不能從紅色推論藥效。"],"1140-4":["野生環境不代表地位低，文中還讚賞它的生命力。","沒有比較家養和野生誰更精緻。","從名稱推到讀書習慣，文中沒有這條線索。","長久不凋引出感情持久和生命不息，前後能接起來。"],"1140-5":["「只有」排除了逆境裡也能綻放的情形。","把外形皺褶解作磨難，文中沒有這個對應。","救荒用途不能推得農夫為了銷售而栽種。","結尾同時寫活出自己的光彩，也把光亮帶給旁人。"],"1140-6":["通曉書史能證明學養，不能推出他以編劇為業。","為一齣戲花費數十金，甚至耗盡家業，與吝嗇相反。","「窮其技不盡」見才華，「不平之氣」見胸中鬱結。","多次到各地演出，不等於擁有自己的劇團。"],"1140-7":["前文重點不在俊美的外表或放蕩的行止。","儒雅瀟灑與笑裡藏刀的形象差距大。","依本文描繪的奸雄形象，奸險最吻合。淨角也可以演忠勇人物。","文中沒以武打身段或動作輕快來凸顯角色。"],"1140-8":["每齣都有傳承根據，顯示下過功夫。","演了數十場還沒演盡本領，是技藝豐富的結果，題目要排除它。","讀書、閱歷與巧思提供塑造人物的素材。","胸中鬱結借演戲釋放，能說明表演為何有力量。"],"1140-9":["想保存一齣好戲，沒有說愛好者都負有傳承義務。","月色與茶的火候都難把握，正如好戲只能當下欣賞。","茶是比喻，並非看戲要做的準備。","這是分析演出條件，沒有回答為何作者感嘆留不住好戲。"],"1140-10":["不平之氣是演員的情緒，題目問全文作者。","沒有具體討論政治抱負或政局。","不能僅據作者的時代背景推成亡國悲痛。","極想把好戲永久留住，偏偏只能享用一刻，惋惜由此而來。"],"1140-11":["disrupt 是擾亂，例如打亂行程。","expand 是擴大，句子要在三件事之間分配時間。","balance 在這裡是動詞，表示把時間分配得宜、兼顧各方面。","transform 是徹底改變，例如改變生活方式。"],"1140-12":["examine 指詳加檢視，能同時搭配選項和後果。","ignore 是忽略，恰好與謹慎決策相反。","rush 是匆忙做，和 carefully 衝突。","assume 是先假定，還沒有逐一查考。"],"1140-13":["gesture 是手勢或舉動，例如揮手致意。","monitor 指螢幕或監督者。","circuit 是電路或巡迴路線。","algorithm 是演算法，和初次見面的舉止無關。"],"1140-14":["reject 指拒絕某個提議或要求。","destroy 是摧毀，語氣與小小的不便不合。","collapse 指倒塌或崩潰，不能這樣接 inconveniences。","tolerate 指忍受，等候與噪音都是需要包容的不便。"],"1140-15":["relieve 是減輕，常接疼痛或壓力。","pretend 是假裝，題中沒有裝作某事的情境。","affect 是影響，通常直接接受到影響的對象。","warn that 接警告內容。主詞 sign 是單數，所以用 warns。"],"1140-16":["organic 是有機的或自然形成的。","effective 表示能達到預期效果；efficient 才偏重省時省力。","anxious 是焦慮的，常形容人的感受。","annual 表示每年一次，與每天讀書的線索不合。"],"1140-17":["on impulse 是一時衝動地做某事。","awareness 是意識或認知，常說 raise awareness。","purchase 是購買，來參觀不代表作品出售。","on display 整組指陳列展出，主詞是藝術作品。"],"1140-18":["amaze 使人驚嘆，受詞通常是感到驚訝的人。","wander 指漫遊，這裡沒有移動的主體。","地點加 boasts 表示擁有值得自豪的特色。","intend 是打算，常接 to 加動詞原形。"],"1140-19":["talks 可當單數主詞的動詞，這裡已有 has。","to talk 是不定詞，這個搭配用 difficulty in doing，in 可省略。","talked 是過去式或過去分詞，不能直接放進這個搭配。","talking 接 to people，整句表示用中文交談沒有困難。"],"1140-20":["meals included 可理解成餐點也包含在內。","include 是主動形式，會變成餐點包含別的東西。","including meals 也可以，但 including 要放在 meals 前面。","to include 常表目的，這裡只補充費用涵蓋的內容。"],"1140-21":["to know 不能獨自作主句謂語。","know 是原形，和單數的 Every person 不合。","knowing 不能單獨充當主句的限定動詞。","還原為 Every person knows something。不要讓靠近空格的 you 影響判斷。"],"1140-22":["have 常和主句 will buy 配成開放條件句。","will have 放在這個假設條件中不合句型。","having 使 if I 後缺少限定動詞。","用 had 表假設距離，這裡談現在若有更多錢，並非回憶過去。"],"1140-23":["were 是複數過去式，受 students 干擾才容易選它。","neither 指兩人中任一個都不，原卷採單數 was。","are 是複數現在式，同樣沒有按 neither 判斷。","be 是原形，句中沒有情態動詞讓它保持原形。"],"1140-24":["That 只能引導完整內容，不能在這裡補 need 的受詞。","What I need 就是「我需要的東西」，整段作主詞。","Which 常用來從已知範圍選一個，題目沒有提供那組選項。","Who 指人，空格所指卻是頭期款。"],"1140-25":["completed 是過去式，時間點在未來。","had completed 需要過去的參照點。","will have completed 是未來完成式，表示到那時已完成學位。","一般現在式 completes 沒有表達屆時已經完成。"],"1140-26":["使役 make 在主動句接人再加原形，不加 to。","enable someone to do 表讓某人能做某事。","suggest 常接動名詞或 that 子句。","design 若說設計用途可說 be designed to，此處要表達使訪客能探索。"],"1140-27":["for example 用來舉例，VR 不是 AR 的例子。","in addition 是補充，沒有凸顯兩種技術的對比。","on average 指平均而言，文中沒有數量。","on the other hand 帶出另一種情況，前後形成對照。"],"1140-28":["wear 是原形，後面已經有主要動詞 may enter。","worn 表被穿戴，應修飾裝置而非訪客。","wearing 相當於 who is wearing，修飾主動戴裝置的人。","to wear 偏向待做的動作，文中描述進入時的狀態。"],"1140-29":["where 相當於 in which，補出地點關係。","when 引出時間，先行詞是 room。","which 單獨使用缺介系詞，後面主詞和動詞已完整。","why 引出原因，通常搭配 reason。"],"1140-30":["imagine 後面直接接動作時不能用原形。","holds 是現在式單數動詞，前面沒有對應的子句主詞。","held 表過去或被動，和主動拿著不合。","imagine doing，想像自己做某事，故用 holding。"],"1140-31":["Frisbee 是公司販售時所用的商品名稱。","company called 後面接 Wham-O，指出這是公司。","Whirlo-Way 列在早期名稱中。","Flying Cake Pan 也是文中列出的早期名稱。"],"1140-32":["catch on 有時指聽懂，但此處主詞是玩具。","became popular 表示流行起來，和後來上市販售相接。","被發現並制止和玩具的發展無關。","抓牢是 catch 的字面聯想，這裡要整組讀。"],"1140-33":["頻繁跑跳而休息少，可以推知需要好體力。","本文沒有交代這對夫妻設計 Ultimate。","沒有提供每隊人數，不能推出十人。","籃框出現在飛盤高爾夫，題目問的是 Ultimate。"],"1140-34":["傳統高爾夫用球與球桿，飛盤高爾夫用飛盤與籃框。","文章沒有比較出發點。","兩種都希望用最少次數完成，這是共同點。","文中沒有說其中一種不在乎距離。"],"1140-35":["文中沒有追溯到古希臘。","round object 不足以推成披薩盒。","從隨手拋接變成商品構想，前後都有線索。","文段沒有證實由大學生發明，不能自行補上身分。"],"1141-31":["三年短於最低保存年限。","國內外交易的必要紀錄，交易完成起至少五年。其他法律要求更長時依其規定。","十年可能比最低要求更長，題目問下限。","至少五年不等於必須永久保存。"],"1141-32":["央行負責貨幣政策等工作，本題問大額通貨交易送件對象。","財政部主管財政，不能因交易有金額就選它。","金管會監督金融業，和接收申報不同。","達一定金額的通貨交易依法向法務部調查局申報，留意法定例外。"],"1141-33":["加開帳戶時可能改變往來型態，應再檢視。","依重要性與風險排定的時點，屬例行審查。","身分背景重大變動會影響原先判斷，要重新審視。","終止關係沒有列入本題最低審查時點。終止後的資料保存是另一個問題。"],"1141-34":["我國政府機關在例外名單內，另留意但書。","外國公營事業不能只憑公營身分就套用我國公營事業的例外。","我國政府機關管理的基金在列舉範圍。","這兩類員工信託都有列入，仍須核對是否有不適用例外的情形。"],"1141-35":["總經理先督導各單位檢討執行情形，再進到聯名出具。","董事長是聯名人之一，本題問前一步的督導者。","洗防專責主管參與聯名，不等於負責這一步的總督導。","總稽核參與查核與聯名，條文另指定督導者。"],"1141-36":["人身保險公司屬辦法所稱保險公司。","財產保險公司也在內，不限於壽險。","專業再保險公司承接保險風險，亦有列入。","代理人及經紀人公司另列，不能因名稱有保險就歸為本題的保險公司。"],"1141-37":["總機構風控單位是明列可設置的位置。","法遵單位負責遵法管理，也是可設位置。","直接設在總經理下符合規定。","總稽核要獨立檢查，並非這裡列舉的專責單位上級。"],"1141-38":["具有準備金或現金價值的新產品，推出前要評估。","與金錢有關的服務也是明列情境。","單純增員、增點未列入本條這三種事前評估情境，不表示其他風險都免管。","新種業務要在辦理前先辨識風險。"],"1141-39":["當地法令容許時，分公司要落實和總公司一致的措施。","兩地最低要求有差異時，原則上採較高標準。","高低有疑義時，依保險公司所在國主管機關認定。","錯在「僅須」。遵守當地法令不能取代集團的要求。"],"1141-40":["信用合作社是法定金融機構之一。","票券金融公司也列入金融機構。","保險公司有列入，不限於銀行。","銀樓屬指定的非金融事業或人員，分類不同但仍可能有洗防義務。"],"1141-41":["精準是品質要求，不是第 8 條的分類依據。","合理是一般判斷原則，沒有指出何時加強審查。","依風險高低配置審查措施，還要追到實質受益人。","嚴謹是工作態度，不是法定基礎。"],"1141-42":["原則禁止交付帳戶，還要看一般交易習慣、親友信賴或其他正當理由等例外。","第 22 條指定直轄市、縣市政府警察機關裁處告誡，選項把機關寫成檢察署。","期約或收受對價是可能涉及刑責的情形之一，不能只背告誡。","帳戶功能可受限制或關閉，這和對人裁處告誡是不同措施。"],"1141-43":["低風險無法反映本題明列的加強審查情境。","本題對象已有明確分類，不採中間等級。","現任外國政府重要政治職務者符合高風險規定，還要注意客戶背後的實質受益人。","身分已確認不等於沒有風險。"],"1141-44":["漏了異常拖延補件，又把高風險直接當成拒絕條件。","拒交文件、持偽變造證件、異常拖延補件都會妨礙身分查核。","漏了拒交文件。單純高風險應依規定加強審查。","多選 D。高風險本身並非本題列舉的必須婉拒理由。"],"1141-45":["十小時少了兩小時。","題列專責及督導人員每年至少十二小時，另有證照抵免條件。","十五小時已高於下限，並非最低值。","二十四小時是兩倍，不要把兩年時數合算。"],"1141-46":["董事會或理事會負責通過本題內控制度。","股東會並非這項內部制度的指定通過機關。","審計委員會有監督功能，不取代董理事會通過。","監察人負責監督，和通過制度的權責不同。"],"1141-47":["少了交易或支付管道，例如臨櫃或線上。","少了產品和服務，無法比較不同業務的風險。","少了地域，忽略業務涉及的地區。","同時涵蓋客戶、地域、產品及服務、交易或支付管道，四組都齊。"],"1141-48":["只有所有權或控制權，仍可能停在中間層。","漏了最終，又把法人當作辨識終點。","沿著控制或持有關係找出最終的自然人，兩個條件都保留。","雖寫最終，卻多放法人，還要繼續往上找自然人。"],"1141-49":["法令遵循主管是明列可兼的職務，仍須符合當地法令與監理要求。","業務主管不是明列例外，另兼須處理利益衝突及報備等要求。","稽核重視獨立，不能當成明列可直接兼任的法遵主管。","法務和法遵名稱相近，條文點名的是法令遵循主管。"],"1141-50":["隨交易傳送雙方資訊可讓款項來源與去向被追查。","原卷判錯在五個營業日。銀行辦理題述外匯業務要回查央行作業規範，相關請求原則為三個營業日，特定機關要求立即提供時另辦。","辨識匯款人除姓名與帳號外，還要看題列身分資料的替代組合。","受款端主要看姓名與受款帳號，不要把匯款端的附加資料全搬過來。"],"1142-1":["函件是大類，信函、明信片、郵簡、印刷物、盲人文件和小包都算。","傳達訊息且寄給特定人或地址，是信函的核心特徵，另有明列排除項目。","小包是件重不超過一公斤的小件物品，剛好一公斤也算。","發售者寫錯。郵政認知證由中華郵政公司發售，用來證明持證人身分。"],"1142-2":["損失來自郵件本身的特性或瑕疵，屬排除事由。","不能把所有不可抗力都列為保價郵件不補償的原因。這一款對保價郵件限於戰事損失。","禁寄物品本來就不應遞送，屬不得請求補償的情形。","收件人無異議接受時，落入第 31 條的排除情形。"],"1142-3":["這是沒有題述爭訟時的原則。","任一方要求收件，也不能跳過已聲明的訴訟。","條文未要求以全員簽章代替裁判。","投遞前已發生爭議且向郵局聲明提起訴訟，應依確定判決或訴訟結果投遞。"],"1142-4":["招領由中華郵政辦理，且須先看能否退還。","無法投遞時先退還寄件人，這是題目所問的第一步。","直接招領跳過了先退還寄件人的步驟。","處分要等到不能退還、揭示招領後經相當期間仍無人領取。"],"1142-5":["有具體事實足認是禁寄物，又取得寄件人或收件人同意，可開拆查驗。","懷疑不適用優惠資費有事實依據且取得同意，也能查驗。","有事實足認違反郵政法規且取得同意，亦符合例外。","拒絕開拆時，中華郵政得拒收或拒絕遞送。錯在把「得拒絕」說成「仍應接受」。"],"1142-6":["第 4 條限定儲金及匯兌業務，選項自行加上壽險。","一公斤函件在普及服務重量範圍內，無法規依據不得任意拒遞。","為遞送郵件或郵政公用物，服務人員有法定優先通行權。","由交通部為提供郵政服務設立國營中華郵政公司，符合第 3 條。"],"1142-7":["郵政儲金分存簿、定期、劃撥三類。","把存簿儲金的憑證套到劃撥儲金。劃撥是透過帳戶辦理。","申請領用劃撥支票是劃撥帳戶的功能之一。","劃撥帳戶可以接受他人存款，例如他人劃撥款項進來。"],"1142-8":["若直接照一般行為能力判斷，會漏掉本法的特別規定。","題述事務不以一律另得代理人同意作答。","法律同時提到儲金與匯兌，並未限於存簿。","在這個對象和事務範圍內，視為有行為能力人的行為，不可推到其他契約。"],"1142-9":["交通部是這項處置的受通知機關。","一般儲匯違規可涉及金管會，但題目特別指定外匯違規。","央行可按情節在一定期間內停止全部或部分外匯業務，並通知交通部。","經濟部沒有這條所述的停止處分權。"],"1142-10":["存簿儲金每人或每團體一戶。","第 20 條處理已產生的利息，規定免稅。","一般自然人只有超過限額的部分不計息，並非整戶停息。","政府機關、自治團體及公益法人不適用這項計息限制。選項漏了例外。"],"1142-11":["匯兌業務確有國內和國際之分。","把票匯改成信匯是陷阱。法定兩種方式是票匯與電匯。","電匯以外的匯兌要以郵政匯票或郵政禮券為憑。","公司擬訂應記載事項，再報交通部核定，先後正確。"],"1142-12":["消費者保護處理權益保障，並非第 16 條指定準用的支票規則。","劃撥支票業務準用票據法中有關支票的規定。","不能因涉及存款就選銀行法，要看明文指向哪部法律。","商業登記規範商業登記事項，和票據使用不同。"],"1142-13":["健康保險在此得以附約方式經營。","生死合險和生存保險、死亡保險同屬簡易壽險主約類型。","傷害保險與健康保險同列為附約。","年金保險不是第 4 條列出的三種主約之一。"],"1142-14":["若給付原因是被保險人死亡，未指定受益人時，保險金額列入被保險人遺產。","保險費是投保一方繳的錢，不等於事故發生時的給付。","生存保險金看是否生存到約定時點，和死亡條件不同。","滿期保險金以契約到期等條件判斷，題幹指定死亡。"],"1142-15":["保費付足一年以上，要保人可用保單為質，借款限於保單價值準備金額內。","被保險人是保障對象，若不是要保人，不因受保障就取得借款權。","受益人有保險給付方面的權利，並不因此能拿保單借款。","業務員協助辦理，沒有以自己名義申請這筆借款的權利。"],"1142-16":["一年這個期限建立在可以代位的假設上，前提錯誤。","兩年可能讓人想到停效後申請復效，題目問第三人請求權。","五年也不能使本來禁止的代位成立。","簡易壽險保險人不能代要保人或受益人向第三人行使該請求權。"],"1142-17":["保險金額是約定保障的額度。","保單價值準備金只是一類，範圍太窄。","法定資金包含業主權益與各種準備金，計算公共建設融資上限時要合併看。","保險費是收入來源之一，不能直接代替全部準備金。"],"1142-18":["第三人訂約時，權利移轉或出質須經被保險人書面承認才生效。","保險人是承保的一方，無法代替受保障者表示同意。","要保人雖訂立契約，仍不能跳過被保險人的書面承認。","受益人是受領給付的角色，不是本條指定承認人。"],"1142-19":["提供新介面不等於能取代所有授信與清算功能。","銀行也會自行開發 App 或與科技公司合作。","企業端的收付款、對帳和供應鏈金融同樣會改變。","科技改善介面和處理流程，金融機構提供既有業務能力，兩者可以互補。"],"1142-20":["例如購物網站在付款頁面直接提供金融服務。","少了切換網站與重複填資料的步驟，使用阻力可能降低。","前台看不到銀行，不代表後台不用金融機構提供授信或金流。","服務能在購物、交通等場景出現，增加接觸管道。"],"1142-21":["API 是系統之間傳遞資料的介面。","客戶能決定是否授權及分享範圍，增加自主性。","經客戶同意，符合條件的服務商能在授權範圍內取用資料。","全面禁止合作和開放銀行的跨機構合作方向相反。"],"1142-22":["廣告投放屬行銷用途，不是客戶審查的主要任務。","例如比對申請人提供的資料、找出需人工覆核的異常。","選擇 ATM 設點位置是通路規劃。","股價預測是市場分析，與核實申請人身分無關。"],"1142-23":["原卷用跨產業應用說明其重要性，例如物流排程與金融風控。","大量資料有機會揭示過去難發現的模式，說只能強化直覺過度限縮。","可從交易紀錄找趨勢，再作為決策依據。","本題引用智慧機器的資料基礎，對應機器從資料學習的概念。"],"1142-24":["交易媒介讓買賣雙方不必以物易物。","貨幣可以由中央機構發行，也不保證升值。兩者都不是必要功能。","計價單位讓不同商品能以共同尺度比較。","價值儲藏是把購買力留到以後，並不保證購買力不變。"],"1142-25":["信心下降可能減少需求、壓低價格，是題目所指風險。","沒有普遍的保證機制能確保價格永不下跌。","成交量、發行量和價格之間沒有固定的等比例關係。","各種資產的價值基礎不同，不能一概用企業價值保證穩定。"],"1142-26":["消費者保護也涉及合規，例如檢查資訊是否充分揭露，不能直接排除。","文字探勘可以協助找出規範異動，資料分析能輔助檢查異常。","業者利用工具降低違規風險、改善內控，符合題意。","依原卷用語區分，其他教材譯名可能重疊，先看題幹的使用者和目的。"],"1142-27":["現場查核仍有用途，但數位監理也能遠距進行。","持續監看異常變化，能提早處理，減少事後追查的負擔。","目標是管理風險並提高效率，不是主動擴大成本和曝險。","金融創新和監理工具可以共同發展，沒有固定反比。"],"1142-28":["聲紋分析聲音，題中使用的是光。","指紋看皮膚表面的紋路。","虹膜看眼睛的紋理，不能只看到近紅外線就選它。","血紅素吸收近紅外線形成血管紋路，關鍵是靜脈影像。"],"1142-29":["冒用者嘗試一百次，錯放兩次，冒用被接受率為 2%。","拒絕冒用者是正確阻擋，並非誤拒。","本人被誤拒的分母是本人嘗試次數。","本人被接受是本人通過的比率，分子與分母都不合。"],"1142-30":["用網銀 App 繳費可經網路完成，不必靠近收款設備。","行動購物可遠距下單付款。","題目指定的是網路服務，交易可透過網路完成。","NFC 手機信用卡靠近感應設備付款，屬近端支付。"],"1142-31":["P2P 出借不等同銀行存款，不能推定享有存款保險。","保障有限是需要注意的限制，不是貸方的優點。","原卷著重可查看借貸條件與事前風險資訊，不代表所有平台都透明或無違約風險。","單筆違約衝擊大表示風險集中，屬缺點。"],"1142-32":["處理金流的機構可透過契約要求相關資料，協助確認債權。","錯在內部會計部門。指導原則要求由公正第三方定期查核，例如會計師或律師。","媒合借貸仍須依法處理相關人員的個人資料。","平台要兼顧網站安全與資料傳輸安全，不能只保護其中一端。"],"1142-33":["存放資金對應保存價值。","轉帳和匯款實現資金移轉。","透過借貸取得信用是傳統銀行的基本功能。","破壞式創新描述市場改變的方式，沒有對應上述基本服務。"],"1142-34":["資料集中與線上傳輸需額外留意個資保護。","電子通知可減少實體寄信，郵寄費增加不是題目預期的典型挑戰。","缺乏真人解說或處理出錯，可能削弱部分客戶的信任。","流程改變會影響原有工作內容與人員轉型需求。"],"1142-35":["保留可還原的備份，出事後才有機會復原。","限制任意安裝軟體能減少不受控的風險來源。","適當隔離及離線副本可降低所有資料同時受影響的風險。","備妥贖金不能預防事件，也不能保證取回資料。重點是防護與可驗證的復原能力。"],"1142-36":["受控測試有事先授權與範圍，並非對外開放攻擊。","客戶意見屬使用體驗調查。","比較預算支出偏向財務或治理評估。","依題意，測試是為了看見防護缺口與應變表現，供後續改善。"],"1142-37":["未授權存取可能暴露私人資料。","外部檢視涉及權限、依據和範圍，可能帶來隱私疑慮。","SaaS 由廠商維護平台，客戶仍須管理帳號和資料權限。「完全負責」說得太滿。","未依原目的收集或利用客戶資料可能影響隱私。"],"1142-38":["自助介面方便申請資源，沒有表示會隨流量自動調整。","量測是在記錄用了多少，只看見數字不會自動增加容量。","自動擴展可依負載增加服務資源，緩解尖峰壓力。","DevOps 著重開發與維運協作，並非直接處理尖峰的容量機制。"],"1142-39":["同一個經營者可能提供不同募資模式。","同一項產品研發也能用不同方式籌資。","成功機率是結果預估，無法區分四種類型。","不求回報、取得商品、取得股份、取得債權，分別對應四種回饋安排。"],"1142-40":["不需要實體機器人，線上軟體就能提供自動化服務。","問卷、評估和建議可以組成自動化流程。","可利用演算法分析資料，不表示每一套都使用全部技術。","投資期限、目標與需求不同，產生的配置建議也可能不同。"],"1142-41":["普及服務強調持續提供、品質良好且價格允當。","函件單件上限是二公斤，題目把二改為五。","包裹要同時符合不超過二十公斤、長寬高合計不超過一百五十公分。","主管機關還可指定其他文件或物品。"],"1142-42":["郵簡的遞送資費由公司擬訂、主管機關核定。層轉行政院是第 16 條特定發行事項的程序。","包裹不在第 6 條限定遞送文件清單，資費由公司自訂。","小包也是公司自行訂定資費，別把所有函件都當成信函。","訂價應反映成本及合理利潤，不能只記核定機關。"],"1142-43":["限時郵件延誤若查明出於中華郵政過失，可請求補償，選項說反了。","一般掛號信函只說部分遺失，不符合本款所列全部遺失條件。","部分毀損或被竊，收件人收下其餘部分並聲明保留求償權，也可能自行行使。","就本條情形，寄收件人依郵政法請求補償，不得另依其他法律向中華郵政求償。"],"1142-44":["第 36 條看是否意圖重複使用，題列塗抹物與刑度相符。","第 38 條保護郵件秘密，無故開拆、隱匿或窺視均在範圍。","選項沿用一般情形刑度。具題述特別意圖時為三年以上十年以下，得併科最高五千萬元罰金。","第 37 條限定郵政服務人員及所列郵票犯罪，適用加重其刑至二分之一的規定。"],"1142-45":["少了洩密，還把拒檢納入較低級距。","漏掉未建內控，拒檢另屬五十萬至二百五十萬元級距。","未建內控和洩漏儲匯資料都列在第 26 條，適用三十萬至一百五十萬元。","前兩項符合，第三項妨礙檢查不屬同一級距。"],"1142-46":["遭盜領不當然表示郵局須負全責。","付款早於掛失，且已依規定程序並盡善良管理人注意義務，符合免責條件。","本題沒有一律平均分擔損失的規定。","題目已給足掛失時點和注意義務條件，可直接適用法條判斷。"],"1142-47":["漏了財產目錄，主管機關也能要求限期提供。","漏了儲金匯兌業務本身，檢查不限財務。","漏了財務檢查。要求報告與實際檢查可以並存。","業務、財務可檢查，財務報告和財產目錄可要求提報，四項皆合。"],"1142-48":["法院裁判或檢察機關書面通知是法定例外，其他法律另有規定也要看。","律師發函本身不等於法院裁判。","存證信函能留存通知內容，不能只憑它要求停止交易。","陳情函本身不是檢察機關書面通知或法院裁判。"],"1142-49":["逾一個月未繳會觸發催告程序，寬限期還沒結束。","當期繳費日起算三個月，屆滿仍未繳才停效。","六個月把寬限期間加倍了。","一年常見於保單借款的已繳費條件，和本題不同。"],"1142-50":["符合第 21 條所列情形且保費付足一年以上，可申請應得的保單價值準備金。","保險金額是保障約定，不代表契約解除就能領整筆。","保單價值不等於繳過的保費總和。","責任準備金與這裡明定的保單價值準備金名稱不同。"],"1142-51":["保證金按實收資本總額 15% 繳存，不是 50%。","法律要求向國庫繳存保證金。","先由交通部會商金管會，再由交通部核定資本。","國庫收保證金不代表由財政部核定資本。"],"1142-52":["原則可在滿期前指定或變更，另注意契約約定與第三人書面同意。","重大不實說明可能構成解除原因，還須看第 15 條有關事故因果關係的例外。","保險人不得以訴訟要求交付保費，另有催告與停效程序。","前半可隨時聲明終止正確，錯在最後四字。法律明定不溯及既往。"],"1142-53":["利率與費用是吸引客戶的常見條件。","線上辦理為主，介面是否好懂會影響客戶留存。","也能與電商、支付或其他平台合作，「完全依賴自有管道」過度限制。","在合法授權範圍內分析需求，可改善個人化服務。"],"1142-54":["產製說明草稿或模擬情境已有可用場景。","可能產生錯誤或涉及隱私，「無風險」不成立。","既列出可用場景，也保留風險管理，例如覆核內容、保護資料。","行銷只是其中一種用途，不能排除其他應用。"],"1142-55":["先定成功標準，例如平均等候時間要縮短多少。","目標模糊會讓人蒐集大量與問題無關的數據。","可把等候過久拆成到客量、窗口數和每件耗時。","清理、去重是資料準備階段的工作，題目問的是定義問題。"],"1142-56":["依第 9 條一般規定，最低實收資本額為五億元。","三億元是未經營第 4 條第 1 項第 3 款業務的一種例外，另有更窄範圍的例外。","一億元適用未經營第 2、3 款業務的例外，題目已排除。","五千萬元不是第 9 條這三個門檻之一。"],"1142-57":["合作通路能接觸原先未使用銀行服務的客群。","在合法授權範圍內，合作可能提供傳統金融紀錄以外的資訊。","把金融服務放進合適場景，可減少客戶來回切換的步驟。","新技術是手段。若沒有解決需求，技術再新也不是題目所問的主要目的。"],"1142-58":["准許設立網路保險公司屬機構設立問題。","連線速度影響體驗，卻沒處理資料怎麼流通。","算力影響模型處理效率，不能代替資料授權。","要能在合規、安全和適當授權下分享資料，服務才有機會跨機構串接。"],"1142-59":["單純捐贈不以取得對價為目的，這裡已約定商品。","先支持研發，量產後收到產品，屬實物回饋。","股權型取得股份或股東權益，題目沒有持股。","債權型有還本等約定，收到商品不同於取回借款。"],"1142-60":["能在線上投資不保證容易轉售，也不能推論企業一定得到更多專業建議。","機構集結資金可發揮監督力，平台則可能擴大個人可選標的。","依本題相對比較，線上客戶較可能同時使用不同服務，不是固定規則。","原卷強調部分科技平台讓個人直接選擇標的，不能延伸成所有線上投資都沒有中介。"]}
const tips17={"1141-1":"企業職能看部門做什麼，管理功能看主管怎麼帶。","1141-2":"鞋種是產品，製鞋步驟才是程序。","1141-3":"先看服務範圍，再看競爭手法。","1141-4":"效率看資源，效能看目標。","1141-5":"橫條有多長，工作就排多久。","1141-6":"先分群，再挑客群，最後決定形象。","1141-7":"職位愈高，愈需要看懂整體。","1141-8":"同業橫向合併，上下游縱向整合。","1141-9":"先圈出債券、貸款和利息。","1141-10":"ESG 依序是環境、社會、治理。","1141-11":"訓練留下的能力，累積在人身上。","1141-12":"解凍是願意變，改變是開始做，再凍結是形成習慣。","1141-13":"看銷量曲線，從剛上市到持續下滑。","1141-14":"專業化看任務如何拆，部門化看拆完怎麼分組。","1141-15":"永續要把現在與未來一起考慮。","1141-16":"在方格圖上畫兩軸，一軸看人，一軸看產出。","1141-17":"正式團體要找組織授予的任務和權責。","1141-18":"只獎一個數字，可能讓人忽略其他責任。","1141-19":"董事要能獨立判斷，別把獨立和持股控制混在一起。","1141-20":"想減少搭便車，就讓個別貢獻看得見。","1141-21":"SWOT 先問來源。外部又不利才叫威脅。","1141-22":"獎金按什麼算，比用什麼發更重要。","1141-23":"不能收回的過去支出，不該左右下一步。","1141-24":"先找分子有沒有利潤，再看投入基礎。","1141-25":"想被肯定看尊重，想實現潛能看自我實現。","1141-26":"題目問別人受到多大影響。","1141-27":"受訓四層次，喜不喜歡、學沒學會、有沒有用、結果如何。","1141-28":"先看新舊業務的關係，再核對分類名稱。","1141-29":"工作滿意要找有沒有照顧人的感受。","1141-30":"先算每件售價減每件變動成本，再用總固定成本去除。","1140-1":"從「雞冠」想像花的輪廓。","1140-2":"先找顏色的對比。","1140-3":"用途題要找文章直接提到的部位。","1140-4":"先找花的特性，再看作者的聯想。","1140-5":"看最後一句從花寫到人的地方。","1140-6":"分清誰在演，誰在看。","1140-7":"用「狠、刁、險」比對角色氣質。","1140-8":"這題要分出原因和表現。","1140-9":"好戲、好月、好茶的共同點是什麼？","1140-10":"結尾的「奈何」透露作者的心情。","1140-11":"工作、家庭、嗜好都在分配同一份時間。","1140-12":"carefully 提醒妳要仔細評估。","1140-13":"搭配微笑，找另一種友善表達。","1140-14":"從排隊和鄰居吵鬧找共同動作。","1140-15":"告示牌在提醒危險。","1140-16":"要記住所學，方法得有效。","1140-17":"博物館和參觀者指向展出。","1140-18":"地區作主詞，後面直接接美景。","1140-19":"have difficulty 後接動名詞。","1140-20":"餐點是被包含的項目。","1140-21":"先蓋住 that you meet。","1140-22":"would buy 提示與現在事實相反的假設。","1140-23":"正式考題看 neither，不看最近的 students。","1140-24":"先問 need 後面缺了什麼。","1140-25":"明年此時往回看已完成的事。","1140-26":"先看 visitors 後的 to explore。","1140-27":"AR 加入物件，VR 換掉眼前景象。","1140-28":"先想是誰戴著頭戴裝置。","1140-29":"把後句還原成畫掛在房間裡。","1140-30":"想像自己正拿著花瓶。","1140-31":"NOT 要找公司名。","1140-32":"從一項遊戲變成販售的玩具。","1140-33":"找衝刺、跳躍、休息少這三個線索。","1140-34":"相同的是求次數少，不同的是用具。","1140-35":"先找最早的活動，再看後來的用途。","1141-31":"交易紀錄從完成算，身分資料另看關係終止。","1141-32":"把監理機關和收件機關分開。","1141-33":"先看客戶關係還在不在。","1141-34":"外國政府與外國公營事業要分開。","1141-35":"督導檢討與聯名出具分兩步。","1141-36":"看誰經營保險，誰提供中介服務。","1141-37":"想想誰要獨立檢查制度。","1141-38":"先看新產品、新服務、新業務。","1141-39":"當地守法和集團一致都要看。","1141-40":"負有洗防義務不代表一定是金融機構。","1141-41":"要依什麼調整審查強度？","1141-42":"告誡找警察，另看刑事責任。","1141-43":"圈出「現任、國外、重要政治性職務」。","1141-44":"無法確認身分和風險偏高要分開。","1141-45":"看清是每年最低時數。","1141-46":"制度通過看董事會層級。","1141-47":"誰、哪裡、什麼服務、怎麼交易。","1141-48":"抓兩個詞，最終、自然人。","1141-49":"先看原則可兼任，再看其他兼職的程序。","1141-50":"區分外匯匯款與新臺幣境內匯款。","1142-1":"認知證看發售者，回信郵票券才想到國際。","1142-2":"保價郵件要多讀不可抗力後面的但書。","1142-3":"多人平常選一人，已聲明起訴則看結果。","1142-4":"送不到先退，退不了才招領。","1142-5":"不能強拆，也不一定要收。","1142-6":"核心系統定義先找儲金、匯兌兩項。","1142-7":"存簿看簿，劃撥看帳戶。","1142-8":"抓住「對中華郵政」與「儲金匯兌」兩個限制。","1142-9":"先圈出「外匯法令」。","1142-10":"戶數、利息免稅、計息上限是三件事。","1142-11":"跨地域看國內國際，看方式則是票匯電匯。","1142-12":"看到劃撥支票，找支票的法律規則。","1142-13":"三種主約加兩種附約。","1142-14":"未指定受益人，先看是否因死亡給付。","1142-15":"誰訂約、誰受保障、誰領錢要分開。","1142-16":"先問能不能代位，再看有沒有期限。","1142-17":"三成是比例，本題要找分母。","1142-18":"別人替我保，移轉出質要我書面承認。","1142-19":"想像銀行和支付平台合作。","1142-20":"結帳時就能申請分期，是嵌入式金融。","1142-21":"開放銀行是有條件的分享。","1142-22":"KYC 先認人，再評估風險。","1142-23":"題目考數據分析能做什麼。","1142-24":"貨幣三用，拿來付、用來標價、留到以後用。","1142-25":"能交易和保證不跌是兩件事。","1142-26":"法遵科技看機構如何遵守規則。","1142-27":"監理機關想早發現、早處理。","1142-28":"先認辨識的是哪一種身體特徵。","1142-29":"先看誰來試，再看有沒有放行。","1142-30":"拿手機不一定是遠端，還要看是否靠近讀卡機。","1142-31":"先分清資訊可見與本金受保障。","1142-32":"查核要看誰來查。","1142-33":"傳統銀行協助存、轉、借。","1142-34":"數位服務增加後，想想哪些成本可能反而降低。","1142-35":"控制風險要能降低損害、幫助復原。","1142-36":"把它想成有授權範圍的安全演練。","1142-37":"雲端廠商和使用者都有責任。","1142-38":"一瞬間訂單暴增，需要的是容量跟著變。","1142-39":"看出資之後換回什麼。","1142-40":"理財機器人指自動化服務。","1142-41":"記兩個重量，再加一個尺寸。","1142-42":"訂郵資和發行郵票是兩道程序。","1142-43":"先分哪些郵件，再看損失是全部還是一部。","1142-44":"有危害國安或社會安定的意圖，刑度會改變。","1142-45":"妨礙檢查要另看第 27 條。","1142-46":"在時間線上先放五月二日，再放五月五日。","1142-47":"檢查兩類事項，提報兩種資料。","1142-48":"先看文件是誰發的。","1142-49":"寬限期從當期繳費日算，別從催告日重算。","1142-50":"解除後能申請返還的項目，先找「保單價值」。","1142-51":"交通部核定，金管會參與會商。","1142-52":"終止往後生效，先前有效的期間仍算數。","1142-53":"找出把獲客管道說得太窄的一項。","1142-54":"完整答案要同時談用途與控管。","1142-55":"先問要解決什麼，再處理資料。","1142-56":"「除特別規定外」表示先選一般門檻。","1142-57":"分辨顧客得到的結果和企業使用的工具。","1142-58":"開放保險的「開放」在資料協作。","1142-59":"出資後拿到的是產品、股份，還是還款承諾？","1142-60":"比較的是取得資金與投資方式，別把便利當流動性。"}
function flag16(j){
 const active=!!log(j).unsure
 return '<button type="button" class="flag16" aria-pressed="'+active+'" onclick="toggle16(this,'+j+')">'+(active?'✓ 已加入「沒把握再練」':'猜對了，想再練')+'</button>'
}
function toggle16(b,j){
 const v=D.log[j]
 if(!v)return
 v.unsure=!v.unsure
 save()
 b.setAttribute('aria-pressed',String(v.unsure))
 b.textContent=v.unsure?'✓ 已加入「沒把握再練」':'猜對了，想再練'
 const panel=b.closest('.feedback').querySelector('.compare16')
 if(panel&&v.unsure){
  panel.open=true
  panel.scrollIntoView({block:'start'})
 }
}

const explanations19=Object.create(null)
for (const [ids,reason] of [
 [
  "1051-13",
  "題目問「誰把決定變成大家做得到的事」。例如總經理決定縮短等候時間，中階主管要協調各分局試辦分流、安排訓練，再把櫃檯的困難回報給高層。這種上下溝通、跨單位協調的角色，四個選項中以中階主管最貼切。實務上其他層級或外部顧問也能擔任變革代理人。"
 ],
 [
  "111-47 107-39 10421-56",
  "先「解凍」，讓大家明白舊做法為何要改。再「改變」，試行新流程。最後「再凍結」，把有效的做法寫成例行程序。組織架構是可能調整的對象，並非其中一步。"
 ],
 [
  "1021-29 1071-30",
  "這題找多出來的名詞。Lewin 的三個階段依序是解凍、改變、再凍結。「認知」或「調適」可能在過程中發生，卻都沒有單獨列為第四個階段。"
 ],
 [
  "109-7 10021-5",
  "先看改變從哪裡發生。新科技、競爭者和法令從公司外面帶來壓力。高層改策略、調整內部結構或員工態度轉變，起點都在公司裡面。題目要挑出另一類。"
 ],
 [
  "109-30",
  "決定「往哪走」時，先定使命和目標，再評估外部機會、威脅與內部優勢、劣勢。推動員工改用新流程，已經進到執行策略的階段。"
 ],
 [
  "103-4",
  "急流的方向和速度隨時會變，昨天有效的做法今天可能失效。這個比喻強調無法事先確知下一步，循環性則要能看出固定重複的規律。"
 ],
 [
  "103-31 1101-24",
  "看「誰向誰報告」有沒有改變。把五層主管減為三層，改的是職權和報告關係，屬結構變革。換設備才偏向技術，培訓員工則偏向人員。"
 ],
 [
  "100-8",
  "這題依原卷的三類分法。調整分工是結構，換作業工具是技術，改變合作習慣是行為。其餘選項都把「控制」列入，因而少了其中一類。"
 ],
 [
  "100-32",
  "題目多列了一個前提。先由領導者承諾支持④，接著讓成員願意放下舊做法①，試行新做法③，最後制度化②。所以順序是④①③②。"
 ],
 [
  "1001-3",
  "害怕未知、擔心失去利益、懷疑新辦法沒用，都能解釋員工為何抗拒。單說政治背景不同，還看不出這次改變會造成什麼顧慮。"
 ],
 [
  "1001-49",
  "文化是大家習以為常的價值觀。流程再造若碰到舊習慣，可能遭遇阻力，因此兩者要一起考量，不能一概說變革優先於文化。"
 ],
 [
  "1041-28",
  "「不知道改完會怎樣」才容易引起焦慮。選項寫的是確定性，剛好把意思倒過來。失去利益、目標不同或合作關係重組，都可能讓人不願意改。"
 ],
 [
  "1051-52",
  "先想員工在擔心什麼。失去權益、打破習慣、擔心新流程降低品質，都直接碰到工作。競爭者是否撿到便宜，和員工自身的抗拒較沒有直接關係。"
 ],
 [
  "1081-48",
  "領導者要讓團隊看見新的方向，也要願意因應環境調整做法。事事自己做、只看技術或只求穩定，都少了帶人一起改變的部分。"
 ],
 [
  "10421-39",
  "指揮要聽見各聲部、協調節奏，讓每個人發揮所長。題幹的「支持、理解、激勵」正是這種帶領方式，與裁判判定輸贏的工作不同。"
 ],
 [
  "1101-1",
  "頭銜讓人感到自己的地位和能力得到承認，所以歸在自尊需求。想融入團隊是社會需求，追求發揮潛能才是自我實現。"
 ],
 [
  "1101-2 111-16",
  "很多廠商賣同類商品，卻能靠品牌或特色拉開差別，這就是獨占競爭。像一條街有很多飲料店，各有招牌口味。完全競爭則假設商品同質。"
 ],
 [
  "1101-3",
  "把一件工作交給妳負責，讓妳能為成果作主，這份責任來自工作本身，屬激勵因子。其餘三項都在談工作周圍的條件，屬保健因子。"
 ],
 [
  "1101-7 102-24 101-36 1081-2",
  "能用某領域的專門知識完成工作，例如熟練操作匯款系統，叫技術能力。協調同事靠人際能力，看懂跨部門的整體影響靠概念能力。"
 ],
 [
  "1101-9",
  "PDCA 依序是規劃 Plan、執行 Do、查核 Check、處置 Act。查核時可以分析數據，但「分析」沒有獨立占一個步驟。這題要找多出來的詞。"
 ],
 [
  "1101-10 100-4 1001-31 1011-54",
  "矩陣式把兩條管理線疊在一起。例如設計師平時屬設計部，又接受新商品專案經理調度。只和別的部門一起開會，還看不出有兩條指揮線。"
 ],
 [
  "1101-13 108-8 10021-45",
  "X 理論假設人傾向逃避工作，需要外在獎懲或監督。Y 理論則認為在合適環境下，人能自我管理並願意負責。先看題目如何描述員工天性。"
 ],
 [
  "1101-15",
  "依本站收錄的原卷答案選 D。橫軸看生產，縱軸看人，(1,1) 兩邊都低，常稱貧乏型，本題用「放任」。請留意 (5,5) 在常見教材也稱中間路線，C 的用語有疑義，別把它背成錯誤觀念。"
 ],
 [
  "1101-17 105-48 1071-15 1081-26",
  "關鍵是讓人願意朝目標努力。鼓勵同仁、溝通方向、激發意願，都屬領導。只訂目標是規劃，分配權責是組織，比較實績再改善才是控制。"
 ],
 [
  "1101-19 108-9",
  "看兩個「高」。市場成長快，需要繼續投入。相對占有率高，表示已經領先對手。兩者都高是明星，若市場仍成長快但自己占有率低，就變成問號。"
 ],
 [
  "1101-20 107-12 104-48",
  "先看企業打算服務誰。只選某地區、某種顧客或特定利基，就是集中策略。若題目改問靠低成本還是獨特特色取勝，才是在比較競爭優勢的來源。"
 ],
 [
  "1101-21 110-45 101-12 100-45",
  "看部門名稱。財務、行銷、人資各集合相同專長的人，按「做什麼工作」劃分就是功能別。改按賣什麼、服務誰、在哪裡服務，就分別是產品、顧客、地區別。"
 ],
 [
  "1101-23",
  "STP 的 S 是 Segmentation，先依需求差異把市場分成幾群。T 再選要服務的群體，P 決定希望他們怎麼看待產品。Strategy 也以 S 開頭，意思卻是整體策略。"
 ],
 [
  "1101-26",
  "第一線主管常要示範操作、排除現場問題，因此本題把技術排第一。接著要帶人溝通，最後才是統整全公司方向的概念能力。排序表示相對重點，三者都會用到。"
 ],
 [
  "1101-27 109-19 1011-36 10421-10",
  "統一指揮要求每人只接受一位直屬主管的命令。矩陣式下，功能主管和專案主管都可能下指令，衝突點在「有幾個人能對我下令」。"
 ],
 [
  "111-24",
  "每杯留下 80－40＝40 元。先補 20 萬元固定成本，還要賺 20 萬元，所以要賣 400,000÷40＝10,000 杯。只賣 5,000 杯剛好打平。"
 ],
 [
  "105-38",
  "每張留下 3－1＝2 元，80,000÷2＝40,000 張才打平。題目問營收，還要乘每張 3 元，得到 120,000 元。"
 ],
 [
  "103-49",
  "每件可分攤 10－6＝4 元固定成本。把 10,000 元除以 4 元，剛好賣 2,500 件才打平。"
 ],
 [
  "102-40",
  "每月固定支出合計 45,000＋30,000＋45,000＝120,000 元。每張留下 150－75＝75 元，要賣 1,600 張。換成金額是 1,600×150＝24 萬元。"
 ],
 [
  "101-27",
  "每賣一件留下 80－30＝50 元。固定成本 20,000 元要靠 20,000÷50＝400 件補回，這時利潤為零。"
 ],
 [
  "100-1",
  "每張票先扣變動成本，留下 12－7＝5 元。20,000÷5＝4,000 張，正好收回固定成本。"
 ],
 [
  "1001-58",
  "每盒留下 80－20＝60 元付設備租金。每月多出的租金 60,000÷60＝1,000，所以每月須多賣一千盒。"
 ],
 [
  "1011-43",
  "每台售價 20 元，扣掉 10 元變動成本，剩 10 元攤固定成本。300,000÷10＝30,000 台。"
 ],
 [
  "1021-48",
  "每個杯子可分攤 20－6＝14 元。全年固定成本 350,000÷14＝25,000 個。題目問數量，算到這裡就好。"
 ],
 [
  "1041-38",
  "一盒巧克力留下 220－170＝50 元。每月固定開銷 100,000÷50＝2,000 盒，少一盒就差 50 元。"
 ],
 [
  "1051-38",
  "損益兩平是總收入剛好等於總成本，利潤為零。售價決定每件能留下多少，再用固定成本除以每件留下的金額，就能找出打平的銷量。售價和數量的單位不同，不能直接畫等號。"
 ],
 [
  "10021-40",
  "同樣一筆廠租，做一千件和做一萬件相比，後者每件分攤的租金更少。產量擴大使平均成本下降，就是規模經濟。"
 ],
 [
  "10421-33",
  "每件留下 240－160＝80 元。除了固定成本 100,000 元，還要賺 20,000 元，所以至少賣 120,000÷80＝1,500 件。"
 ],
 [
  "111-27",
  "本業賺 100－25－25＝50 萬元，業外淨賺 50－10＝40 萬元。兩者相加得稅前純益 90 萬元。流動資產是持有的資源，不能當成收入加進去。"
 ],
 [
  "1011-6",
  "資產共 100＋500＝600，負債共 70＋200＝270。把欠別人的扣掉，股東權益就是 600－270＝330。"
 ],
 [
  "1011-44",
  "依題意用流動資產估算可支應的天數。每日平均成本約 1,344÷365＝3.68 元。708÷3.68 約為 192 天，實際上還要考慮資產能否及時變現。"
 ],
 [
  "1001-18",
  "經濟訂購量＝√（2×年需求量×每次訂購成本÷每個年持有成本）。代入 √（2×2,500×50÷100）＝√2,500＝50 個。這是每次要訂的數量。"
 ],
 [
  "1011-14",
  "先把 2 萬寫成 20,000。每次經濟訂購量＝√（2×20,000×1,000÷40）＝√1,000,000＝1,000 單位。全年共訂 20 次。"
 ],
 [
  "1021-43",
  "題目全程以「打」為單位。經濟訂購量＝√（2×1,000×50÷10）＝√10,000＝100 打，不用先換成條。"
 ],
 [
  "1011-45",
  "廠長自己算第一層。每往下一層人數乘 4，依序是 1、4、16、64、256。第五層只乘四次，不用把前面各層加進去。"
 ],
 [
  "108-5",
  "剛才等車花掉的時間，無論現在改搭計程車還是繼續等，都拿不回來，叫沉沒成本。做決定時只需比較從現在開始兩種方式還要花多少時間和錢。"
 ],
 [
  "1041-1",
  "題目按「誰在買」分類。生產者、中間商、政府等都是採購的組織。原物料說的是「買什麼」，和其他選項的分類標準不同。"
 ],
 [
  "111-12",
  "先訂標準 A，量到實績 C，才能拿兩者比較 E，有落差再修正 B。改善衝突 D 只在遇到衝突時需要，並非每次控制都要做。"
 ],
 [
  "111-39 108-6 105-39 102-21 101-37 10021-16",
  "SWOT 先分內外。自己擁有或欠缺的能力是內部優勢 S、劣勢 W。市場變化帶來的機會 O、威脅 T 來自外部。例如自己人手不足是 W，競爭對手加入是 T。"
 ],
 [
  "110-34",
  "薪資可看職務價值、個人能力或績效，也要對照市場行情。顧客期待通常用來設計服務，無法直接衡量員工的工作值多少錢。"
 ],
 [
  "110-36",
  "財務管理處理資金怎麼籌、怎麼用。安排服務步驟或生產順序，處理的是作業怎麼做，歸在作業管理。"
 ],
 [
  "110-39",
  "生產管理要把材料、人力轉成產品或服務。與鄰里維繫關係的對象是社區，工作重心在公共關係。"
 ],
 [
  "109-9",
  "有裝法定設備，表示沒有逃避規定。做到法律要求就停止，表示沒有主動提高標準。守住最低法律責任就是防禦態度。"
 ],
 [
  "109-37 104-30 103-48",
  "等結果出來再回頭檢查，才看得出原先計畫到底有沒有效。這是事後控制，可以改善下一輪，卻無法預防這一輪已發生的錯誤。"
 ],
 [
  "109-39",
  "主管到現場看工作怎麼做，當場察覺偏差就能協助修正。這是走動式管理用來控制進度和品質的方式。"
 ],
 [
  "108-40 107-6",
  "看檢查的對象。規定每一步怎麼做、檢查有沒有照程序走，是行為控制。只看最後完成幾件，才偏向結果控制。"
 ],
 [
  "108-41",
  "平衡計分卡把策略變成可追蹤的指標。拿顧客滿意度、財務表現等實績和目標比較，就能看出哪裡要修正，因此可作控制工具。"
 ],
 [
  "107-26",
  "像家族一樣靠成員認同、承諾與忠誠維繫，符合派閥文化。若主要靠文件和規章維持一致，才偏向層級文化。"
 ],
 [
  "105-8",
  "集權讓更多決定都要往上請示，主管要處理的事增加，較難同時帶更多人。授權讓下屬能自行處理例行問題，才有利擴大幅度。"
 ],
 [
  "105-16",
  "先盤點現有人才和各職務需要的能力，再估未來要多少人、能找到多少人。知道缺口後，才決定要招聘或培訓。"
 ],
 [
  "104-28",
  "速度、品質和安全要用不同指標。只用一把尺，例如只看寄件件數，就可能漏掉錯寄率。有效控制須配合工作性質調整。"
 ],
 [
  "104-29",
  "同事靠共同價值觀自發調整行為，這種彈性、非正式的約束屬有機控制。靠固定規章與層級監督則偏機械式。"
 ],
 [
  "104-42",
  "政府能用政策影響經濟，仍無法完全掌握技術、人口、國際局勢等變化。錯在把「能影響」推成「能有效控制」。"
 ],
 [
  "103-11",
  "把班表、車輛和限制條件寫成數學模型，再透過統計和模擬求最佳解。以數量方法輔助決策就是計量管理學派。"
 ],
 [
  "103-37",
  "借不借場地取決於活動是否仍符合公益方向。檢查整體目標有沒有走偏是策略性控制，現場路線安排才偏作業層次。"
 ],
 [
  "102-41 106-9 1001-44 1051-9 1071-45",
  "流動比率＝流動資產÷流動負債。用短期能動用的資產對照近期到期的債務。若特別要求先扣除存貨等較難立即變現的項目，再考慮速動比率。"
 ],
 [
  "101-48 1051-11 10421-1",
  "先規劃目標，再組織資源，透過領導或指揮推動，最後用控制確認成果。這四種工作合起來就是管理的過程。"
 ],
 [
  "101-50 101-42 10021-19",
  "從設計產品、決定價格、安排通路到促銷，這四項合稱行銷組合 4P。目的是促成交換、滿足需求，範圍比單純推銷更廣。"
 ],
 [
  "100-14 1071-27 1041-31",
  "願意主動負責、能自我督促，符合 Y 理論對人的假設。若認定人天生逃避工作，要靠外在壓力才動，才屬 X 理論。"
 ],
 [
  "100-47",
  "正式規劃通常要留下目標與文件。主管日常也會隨時口頭安排、臨時調整，不能只因正式計畫容易看見，就斷定做得更頻繁。"
 ],
 [
  "1001-11",
  "物料何時到、庫存夠不夠、進度是否落後、品質是否達標，都是讓生產照計畫進行的工作，因此歸入生產控制。"
 ],
 [
  "1001-12 10021-11 1011-24",
  "選廠址要看原料運進來與產品送出去的成本、人力和設施等營運條件。投資者個人偏好無法直接反映場址的作業效益。"
 ],
 [
  "1001-16",
  "規劃先回答要達成什麼、準備怎麼做。計畫書有時用來申請經費，但即使不需要追加預算，也一樣可以做規劃。"
 ],
 [
  "1041-27",
  "完全競爭市場有很多賣家且商品同質。單一廠商若自行加價，買家可以轉向其他賣家，所以廠商只能接受市場價格。"
 ],
 [
  "1051-58 101-2",
  "ERP 的關鍵是讓訂單、庫存、生產與財務共用資料。例如接單就同步更新庫存。改善溝通可能是附帶效益，單靠加強人員溝通還稱不上資源整合。"
 ],
 [
  "1071-6",
  "會計紀錄和資金調度是財務經理的責任範圍。看到「規劃」還要追問規劃什麼，題目限定的是財務資源。"
 ],
 [
  "1081-9 109-38 1011-50 106-19 101-34 1071-5",
  "控制要先有標準，再衡量實績、比較差距並視需要修正。例如目標等候 5 分鐘，實際 8 分鐘，相差 3 分鐘就是比較的結果。"
 ],
 [
  "1081-27",
  "全公司要往哪裡走、資源怎麼分，是高層的策略決策。執行長負責整體經營，比專責單一日常作業的人更符合這場會議的層級。"
 ],
 [
  "1081-43 102-22",
  "問題發生前就先預測風險、檢查投入條件，屬事前控制。執行中即時調整是事中，結束後檢討才是事後。"
 ],
 [
  "1081-46",
  "創新需要試驗空間、容許失敗和自主判斷。過度依賴外部監督，每一步都等核准，反而會降低嘗試新方法的意願。"
 ],
 [
  "1081-57",
  "要先知道想提高知名度、吸引試用還是增加銷售，才能選管道、訂預算、衡量效果。目標決定後面的做法。"
 ],
 [
  "10021-35",
  "公開說明書用於提供投資人發行和營運資訊。財務控制則要用預算、比率等來比較目標和實績，兩者用途不同。"
 ],
 [
  "10021-56 108-33",
  "工作或系統愈複雜，主管指導每個人的時間通常愈長。同樣工時能直接帶的人就愈少，控制幅度較小。"
 ],
 [
  "10421-20",
  "許多人因同一業績門檻離職，先檢查目標是否超出合理負荷。若問題出在標準本身，就應調整標準，光要求員工追得更緊反而惡化問題。"
 ],
 [
  "109-33 1021-32 1071-19 10421-13 104-40 1001-30 1041-7",
  "控制幅度看一位主管直接帶幾人。總人數固定時，每人帶得愈少，通常需要愈多管理層。指揮鏈則看由誰向誰報告。"
 ],
 [
  "108-37",
  "任務編組為解決特定問題而成立，重視跨單位協作與彈性。低控制幅度只表示每人直接帶的下屬少，並非任務編組的必要特徵。"
 ],
 [
  "108-39",
  "控制功能要衡量進度、找偏差、修正做法。「提高控制幅度」只是讓一位主管直接帶更多人，屬組織設計，不能當成控制的目的。"
 ],
 [
  "106-5 101-21",
  "事情還在進行就發現問題並立刻調整，屬即時控制，也稱事中控制。例如排隊人潮一多就加開櫃檯，和打烊後檢討不同。"
 ],
 [
  "1051-22",
  "主管在工作進行時走到現場，看到錯誤就立刻協助修正。事情還沒做完就介入，所以是即時控制，等月底才看報表則是事後控制。"
 ],
 [
  "106-25 103-1 1041-23 108-21 1041-17",
  "規劃要先確定目標，分析現況，選定達成目標的做法。只要還在決定未來要做什麼、怎麼做，就和事後比較實績的控制不同。"
 ],
 [
  "103-9",
  "活動開始前就應評估粉末污染、健康疑慮與報名費是否合理，再選用合適方案。題目追問前期有沒有先想周全，因此選規劃。"
 ],
 [
  "1041-25",
  "如果不知道要達成什麼，就無法比較方案好壞。因此目標應在選定方案前建立，不能說設定目標是規劃的最後一步。"
 ],
 [
  "109-6",
  "目標還沒定下來，先想要做什麼、怎麼達成，屬規劃。若目標已定，進一步分配給不同人去做，才進到組織功能。"
 ],
 [
  "1081-3 10021-31",
  "組織這個管理功能要把目標拆成工作，再安排由誰負責、可使用哪些權限、向誰報告。規劃只到選定目標和方案。"
 ],
 [
  "107-16 1001-50",
  "產能規劃處理的是廠房、設備和人力能提供多少產出。擴廠通常牽涉長期投資，和安排明天先做哪張訂單的排程不同。"
 ],
 [
  "102-37",
  "先分析職務，寫清這個職位要做哪些工作，才能估計需要多少人、找什麼能力的人。題目按人力資源管理流程，把這段準備歸在人力資源規劃。"
 ],
 [
  "101-41 1021-8",
  "工作說明書列職務內容、責任和工作條件，回答上班要做什麼。工作規範書列資格和能力，回答什麼人能做。"
 ],
 [
  "1001-1 10021-3 1041-6 1011-56",
  "P 規劃改善，D 小規模執行，C 查核成果，A 將有效方法標準化或調整後再試。最後一步接回下一輪規劃，四步互相連結。"
 ],
 [
  "1021-21",
  "規劃能預想變化並準備備案，卻無法阻止外部環境改變。預先準備雨備場地，不代表能阻止下雨。"
 ],
 [
  "1081-6 106-35",
  "要調整策略，先確認目前使命、目標與做法，知道自己從哪裡出發。接著才分析外部環境和內部資源，選新策略。"
 ],
 [
  "10021-28",
  "策略規劃決定整個組織的長期方向與資源配置。各部門把方向拆成具體任務後，才進到戰術與日常作業層次。"
 ],
 [
  "100-34",
  "組織構造除了組織圖、控制和獎勵制度，也包含成員共享的價值和做事習慣。這些沒有全寫在規則裡的共識就是組織文化。"
 ],
 [
  "110-6",
  "市場逐漸飽和，銷量可能仍在增加，但增加的速度放慢，代表成熟期。銷量從 100 到 130 再到 135 就是例子，持續下降才偏向衰退。"
 ],
 [
  "102-44",
  "成熟期市場逐漸飽和，對手眾多。要留住顧客、維持市占，公司可能降價並增加廣告。成長期的重點則是整體需求快速增加。"
 ],
 [
  "100-33 1001-40",
  "產品生命週期的標準四期是導入、成長、成熟、衰退。用這四個名稱逐一核對，繁榮或再生產都不在其中。"
 ],
 [
  "1011-11",
  "題目找較不會阻礙研發的條件。產品能賣得更久，通常有較多時間回收研發投入。生命週期若愈來愈短，才會加重上市和回收成本的壓力。"
 ],
 [
  "1011-51 1071-9",
  "新產品被更多人接受，銷量快速上升，競爭者也看見機會加入，屬成長期。等到市場漸趨飽和、增速放緩才進入成熟期。"
 ],
 [
  "107-27 105-37 1001-39 1041-50",
  "存貨要先賣出去才容易變現，預付款也不能直接拿去還債。將這些項目扣除，用速動資產除以流動負債，比流動比率更嚴格。"
 ],
 [
  "105-35",
  "利息保障倍數比較息稅前利潤和利息費用。速動比率則比較速動資產和流動負債，衡量的是短期還款能力，兩者分子和分母都不同。"
 ],
 [
  "1011-25 10021-48 1081-40",
  "近期能變現的資產除以短期要清償的負債，就是流動比率。它回答近期的錢夠不夠還近期的債，無法直接判斷獲利高低。"
 ],
 [
  "109-48 10421-55",
  "每件售價扣掉單位變動成本，剩下的錢先填補固定成本。剛好補完時，總收入等於總成本，這個銷量就是損益平衡點。"
 ],
 [
  "110-8",
  "BCG 用市場成長率和相對占有率比較不同事業，協助分配資金。多事業部各有市場與對手，正好可以放在同一張圖比較。"
 ],
 [
  "104-10 103-26",
  "BCG 看市場成長率和相對市占率。兩高是明星，兩低是瘦狗。市場快但自己弱是問號，市場慢但自己強是金牛。"
 ],
 [
  "103-8 1021-46 1081-8 10421-8",
  "市場快速成長，自己卻還落後領先者。再投資有機會追上，也可能失敗，因此叫問號或問題事業。若自己也領先，才是明星。"
 ],
 [
  "1041-10 1071-38",
  "市場成長慢，擴充需求較少，自己占有率又高，通常能提供穩定現金支援其他事業，因此叫金牛。"
 ],
 [
  "108-11 107-43 104-38 101-40 100-7 1001-10 1011-48",
  "薪資、監督、人際關係與環境都屬工作周圍的條件。改善後能減少不滿，稱為保健因素。能從工作本身得到成就和肯定，才是激勵因素。"
 ],
 [
  "106-7 105-12 1021-45 1051-44 1071-43 1081-50",
  "赫茲伯格把「少一點不滿」和「多一點滿足」分開。待遇與環境屬保健因素，責任、肯定、成就和成長屬激勵因素。缺乏激勵時可能只是不覺得滿足。"
 ],
 [
  "108-36 101-15",
  "升遷或獲得肯定代表自己的地位與能力受到尊重，比維持生活、保障安全或融入團體更高一層。自我實現則著重把潛力發揮出來。"
 ],
 [
  "107-44 104-7 1041-44",
  "想和同事建立友誼、被團體接納，重點是有歸屬感，屬社會需求。被團體接納和希望別人肯定自己的成就不同。"
 ],
 [
  "103-21 100-2 1071-32 10421-16",
  "由低而高依序想成「吃得飽、住得安心、有人陪、受肯定、發揮潛力」，對應生理、安全、社會歸屬、尊重、自我實現。學習並未另列為這五層之一。"
 ],
 [
  "102-48",
  "選項把方向顛倒了。較低層常靠薪資與安全環境等外在條件滿足，較高層如自我實現，更重視個人內在的成長感。"
 ],
 [
  "1001-14 1081-16",
  "當人關心的是能否發揮自己的潛力、做到理想中的樣子，就指向自我實現。若只強調他人給的地位和肯定，則偏向尊重需求。"
 ],
 [
  "10021-1",
  "想免於危險、保住工作或確保生活穩定，是安全需求。吃飯睡覺屬生理需求，和同事建立感情則是社會需求。"
 ],
 [
  "111-33 104-36 1001-32 1011-21 1021-41 10421-37",
  "期望理論可以連問三句。努力能提高績效嗎？績效好能換到獎賞嗎？這個獎賞是我想要的嗎？其中一環很弱，動機就會下降。"
 ],
 [
  "105-17",
  "如果相信自己做得到，卻懷疑做到之後公司會不會給獎金，卡住的是「績效能否換到報酬」，稱為工具性。"
 ],
 [
  "1071-52",
  "期望理論看努力能否換得績效、績效能否換得結果，以及個人重不重視這個結果。公司要增聘幾人屬人力規劃。"
 ],
 [
  "111-48",
  "公平感取決於投入與回報的比較。換部門若沒改變付出、所得或比較對象，就未必能消除原本的不公平感。"
 ],
 [
  "104-37",
  "比較基準可以是自己過去的待遇，也可以是公司內外其他人的待遇。媒體是取得消息的管道，本身並非那個拿來比較的員工。"
 ],
 [
  "107-46 10021-22 10421-19",
  "公平理論看我和別人的「所得相對於付出」。即使薪水相同，一人總要加班也可能感到不公平。若只問努力能不能換到獎賞，才偏向期望理論。"
 ],
 [
  "105-5 1011-53 1071-26 10021-46 100-5",
  "把某一項印象擴大到所有評分，例如因口才好就連準確度也給高分，叫月暈效應。若因最近幾天表現而忽略整年，則是近因效應。"
 ],
 [
  "110-32 103-15 1011-13 1011-41",
  "工作分析先調查職務做什麼、怎麼做、需要什麼條件。分析完才寫出說明書與規範書。評量員工做得好不好是績效考核。"
 ],
 [
  "1001-43",
  "工作分析是「查清楚現在做什麼」，工作設計是「安排以後怎麼做」。選項把安排工作行為與內容寫成工作分析，混淆兩個動作。"
 ],
 [
  "107-24",
  "辦公地點和環境說明在哪裡工作，屬工作條件。一天完成幾件、錯誤率不能超過多少，才是衡量表現的績效標準。"
 ],
 [
  "106-26 102-45 1001-26 1011-28 1041-16 1081-30",
  "看句子描述的對象。學歷、經驗、技能是對任職者的要求，寫在工作規範書或規格書。職責與操作內容寫在工作說明書。"
 ],
 [
  "105-25",
  "順序反了。要先分析工作內容和需要的能力，才能列出應徵者的資格條件，寫成工作規範書。"
 ],
 [
  "1081-55 10021-30",
  "韋伯的科層制靠明確分工、層級和正式規章運作，讓不同人處理同類案件時有一致依據，減少憑個人好惡決定。"
 ],
 [
  "1041-35 10421-15",
  "學習型組織重視分享知識、跨部門學習和彈性調整。嚴格的科層結構偏向逐級呈報和固定規章，並非這類組織強調的特徵。"
 ],
 [
  "109-22 101-19",
  "原本只收件，後來也做分揀，增加的是同層次工作項目，叫工作擴大化。若還能自行決定流程，才多了豐富化的特徵。"
 ],
 [
  "108-25 104-3 103-13 1041-59",
  "多了自主決策、安排進度或檢查成果的責任，工作深度增加，叫豐富化。單純多做幾項相同層級的任務叫擴大化。"
 ],
 [
  "107-37 104-19",
  "隔一段時間從一個職位調到另一個職位學習，叫工作輪調。若人留在原職位，同時多做幾項任務，才是擴大化。"
 ],
 [
  "104-41 102-27 1081-49",
  "把完整流程拆成幾段，各人專做其中一段，可以累積熟練度並減少切換工作時間。這是分工和專業化提升績效的原因。"
 ],
 [
  "108-34",
  "矩陣式讓功能主管把關專業，專案主管兼顧進度和顧客需求。決策能兼顧不同面向是優點，雙方也可能因優先順序產生衝突。"
 ],
 [
  "106-23 103-12 1021-57",
  "一人同時向專案與功能主管負責，兩邊若同時要人，就得協調誰優先。這使調度更複雜，也容易出現角色衝突。"
 ],
 [
  "109-8 10021-6",
  "按工作先後切成收件、分揀、投遞等單位，是依流程或程序分部。按服務哪一群客戶來分才是顧客別。"
 ],
 [
  "106-21 1051-16 10021-55 10421-14",
  "同樣的服務，分成個人客戶和企業客戶兩組，分類標準是「服務誰」。這是顧客別，若按商品種類分才是產品別。"
 ],
 [
  "1021-7",
  "同一產品需要的研發、行銷和生產集中在一部門，是按產品分。若所有產品的行銷人員都集中在行銷部，才是功能別。"
 ],
 [
  "1021-24",
  "部門的責任範圍由地理位置決定，例如北區經理負責北部各項業務。地區別看在哪裡，顧客別看服務誰。"
 ],
 [
  "1021-22",
  "策略計畫通常看全公司的長期方向，操作計畫才處理近期執行細節。把策略計畫說成時間跨度較小，方向顛倒了。"
 ],
 [
  "109-18 1021-44",
  "有機式組織讓不同職能和層級直接合作，決策較分散，容易適應變動和嘗試新點子。機械式則偏向固定分工和逐級呈報。"
 ],
 [
  "108-30",
  "目標管理看主管與員工是否一起訂目標、約定期限、追蹤績效。有機式是在描述組織結構，並非實施目標管理的必要條件。"
 ],
 [
  "104-8 1071-33 1081-10",
  "機械式或科層式組織強調正式規則、明確分工與垂直指揮。鬆散彈性、跨層級或跨功能直接協作，通常更接近有機式。題目要找的是不符合前者的特徵。"
 ],
 [
  "1041-33",
  "內部創業讓員工在大公司內提出新構想，組小團隊試做並承擔成果。這樣能運用大公司的資源，又保有小團隊快速試驗的彈性。"
 ],
 [
  "106-22 102-26 1001-33 1071-20 10021-38",
  "機械式組織的分工明確、正式規則多，訊息常沿層級傳遞。大量重複生產時標準化有利一致，環境變化快時則較不靈活。"
 ],
 [
  "106-37",
  "有機式組織靠彈性協作與橫向溝通。把嚴格的層級或規章套到有機式身上，混淆了機械式的特徵。"
 ],
 [
  "100-16",
  "初創或小型組織常由負責人直接決定事情，層級少、正式制度少。正式化程度低並不代表決策權一定分散。"
 ],
 [
  "1021-16 1041-55 10421-41",
  "科層制強調職位權責、明文規則和客觀標準，避免靠人情與主觀喜好。團隊精神雖有價值，卻非韋伯用來界定科層制的原則。"
 ],
 [
  "1021-25",
  "機械式組織通常把決策權集中在上層。「地方分權」把決定交給地方單位，和這個特徵方向相反，所以是本題要找的錯誤敘述。"
 ],
 [
  "1041-3",
  "官僚文化靠制度、標準和層級維持可預測性。靠成員歸屬感維繫的文化，重點則在共同承諾。"
 ],
 [
  "111-1 109-1 108-42 107-1 103-2 102-30 101-33 1021-39 1081-1 10421-2",
  "先問目標達成了嗎，這是效能。再問用多少人力和時間，這是效率。快速寄到錯誤地址，速度雖快卻沒達標。準時送達但花雙倍人力，則達標卻較費力。"
 ],
 [
  "1071-14",
  "效率是「把事情做對」，重視方法以及投入產出。例如同樣處理一百件郵件，花的工時更少。效能是「做對的事」，重點在目標有沒有達成。"
 ],
 [
  "111-4",
  "最早看到的數字或資訊成為後續判斷的基準，即使後來有新資料，調整幅度仍不足。這種被起點拉住的現象叫定錨。"
 ],
 [
  "110-9",
  "固定設備不變，繼續增加人手，每多一人帶來的新增產量可能愈來愈少。遞減的是新增部分，總產量仍可能上升。"
 ],
 [
  "110-18",
  "供應商及時知道訂單和庫存，才能同步安排生產與配送。商品實際移動是物流，讓各方知道何時該動的則是資訊流。"
 ],
 [
  "108-16 104-4 1001-52 1041-21 10421-44",
  "泰勒主張用測量比較工作方法，訂出標準流程與合理工作量，再配合獎勵提高效率。看到時間研究、標準化或差別計件工資，可聯想到科學管理。"
 ],
 [
  "107-31 1041-60",
  "存貨週轉率＝銷貨成本÷平均存貨，衡量存貨一年大約周轉幾次。分子用成本，才能和以成本記錄的庫存比較。"
 ],
 [
  "104-25 1051-30",
  "原料供應商、生產商、通路到顧客共同協調訂單、存貨和配送，才是管理整條供應鏈。只改善一家公司的倉庫只涵蓋其中一段。"
 ],
 [
  "102-43 108-35",
  "費德勒用三個條件判斷情境是否有利。主管與部屬關係好不好、任務是否明確、職位權力夠不夠。部屬經驗和改換風格的次數都不在這三項內。"
 ],
 [
  "1011-37",
  "隔音、安全等表現描述產品能發揮多好的功能，屬績效品質。若比較每輛車是否都達到相同出廠標準，才看一致性品質。"
 ],
 [
  "1021-49 109-36",
  "管理方格先讀橫軸生產，再讀縱軸人員。(1,9) 重視人際氣氛、較少強調生產，稱鄉村俱樂部型。(9,1) 剛好相反。"
 ],
 [
  "1051-50",
  "衝突若針對彼此個性、情緒或好惡，屬關係衝突。若爭的是方案內容，屬任務衝突。若爭的是誰負責哪一步，屬過程衝突。"
 ],
 [
  "1051-51 1081-12",
  "團隊有共同目標、互補技能和共同責任，領導也可能隨專長而輪替。會議開得快只是討論方式，無法單憑這點判定是不是團隊。"
 ],
 [
  "1071-25",
  "自我效能是相信自己有能力完成某項具體任務。例如相信自己能處理複雜匯款。組織效能則看整體有沒有達成目標。"
 ],
 [
  "1071-40",
  "多人決策能蒐集不同意見，提高接受度。但討論和協調需要時間，所以資訊較完整不代表做決定一定更快。"
 ],
 [
  "1071-60 10421-51",
  "剛學新行為時，每次做對就立刻獎勵，容易快速學會。已經學會後，間歇給獎有助於維持行為，所以連續增強並非在每個階段都最好。"
 ],
 [
  "1081-13",
  "例如同事忙不過來，主動協助即使不在職務要求內，仍能讓團隊運作更順。這種超出正式職責的自願行為叫組織公民行為。"
 ],
 [
  "10021-13",
  "限時折扣、贈品能讓原本觀望的人提早購買，因此短期銷量可以直接檢查促銷效果。公共關係較著重形象和信任。"
 ],
 [
  "10021-42",
  "自動化可以提高產出，同時也增加維護、排程和人員訓練的需求。生產變快，不能推出管理工作必然變簡單。"
 ],
 [
  "10421-48",
  "同時整合全球資源、回應各地差異，還讓不同據點互相學習，是跨國策略的三個重點。只採全球統一規格會忽略在地需求。"
 ],
 [
  "10421-50",
  "成本領導要在相同品質下減少單位成本。因此人力資源管理會重視流程熟練度、排班與生產力，讓相同人力完成更多工作。"
 ],
 [
  "111-36 109-28 105-9 1001-2 1011-33",
  "三種技能各層都需要，比例不同。第一線常示範操作，重技術。高層看各部門如何影響全公司，重概念能力。各層溝通協調都要人際能力。"
 ],
 [
  "104-14",
  "讓不同意見的人合作、了解對方需要並化解衝突，直接運用的是人際能力。操作工具靠技術能力，掌握整體關係靠概念能力。"
 ],
 [
  "1001-41 1011-8 10421-11",
  "麥克葛瑞格用 X 與 Y 區分管理者對人的假設。X 偏向員工逃避責任、要靠監督。Y 則認為員工可以認同目標、自我督促並且主動負責。注意選項有沒有把兩者對調。"
 ],
 [
  "1021-60",
  "麥克葛瑞格提出的是 X 和 Y 兩種人性假設，分別偏重外在監督與自我管理。選項寫成 Z 理論，作者與理論沒有配對。"
 ],
 [
  "109-32 1051-55 1071-18",
  "目標管理讓主管與部屬一起訂出能檢查的目標，執行後再比對成果、提供績效回饋。若只有上級單方面下令，就少了共同訂定目標的精神。"
 ],
 [
  "104-11",
  "目標管理需要共同設定可衡量、能達成而且有期限的目標。例如「月底前把候時縮到五分鐘」。不設期限就缺少檢查結果的時間點。"
 ],
 [
  "109-17 1071-17",
  "外在環境變化若有利公司，就是機會 O，若使經營更困難，就是威脅 T。先判斷因素來自哪裡，再看有利或不利。"
 ],
 [
  "107-15",
  "SO 把內部優勢 S 拿來利用外部機會 O。例如已有完整配送網，正好遇到網購需求增加，就順勢拓展包裹業務。"
 ],
 [
  "1011-32",
  "PEST 用來掃描外部環境。P 政治、E 經濟、S 社會、T 科技。利率、物價和景氣都放在 Economic。"
 ],
 [
  "1021-13 1041-2",
  "SWOT 裡的 W 是 Weakness，指自身劣勢。S 是 Strength 優勢，O 是機會，T 是威脅。「標準」雖然英文也以 S 開頭，卻不屬於這四項。"
 ],
 [
  "102-31",
  "幾條路徑同時開工，但全部做完才能結案。耗時最長的那條路徑決定最早完工日，所以叫要徑。找的是整條路徑總時間，不能只比單一活動。"
 ],
 [
  "1021-12 1041-9 1071-42 10021-58",
  "甘特圖像橫放的行事曆。縱軸一列一項工作，橫軸排日期，橫條的左右端分別表示開始與結束時間。縱軸本身列的是活動。"
 ],
 [
  "110-14",
  "每個策略事業單位有自己的市場、顧客和競爭目標，可以分別設定財務、顧客、流程和學習指標，適合用平衡計分卡追蹤策略。"
 ],
 [
  "108-24 1001-48 1041-43 1071-47",
  "平衡計分卡看財務、顧客、內部流程、學習與成長四個構面。服務品質可以放入顧客或流程指標，並未獨立列成第五個構面。"
 ],
 [
  "1001-51",
  "排程要呈現工作順序和起訖時間，例如甘特圖。平衡計分卡用來追蹤財務、顧客、內部流程、學習與成長，不直接安排哪天要生產哪一樣產品。"
 ],
 [
  "100-36 10421-27",
  "培訓、技能與資訊能力是在為將來打基礎，屬學習與成長。培訓後處理速度加快才是流程成果，顧客滿意度提高則是顧客成果。"
 ],
 [
  "110-50",
  "B2B 的雙方都是企業，例如工廠向供應商採購原料。劃分一般消費者市場處理的是終端消費者需求，不能用它界定企業間交易。"
 ],
 [
  "109-43 1051-5",
  "生活型態、個性與價值觀描述人怎麼想、怎麼生活，屬心理區隔。年齡和所得看人口統計，實際購買次數看行為。"
 ],
 [
  "107-11 101-22",
  "定位要回答「顧客想到這項產品時，會覺得它和別家有何不同」。決定賣給哪一群人是選目標市場，還沒說到想留下什麼印象。"
 ],
 [
  "107-17",
  "庫存管理要決定何時補貨、補多少、保留多少安全存量。區分客群和建立產品形象是在做行銷策略。"
 ],
 [
  "106-13",
  "用購買時機、使用頻率或忠誠程度分群，看的是實際消費行為。這與用年齡、所得等身份資料分類不同。"
 ],
 [
  "106-24",
  "三款產品是備選方案。市場大小、成本與利潤是每個方案都要拿來比較的尺度，所以稱決策標準。各項有多重要才是權重。"
 ],
 [
  "102-15",
  "生活型態常用 AIO，分別看活動、興趣、意見。所得雖然會影響生活，分類上屬人口統計資料，並非這三項指標。"
 ],
 [
  "1071-8",
  "所得、教育程度、職業與年齡都是可描述人口特徵的變數。它們能幫忙分群，但不直接說明一個人的價值觀或實際購買行為。"
 ],
 [
  "100-28 1051-31 10021-12",
  "STP 先做市場區隔，把需求相近的人分成一群。再選定要服務的群體，最後才建立產品在他們心中的定位。"
 ],
 [
  "1011-20",
  "選目標客群通常直接比較市場規模與成長、競爭吸引力和公司資源。科技變化會影響市場，卻屬整體環境因素，並非這三項的名稱。"
 ],
 [
  "109-42",
  "看顧客在哪裡、透過誰買到產品。選擇零售據點和分布範圍屬通路決策，打折或做廣告才在改變購買誘因。"
 ],
 [
  "102-29",
  "廣告、人員銷售和公共關係都是向顧客傳達訊息的方法，屬推廣 Promotion。零售點怎麼分布決定在哪裡買得到，歸通路 Place。"
 ],
 [
  "1041-5 10421-4 1081-31",
  "傳統 4P 是產品、價格、通路和促銷。流程是服務行銷 7P 才另外列的項目，公關則是促銷工具之一。英文同樣以 P 開頭也要看層次。"
 ],
 [
  "10421-60",
  "消費者角度的 4C 是顧客價值、顧客成本、便利性、溝通。賣方想怎麼促銷，換成買方角度就要考慮怎麼雙向溝通。"
 ],
 [
  "111-18 1051-32 1071-35",
  "一上市就用低價吸引大量顧客，目的是迅速提高市占率，叫滲透定價。若先賣給願付高價的人，之後再降價，才是吸脂。"
 ],
 [
  "107-10 10021-43",
  "成本加成先算成本，再加一定比例。例如成本 80 元，加成 25% 就賣 100 元。這時毛利占售價 20%，兩個百分比的分母不同。"
 ],
 [
  "104-22",
  "公車單獨搭是原價，和捷運接續搭才享折扣。優惠取決於兩項服務搭配購買，所以是組合定價，並沒有要求大量購買同一種票。"
 ],
 [
  "104-23 1041-42",
  "先估顧客感覺產品值多少、願意付多少，再決定售價，屬顧客價值導向。若先算成本再加利潤，就換成成本導向。"
 ],
 [
  "101-35",
  "行銷經理掌握目標顧客、產品、定價、通路和推廣。生產經理關注的是如何製造，財務經理則負責資金安排。"
 ],
 [
  "1011-55 1021-42 10421-18",
  "上市初期先訂高價，服務願意多付的顧客，再逐步降價擴大客群，叫吸脂或刮脂策略。滲透策略則一開始就壓低價格。"
 ],
 [
  "1041-58",
  "例如把 100 元訂成 99 元，利用消費者對左邊數字的感受，讓價格看來低一級。這是心理定價中的奇數定價。"
 ],
 [
  "111-40 1081-7 10021-15",
  "顧客因獨特設計、品質或服務而願意選擇這家公司，是差異化。若主打比同業更低的營運成本，才是成本領導。"
 ],
 [
  "108-15",
  "大量標準化生產要降低成本，每件高度客製又增加成本。如果兩頭都做卻沒有形成任何一種優勢，就可能落入波特所說的「困在中間」。"
 ],
 [
  "107-38 103-6 107-41",
  "波特的基本策略包括成本領導、差異化和集中。靠規模、標準化和降低浪費取得成本優勢，是成本領導。集中則要看有沒有鎖定狹窄客群。"
 ],
 [
  "1001-53",
  "把不同消費者視為同一整體，用相同商品和行銷方案服務整個市場，叫無差異行銷。只鎖定小眾市場才是集中。"
 ],
 [
  "1071-58",
  "波特的三種基本競爭策略是成本領導、差異化和集中。藍海策略另談如何開創新市場，雖然也在談策略，卻不在波特這三項中。"
 ],
 [
  "111-41 103-24 1021-55 1041-11 1051-14 10421-46",
  "波特原始五力包括現有同業、新進者、替代品、供應商和買方。替代品能取代原商品，互補品則搭配使用，例如印表機和墨水。互補品未單列在原始五力中。"
 ],
 [
  "109-4",
  "替代品能用另一種方式滿足相同需要。消費者愈願意改買另一種商品，替代威脅就愈大。原本偏好是否容易改變是判斷線索。"
 ],
 [
  "108-31",
  "五力分別看同業競爭、新進威脅、替代威脅、買方和供應商的議價能力。這些力量會壓縮或保留利潤空間，因此可用來評估產業獲利潛力。"
 ],
 [
  "107-40",
  "五力是供應商、買方、現有競爭者、潛在進入者及替代品的壓力。選項前兩個正確，第三個「主導者」卻沒有獨立列為一力。"
 ],
 [
  "106-32",
  "供應商集中程度低，代表市場上有許多家可以選。買方較容易換供應來源，單一供應商就較難堅持高價。"
 ],
 [
  "111-44 108-44",
  "雙方在同一產銷階段，例如兩家快遞公司合併，叫水平整合。若快遞公司併購上游包材廠，才是垂直整合。"
 ],
 [
  "111-49",
  "想挑戰有難度但有機會完成的工作，並希望知道自己做得如何，屬成就需求。想影響別人偏權力，想維持友好關係偏親和。"
 ],
 [
  "108-32",
  "上下游都自己經營，要同時負擔設備、人力和固定投入。市場一變，無法像更換外包廠商那麼快調整，因此垂直整合可能降低彈性。"
 ],
 [
  "103-35 102-1",
  "既有產品賣給既有市場，透過增加購買次數或搶回顧客提高市占，叫市場滲透。把舊產品帶到新地區則是市場開發。"
 ],
 [
  "102-2 100-20 1011-39 1041-14 10421-6 10421-36 10421-43",
  "新產品跨進新市場，產品與市場兩邊都變，就是多角化。若連技術、顧客或通路都和原事業缺乏關聯，就屬非相關多角化。"
 ],
 [
  "101-11",
  "公司層決定要經營哪些事業，事業部層決定如何在自己的市場勝過對手，各功能部門再安排執行。因此競爭策略落在事業部層。"
 ],
 [
  "1001-23",
  "全面上市前，先在小範圍用真實價格和通路觀察消費者願不願意買，就是試銷。它比只詢問意見多了實際購買的證據。"
 ],
 [
  "1071-28",
  "原卷接受水平、垂直兩項，因為題目只說「不同產業」，沒有交代兩家公司的供應關係。複習時看實際業務，併上游或下游叫垂直，併同一階段的競爭者叫水平。若完全無關，還要考慮混合併購。"
 ],
 [
  "10421-35",
  "把原本交給上游供應商或下游通路的活動納入企業，稱垂直整合。向上游是向後整合，向下游是向前整合。"
 ],
 [
  "10021-26",
  "基礎研究著重理解原理，應用研究針對具體問題找可行方法。產品開發再利用這些成果，做成可使用的產品或服務。"
 ],
 [
  "1011-57",
  "同一個人條件沒變，多次測試結果仍相近，表示信度高。即使每次都一樣，仍要另查能不能預測工作表現，才知道效度。"
 ],
 [
  "1041-52 1081-18 10021-21",
  "能不能測到想測的能力、預測日後工作表現，是效度。每次測出的結果穩不穩定是信度。穩定量到別的能力，仍可能缺乏效度。"
 ],
 [
  "110-22",
  "新技術或新商業模式可能改變成本、門檻和競爭方式，讓既有產業結構重新排列。這裡談的是整個產業的創新。"
 ],
 [
  "111-32 10021-60",
  "參與型領導讓部屬加入討論和決策，主管傾聽並支持。若任務和決定都交給部屬自己處理，才更接近授權型。"
 ],
 [
  "109-14 1071-50",
  "情境領導關心部屬面對這項工作的能力和意願，依情況調整指導與支持程度。新手需要示範，熟練而有意願的人可以放手。"
 ],
 [
  "100-19 1011-30",
  "部屬既做得到也願意負責，主管只要確認成果、給必要資源，讓部屬決定做法。這是授權型，指導與支持的需求都較低。"
 ],
 [
  "1041-8",
  "管理方格橫軸看生產、縱軸看人。(9,1) 第一個數字高，表示重任務和產出，較少照顧人的感受。(1,9) 剛好反過來。"
 ],
 [
  "1041-51",
  "「相信部屬能做到」加上「設定挑戰性目標」指向成就型領導。參與型強調一起作決定，指導型則交代步驟和規則。"
 ],
 [
  "107-4 1081-44",
  "因為對方懂技術、能解決問題而信服，來源是專家權。因為敬佩對方、想向他看齊而追隨，才是參照權。留意有沒有把兩種來源對調。"
 ],
 [
  "106-4 1011-29",
  "因為怕被處罰、降職或失去利益而服從，來源是強制權。若為了得到獎金才配合，則是獎賞權。"
 ],
 [
  "106-38 1071-36 10421-9",
  "傳統五種權力包含法定、獎賞、強制、專家和參照。專家靠能力，參照靠認同，兩者不必有正式職位。單純年長並未另列一種權力。"
 ],
 [
  "1041-18",
  "能決定給獎金、升遷或其他好處，因而影響他人，是獎賞權。關鍵在能提供對方想得到的結果。"
 ],
 [
  "104-44 1001-34",
  "負債比率＝總負債÷總資產。愈高表示資產中由借款等債務支應的比例愈高，在其他條件相同下，留給債權人的安全緩衝較小。"
 ],
 [
  "1021-10",
  "短期償債看近期能動用的資產和流動負債，例如流動比率、速動比率。負債比率用總負債除以總資產，看整體資本結構，沒有專門篩出短期債務。"
 ],
 [
  "1001-25 1051-37 10421-21",
  "資產負債表看某日的資產、負債和權益，損益表看一段時間賺多少，現金流量表看錢怎麼進出。另有權益變動表，顧客權益表不在這組財務報表裡。"
 ],
 [
  "1001-45 1071-12",
  "現金流量表依營業、投資、籌資三類記錄現金往來。賒銷可以先有獲利卻還沒收錢，因此獲利本身沒有獨立列成一種現金流量活動。"
 ],
 [
  "1011-26",
  "借錢投資需要支付利息，營運結果好時能放大股東報酬，結果差時也會放大損失。這種舉債造成的放大作用叫財務槓桿。"
 ],
 [
  "1021-3 1051-8 1071-10 1071-11 1081-38 10421-42",
  "資產負債表像月底拍照，看當天擁有和積欠什麼。銷貨收入、銷管費用、營業利得和處分損失都要累計一段期間，屬損益表項目。"
 ],
 [
  "1041-13 1081-39 10021-24",
  "企業控制且有經濟效益的資源屬資產。現金、應收帳款與存貨通常能在短期或正常營業週期內變現，屬流動資產。自用設備通常使用多年，列非流動資產。"
 ],
 [
  "1081-33",
  "財務會計整理已發生的交易，編報表給投資人、債權人等外部使用者。管理會計偏向協助內部主管做預算和決策。"
 ],
 [
  "1081-58",
  "這題用語容易誤導。本站依原卷採「折舊攤提」。間接法從淨利出發，要加回已扣除但當期沒有付現的折舊攤提。這是帳面調整，企業並沒有因此收到一筆現金。"
 ],
 [
  "10021-23",
  "負債對業主權益比率＝負債÷權益。其他條件相同時，比率愈低，每一元債務背後有較多自有資金作緩衝，債權人較有保障。"
 ],
 [
  "10421-57",
  "先從流動資產扣掉存貨，再將剩餘金額除以流動負債。本題採簡式（流動資產－存貨）÷流動負債，注意括號要先算。"
 ],
 [
  "108-17 106-44 1011-49 1021-50 1051-43 10021-2",
  "霍桑研究提醒我們，表現除了受物理環境影響，還會受到關注、同事關係及團體規範影響。因知道自己受到觀察而改變行為，常稱霍桑效應。"
 ],
 [
  "108-28 1071-54",
  "科學管理的重點是研究工作方法、挑選訓練合適人員、合作並分工。以員工滿意或個人需求為第一出發點，並非泰勒原本列出的原則。"
 ],
 [
  "1041-29",
  "指揮統一指一位員工只接受一位上司的命令，屬費堯的管理原則。泰勒著重工作方法和效率，兩位學者的重點要分開。"
 ],
 [
  "111-31 1081-51",
  "增強理論看行為之後發生什麼。讓行為更常出現叫增強，讓行為減少叫懲罰。撤掉討厭的刺激來鼓勵行為，仍然屬負增強。"
 ],
 [
  "111-20 1011-9 10021-27",
  "六標準差常用的近似目標是每百萬次機會有 3.4 次缺陷。缺陷率是 0.00034%，從 100% 扣掉後，良率就是 99.99966%。"
 ],
 [
  "110-40 101-45 100-40 1001-42 1021-6 1001-9",
  "全面品質管理從顧客需求出發，由高層支持，各部門和全體員工一起持續改善。只交給品管部門，或說不用全員投入，都漏掉「全面」的意思。"
 ],
 [
  "105-42",
  "錯在「唯一」。全面品質管理也關心內部顧客，例如分揀人員接收櫃檯交來的郵件，前一站的品質會影響下一站，不只看最後付款的人。"
 ],
 [
  "1001-20",
  "需要時才把適量物料送到需要的位置，可減少庫存與等待，叫及時生產。它依賴供應穩定和準確排程，並非只把倉庫清空。"
 ],
 [
  "1001-46",
  "注意「推動普及」和「最初發展」不同。六標準差源自摩托羅拉，後來由傑克・威爾許在奇異公司大力推廣。題目採用的是推廣這層意思。"
 ],
 [
  "1012-41 10422-5",
  "郵政法第 4 條第 4 款的郵簡整張摺好就能寄，不另加封套。特製郵簡由中華郵政發行，封面已印郵票符誌。寫了通信內容也不用再套信封。"
 ],
 [
  "1072-11",
  "郵政法第 4 條第 4 款要分清「印」和「貼」。特製郵簡由中華郵政發行，封面已印郵票符誌，選項卻寫成另貼一張郵票。"
 ],
 [
  "1102-3",
  "郵政法第 4 條第 4 款說的是一般郵簡加印許可文字。印有郵票符誌的特製郵簡由中華郵政發行，不能把「許可文字」換成「郵票符誌」。"
 ],
 [
  "1042-2 1052-4 1072-1 10422-3",
  "郵政法第 4 條第 15 款重點在「專供中華郵政使用」。局屋、郵用機具與投遞車是營運專用。郵票、寄件收據或一般檔案袋，不能只因在郵局看得到就算公用物。舊題仍依當年選項判分。"
 ],
 [
  "10422-4",
  "郵政法第 4 條第 14 款看營業使用的動產、不動產和其他權利。商標是權利，員工是提供服務的人，不能把人列為公司資產。"
 ],
 [
  "1102-2",
  "郵政法第 4 條第 9 款說明郵件，第 14 款才是郵政資產。郵局收下包裹是受託遞送，物品不會因交寄就變成公司的營業資產。"
 ],
 [
  "1072-14",
  "第 4 條第 9 款把電子處理或其他方式交寄的文件或物品也列入。錯誤選項把「包括」改成「不包括」，縮小了郵件範圍。"
 ],
 [
  "1082-15",
  "第 4 條第 10 款的基礎郵資有兩個關鍵，先選「信函」，再取經核定實施的第一級距重量資費。郵簡和雜誌都不是這個基準。"
 ],
 [
  "1082-20",
  "函件是大類，信函只是其中一種。郵政法第 4 條第 2 款把明信片、郵簡、印刷物和盲人文件排除在信函之外，選項卻說包括。"
 ],
 [
  "1082-7 1102-6",
  "第 4 條第 1 款把信函、明信片、郵簡、印刷物、盲人文件、小包合稱函件。小包雖可裝物品，仍在清單內，包裹另列。"
 ],
 [
  "1022-9 1112-10",
  "郵政儲金匯兌法第 4 條第 3 款看「認券不認人」。無記名、持有人憑券、按面額付款，三個條件一起指向郵政禮券。"
 ],
 [
  "1022-45",
  "郵政儲金匯兌法第 22 條的三年時效，對象是郵政匯票受款人的兌領請求權。這個選項把「匯票」偷換成「禮券」。"
 ],
 [
  "1052-34 1072-22",
  "先找款項要付到哪裡。公眾交付一定金額，委託中華郵政付給國內受款人，是第 4 條的國內匯兌。由國外匯入再轉付國內則屬國際匯兌。"
 ],
 [
  "1082-23",
  "郵政儲金匯兌法第 4 條列國內匯兌、國際匯兌與郵政禮券三類。信匯未列為其中一類，別只看名稱有「匯」就選。"
 ],
 [
  "1102-9",
  "儲金分存簿、定期和劃撥三種。郵政禮券是持券兌領，列在第 4 條的匯兌業務，沒有開立儲金帳戶存提的性質。"
 ],
 [
  "1042-18",
  "先看誰在經營。簡易人壽保險法第 2 條規定，中華郵政經營時由交通部主管，業務另受金管會監督。題目問「主管」，若換成其他保險業者經營，主管機關才是金管會。"
 ],
 [
  "1072-36 1102-20 1002-20 10022-20",
  "簡易人壽保險法第 4 條分兩層。主約有生存、死亡、生死合險。健康與傷害保險只能用附約方式經營。年金與投資型保險都不在這份清單中。"
 ],
 [
  "1082-13",
  "郵政法第 21 條的「得設置」不代表「免同意」。在公眾出入處所設置收件器具，仍須取得所有權人、管理人或管理委員會的同意。錯在「無須」兩字。"
 ],
 [
  "1002-6 1022-6 1082-18",
  "郵政法第 22 條要照順序看。送不到先退寄件人，連退也退不了才公告招領。經過相當時間仍沒人領，才可以處分。題目停在哪一步，就選緊接的下一步。"
 ],
 [
  "1072-17",
  "第 22 條以按址投遞為原則，另有例外。平常郵件可投入受信設備，不能因地址在樓上，就說平常和掛號郵件一律要下樓領。"
 ],
 [
  "1112-26",
  "從小到大是 KB、MB、GB、TB、PB、EB、ZB。ZB 比 MB 大很多，因此不可能拿一千多個 ZB 換成 1 MB。原卷沿用 1,024 進位，嚴格的二進位單位另寫為 KiB、MiB 等。"
 ],
 [
  "1122-56",
  "關鍵是選項把能力說成「無法」。連續影像可以追蹤停留多久，也可估計年齡等特徵。估計可能有誤差，跟完全無法分析是兩回事。"
 ],
 [
  "1002-1 1012-2 1022-41 1042-4 1052-9 1082-17 10422-41",
  "小朋友自己到郵局寄信，不能只看年齡就說無效。郵政法第 12 條把無行為能力人或限制行為能力人對中華郵政辦理郵政事務的行為，視同有行為能力人所為。這個例外限於郵政事務。"
 ],
 [
  "1012-3 1022-2 1052-10 1072-16 1082-9 10022-4",
  "先分國內和國際。依第 13 條，有公約或協定先看其規定。若和郵政法牴觸，國內郵件優先用郵政法，國際郵件事務則保留公約或協定的適用。"
 ],
 [
  "1002-2 1012-4 1072-15 1102-4",
  "先查第 6 條限定遞送的範圍。國內明信片、第一級距的國內信函屬此類。依第 14 條，中華郵政擬訂資費後須報主管機關交通部核定，不能單方面決定。"
 ],
 [
  "1022-3 1052-11 1072-3 1082-14 10422-6",
  "包裹不在第 6 條第 1 項限定遞送的文件內。依第 14 條，這一類資費由中華郵政自行訂定，因此「各類都要交通部核定」說得太廣。"
 ],
 [
  "1102-7",
  "本題按當年答案計分。複習第 6、14 條時不要只看重量，還要查寄件人和資費。一般人交寄的國內信函即使超過 500 公克，資費不逾基礎郵資 13 倍時仍可能屬限定遞送文件。"
 ],
 [
  "1002-3 1012-44 1022-42 1052-13 1052-14 1082-4 1082-5 10022-5",
  "發行和核定是不同動作。郵票、含郵票符誌的明信片或特製郵簡，由中華郵政擬訂式樣、圖案和價格，經交通部轉報行政院核定後發行。第 16 條的核定清單不含印製廠商。"
 ],
 [
  "1042-3",
  "郵簡屬函件，可以用來通信。特製郵簡的特別之處是由中華郵政發行，封面已印郵票符誌，並沒有因此失去通信功能。"
 ],
 [
  "1102-42",
  "郵政認知證用來證明持證人的身分。證明郵費已交的是郵票或其他已付郵資符誌。把「證明是誰」和「證明已付錢」分開。"
 ],
 [
  "1002-4 1022-4 1042-43 1052-15 1072-2 1082-11",
  "發行和廢止的最後核定者不同。第 16 條發行要轉報行政院，第 17 條廢止只需中華郵政報主管機關交通部核定。"
 ],
 [
  "1012-5 1022-5 1082-1 1102-41 10422-44",
  "把廢止日畫在中間。往前一個月要公告並停售，從廢止日往後六個月內可換新票。若從公告日就開始算換票期限，會提早一個月。"
 ],
 [
  "1042-7 1052-19 1082-3 10422-8",
  "第 34 條問的是提出補償要求，從交寄日算六個月。期限內曾向中華郵政查詢該郵件，也視為已提出請求。別套用補償核定後的領款期限。"
 ],
 [
  "1012-8 1022-7 1072-8 1082-6",
  "這裡已經收到補償通知，是要領補償金。第 35 條從受領人收到通知當天算五年。若只是在申請補償，才回到交寄日起六個月。"
 ],
 [
  "1002-44 1042-44 10022-10 10022-44",
  "第 36 條看動詞。為了使用而偽造或變造，刑期是六月到五年。行使假符誌，或為行使而收集、交付，是三年以下。兩者都可能併科三萬元以下罰金。"
 ],
 [
  "1072-10",
  "這題要辨認最後一個字。為了重複使用而在郵票塗膠，第 36 條第 3 項列的是一年以下有期徒刑、拘役或九千元以下「罰金」。選項寫「罰鍰」，即使金額相同仍不對。"
 ],
 [
  "1002-41",
  "出租自有局產屬第 5 條列舉的郵政資產營運。要另報交通部核定的是該條第 7 款的受託、投資或相關業務，不能把兩者混在一起。"
 ],
 [
  "1042-1",
  "中華郵政是國營股份有限公司。由政府出資、受主管機關監督，都不會使公司本身變成行政機關。"
 ],
 [
  "1052-5 1072-19 1082-2 10422-1",
  "第 5 條直接列出遞送、儲金、匯兌、簡易壽險、集郵與相關商品、郵政資產營運。簡易壽險不包含車險等產險，儲金也不等於一般授信。其他受託或相關業務另有核定條件。"
 ],
 [
  "1012-43 1052-7 1072-6 1082-19 10422-42",
  "第 9 條看用途。遞送郵件的業務及供它使用的公用物、單據才適用這項免稅。集郵或把屋頂、外牆租出去，雖然是郵局的業務，卻沒有用來遞送郵件。"
 ],
 [
  "10022-3",
  "第 9 條特別把郵件排除在共同海損的分擔之外。題目問航運海難時郵件要不要一起負擔損失，因此選不分擔。"
 ],
 [
  "1002-10 1022-12 1072-21 1102-11",
  "第 1 條先從國家看，鼓勵國民儲蓄、促進資本形成。再從使用者看，讓民眾存款與匯款便利、安全。題目問立法目的時找這兩組理由。"
 ],
 [
  "1002-12 1012-12 1042-11 1102-14",
  "對顧客的儲金和匯款資料，公司與服務人員都有保密義務。例外要看其他法律或金管會是否另有規定，單靠內部主管指示不夠。"
 ],
 [
  "1052-23 1072-31 1082-27 10022-12 10422-13",
  "第三人請求停止交易或給付匯款，要看有沒有法院裁判、檢察機關書面通知或其他法律依據。電話請託與書面通知的效力不能混用。"
 ],
 [
  "1042-13 10422-15",
  "先用第 11 條判斷有無違反保密義務，再查第 26 條第 3 款。違規洩漏顧客儲匯資料，這裡處罰的對象是中華郵政公司，罰鍰為新臺幣 30 萬至 150 萬元。"
 ],
 [
  "1002-48 1042-15 1052-35 1082-21 1082-34 10022-11",
  "第 18 條列出轉存、債券及短期票券、受益憑證、上市櫃股票與同業拆款等。「短期」不能改成長期，轉存金融機構辦理計畫也不同於自行承作房貸。其他用途須由交通部、金管會和央行核准。"
 ],
 [
  "1042-47 1072-34 1102-10 10422-48",
  "先看投資標的。債券、短期票券的限制由交通部會同金管會及央行訂定。受益憑證和上市櫃股票則由交通部會同金管會訂定。第二組少了央行。"
 ],
 [
  "1002-15 1012-46 1072-27 1082-24",
  "本題考第 19 條的存簿儲金戶數，條文同時列出個人和團體，未將團體排除。不能把存簿的規定直接套到定期和劃撥。現行實體戶、數位戶的歸戶方式另見開戶說明。"
 ],
 [
  "1022-16 1042-9 1052-25 1072-23 1102-44",
  "存簿儲金超過計息上限時，一般個人只有超出的那部分不計息。政府機關、自治團體、公益法人例外。交通部屬政府機關，所以也在例外內。"
 ],
 [
  "1022-47 1042-14 1052-30",
  "最高計息存款限額先由中華郵政擬訂，再報交通部會同中央銀行、金管會訂定。問「擬訂」找公司，問「會同」要找齊央行和金管會。"
 ],
 [
  "1002-45 1012-16 1052-24 10022-46 10422-10",
  "郵政禮券由中華郵政發行，列為匯兌的一種。它不記名，持券就能按面額兌領，重點是券本身。交通部負責核定記載事項，並非發券單位。"
 ],
 [
  "1022-14 1042-16 10422-46",
  "郵政匯票和禮券上應記載哪些事項，由中華郵政擬訂，交通部核定。公司先擬、交通部再核，把順序或機關互換就錯。"
 ],
 [
  "1102-45 1052-28",
  "國內及國際匯兌都分票匯和電匯。電匯是憑證要求的例外，所以「一律以郵政匯票為憑」忽略了電匯，也漏掉郵政禮券。"
 ],
 [
  "1002-16 1012-9 1042-45 1072-28 1082-25 10422-12",
  "以郵政匯票發票日為起點，受款人三年未行使兌領請求權，該權利因時效消滅。逾期未兌，郵局應通知原匯款人領回，不能要求退回匯費。"
 ],
 [
  "1012-45 1042-46 1072-29 1082-32",
  "國際匯兌先查萬國郵政聯盟的郵政匯兌協定與施行細則，或我國與國外的雙邊郵政匯兌協定。沒有規定時回到郵政儲金匯兌法，別換成郵政法或票據法。"
 ],
 [
  "1002-46 1022-11 1052-33",
  "第 29 條原則上由金管會裁罰，未經央行許可辦外匯業務才由央行處罰。兩者都要通知交通部。利率揭示不屬外匯例外，舊題的機關名稱請對照條文。"
 ],
 [
  "1022-15 1022-46 1082-35 1102-46 10022-47",
  "看到檢查、被要求交帳冊或據實報告，先查第 27 條。規避檢查、藏毀帳冊、無正當理由拒答或提報不實等，罰鍰是 50 萬到 250 萬元。30 萬到 150 萬元是第 26 條另一組違規。"
 ],
 [
  "1042-10",
  "未建內控、儲金未按授權辦法運用，屬第 26 條，罰 30 萬至 150 萬元。規避檢查在第 27 條，罰 50 萬至 250 萬元，所以只選 B 與 C。"
 ],
 [
  "1052-31",
  "題目同時限定機關和金額。A、B 都由金管會處 30 萬至 150 萬元。C 金額相同，但改由央行處罰。D 隱匿帳冊適用第 27 條，金額不同。"
 ],
 [
  "1002-9 1012-14 1022-13 1072-25 1082-22 10022-18 10422-14",
  "存簿儲金可隨時存提，定期儲金有期間限制。劃撥儲金可轉帳、讓別人存入、申請劃撥支票。即使能辦匯款，帳戶本身仍屬儲金。"
 ],
 [
  "1002-11 1082-29 10422-9",
  "第 9 條分兩問。利率怎麼表示？用年率，方便比較。在哪裡公開？在營業場所揭示，讓到場辦理的人能看見。"
 ],
 [
  "10422-45",
  "第 9 條要求營業場所揭示儲金利率。題目問違反後的金額，接著查第 26 條第 1 款，罰鍰為新臺幣 30 萬至 150 萬元。"
 ],
 [
  "1012-21 1042-23 1052-43 1052-47 1082-38 1102-18 10022-23",
  "第 13 條有兩個時鐘，都從當期繳費日開始。一個月未繳，保險人應在十日內催告。寬限期共三個月，不能再從催告日加三個月。"
 ],
 [
  "1012-49 1022-20 10022-24 10422-21",
  "寬限期滿仍沒繳，契約才停止效力。停效之後發生的保險事故，保險人不負責任。停效和永久終止不同，仍可能依第 14 條申請復效。"
 ],
 [
  "1002-50 1042-52 1052-48 1082-42 10422-52",
  "先看誰能申請，要保人在停效後兩年內可申請。再看哪天恢復，保險人同意後，效力回到繳清應繳保費與利息之日，並非送件日。"
 ],
 [
  "1012-50 1042-20 1042-51 1082-43 10022-50",
  "第 16 條有兩道期限。保險人知道解除原因後經過一個月不行使，解除權消滅。另一道看訂約或復效到事故當天，已滿兩年就不得解除。恰好滿兩年也算。"
 ],
 [
  "1012-22 1012-52 1022-21 1042-24 1072-43 10022-25 10422-20",
  "要保人可以隨時向保險人聲明終止。終止只影響之後，先前有效的期間不會被抹去，這就是「不溯及既往」。"
 ],
 [
  "1002-21 1072-37",
  "中華郵政經營時，交通部主管，金管會監督業務。換成其他保險業者，則由金管會主管。先看經營者，再看題目用「主管」還是「監督」。"
 ],
 [
  "1022-17 1082-46 10422-18",
  "第 5 條把最高額、最低額及同一被保險人的保額總數放在同一組，由交通部會同金管會訂定。題目就算只問其中一項，機關也相同。"
 ],
 [
  "1022-22",
  "其他保險業者也適用第 4 條。健康保險可以附加在主約上，不能把它獨立當成簡易人壽保險主約。"
 ],
 [
  "10422-17",
  "第 2 條把其他保險業者也納入第 6 條的適用範圍，所以同樣免對被保險人施行健康檢查。免體檢和免告知是兩回事。"
 ],
 [
  "1022-23 1042-21 1072-40 1072-42 1082-48 10022-52",
  "保費要先付足一年，再由要保人拿保單作擔保，向保險人申請借款。能借的上限是保單價值準備金，不能拿保險金額當額度。"
 ],
 [
  "1002-19 1022-24 1052-40 1052-45 10022-26 10422-51",
  "先看資金分母，包含業主權益和各種準備金。重大公共建設計畫融資要交通部核可，總額上限是資金總額的 30%。例如資金 100 億元，上限就是 30 億元。"
 ],
 [
  "1072-45 1082-40 1102-48",
  "第 27 條採逐項引用，先看保險法第 146 條第 1 項哪些款次被列入。國外投資在列，不能把其他保險業可做的專案或保險相關事業投資全部照搬。"
 ],
 [
  "1002-26 1012-17 1022-18 1052-37 1082-36 10022-21 10422-49",
  "假設超過限額 10 萬元，只有超出的 10 萬元部分無效。對應那一部分已繳的保費要退還，不另加利息。限額內的契約不因此全部失效。"
 ],
 [
  "1052-36",
  "保額總數是把同一位「被保險人」受保障的金額加總。即使不同人替他投保，看的仍是保障落在誰身上。總數由交通部會同金管會訂定。"
 ],
 [
  "1012-18 1042-49 1052-38 1072-38 10422-50",
  "第 7 條的國籍限制放在被保險人，也就是生命受到保障的人。不要把同一限制延伸到負責訂約的要保人或領取給付的受益人。"
 ],
 [
  "1002-18 1012-19 1042-19 1072-48 1082-39 10422-19",
  "這是容易受修法影響的舊題。複習本站收錄的第 7 條時，先分出健康保險和喪葬費用給付。其餘死亡給付原則上到滿 15 歲才生效。舊卷的退費或計息說法請勿直接套到新版。"
 ],
 [
  "1012-24 1042-50 10022-22 10022-49",
  "本人或第三人都能訂約。換成第三人替別人投保，須取得被保險人書面同意並約定保險金額。口頭答應不能代替書面同意。"
 ],
 [
  "1002-22 1082-37 10422-22",
  "被保險人可以隨時撤銷原先的同意，須以書面通知保險人和要保人兩方。法律效果視為要保人終止契約，並非回到一開始就無效。"
 ],
 [
  "1052-39",
  "第三人投保，須由被保險人書面同意，並約定保險金額。要保人是來訂約的人，真正要同意讓自己的生命受到保障的是被保險人。"
 ],
 [
  "1012-10",
  "這題依 101 年題庫答案選營利法人。請分開「能不能開戶」和「能開幾戶」。第 19 條主要規範戶數與計息，不能只憑這條推論今天的開戶資格。請勿把當年答案當成現行通則。"
 ]
]) for(const id of ids.split(' ')) explanations19[id]=reason
notes16['1051-13']=[
 '總經理決定方向和預算，例如核准各分局試辦新流程。題目更重視接下來誰協調執行。',
 '中階主管一邊接高層的目標，一邊聽現場的困難，能協調不同單位修正做法。',
 '低階主管最熟悉當班情況，可示範流程、安排今天的人手。通常負責自己這一組。',
 '一般員工親自試用，能發現不方便的步驟並回報。通常沒有調度多個單位的權限。'
]
for(const q of Q) if(q[6]===6) q[7]=({'1042-18':'2:2','1082-13':'0:21','1022-45':'1:22'})[q[5]]||q[7]
function gap19(q){
 const word=q[2][+q[3]-1],sentence=q[4].split('原文重點｜')[1]
 const meanings={
 '主管機關':'這是負責監理該業務的機關。先看題目引用哪一部法，再認機關名稱。',
 '中華郵政公司':'這是經營郵政業務的公司。注意區分經營者和監督它的機關。',
 '金融監督管理委員會':'也就是金管會。題目要填的是機關全名，留意它在這句話中負責哪個動作。',
 '電子支付機構':'這是通稱，包含專營與兼營。原句若未限縮範圍，不能自己多加「專營」。',
 '專營電子支付機構':'注意「專營」二字。拿掉這兩字，會把兼營者也一起算進來。',
 '實質受益人':'要往背後找，確認最後擁有或控制客戶、或享有交易利益的自然人。',
 '客戶':'先找與機構往來的對象，再分辨代辦人或背後實際控制的人。',
 '被保險人':'看誰的生命或身體受到保障。與保險人訂約的是要保人，兩個身分可以是同一個人。',
 '要保人':'抓住訂立保險契約、負擔保費義務的角色，和受到保障的人分開看。',
 '收件人':'把郵件畫成一條路線，交寄端是寄件人，指定要送達的對象是收件人。',
 '寄件人':'從交寄這一端找人，再對照條文把哪個動作交給他。',
 '郵政禮券':'關鍵是憑券、按面額兌付。注意和記名的郵政匯票區別。',
 '申報':'要把資料按規定報給指定對象。只保存在機構內是留存，兩個動作不同。',
 '有期徒刑':'這是有期限的自由刑。若同句還有金額，要把刑期和罰金分開讀。',
 '保險金額':'這是契約約定的保障額度。要保人繳交的費用才是保險費。',
 '交易紀錄':'記的是交易怎麼發生，例如時間、金額和往來對象。身分文件回答的則是誰。',
 '參與者':'放回創新實驗情境，分清誰申請辦理，以及誰參與實驗中的交易或服務。',
 '特約機構':'想成與支付機構簽約收款的店家。付錢的使用者和受理付款的店家角色不同。'
 }
 const [left,right]=sentence.split('〔'+word+'〕')
 const phrase=left.split(/[。，；：]/).pop().slice(-13)+word+right.split(/[。，；：]/)[0].slice(0,16)
 return sentence+'\n'+(meanings[word]||'把「'+phrase+'」連在一起記，再遮住答案，試著從前後文說出缺的詞。')
}

const lawLessons20=Object.create(null)
for(const [id,refs,legacy,why] of [["1052-1", ["0:1"], false, "郵政法的重點是讓大家都能公平、合理地使用郵政服務。產業創新沒有列入，「國民基本經濟保障」則是簡易人壽保險法的用語。"], ["1102-1", ["0:1"], false, "郵政法的重點是讓大家都能公平、合理地使用郵政服務。產業創新沒有列入，「國民基本經濟保障」則是簡易人壽保險法的用語。"], ["1052-2", ["0:2"], false, "主管機關是交通部。中華郵政是實際經營業務的公司，題目若改問「誰提供服務」，角色就不同。"], ["1052-3", ["0:3"], false, "交通部設立的是國營股份有限公司。國營說的是出資性質，股份有限公司才是組織型態，不能因為是政府設立就當成行政機關。"], ["1102-5", ["0:5-1", "0:4"], false, "普及服務的函件上限是單件 2 公斤。1 公斤是「小包」的重量界線，不能拿一種函件的限制套到整類。"], ["1052-6", ["0:6"], false, "運送業者可以隨貨附送與貨物相關的通知。明信片則列在限定遞送的文件裡，不能把附送通知的例外擴大到一般通信。"], ["10422-2", ["0:6"], false, "運送業者可以隨貨附送與貨物相關的通知。明信片則列在限定遞送的文件裡，不能把附送通知的例外擴大到一般通信。"], ["1082-12", ["0:6"], false, "先看寄件人。高雄市政府是政府機關，寄往臺南是國內信函。這一類已單獨列入限制，重量 520 公克不會讓它自動解除限制。"], ["10022-1", ["0:6"], true, "原卷抓的是「受中華郵政委託」。複習時先確認文件落在第 6 條的限定範圍，另留意跨境例外。不能把所有具有通信性質的文件都當成專營。"], ["1012-1", ["0:7"], false, "題目用 POST 表示商號名稱。規定同時涵蓋中文及外文，經營民宿等其他行業也不能跳過中華郵政的同意。"], ["10422-43", ["0:7"], false, "題目用 POST 表示商號名稱。規定同時涵蓋中文及外文，經營民宿等其他行業也不能跳過中華郵政的同意。"], ["1042-41", ["0:7"], false, "看名稱用來做什麼。廣告寫「某郵局旁」是標示位置，沒有把郵局當成自己的商號、服務或產品名稱。"], ["1072-20", ["0:7", "0:41"], false, "「行動郵局」印在瓶身是用來標示商品，先要取得中華郵政同意。第 7 條定行為限制，第 41 條才列 2 萬至 10 萬元罰鍰及限期改善。"], ["1012-42", ["0:8"], false, "郵件、郵政資產、郵政款項及郵政公用物都受保護。要檢查、徵收或扣押，必須有法律依據，單靠內部決定不夠。"], ["1072-5", ["0:8"], false, "郵件、郵政資產、郵政款項及郵政公用物都受保護。要檢查、徵收或扣押，必須有法律依據，單靠內部決定不夠。"], ["10022-2", ["0:8"], false, "郵件、郵政資產、郵政款項及郵政公用物都受保護。要檢查、徵收或扣押，必須有法律依據，單靠內部決定不夠。"], ["1052-8", ["0:10"], false, "先有具體事實足認涉及禁寄物、優惠資費不適用或違反郵政法規，再取得寄件人「或」收件人同意。任一方同意即可，不能要求兩人都同意，也不能只憑懷疑就拆。"], ["10022-41", ["0:10"], false, "先有具體事實足認涉及禁寄物、優惠資費不適用或違反郵政法規，再取得寄件人「或」收件人同意。任一方同意即可，不能要求兩人都同意，也不能只憑懷疑就拆。"], ["1042-42", ["0:10"], false, "先有具體事實足認涉及禁寄物、優惠資費不適用或違反郵政法規，再取得寄件人「或」收件人同意。任一方同意即可，不能要求兩人都同意，也不能只憑懷疑就拆。"], ["1022-1", ["0:11"], false, "看秘密是怎麼知道的。因職務得知就有保密義務，離職後也一樣。「離職者不在此限」把規定說反了。"], ["1082-10", ["0:11"], false, "看秘密是怎麼知道的。因職務得知就有保密義務，離職後也一樣。「離職者不在此限」把規定說反了。"], ["10422-7", ["0:11"], false, "看秘密是怎麼知道的。因職務得知就有保密義務，離職後也一樣。「離職者不在此限」把規定說反了。"], ["1052-12", ["0:15", "0:42"], false, "仿製的票證還能拿來證明已付郵資，才碰到第 15 條的禁止規定。第 42 條罰鍰為 2 萬至 10 萬元，10 萬元是上限。"], ["1012-6", ["0:18"], false, "污損的郵票已失去交付郵資證明的效用。這和郵票正式廢止後可在期限內換票是兩件事。"], ["1082-16", ["0:18"], false, "污損的郵票已失去交付郵資證明的效用。這和郵票正式廢止後可在期限內換票是兩件事。"], ["1002-5", ["0:19"], false, "原則上不能任意拒送普及服務的郵件，但禁寄物、規格不符公告是例外。題目已說規格不符，因此郵局可以拒絕。"], ["1052-16", ["0:19"], false, "原則上不能任意拒送普及服務的郵件，但禁寄物、規格不符公告是例外。題目已說規格不符，因此郵局可以拒絕。"], ["1022-43", ["0:21"], false, "人行道屬道路管理範圍。在那裡放郵筒，要先取得有權管理者同意。提供公共服務不等於能自行占用場地。"], ["1002-42", ["0:23"], false, "同一郵件列有兩位以上收件人，可以交給其中任何一位。不必等人到齊，也不用每人各送一份。"], ["1052-17", ["0:25"], false, "投遞時要確認眼前的人是不是指定收件人，因此可請收件人出示必要證明。這一步發生在領件端。"], ["1012-7", ["0:26"], false, "輔助載運有法定義務，但費用仍由中華郵政和運送業者雙方商訂。負有義務不等於必須免費載運。"], ["1072-4", ["0:26"], false, "輔助載運有法定義務，但費用仍由中華郵政和運送業者雙方商訂。負有義務不等於必須免費載運。"], ["1082-8", ["0:26"], false, "輔助載運有法定義務，但費用仍由中華郵政和運送業者雙方商訂。負有義務不等於必須免費載運。"], ["1072-9", ["0:27", "0:4"], false, "投遞用機車也是郵政公用物。郵政服務人員正在遞送郵件或郵政公用物時才有這項優先權，不能只看是否任職郵局。"], ["1042-5", ["0:28", "0:2"], false, "第 28 條授權主管機關派員檢查，第 2 條把主管機關定為交通部。警察可以會同前往，並未取代主管機關。"], ["1002-43", ["0:29"], false, "先分郵件種類。普通掛號信函看全部遺失或被竊。包裹的範圍較廣，全部或部分遺失、被竊、毀損均列入，再查有無免責情形。"], ["1042-6", ["0:29"], false, "先分郵件種類。普通掛號信函看全部遺失或被竊。包裹的範圍較廣，全部或部分遺失、被竊、毀損均列入，再查有無免責情形。"], ["1072-12", ["0:31", "0:29"], false, "地震屬天災，但保價郵件有特別規定。在不可抗力這一款，保價郵件限戰事造成的損失才排除補償。題目給的是天災，仍可以請求。"], ["10022-42", ["0:31", "0:29"], false, "地震屬天災，但保價郵件有特別規定。在不可抗力這一款，保價郵件限戰事造成的損失才排除補償。題目給的是天災，仍可以請求。"], ["1072-18", ["0:33"], false, "三個月沒有錯，錯在把「得」換成「應」。原件找回後，受領人可以在收到通知起三個月內退回全部或部分補償金換回原件，並非一定要換。"], ["10022-6", ["0:31"], false, "如果損失來自郵件本身的性質或瑕疵，就落入不補償的情形。先找造成損失的原因，再判斷能不能求償。"], ["10022-43", ["0:31"], false, "損失發生在外國境內，還要看當地法規。如果當地依法不負補償責任，這項損失也不能向中華郵政求償。"], ["1052-18", ["0:32"], false, "判斷毀損要看交付時封面有無破裂、重量有無減少及減少原因。準時與否是遞送時間問題，不能證明內容物完好。"], ["10022-7", ["0:32"], false, "物品仍在，只因時間經過或市價變動而變得不值錢，不能據此認定郵件損失。若問遞送延誤，則要另查郵件種類與過失。"], ["1002-8", ["0:38"], false, "無故開拆、隱匿或窺視他人郵件內容，法定處罰為拘役或 9 萬元以下罰金。題目問金額時，記得是刑事「罰金」。"], ["1042-8", ["0:38"], false, "無故開拆、隱匿或窺視他人郵件內容，法定處罰為拘役或 9 萬元以下罰金。題目問金額時，記得是刑事「罰金」。"], ["1072-13", ["0:39"], false, "誤收本身還不夠，明知誤收卻故意不還才符合。罰鍰範圍 2,000 至 10,000 元，3,000 元在區間內，並非一律罰這個數字。"], ["1002-7", ["0:40", "0:6"], true, "當年選項採 10 萬至 50 萬元。本站收錄的第 40 條第 1 項對違反第 6 條者改列 20 萬至 100 萬元。先辨認行為，再看考題指定哪個版本。"], ["1052-20", ["0:40", "0:6"], true, "當年選項採 10 萬至 50 萬元。本站收錄的第 40 條第 1 項對違反第 6 條者改列 20 萬至 100 萬元。先辨認行為，再看考題指定哪個版本。"], ["10022-8", ["0:45", "0:26"], false, "負有輔助載運義務，卻無正當理由拒絕，或故意延誤載運，罰鍰是 2 萬至 10 萬元。這與擅自經營限定遞送業務的處罰不同。"], ["1022-44", ["0:46"], true, "題目已經過了限期繳納這一步，原卷接著選移送強制執行。本站收錄的郵政法第 46 條已刪除，勿再把這個流程背成該條現行原文。"], ["1072-7", ["0:46"], true, "題目已經過了限期繳納這一步，原卷接著選移送強制執行。本站收錄的郵政法第 46 條已刪除，勿再把這個流程背成該條現行原文。"], ["1022-8", ["0:46"], true, "題目問誰能幫忙執行罰鍰。舊第 46 條允許主管機關交給中華郵政公司人員協助，所以選 D。負責協助不代表有權決定罰多少。收錄版已刪除此條。"], ["10022-9", ["0:48", "0:2"], false, "分清起草和最後拍板。交通部是主管機關，先擬訂郵件處理規則，最後報行政院核定。題目問核定，所以選後者。"], ["1022-10", ["1:2"], false, "同一條有三個機關。交通部主管，金管會監督業務，涉及外匯才要向中央銀行取得許可。圈出題目的動詞就能分辨。"], ["1102-8", ["1:2"], false, "同一條有三個機關。交通部主管，金管會監督業務，涉及外匯才要向中央銀行取得許可。圈出題目的動詞就能分辨。"], ["10022-13", ["1:2"], false, "同一條有三個機關。交通部主管，金管會監督業務，涉及外匯才要向中央銀行取得許可。圈出題目的動詞就能分辨。"], ["1012-13", ["1:5"], false, "本題只看對中華郵政辦理儲金或匯兌的行為。第 5 條把無行為能力人或限制行為能力人的這類行為視同有行為能力人所為。不能從年齡或病名直接推論所有交易效力。"], ["1052-22", ["1:5"], false, "本題只看對中華郵政辦理儲金或匯兌的行為。第 5 條把無行為能力人或限制行為能力人的這類行為視同有行為能力人所為。不能從年齡或病名直接推論所有交易效力。"], ["1072-30", ["1:5"], false, "本題只看對中華郵政辦理儲金或匯兌的行為。第 5 條把無行為能力人或限制行為能力人的這類行為視同有行為能力人所為。不能從年齡或病名直接推論所有交易效力。"], ["1072-24", ["1:7"], false, "題目問帳務怎麼記。儲金匯兌業務的帳要獨立處理，不能因為同一個郵局也辦郵務就混在一起。"], ["10022-48", ["1:7"], false, "題目問帳務怎麼記。儲金匯兌業務的帳要獨立處理，不能因為同一個郵局也辦郵務就混在一起。"], ["1072-33", ["1:8", "1:20"], false, "成立日起只有五年免稅。公司民國 92 年成立，92 到 96 年共五年，97 年起不再享有這項優惠。存簿儲金利息另有第 20 條，不要混用。"], ["1082-26", ["1:8", "1:20"], false, "成立日起只有五年免稅。公司民國 92 年成立，92 到 96 年共五年，97 年起不再享有這項優惠。存簿儲金利息另有第 20 條，不要混用。"], ["10022-14", ["1:8", "1:20"], false, "成立日起只有五年免稅。公司民國 92 年成立，92 到 96 年共五年，97 年起不再享有這項優惠。存簿儲金利息另有第 20 條，不要混用。"], ["1082-30", ["1:10"], false, "公司負責建立內控與稽核制度，辦法由交通部會同金管會訂定。題目問誰訂辦法，就找這兩個機關。"], ["1002-13", ["1:12"], false, "違反的是外匯法令，中央銀行得在一定期間停止全部或部分外匯業務，再通知交通部。處分者和收到通知者不能對調。"], ["10422-47", ["1:12"], false, "違反的是外匯法令，中央銀行得在一定期間停止全部或部分外匯業務，再通知交通部。處分者和收到通知者不能對調。"], ["1012-47", ["1:12"], false, "金管會列舉的停止業務措施是「部分郵政儲金匯兌業務」。改成全部，或換成遞送郵件的郵務業務，都改變了適用範圍。"], ["1082-31", ["1:12"], false, "金管會列舉的停止業務措施是「部分郵政儲金匯兌業務」。改成全部，或換成遞送郵件的郵務業務，都改變了適用範圍。"], ["1012-15", ["1:13"], false, "檢查的範圍同時包含業務與財務，也可以要求限期提報財務報告、財產目錄等資料。現場查核和要求交資料都算。"], ["1082-28", ["1:27", "1:13"], false, "金管會查核時，規避、妨礙、拒絕檢查或逾期不提報財務報告都列在第 27 條。公司面臨 50 萬至 250 萬元罰鍰，別和洩密的 30 萬至 150 萬元混淆。"], ["1002-47", ["1:27", "1:13"], false, "金管會查核時，規避、妨礙、拒絕檢查或逾期不提報財務報告都列在第 27 條。公司面臨 50 萬至 250 萬元罰鍰，別和洩密的 30 萬至 150 萬元混淆。"], ["1052-26", ["1:15"], false, "先確認當時還未辦妥掛失止付，再看郵局是否照程序且已盡善良管理人注意義務。三個條件都具備，即使款項被冒領，郵局也可依本條免責。"], ["10022-15", ["1:15"], false, "先確認當時還未辦妥掛失止付，再看郵局是否照程序且已盡善良管理人注意義務。三個條件都具備，即使款項被冒領，郵局也可依本條免責。"], ["10422-16", ["1:15"], false, "先確認當時還未辦妥掛失止付，再看郵局是否照程序且已盡善良管理人注意義務。三個條件都具備，即使款項被冒領，郵局也可依本條免責。"], ["1042-48", ["1:15"], false, "先確認當時還未辦妥掛失止付，再看郵局是否照程序且已盡善良管理人注意義務。三個條件都具備，即使款項被冒領，郵局也可依本條免責。"], ["1072-26", ["1:15"], false, "分界點是「辦妥掛失止付」。第 15 條這項免責只涵蓋辦妥前符合條件的給付，題目已辦妥，就不能再援用這項例外。"], ["1012-48", ["1:16"], false, "看到劃撥「支票」，對應的是票據法中關於支票的規定。雖然到金融機構辦理，也不能把法名換成銀行法。"], ["1052-21", ["1:16"], false, "看到劃撥「支票」，對應的是票據法中關於支票的規定。雖然到金融機構辦理，也不能把法名換成銀行法。"], ["1082-33", ["1:16"], false, "看到劃撥「支票」，對應的是票據法中關於支票的規定。雖然到金融機構辦理，也不能把法名換成銀行法。"], ["1002-14", ["1:17"], true, "原卷的五年從最後往來日計算，問的是停止給息，並沒有說本金消失。本站收錄的第 17 條已刪除，別把這道舊題當作現在的存款規則。"], ["10422-11", ["1:20"], false, "題目限定存簿儲金產生的利息，這筆利息免一切稅捐。不要把這個範圍擴大到所有儲金種類或郵局全部營業收入。"], ["1052-29", ["1:23", "1:22"], false, "受款人超過兌領期限未領款，改由郵局通知原匯款人領回。可以領回的是原匯款，已收的匯費不退。"], ["1072-32", ["1:23", "1:22"], false, "受款人超過兌領期限未領款，改由郵局通知原匯款人領回。可以領回的是原匯款，已收的匯費不退。"], ["1012-11", ["1:24"], false, "匯票遺失或毀損，匯款人「或」受款人可申請，不必兩人一起來。領回後原票作廢，已兌領或已領回就不能再辦一次。"], ["1042-12", ["1:24"], false, "匯票遺失或毀損，匯款人「或」受款人可申請，不必兩人一起來。領回後原票作廢，已兌領或已領回就不能再辦一次。"], ["1052-27", ["1:24"], false, "匯票遺失或毀損，匯款人「或」受款人可申請，不必兩人一起來。領回後原票作廢，已兌領或已領回就不能再辦一次。"], ["1052-32", ["1:28", "1:26"], false, "分兩步看。主管機關先依法處罰公司，公司受罰後可以向應負責的人求償。員工違規不代表主管機關直接把公司的罰鍰轉給員工。"], ["1002-17", ["1:28", "1:26"], false, "分兩步看。主管機關先依法處罰公司，公司受罰後可以向應負責的人求償。員工違規不代表主管機關直接把公司的罰鍰轉給員工。"], ["1072-35", ["1:26", "1:11", "1:29"], false, "未經法定例外洩漏儲匯資料，違反第 11 條保密義務。依第 26 條由金管會處中華郵政公司 30 萬至 150 萬元罰鍰，與妨礙檢查的金額不同。"], ["10022-17", ["1:26", "1:11", "1:29"], false, "未經法定例外洩漏儲匯資料，違反第 11 條保密義務。依第 26 條由金管會處中華郵政公司 30 萬至 150 萬元罰鍰，與妨礙檢查的金額不同。"], ["1102-12", ["1:29"], false, "已限期繳納卻仍逾期，就依法移送強制執行。選項多加了「加倍處罰」，第 29 條沒有這個步驟。"], ["1022-48", ["1:30", "1:10"], false, "第 30 條處理新增業務許可、財報揭露、負責人資格和郵局增設遷移裁撤。內部控制與稽核另由第 10 條規範，所以不放在這一組。"], ["10022-45", ["1:30", "1:10"], false, "第 30 條處理新增業務許可、財報揭露、負責人資格和郵局增設遷移裁撤。內部控制與稽核另由第 10 條規範，所以不放在這一組。"], ["10022-16", ["1:30"], false, "子法要找依母法授權訂定的辦法或規則。「中華郵政股份有限公司設置條例」本身是法律，處理公司的設置，不能當成儲金匯兌法授權訂定的辦法。"], ["1042-17", ["2:1"], false, "把第 1 條分成四件事。基本經濟保障、健全簡易壽險制度、便利全民投保、增進社會福祉。題目考法定文字，聽起來合理的「建立社會安全制度」或「符合顧客投保需求」都沒有單列。"], ["1102-16", ["2:1"], false, "把第 1 條分成四件事。基本經濟保障、健全簡易壽險制度、便利全民投保、增進社會福祉。題目考法定文字，聽起來合理的「建立社會安全制度」或「符合顧客投保需求」都沒有單列。"], ["10422-24", ["2:1"], false, "把第 1 條分成四件事。基本經濟保障、健全簡易壽險制度、便利全民投保、增進社會福祉。題目考法定文字，聽起來合理的「建立社會安全制度」或「符合顧客投保需求」都沒有單列。"], ["10022-19", ["2:3"], false, "發生約定的保險事故，負保險給付責任的是保險人。郵政簡易壽險由中華郵政承保，主管或監督機關不直接承擔給付。"], ["1022-49", ["2:7-1"], true, "當年選項抓喪葬費用。新版對象要看訂約時是否受監護宣告且尚未撤銷，不能只用疾病名稱判斷。健康保險和喪葬費用給付都另列例外，喪葬費用還有上限。"], ["1002-25", ["2:9"], false, "替別人投保，訂約的人是要保人，被保障的人是被保險人。要檢查的是這兩人間有沒有保險利益，領錢的受益人不在本題這一對。"], ["1022-50", ["2:9"], false, "替別人投保，訂約的人是要保人，被保障的人是被保險人。要檢查的是這兩人間有沒有保險利益，領錢的受益人不在本題這一對。"], ["1022-19", ["2:10", "2:11"], false, "先申請，保險人同意承保後才應填發保單。問「何時填發」看第 10 條，若改問預收首期費用後責任從哪天算，再看第 11 條。"], ["1052-42", ["2:10", "2:11"], false, "先申請，保險人同意承保後才應填發保單。問「何時填發」看第 10 條，若改問預收首期費用後責任從哪天算，再看第 11 條。"], ["1082-41", ["2:11"], false, "假設 1 日先預收相當於首期保費的款項，5 日才同意承保。同意後責任回溯至 1 日，關鍵是已預收且後來同意，單有申請還不夠。"], ["1012-20", ["2:12", "2:13"], false, "保費未繳，保險人不能提起訴訟要求交付保費。續期保費另有催告、寬限期和停效程序，禁止訴請給付並不表示不繳也能一直受保障。"], ["1082-50", ["2:12", "2:13"], false, "保費未繳，保險人不能提起訴訟要求交付保費。續期保費另有催告、寬限期和停效程序，禁止訴請給付並不表示不繳也能一直受保障。"], ["1012-23", ["2:15"], false, "兩個時點是訂約和申請復效，兩個人是要保人和被保險人。遇到保險人的書面詢問，要據實回答。只具受益人身分不在這項列舉內。"], ["1022-52", ["2:15"], false, "兩個時點是訂約和申請復效，兩個人是要保人和被保險人。遇到保險人的書面詢問，要據實回答。只具受益人身分不在這項列舉內。"], ["1052-49", ["2:21", "2:16", "2:20"], false, "題目問的是能取回什麼，而非事故保險金。符合第 21 條第 1 項列舉情形，且保費付足一年以上，由要保人申請應得的保單價值準備金。要保人故意致死的情形另依第 2 項。"], ["1012-51", ["2:21", "2:16", "2:20"], false, "題目問的是能取回什麼，而非事故保險金。符合第 21 條第 1 項列舉情形，且保費付足一年以上，由要保人申請應得的保單價值準備金。要保人故意致死的情形另依第 2 項。"], ["1022-51", ["2:21", "2:16", "2:20"], false, "題目問的是能取回什麼，而非事故保險金。符合第 21 條第 1 項列舉情形，且保費付足一年以上，由要保人申請應得的保單價值準備金。要保人故意致死的情形另依第 2 項。"], ["1072-39", ["2:21", "2:16", "2:20"], false, "題目問的是能取回什麼，而非事故保險金。符合第 21 條第 1 項列舉情形，且保費付足一年以上，由要保人申請應得的保單價值準備金。要保人故意致死的情形另依第 2 項。"], ["10022-51", ["2:21", "2:16", "2:20"], false, "題目問的是能取回什麼，而非事故保險金。符合第 21 條第 1 項列舉情形，且保費付足一年以上，由要保人申請應得的保單價值準備金。要保人故意致死的情形另依第 2 項。"], ["1052-41", ["2:20"], false, "本題考簡易人壽保險法第 20 條第 1 款的期間。從生效或復效後算一年以內。把一年改成兩年，就擴大了這一款的免責範圍。"], ["1082-45", ["2:20"], false, "本題考簡易人壽保險法第 20 條第 1 款的期間。從生效或復效後算一年以內。把一年改成兩年，就擴大了這一款的免責範圍。"], ["1082-44", ["2:17"], false, "沒指定受益人，要看給付原因。因被保險人死亡才給付，保險金歸入被保險人遺產。若給付原因與死亡無關，原則上由被保險人受領。"], ["1002-51", ["2:22"], false, "故意致死或意圖致死而未遂，行為人都失去死亡保險金請求權。故意傷害則對應傷害保險金。其餘受益人平均分，沒有其他受益人就歸入遺產。不能讓行為人一起分，也不能把平均改成按原比例。"], ["1072-44", ["2:22"], false, "故意致死或意圖致死而未遂，行為人都失去死亡保險金請求權。故意傷害則對應傷害保險金。其餘受益人平均分，沒有其他受益人就歸入遺產。不能讓行為人一起分，也不能把平均改成按原比例。"], ["1082-47", ["2:22"], false, "故意致死或意圖致死而未遂，行為人都失去死亡保險金請求權。故意傷害則對應傷害保險金。其餘受益人平均分，沒有其他受益人就歸入遺產。不能讓行為人一起分，也不能把平均改成按原比例。"], ["1102-19", ["2:22"], false, "故意致死或意圖致死而未遂，行為人都失去死亡保險金請求權。故意傷害則對應傷害保險金。其餘受益人平均分，沒有其他受益人就歸入遺產。不能讓行為人一起分，也不能把平均改成按原比例。"], ["1102-47", ["2:18", "2:24"], false, "能隨時聲明終止契約的是要保人。受益人縱使享有給付請求權，也不因此取得終止權。另一考點是保險人不得代位行使對第三人的請求權。"], ["1052-50", ["2:25"], false, "五年從可以提出請求的那天開始算。簽約時不一定已能請求保險給付，因此不能一律從簽約日算。"], ["1072-41", ["2:26"], false, "第三人訂立的保險契約，要移轉權利或拿權利作擔保，須由被保險人書面承認。只取得口頭同意仍欠缺法定形式。"], ["10422-23", ["2:26"], false, "第三人訂立的保險契約，要移轉權利或拿權利作擔保，須由被保險人書面承認。只取得口頭同意仍欠缺法定形式。"], ["1002-23", ["2:29"], true, "分清「會商」和「會同」。本站收錄條文由交通部先會商金管會，再由交通部核定資本。若原卷寫報行政院核定，應留在當年版本理解。"], ["1002-49", ["2:29"], false, "題目要找「非由兩個機關共同訂定」的項目。資本由交通部先聽取金管會意見，再由交通部核定。看到「會商」想成先問意見，「會同」才是一起訂。"], ["1072-50", ["2:29"], false, "題目要找「非由兩個機關共同訂定」的項目。資本由交通部先聽取金管會意見，再由交通部核定。看到「會商」想成先問意見，「會同」才是一起訂。"], ["1052-44", ["2:29", "2:27"], false, "以實收資本總額乘 15% 繳存國庫。例如實收資本 100 元，保證金是 15 元。25% 不符，重大公共建設融資上限則另看第 27 條。"], ["1102-49", ["2:29", "2:27"], false, "以實收資本總額乘 15% 繳存國庫。例如實收資本 100 元，保證金是 15 元。25% 不符，重大公共建設融資上限則另看第 27 條。"], ["1072-49", ["2:32"], true, "200% 是原卷的資本適足率答案。第 32 條另指向保險法第 143 條之 4，不能拿第 29 條的保證金 15% 來算。最新監理門檻須另核對，不用舊數字推定。"], ["1002-52", ["2:31", "2:42"], false, "第 31 條列保單條款、銷售前程序、業務員管理、精算人員資格等。第 42 條另管保單格式、契約成立等事項。本題依原卷列舉辨認，別把「保單條款」和「保單格式」看成同一項。"], ["1102-50", ["2:31", "2:42"], false, "第 31 條列保單條款、銷售前程序、業務員管理、精算人員資格等。第 42 條另管保單格式、契約成立等事項。本題依原卷列舉辨認，別把「保單條款」和「保單格式」看成同一項。"], ["1002-24", ["2:34"], false, "查核時藏毀帳冊，或對職務上事項無正當理由拒答，都是妨礙查核的情形。第 34 條列 50 萬到 250 萬元罰鍰，先找行為再選金額。"], ["1082-49", ["2:34"], false, "查核時藏毀帳冊，或對職務上事項無正當理由拒答，都是妨礙查核的情形。第 34 條列 50 萬到 250 萬元罰鍰，先找行為再選金額。"], ["1102-15", ["2:40"], false, "金管會負責行政處罰，交通部是必須通知的機關。看到「由誰為之」選前者，「通知誰」選後者。"], ["1072-46", ["2:42"], true, "當年問的是費率核定，原卷採行政院。本站收錄的第 42 條談的是包含保險費率在內的規則，由交通部會同金管會訂定。這兩個問法不能互換。"], ["1042-22", ["2:43"], false, "原法何時施行由行政院以命令定之。第 2 項另說修正條文自公布日施行，先分清原法和後來的修正。"], ["1052-46", ["2:43"], false, "原法何時施行由行政院以命令定之。第 2 項另說修正條文自公布日施行，先分清原法和後來的修正。"], ["1072-47", ["2:43"], true, "原卷問第一次施行的歷史日期，採民國 24 年 12 月 1 日。第 43 條說明由行政院另定施行日，條文本身沒有寫出這個日期。"], ["1101-34", ["3:2"], false, "先找特定犯罪所得和相關處置。題幹只說居民合資買彩券、捐出獎金，沒交代有犯罪所得或隱匿其來源等事實。使用現金本身不能推論洗錢。"], ["1101-31", ["3:5"], false, "銀樓業明列，地政士、不動產經紀業和律師等要看是否從事指定交易。四個選項中，當舖業沒有以這一業別單獨列入該款清單。另有指定公告時仍應另查。"], ["1101-32", ["3:8"], false, "往來客戶從業務關係終止時起算，臨時交易從交易終止時起算。兩者至少五年，有其他法律訂更長期間時從其規定。"], ["1101-35", ["3:8", "4:10"], false, "先辨認政治性職務身分，再評估風險。現任國內重要政治性職務者要定期重新審視，曾任者也要評估持續風險。不能只因卸任就停止評估。"], ["1101-36", ["3:9"], false, "關鍵是防制洗錢及資恐的缺失、國際組織的通報或主管機關認定。政治制度本身不是判定洗錢高風險的法定條件。"], ["1101-33", ["3:12"], false, "問的是大額通貨交易申報要送到哪裡。受理申報的是法務部調查局，金融監理機關的監督職責和接收申報不同。"], ["1101-41", ["4:2", "4:3"], false, "順著名義客戶往後找，最終所有、控制或由他人代交易的自然人是辨識重點。法人股權的線索是直接或間接持有超過 25%，剛好 25% 尚未超過。也要看其他實際控制方式。"], ["1101-40", ["4:3", "4:6"], false, "財產、傷害、健康保險等在符合條件時可適用例外。題目的年金保險沒有因這個名稱自動排除，故選年金。仍要留意商品是否有保單價值準備金和高風險情形。"], ["1101-42", ["4:3"], false, "就本題列出的臨時跨境匯款，1 萬元低於 3 萬元門檻。這只排除了該金額條件。若另有疑似洗錢或身分資料存疑等情形，仍須確認身分。"], ["1101-37", ["4:4"], false, "A 的人頭或匿名帳戶、B 的假證件、C 的拒交資料、D 的代理事實難以查證，都讓機構無法可靠確認交易者，所以四項都選。"], ["1101-38", ["4:5"], false, "高風險客戶的身分與實質受益人資訊至少每年檢視一次。「至少」是最低頻率，若資料有重大變化，仍須適時審查。"], ["1101-39", ["4:5"], false, "加開帳戶、定期審查時點、身分背景重大變動，都與往來資料是否足夠有關。單純向金管會投訴未列為必查時點。"], ["1101-45", ["5:6"], false, "有人負責日常執行，有人查核成效，最終仍由董事會確保制度建好且持續有效。題目圈出「最終責任」就能分清層級。"], ["1101-46", ["5:6"], false, "先確認符合當地法令，再比較兩地最低要求。若一地要求較嚴，就採較高標準，不能因分公司設在海外就一律採較寬鬆的規定。"], ["1101-44", ["5:7", "5:8"], false, "專責單位可以設在總經理、總機構法遵或風控單位之下。內部稽核要獨立檢查執行情形，不在這三個設置位置中。"], ["1101-43", ["5:8"], false, "先找起點「每會計年度終了」，再往後算三個月內。要在自己網站揭露，也要到指定網站公告申報，兩項都要完成。"], ["1101-50", ["6:5"], false, "查風險要問四件事。誰來辦、來自哪裡、用哪種產品服務、透過什麼交易與通路。分別對應 A、B、C、D，缺一就漏了一個面向。"], ["1101-48", ["6:6"], false, "例行報告至少每半年一次。若發現重大違法則要即時報告，不能等下一次例行會議。"], ["1101-49", ["6:6"], false, "注意題目限定國外營業單位。原則是專任，條文明列可兼任法令遵循主管。其他兼職另有溝通、避免職務衝突及報備要求。"], ["1101-47", ["6:7"], false, "專責單位推動計畫，內部稽核單位再檢查計畫是否有效並提出意見。看到「有效性查核」要找負責獨立檢查的角色。"], ["1022-31", ["9:3", "9:34"], false, "掛號執據能證明交寄，卻不能證明信裡寫了什麼。存證信函有相同副本留在郵局，這份副本才是證明內容的例外。"], ["1012-53", ["9:5", "10:14"], false, "私人能印明信片，但不得仿印「郵政」字樣、郵資符誌或類似花紋。紙質、規格不合時按信函交寄，不能直接改算印刷物。"], ["1022-37", ["9:5", "10:14"], false, "私人能印明信片，但不得仿印「郵政」字樣、郵資符誌或類似花紋。紙質、規格不合時按信函交寄，不能直接改算印刷物。"], ["1042-54", ["9:6"], false, "黏附件造成突出或不平整，先裝進封套，再按信函交寄。要同時選對包裝和類別，小包、印刷物都不合這條。"], ["10422-25", ["9:6"], false, "黏附件造成突出或不平整，先裝進封套，再按信函交寄。要同時選對包裝和類別，小包、印刷物都不合這條。"], ["1022-30", ["0:4", "10:11"], false, "信函要看是否向特定人或特定地址傳達訊息。書寫或複印、封不封口都不是關鍵。明信片、郵簡、印刷物和盲人文件另有分類，不能把所有通信文件一律算信函。"], ["1042-33", ["0:4", "10:11"], false, "信函要看是否向特定人或特定地址傳達訊息。書寫或複印、封不封口都不是關鍵。明信片、郵簡、印刷物和盲人文件另有分類，不能把所有通信文件一律算信函。"], ["10422-55", ["9:8"], false, "國際航空郵簡夾附件，能退還補足航空信函費，就改按航空信函寄。無法退還時才劃掉航空郵簡字樣，改走水陸郵路。"], ["1042-29", ["9:10"], false, "先看相隔多久出一次。每天或相隔不超過 6 天是新聞紙，7 天以上至 3 個月是雜誌。半年一次已超過 3 個月，不能按這項雜誌規定交寄。"], ["10422-31", ["9:10"], false, "先看相隔多久出一次。每天或相隔不超過 6 天是新聞紙，7 天以上至 3 個月是雜誌。半年一次已超過 3 個月，不能按這項雜誌規定交寄。"], ["1012-25", ["9:15", "9:59"], false, "包裹送不到，寄件人又明確表示拋棄，就走無著郵件程序。後續還要看內容有沒有價值，不能直接推論當場銷燬。"], ["1042-25", ["9:15", "9:59"], false, "包裹送不到，寄件人又明確表示拋棄，就走無著郵件程序。後續還要看內容有沒有價值，不能直接推論當場銷燬。"], ["1012-26", ["9:16"], false, "變賣易變質包裹是為了保護寄件人的利益。扣除費用後，餘款也通知寄件人領。選項把受保護的人寫成收件人。"], ["1012-27", ["9:18"], false, "大宗交寄、按規定寫郵遞區號、分區捆紮，三件事能減少分揀工作。當場付款是付款方式，沒有列在這組優待條件裡。"], ["10022-27", ["9:18"], false, "大宗交寄、按規定寫郵遞區號、分區捆紮，三件事能減少分揀工作。當場付款是付款方式，沒有列在這組優待條件裡。"], ["10422-26", ["9:19"], false, "重疊時失效的是被蓋住的郵票。假設上面一張蓋到下面一張，不能直接說兩張都失效。第 19 條的關鍵字是「被掩蓋者」。"], ["1022-32", ["9:24"], false, "限時郵件放入租用的專用信箱或信袋，以投入那一刻算送達。就算收件人隔天才開箱，送達時間也不會跟著往後移。"], ["10422-35", ["9:27", "9:26"], false, "快捷的判斷點是快速優先處理，且在約定時間內送達。只說寄達郵政優先處理、專差儘速投遞，少了約定時限，不能直接叫快捷。"], ["10422-28", ["9:27", "9:26"], false, "快捷的判斷點是快速優先處理，且在約定時間內送達。只說寄達郵政優先處理、專差儘速投遞，少了約定時限，不能直接叫快捷。"], ["1022-27", ["9:70", "0:14", "0:6"], false, "先把普通資費和附加費用分開。限定遞送信函的普通資費要報核。廣告回信手續費和代收貨款費屬其他費用，由中華郵政訂定公告。公告和核定也要分開看。"], ["10022-32", ["9:70", "0:14", "0:6"], false, "先把普通資費和附加費用分開。限定遞送信函的普通資費要報核。廣告回信手續費和代收貨款費屬其他費用，由中華郵政訂定公告。公告和核定也要分開看。"], ["10022-28", ["9:28"], false, "回執要讓收件人簽章後退回，作為收受證明。條文的前提是交寄掛號郵件，選項寫成「各類郵件」就把一般平信也算進去了。"], ["1012-29", ["9:29"], false, "限定本人親收要三個條件一起看，國際、掛號、函件。掛號包裹只符合前面兩項，欠缺函件這個條件。"], ["1042-55", ["9:29"], false, "限定本人親收要三個條件一起看，國際、掛號、函件。掛號包裹只符合前面兩項，欠缺函件這個條件。"], ["10022-55", ["9:34", "10:116"], false, "留存郵局的是存證信函副本，自交寄日起保存三年。期滿後銷燬，不會再把副本寄回寄件人。"], ["1042-26", ["9:34", "10:116"], false, "留存郵局的是存證信函副本，自交寄日起保存三年。期滿後銷燬，不會再把副本寄回寄件人。"], ["1012-30", ["9:37"], false, "題目找的是沒有另列但書的選項。第 37 條第 5 款直接列放射性物品，該款沒有接續例外規定。"], ["1012-31", ["9:37", "9:38"], false, "先查第 37 條，猥褻妨害風化列在第 7 款。再對照第 38 條，第 5 至第 7 款收寄後發現時都交相關主管機關處理。"], ["10022-29", ["9:37", "9:38"], false, "第 37 條第 8 款涉及禁止流通的文件或物品。第 38 條要求先看有無規定須交主管機關，其餘退還寄件人，不能一律說退還或一律移送。"], ["10422-29", ["9:51"], false, "即使地址在按址投遞區，包裹有破損要當面查驗，或報值、保價、代收貨款達一定金額等情形，仍可通知到局領取。選項錯在「一律」。"], ["1042-32", ["9:47"], false, "寄到機關可以交給收發人員。若拒收的是掛號郵件，下一步是通知收件人到郵局領取，不因收發室拒收就當作本人拒收。"], ["10422-54", ["9:47"], false, "寄到機關可以交給收發人員。若拒收的是掛號郵件，下一步是通知收件人到郵局領取，不因收發室拒收就當作本人拒收。"], ["1002-32", ["9:58", "9:59"], false, "先由郵局依規定招領，成為無著郵件後由指定郵局拆閱處理。能查出寄件地址就退回，否則依內容物處理，沒有送警察局當一般遺失物這一步。"], ["1002-53", ["9:49"], false, "兩個條件一起看，偏遠住戶或村落，且每月平均不足 40 件。達到 40 件就不合「不足」。符合時是得公告不按址投遞，不是直接停送。"], ["1022-26", ["9:51", "10:56"], false, "重量至少 3 公斤，還要地址的車輛通行不便，才適用這款通知領取的規定。5 公斤已過門檻，只有重、沒有通行困難則不足。"], ["1012-32", ["9:51", "10:56"], false, "重量至少 3 公斤，還要地址的車輛通行不便，才適用這款通知領取的規定。5 公斤已過門檻，只有重、沒有通行困難則不足。"], ["1042-28", ["9:50"], false, "掛號郵件通知招領的隔天算第 1 天，招領 15 天。把通知日直接算進去就會少給一天。屆期未領原則上退回寄件人。"], ["10022-30", ["9:52"], false, "看受託業別。條文列有公路汽車客運業等，沒有把遊覽車客運業列入。不能因為兩種公司都有客車就視為同一資格。"], ["1012-54", ["9:53"], false, "搬家後先問是否跨出原投遞區。仍在原區是改投，跨到另一投遞區就是改寄。比較的是投遞區域，不能只看兩個地址相隔幾公里。"], ["1042-31", ["9:53"], false, "搬家後先問是否跨出原投遞區。仍在原區是改投，跨到另一投遞區就是改寄。比較的是投遞區域，不能只看兩個地址相隔幾公里。"], ["1042-27", ["9:55"], false, "國內欠資信函和明信片退回原寄局，寄件人付清欠資和手續費時，可同時申請再投遞。這項再投遞例外並未涵蓋所有函件。"], ["1002-31", ["9:56"], false, "國內非掛號新聞紙、雜誌有退回原寄局再通知的專門流程。一般非掛號印刷物先看能否退還寄件人，不能一概套用新聞紙、雜誌的程序。"], ["1002-38", ["9:56"], false, "國際函件原則上退原寄國。兩個例外是沒寫寄件人姓名地址的明信片，以及未按規定註明應退回的非掛號印刷物。這兩種直接依無著郵件處理。"], ["1022-29", ["9:56"], false, "國際函件原則上退原寄國。兩個例外是沒寫寄件人姓名地址的明信片，以及未按規定註明應退回的非掛號印刷物。這兩種直接依無著郵件處理。"], ["10422-56", ["9:56"], false, "國際函件原則上退原寄國。兩個例外是沒寫寄件人姓名地址的明信片，以及未按規定註明應退回的非掛號印刷物。這兩種直接依無著郵件處理。"], ["10422-30", ["9:56"], false, "這題要領的人是寄件人。國內非掛號新聞紙或雜誌退回原寄局，通知次日起算 15 日內補付郵資領回。逾期才依無著郵件處理。"], ["1002-27", ["9:57"], false, "已遞交後要交郵局退回，先分函件和包裹。普通函件沒有拆過痕跡才有機會退，包裹即使原封不動也列在不得退回之列，報值與保價另有限制。"], ["10022-31", ["9:57"], false, "已遞交後要交郵局退回，先分函件和包裹。普通函件沒有拆過痕跡才有機會退，包裹即使原封不動也列在不得退回之列，報值與保價另有限制。"], ["1002-54", ["9:17", "10:36"], false, "資料從網路傳到電子郵局，再列印、封裝成實體郵件送出去。電子化的是前半段，收件人最後拿到的仍是紙本。"], ["10022-40", ["9:17", "10:36"], false, "資料從網路傳到電子郵局，再列印、封裝成實體郵件送出去。電子化的是前半段，收件人最後拿到的仍是紙本。"], ["1022-55", ["9:65", "9:67"], true, "原卷採 865 元。依本站收錄級距，39.5＋27.5＋24＝91 公分，超過 90 公分，上限 1,155 元。實損 1,200 元取較低的 1,155 元。只有部分毀損，不另退郵資。兩個版本請分開記。"], ["10022-56", ["9:63"], false, "郵局應儘速付款，最遲是查詢「次日」起三個月內。查詢當天先不算，題目把次日改成當日就錯。這段期間不是從寄件日算。"], ["1002-29", ["9:63"], false, "郵局應儘速付款，最遲是查詢「次日」起三個月內。查詢當天先不算，題目把次日改成當日就錯。這段期間不是從寄件日算。"], ["10422-40", ["9:63"], false, "郵局應儘速付款，最遲是查詢「次日」起三個月內。查詢當天先不算，題目把次日改成當日就錯。這段期間不是從寄件日算。"], ["1002-30", ["9:63"], false, "國際郵件查詢超過三個月仍無結果，可由寄件人書面承諾若不符條件就退還已領補償金，再申請先予補償。時間到了不會自動付款。"], ["1022-56", ["9:60", "0:34"], true, "原卷以 4 月 1 日交寄、10 月 1 日查詢判為逾期。本站收錄的掛號查詢期限從交寄次日起算六個月，和郵政法補償請求從交寄日算不同。不要把舊卷的日期判斷直接套給新版查詢期限。"], ["1002-28", ["9:64"], false, "先認出是普通國內掛號函件，沒有報值或保價。全部遺失按件補償 575 元，信裡支票面額 10 萬元不拿來乘算。"], ["1002-55", ["9:64"], false, "先算一半損失，10 萬×二分之一＝5 萬元。再看保價上限只有 3 萬元，兩者取低，所以補 3 萬。別拿保價額先除以二。"], ["1012-56", ["9:65"], false, "先把長、寬、高相加。超過 100 公分當然也超過 90 公分，適用 1,155 元上限。865 元是超過 60 至 90 公分這一段。"], ["1022-25", ["9:65"], false, "先算 40＋2×4.5＝49 個計算單位，再依題目匯率換成 49×47＝2,303 元。實價只有 2,100 元，不能補超過實損，所以取 2,100 元。"], ["1042-60", ["9:64"], true, "原卷以收寄時、收寄地的實價 4.5 萬元作答，沒有採補償當天的 4.8 萬元。收錄條文特別把實價規則寫在「一部損失」，本題只寫遺失，別把原卷算法當成所有全損案的通則。"], ["1012-39", ["9:64"], false, "保價郵件部分損失先看實價，基準是收寄時、收寄地，再受原保價額限制。用投遞時當地價格，時間和地點都換掉了。"], ["10022-33", ["9:65", "9:67"], false, "題目指定按重量，6 公斤落在超過 5 至 10 公斤，上限 865 元，比實價 1,800 元低。全部遺失再退郵資 100 元，合計 965 元。"], ["10022-54", ["9:64", "9:67"], false, "先取報值 1,000 元，再加全部遺失應退的郵資 80 元與代收貨款費 30 元，共 1,110 元。報值費 4 元不退，代收金額 2,000 元也不是補償額。"], ["10422-32", ["9:65"], false, "國際包裹和國際快捷按每件固定 40 單位，加實重每公斤 4.5 單位。例如 2 公斤就是 40＋9＝49 單位，之後還要和實損比較。"], ["10422-53", ["9:65"], false, "9 公斤在超過 5 至 10 公斤這一段，上限 865 元。選項寫 855 元，差在十位數。上限也不代表每件必定賠到這個金額。"], ["1012-55", ["9:67", "10:214"], false, "全部遺失等符合補償條件時可退郵資，代收貨款費也有退還規定。保價費、報值費排除在外，所以不能把保價費一起加回。"], ["1042-58", ["9:67", "10:214"], false, "全部遺失等符合補償條件時可退郵資，代收貨款費也有退還規定。保價費、報值費排除在外，所以不能把保價費一起加回。"], ["1022-28", ["9:68"], false, "郵局付款後取得相關權利有金額上限，最多到已支付的補償金。即使禮券面額更高，也不能說郵局取得的權利毫無限制。"], ["1002-56", ["10:26", "10:12"], false, "新聞紙、雜誌的尺寸比照信函。成捲時長度加直徑兩倍至少 17 公分，最大一面至少 10 公分。選項的 9 公分是把一般平面信封的短邊拿來用了。"], ["10022-37", ["10:12", "10:26"], false, "一般信函與新聞紙都是每件上限 2 公斤。信函另有郵政法第 6 條專營文件的例外。別把國內小包的 1 公斤搬到信函。"], ["1002-35", ["10:12", "10:26"], false, "一般信函與新聞紙都是每件上限 2 公斤。信函另有郵政法第 6 條專營文件的例外。別把國內小包的 1 公斤搬到信函。"], ["1042-35", ["10:22"], false, "先看廣告或特定宣傳篇幅是否超過一半，再看一年內累計是否達 3 次。兩個條件一起符合，才是本款撤銷登記的情形。"], ["1042-57", ["10:28"], false, "新聞紙或雜誌依登記事項享有相應費率。登記事項已變卻沒有在期限內辦理變更，這次改按印刷物付費。"], ["1002-36", ["10:30"], false, "印刷的學生成績單和在學證明書，即使填過資料，在國內互寄仍列為可按印刷物費率交寄的例外。留意文件種類與國內互寄兩個限制。"], ["1012-38", ["10:11", "10:30"], false, "電腦印出或影印只說明製作方式。用來向特定對象傳達訊息，又不屬另列例外，仍按信函。看到「印」字不要直接選印刷物。"], ["1022-39", ["10:11", "10:30"], false, "電腦印出或影印只說明製作方式。用來向特定對象傳達訊息，又不屬另列例外，仍按信函。看到「印」字不要直接選印刷物。"], ["1012-60", ["10:33"], false, "同一天、同一收件人的印刷物合計超過 5 公斤，才符合這項通知領取的條件。招領從通知的隔天算 15 日，不能從通知當天開始算。"], ["10422-33", ["10:33"], false, "同一天、同一收件人的印刷物合計超過 5 公斤，才符合這項通知領取的條件。招領從通知的隔天算 15 日，不能從通知當天開始算。"], ["10022-38", ["10:32"], false, "一般印刷物限 2 公斤。國內互寄有「單本書籍」這個例外，可以放寬到 5 公斤。多本合裝不能直接套用國內單本的上限。"], ["1002-58", ["10:95"], false, "先認出題目限定保價郵件，郵局發單通知後，從通知次日起 30 日內領取。這裡要用保價郵件的特別規定。"], ["1042-34", ["10:34"], false, "寄往國外同一地址、同一收件人的多件印刷物，可合成專袋。原則每袋 10 至 25 公斤，兩端都算。寄達地另有規定時從其規定。"], ["10422-34", ["10:34"], false, "寄往國外同一地址、同一收件人的多件印刷物，可合成專袋。原則每袋 10 至 25 公斤，兩端都算。寄達地另有規定時從其規定。"], ["1022-36", ["10:35"], false, "盲人文件每件最多 7 公斤，選項把上限寫成 10 公斤。免水陸路普通資費也不等於所有特別處理費都免付。"], ["1022-53", ["10:35"], false, "這類錄音材料要視同盲人文件，還要看寄出或寄入的一方是不是立案盲人學校。協會寄給一般個人的情境少了這個條件。"], ["1002-33", ["10:45"], false, "另附報關單的門檻用「逾 300 SDR」。剛好 300 尚未超過，選項用「達」就把 300 也算進去。這和基本報關簽條是兩件事。"], ["1012-40", ["10:45"], false, "國內小包上限 1 公斤，寄往國外的另列上限 2 公斤。題目沒有說只看國內，不能一概說每件最多 1 公斤。"], ["1042-53", ["0:4", "10:45"], false, "小包可以裝物品，但法律分類列在函件內，尺寸也比照信函。不能因為名稱裡有「包」就把它當作包裹遞送。"], ["10422-57", ["0:4", "10:45"], false, "小包可以裝物品，但法律分類列在函件內，尺寸也比照信函。不能因為名稱裡有「包」就把它當作包裹遞送。"], ["1022-40", ["10:46"], true, "原卷把「20 公斤」當作錯誤選項。本站收錄的營業規章第 46 條已明列國內包裹上限 20 公斤，長寬高合計不超過 150 公分。這題只按當年答案計分，不適合直接背選項。"], ["1012-28", ["10:70", "9:64"], false, "先確認限時延誤是郵局過失。原卷要排除報值費和保價費。查收錄版第 64 條還要留意代收貨款費與回執費也不在這項補償內。"], ["1042-56", ["9:27", "10:71"], true, "原卷的「快遞」限定寄往國外，所以「國內外互寄」錯。現在複習時，把舊稱、可追蹤函件和約定時限的快捷分開讀，別用這題判斷現有服務名稱。"], ["1022-54", ["9:64", "10:217"], false, "這是延誤，標單沒有遺失。300 元扣掉報值費 200 元，剩 100 元。報值金額 5 萬元和沒得標的損失都不能加到延誤補償裡。"], ["10422-27", ["9:64", "10:70"], false, "限時延誤先排除報值費 14 元，再把普通資費 5 元、掛號費 20 元、限時費 7 元加起來，5＋20＋7＝32 元。"], ["10022-53", ["9:64", "10:217"], false, "郵件延誤看快捷郵資 150 元，另付的報值費 16 元不加回。門票逾期失效是延誤帶來的其他損失，不能把票價 3,600 元算進來。"], ["1002-57", ["10:72-1"], false, "撤回國內快捷先找郵件在哪。尚在原寄局，已付資費全退，撤回費也免收。若已封出就換到另一款，不能一概全退。"], ["10422-58", ["10:72-1"], false, "撤回國內快捷先找郵件在哪。尚在原寄局，已付資費全退，撤回費也免收。若已封出就換到另一款，不能一概全退。"], ["10022-59", ["10:77"], false, "報值信函分裝寄法定紙幣和非紙幣兩類。證書、支票、投標文件等有價值的文件也可列入，因此「僅限法定紙幣」過窄。"], ["1042-36", ["10:105"], false, "先挑出代收貨款費 170 元，按一半退還，170÷2＝85 元。快捷郵資 80 元是遞送費，不能跟著一起除以二。"], ["1042-37", ["10:109"], false, "營業規章中的「本公司」就是中華郵政。廣告回信的申請與約定事項由公司另定，交通部是主管機關，不能把兩者互換。"], ["10422-36", ["10:109"], false, "營業規章中的「本公司」就是中華郵政。廣告回信的申請與約定事項由公司另定，交通部是主管機關，不能把兩者互換。"], ["1042-59", ["10:111"], false, "廣告回信依登記的用戶名稱、地址和郵遞區號寄遞。塗改用戶名稱後按欠資郵件處理，不能再沿用原登記的回信待遇。"], ["10022-58", ["10:106"], false, "手續費看寄回幾件，按件計算。例如一次收到三件回信，就不能因為是同一次送達只算一次。錯在把「件」改成「次」。"], ["10022-57", ["10:112"], false, "交寄地和目的地分開。交寄要找有承辦存證業務的郵局，目的地可到國內外郵遞通達處。寄往國外的存證效力另依當地規定。"], ["1022-59", ["10:113"], false, "正副本末尾要註明修改位置與字數，並由寄件人簽名或蓋章。每頁塗改增刪上限是 20 字，題目把最後的數字換成 10。"], ["1002-34", ["10:117"], false, "查閱或證明費以「申請當時」的存證費為準，再除以二。不是查當初寄信付多少，也不是重付一次全額。"], ["1012-37", ["10:132"], false, "透明口洞數量要到 3 個以上才因數量不收。2 個還沒有碰到這個門檻，但仍要檢查反光、沒有透明紙保護等其他情形。"], ["10422-59", ["10:132"], false, "透明口洞數量要到 3 個以上才因數量不收。2 個還沒有碰到這個門檻，但仍要檢查反光、沒有透明紙保護等其他情形。"], ["1012-36", ["10:133"], false, "已在封面註明混合交寄，就把各件按各自費率算好後相加。最高限重是重量規則，不能把它讀成全部按最高費率收費。"], ["1022-60", ["10:140"], false, "回執跟著郵件一起寄，交寄時回執和郵件重量要合併計算。另付回執費並不代表秤重時可以扣掉回執。"], ["10422-37", ["10:140"], false, "回執跟著郵件一起寄，交寄時回執和郵件重量要合併計算。另付回執費並不代表秤重時可以扣掉回執。"], ["10022-60", ["10:149"], false, "購票證明要在買票當場提出，事後不補發。題目把可申請的時間延後了。"], ["1022-38", ["10:154", "10:155"], false, "先找誰蓋章。一般同種類函件由郵局逐件蓋，門檻是 20 件。寄件人申請自行加印，則是 100 件以上，還要簽約取得許可。"], ["10422-38", ["10:154", "10:155"], false, "先找誰蓋章。一般同種類函件由郵局逐件蓋，門檻是 20 件。寄件人申請自行加印，則是 100 件以上，還要簽約取得許可。"], ["10422-39", ["10:155", "10:159"], false, "印有符誌不代表可以隨便投筒。自印戳記卻未貼足郵票就投筒，或使用郵資機卻未交指定郵局而投筒，都按欠資郵件處理。"], ["10022-39", ["10:155", "10:159"], false, "印有符誌不代表可以隨便投筒。自印戳記卻未貼足郵票就投筒，或使用郵資機卻未交指定郵局而投筒，都按欠資郵件處理。"], ["1012-59", ["10:155", "10:156"], false, "自行加印與特約記帳要分開。自印原則當場付郵資，特約記帳的預存基準是一個月所需郵資。不能說所有自印者一律要預存兩個月。"], ["10022-35", ["10:162"], false, "按址投遞掛號時，沒帶印章但出示身分證明文件，可以簽署全名。持外國護照者也有簽名收領的規定。重點是能確認收件身分。"], ["10022-36", ["10:162"], false, "按址投遞掛號時，沒帶印章但出示身分證明文件，可以簽署全名。持外國護照者也有簽名收領的規定。重點是能確認收件身分。"], ["1002-39", ["10:164"], false, "題目已排除特殊報值與保價情形。一般代領要有招領通知單、收件人的委託書或印章，並由代領人出示自己的身分證明。別把出示證件的人看反。"], ["1042-39", ["10:165"], false, "寄到機構的報值或保價郵件，蓋機構或經收郵件印章之外，還要經手人簽名或蓋章。選項只做到前一半。"], ["1022-34", ["10:170"], false, "同一舊地址改到同一新地址，只能申請一次。六個月是服務有效期間，從郵局同意提供服務的開始日算，不能拿期間當次數。"], ["10022-34", ["10:170"], false, "同一舊地址改到同一新地址，只能申請一次。六個月是服務有效期間，從郵局同意提供服務的開始日算，不能拿期間當次數。"], ["1002-40", ["10:171"], false, "規章列性質複雜、只針對即將寄到的郵件、改交同地郵局存局候領等情形。單純新舊地址相距遠未列入。"], ["1012-33", ["10:172"], false, "報值或保價包裹改寄通常要另付相應費用，但這一款有國內代收貨款包裹的例外。題目正好符合例外，不能再照一般規則加收。"], ["1022-33", ["10:172"], false, "看改寄後哪兩種要補新路段的費用。小包和印刷物另付，信函及郵簡免付，所以選 A、D。改投和改寄也要分開。"], ["1022-57", ["10:180"], false, "題目限定大批國際信函或明信片。補不到資費就不寄，招領揭示期滿後按「無著郵件」處理。選項把最後結果改成了無法投遞。"], ["1012-58", ["10:180"], true, "辨別郵件種類。收錄版規章對寄往國外而無法退還補資的信函、明信片，原則可作欠資函件寄發，另有大批交寄的例外。不能說一律不寄。"], ["1012-34", ["10:185"], false, "撤回和重新交寄是兩個動作。先前已繳過一次，不代表第二次寄件免費。重新交寄仍要另付資費。"], ["1022-58", ["10:188-1"], false, "國際存局候領從候領次日起算，最長兩個月。前 15 日是免保管費的期間，和最長能留多久是兩個問題。"], ["1012-57", ["10:189"], false, "各地郵局「得」設專用信箱或信袋供租用。這是授權設置，沒有列出「除偏遠和離島外一律設置」的要求。"], ["1022-35", ["10:196"], false, "把租用的箱袋用於非法行為，郵局可終止租約。預付租金和鎖鑰保證金都不退，選項把後半句說反了。"], ["1002-60", ["10:194"], false, "限時或快捷同時寫了地址和箱袋號，原則按址投遞。但依規定逕予招領或另有特別約定時除外，所以不能用「一律」。"], ["1002-37", ["10:200"], false, "先看是國內還是國際。國內無法投遞，依交寄時的郵路方式退回，不必另外改選一條較慢的郵路。"], ["1002-59", ["10:204"], false, "無價值或不得買賣的內容，要看是否易壞或不能久存，才能提前銷燬。「數量有消減之虞」是另一類可提前變賣的條件，不能挪到這裡。"], ["1012-35", ["10:204"], false, "有價值且能保存的物品，自交寄日起滿三年無人認領才變賣。易壞等特殊情況可提早變賣，仍須保留價款。一般期限是三年，不是三個月。"], ["1042-38", ["10:207"], false, "一般掛號從交寄次日起算六個月，國際快捷另為四個月。原選項既把起算日提早，又把不同國際郵件都算成六個月。"], ["1042-30", ["10:211"], false, "先認出一整袋國際掛號印刷物，按袋計算為 150 SDR。一般國際掛號函件是每件 30 SDR，包裹才另看重量。"], ["10422-60", ["10:217"], false, "先確認郵局依法須補償的直接項目。因遺失、延誤等又衍生的其他損害，不會因此一併算進郵件補償。錯在把間接損失也算進來。"]]){
 lawLessons20[id]={refs,legacy}
 explanations19[id]=why
}
for(const q of Q)if(q[6]===6&&lawLessons20[q[5]])q[7]=lawLessons20[q[5]].refs[0]
Object.assign(notes16,{"1121-1": ["少量多款容易客製，但頻繁換線會增加成本。", "標準品大量製造能攤低成本，臨時改款卻不方便。", "先做好等訂單，重點是供貨速度，未必能配合個人需求。", "共用設備搭配快速換線，例如同一條線依訂單換顏色，兼顧成本和差異。"], "1121-2": ["看執行順序，例如先驗證資料再受理。", "看預定安排，例如本週要做哪些事、何時完成。", "寫職位要做的事，例如受理匯款、核對帳目。", "寫任職者要具備的條件，例如打字能力。看到「最低資格」就看人。"], "1121-3": ["經過批發商再到零售商，就是兩層中間商。層數決定長度。", "刮脂是上市先訂高價，再逐步降價吸引其他客群。", "兩家零售商同一層，衝突叫水平。製造商和零售商才跨層。", "日用品講求隨處買得到，通常密集鋪貨。獨占配銷限制經銷商數目。"], "1121-4": ["買賣雙方人數多，單一廠商難以左右市價。", "少數大廠互相牽動，較像寡占。", "完全競爭假設進出自由，高門檻與此相反。", "煉鋼需要龐大資本，不符合自由進入的典型條件。"], "1121-5": ["聯絡者要建立人脈、維持跨部門關係，重點是跟人建立連結。", "決定預算給誰、代表公司談判，才是決策角色。", "幽默是互動方式。三類角色是人際、資訊、決策。", "操作技術是技能。題目問主管在組織裡扮演什麼角色。"], "1121-6": ["明星。市場快速成長，自己也領先，常需再投入以保住優勢。", "金牛。市場成長慢，自己占有率高，可提供穩定現金。", "問號。市場有潛力，自己還落後，要決定是否加碼搶市占。", "瘦狗。市場成長慢，自己占有率也低，常評估縮減或退出。"], "1121-7": ["能自己決定處理方式，增加自主性和責任。", "增加能看到工作成果的回饋，能提升成就感。", "多樣性可減少單調。但若只是同層級多做幾項，較接近工作擴大化。", "反覆做同一件事，沒有增加決定權、挑戰或成就感。題目要找不合宜的做法。"], "1121-8": ["不熟悉流程時需要常常請示，主管能直接帶的人變少。", "訓練不足要多花時間示範和檢查，管理幅度會縮小。", "任務複雜時每個人需要更多協調，主管較難兼顧多人。", "員工能獨立處理，主管有餘力多帶幾個人。幅度看直接帶幾人。"], "1121-9": ["在家或到辦公室談的是工作地點。", "感覺有人關注，行為就可能改變。原卷舉的是工作表現提高。", "若有無關注都一樣，就看不到觀察造成的改變。", "社會責任談企業對社會的影響，沒有說明受關注後的行為。"], "1121-10": ["品牌、包裝多屬產品決策，還缺定價與銷售管道。", "這是企業內部的職能分工，題目要找面向市場的四個決策。", "用一杯咖啡記。賣什麼、賣多少錢、在哪買、怎麼讓人知道。", "服務可以是產品的一部分，這組少了價格。"], "1121-11": ["做出獨特價值，例如更快送達，顧客範圍仍可能很廣。", "只服務特定客群，例如專做冷藏藥品運送。看資源集中在哪裡。", "同一套方案賣給整個市場，沒有鎖定小眾。", "區隔是把顧客分群。題目已經選定其中一群投入資源。"], "1121-12": ["方框和連線表示誰向誰報告。", "把不同策略目標的因果關係連起來，例如訓練改善服務。", "橫條起點、終點對準日期，長度就是工期，能看出兩項工作是否重疊。", "只列任務或拆分工作，未必能沿時間軸讀出進度。"], "1121-13": ["每件留下 5 元，400 件共 2,000 元，還差 2,000 元。", "600 × 5＝3,000 元，扣掉固定成本仍虧 1,000 元。", "8－3＝5 元。4,000 ÷ 5＝800 件，剛好補完固定成本。", "1,000 × 5－4,000＝1,000 元，已經有利潤。"], "1121-14": ["集合投資人的資金投資一籃子資產。題目說的是一家公司的股票。", "ETF 是在交易所買賣的基金，重點在基金受益權。", "原股票交由保管，存託機構在另一市場發憑證，讓投資人間接持有。", "以股票為主要投資標的的基金，和替某家公司發行憑證不同。"], "1121-15": ["原產品小幅更新，舊的使用習慣大致可以保留。", "題幹強調「全新類型」，例如從沖洗底片改成數位儲存，使用方式也跟著變。", "產品可以很獨特，但這個形容詞沒交代與舊技術的延續關係。", "漸進改良靠一次次小幅提升，例如相機畫素逐代增加。"], "1121-16": ["能否廣泛適用，沒有直接回答分數能不能預測績效。", "靠個人印象判斷，不能證明結果和工作表現有關。", "測驗高分者上工後也做得好，支持預測效度。", "同一人反覆測結果相近叫信度。穩定的測驗也可能測錯能力。"], "1121-17": ["同類設備放一起，工件依需要移到不同區。", "想像造船。船留在原地，人員和工具移過去。", "設備沿加工順序排列，產品在流水線上移動。", "只說工作在哪一站做，沒有說明大型產品固定、人員移動。"], "1121-18": ["把營業現金和資本支出、存貨增加、現金股利三項需要相比，看夠不夠用。", "先扣現金股利，再看能投入多少資產，是現金再投資的思路。", "描述一段期間的收支，沒有拿營業現金和三項需求比較。", "資產使用效率可看周轉率，和手上的現金是否夠用不同。"], "1121-19": ["要先列出評估標準，才能分配各自的重要程度。", "先確認現況和目標差多少，例如等候 20 分鐘，目標 10 分鐘。", "知道要縮短等候後，才決定用成本、速度等標準比較。", "增開窗口、改用預約都是方案，要先知道想解決什麼。"], "1121-20": ["終身談的是持續多久，未指定向誰學。", "整個組織累積知識，也可能來自自己的失敗經驗。", "團隊成員一起學習，不一定有外部比較對象。", "找到表現好的對象，比較差距、學做法，再依自己的情況改進。"], "1121-21": ["這個名稱沒有指出利用未公開重大消息交易的特徵。", "場外指交易場所，不能從地點推斷有沒有用到內部消息。", "抓住特定身分、知悉未公開重大消息及據以交易的情境。", "套利利用市場間的價差，重點是不同報價。"], "1121-22": ["策略涵蓋整家公司，作業計畫可小到單一窗口的排班。比較的是範圍。", "按時間分會得到長期、短期等類別。", "按明確程度分，會比較方向指引與具體步驟。", "按使用次數分，才是一次性與常設計畫。"], "1121-23": ["強勢看成員是否高度認同共同價值，也可能共同偏好維持現狀。", "弱勢表示共識較低，未必會主動蒐集市場資訊。", "關注員工需求和福祉，焦點偏內部。", "經常追蹤顧客、同業和外在環境，把變化納入規劃。"], "1121-24": ["直接帶領現場員工，處理當班進度。", "決定整體方向，例如公司未來五年要發展哪些服務。", "把高層目標轉成各部門計畫，負責承上啟下。", "依流程提供服務，通常不決定整家公司的方向。"], "1121-25": ["韋伯看職權層級與成文規則，代表科層體制。", "甘特用長條圖追蹤工作進度。", "泰勒研究標準作業方法與工時，代表科學管理。", "杜拉克常與目標管理連在一起，強調用目標引導工作。"], "1121-26": ["重要決定集中上層，下層依正式規則執行。", "機械式通常每位主管直接帶的人較少，方便密切監督。", "機械式偏好正式層級和書面流程。非正式協調較常見於有機式。", "層級較少代表扁平化，典型機械式組織層級較多。"], "1121-27": ["訓練員工使能力改變，才是從人員著手。", "原本按專業分部門，現在按產品分，組織圖得重畫。", "換機器、導入自動化才是改變技術。", "改變員工對新制度的看法才涉及態度。"], "1121-28": ["因為欣賞這個人、想向他看齊而跟隨。", "對方能調薪或給獎金，所以願意配合。", "他懂得解決專業問題，即使沒有主管頭銜也有人請教。", "因為正式職位有指揮權，例如依經理職權分派工作。"], "1121-29": ["顧客構面看滿意度、留客率等。", "景氣是外部條件。四項中缺的其實是財務構面，例如獲利率。", "訓練和能力培養支持未來發展，屬學習與成長。", "處理速度和錯誤率反映內部流程是否順暢。"], "1121-30": ["會做但信心或意願不足，可邀他一起討論，增加支持。", "還不會也缺乏意願時，需要明確交代每一步。", "既會做又願意做，約好成果和期限，做法交由部屬決定。", "有意願但經驗不足，主管要示範做法並解釋原因。"], "1121-31": ["要求金融機構加強核對交易人身分，是主管機關可採的措施。", "主管機關可以限制，必要時也能禁止交易。這就是最容易與 D 混淆的地方。", "其他措施也可以，但要能降低風險，而且強度與風險相稱。", "法條列的是主管機關可下令採取的措施。把「可限制或禁止」換成直接拒絕所有高風險地區交易，就失去分級判斷。"], "1121-32": ["銀行直接列在金融機構名單中。", "信用合作社也列入，名稱沒有「銀行」仍算。", "一般出租物品供使用，不能直接當成融資。條文特別規定的是融資性租賃。", "保險公司明列其中，判斷時別只想到收存款的機構。"], "1121-33": ["10 萬元低於本題門檻。若交易有疑點，仍要另外判斷是否須申報。", "30 萬元與門檻還差 20 萬元，外幣也要按等值金額比較。", "50 萬元就是界線。看到「達」一定金額，剛好 50 萬也算。", "100 萬已超過門檻。題目問從多少開始算，不能挑最大的數字。"], "1121-34": ["這四種身分都在一般信託核對範圍，此外還要查誰能有效控制帳戶。", "原卷給分。執行管理工作的人未必有實際控制權，不能只憑工作名稱就認定。", "原卷也給分。員工持股信託原則上適用辨識驗證的例外，仍須留意第 3 條第 7 款第 3 目所列限制。", "職稱不同但實際職務相當，也要確認。換了名稱不會免除核對義務。"], "1121-35": ["專門委員會可以協助研議，題目問制度由誰正式通過。", "風險管理與內控相關，但評估風險和通過整套制度是兩件事。", "銀行內控制度要由董、理事會通過，修改時也一樣。", "薪酬委員會處理報酬政策，無權替代董事會通過這項制度。"], "1121-36": ["原卷用「虛擬通貨平台」。收錄條文也涵蓋虛擬資產服務及第三方支付相關帳號。", "約好報酬或已給付報酬，使人交出帳戶，都屬法條列出的方式。", "重點是透過媒體公開向大眾散布收集訊息，網路也包括在內。", "第 21 條也處罰未遂。已著手實行卻沒拿到帳戶，不能只憑沒到手就排除刑責。"], "1121-37": ["保險公司直接承擔約定風險，列在辦法的保險業定義。", "專業再保險公司承接保險人轉出的風險，也在名單內。", "經紀人協助洽訂保險契約，沒有列入本題的保險業定義。這不代表沒有其他防制義務。", "看業務內容。郵政機構辦理簡易人壽保險時，也列入這裡的保險業。"], "1121-38": ["客戶明確拒絕提供核身文件，已符合應婉拒的事由。", "暫時少一份文件，仍可能補齊。可要求補件，核驗完成前不能當作已通過。", "使用偽造或變造證件，是身分憑證真實性出問題。", "資料不清又不肯補佐證，關鍵在後半句。這和願意補件不同。"], "1121-39": ["大額通貨交易的申報送法務部調查局。", "特定經常存現的免逐次申報對象，每年至少審視一次。半年一次可以做，但法規沒要求這麼頻繁。", "看起算點。一般大額通貨交易從交易完成後算五個營業日。", "臨時來辦也要核驗，不能因為沒有長期帳戶關係就省略。"], "1121-40": ["受理疑似交易申報的是法務部調查局。監理檢查和受理申報是兩種工作。", "即使客戶中途取消，只要經檢視屬疑似交易，仍須申報。", "專責主管核定後立即申報，最遲不得超過兩個營業日。這是上限，不用等滿兩天。", "收錄版洗錢防制法第 13 條對金融機構的罰鍰為 50 萬至 1,000 萬元，和選項兩端都不同。"], "1121-41": ["董事長是聯名出具者之一，出具後還要提董事會通過。", "總經理和總稽核都要簽。另兩位是董事長及防制洗錢專責主管。", "期限是每會計年度終了後三個月內。題目縮成一個月，因此選這項。", "除了在機構自己的網站揭露，也要到金管會指定網站辦理公告申報。"], "1121-42": ["一般課程途徑是至少 24 小時並通過考試、取得結業證書。選項寫成 20 小時，還限定上任前。", "認可的國內或國際證照是資格途徑之一，不限國內，也不只有證照這條路。", "每年在職訓練原則至少 12 小時。別把年度訓練和取得任職資格的課程混在一起。", "充任後三個月內符合其中一種資格即可。這裡問何時取得資格，單位是月。"], "1121-43": ["題目指定個人執業，年度訓練至少兩小時，剛好兩小時已達標。", "三小時足夠，但比最低要求多一小時。", "五小時也達標，題目要找法定下限。", "十小時超過個人執業的下限。機構的專責主管另有訓練規定。"], "1121-44": ["董事長參與治理，總稽核負責查核，兩人並不等於整個董事會。", "管理層與專責主管負責落實和協調，執行者和最終負責者要分開。", "這幾位會參與內控聲明書的簽署。題目問的是誰要確保制度有效。", "董事會負最終責任。即使日常工作分給其他人，仍須監督制度是否有效。"], "1121-45": ["確有建立制度的義務，但違反該項內控規定有行政處罰，不能直接推成刑責。", "臨時性交易也可能觸發身分確認及資料留存義務，不能整類排除。", "重要政治性職務要考慮風險並加強審查。收錄條文還涵蓋曾任者、家庭成員及關係密切者。", "經檢視屬法定疑似交易就有申報義務，機構不能任意決定要不要報。"], "1121-46": ["原卷描述藉移轉、變更犯罪所得隱藏來源，重點在犯罪所得與掩飾目的。", "刻意遮掩犯罪所得的流向或所有權，讓人難以追查，符合原卷所問。", "即使沒有親自取得最初的犯罪所得，收受、持有或使用他人的犯罪所得也列入。", "題目只交代公益捐款，沒有犯罪所得或掩飾行為。不能只因有資金流動就認定洗錢。"], "1121-47": ["確認身分取得的資料至少保存五年。看到「至少」，別誤以為剛滿五年就一定要銷毀。", "核對表面上的客戶後，還要依規定查明背後真正擁有或控制的人。", "公司背後還可能有公司，要一路查到最終的自然人。選項卻把自然人排除了。", "超過 25% 是查找具控制權自然人的持股線索。剛好 25% 不叫超過，仍要看有無其他控制方式。"], "1121-48": ["合理的商業、金融慣例或親友信賴關係等是例外，要看實際原因，不能單憑認識對方就認定。", "沒有正當理由提供合計三個以上帳戶，已可能涉及刑責。三個就算。", "原卷按一般初犯情況理解。未滿三個也得檢查有無收取對價等刑事情形，不能只看數量。", "受告誡後五年內再犯已涉及刑責。選項寫成繼續告誡，漏掉最重要的後果。"], "1121-49": ["四項分別涵蓋核身留存、對外申報、訓練與獨立稽核，以及指定負責人，都要有。", "漏掉題幹 D。制度寫得再完整，也要指定專責主管負責遵循。", "漏掉題幹 A。沒先確認客戶並保存紀錄，日後難以追查交易。", "漏掉題幹 B。大額通貨和疑似交易的申報程序都應納入。"], "1121-50": ["董、理事會指派一位高階主管，確保有人能跨單位協調。", "有責任就要給足職權，也要避免兼職產生利益衝突。", "本國銀行須設獨立專責單位。選項列的是可隸屬的位置，並非三處都要各設一個。", "專責單位不得兼辦其他業務。別把個人兼職的利益衝突判斷，套到整個單位。"]})
Object.assign(explanations19,{"1121-13": "每賣一件留下 8－3＝5 元來抵固定成本。4,000 ÷ 5＝800 件。少賣一件虧 5 元，多賣一件就賺 5 元。", "1121-34": "題目要找錯誤敘述。B 把「管理財產」和「實際控制」混在一起，C 則漏掉員工持股信託的例外。", "1121-39": "法定最低頻率是每年至少一次。半年一次雖然更勤，但題目問法規要求，所以選 B。", "1121-41": "先記兩個網站、一個期限。機構網站揭露，指定網站申報，都在會計年度終了後三個月內辦理。", "1121-42": "到任後三個月內取得資格。別把三個月和每年原則上要上課的 12 小時弄混。", "1121-47": "看見「不包括自然人」就能判斷 C 錯。實質受益人要追到背後真正擁有或控制的自然人。", "1121-49": "四件事都要做。認得客戶並留紀錄，有需要就申報，定期訓練和獨立查核，還要指定主管負責。"})
const related21={"1121-33": ["4:13"], "1121-39": ["4:13"], "1121-40": ["3:13"], "1121-45": ["3:7", "3:13"], "1121-47": ["3:8"]}
Object.assign(notes16,{"1122-1": ["先看甲做了什麼。向郵局交寄小包符合特別規定，年齡不使交寄無效。", "甲在辦郵政事務，對象是中華郵政。這次交寄視同有行為能力人所為，乙的年紀不影響判斷。", "這次交寄不用等父母事後承認。至於購買禮物的契約，則另行判斷。", "一般民法規則之外，郵政法第 12 條對辦理郵政事務另有規定，要先看這一條。"], "1122-2": ["題目已說兩種規定衝突。非國際郵件事務依郵政法處理。", "國際郵件事務是例外，發生牴觸仍依國際郵政公約或協定。", "國內包裹沒有跨境，發生牴觸時回到郵政法。", "錯在「均」。先問有沒有牴觸，再問郵件是否跨境，不能略過第二步。"], "1122-3": ["多選了雜誌。出版社發行雜誌，郵局負責遞送，兩種工作不同。", "只選郵票，漏了封面已有郵票符誌的特製郵簡。", "特製郵簡與郵票都涉及郵資證明。題目問發行，找 C 和 D。", "雜誌、新聞紙都能交寄，但可交寄不代表由中華郵政發行。"], "1122-4": ["指定收件人或地址、用文件傳遞訊息，是信函定義的前半段，後面還有排除項目。", "「函件」是大類，信函、盲人文件是並列的小類。盲人文件算函件，卻不算信函。", "限時信函若因郵局過失延誤，寄件人可依第 29 條請求補償。留意必須查明過失。", "明信片與郵簡都列在函件之下，第 4 條把它們排除在信函之外。"], "1122-5": ["包裹雖是可求償種類，但若損失由物品本身性質造成，就落入除外情形。", "部分遺失原本可能求償，收件人無異議接受後，適用第 31 條第 6 款。", "戰事造成報值郵件損失，屬不可抗力的排除情形。選項說「應予補償」，方向顛倒。", "保價郵件有特別規定。就不可抗力這一款，只有戰事損失被排除，所以單純颱風不適用這項排除。"], "1122-6": ["第一步是退還寄件人。記順序，先退、再招領、最後才處分。", "還要確認連寄件人也無法退還，才會公告招領。", "須經招領一段時間仍無人領取，才可以處分。", "內裝物價值低，不能取代先退還及招領的程序。"], "1122-7": ["第 15 條限制的是外觀像郵票、又能證明付款的票證，兩個條件一起看。", "把「發行」的程序套到「廢止」了。廢止報主管機關核定即可，發行才須層轉行政院。", "往前算一個月，要預先公告並停售，讓民眾有準備時間。", "往後算六個月，持票人可從廢止當日起換新票。起算點是廢止日。"], "1122-8": ["發票後過一年，還沒走完法定三年期間。", "本題是匯票受款人的兌領權，兩年仍短了一年。", "先找票上的發票日。從那天起算，三年不行使，兌領請求權因時效消滅。", "四年時固然已超過期限，但題目要找的是時效多久完成，不能多算一年。"], "1122-9": ["人事資料記錄員工任用等事項，題目問儲匯業務在帳上如何區分。", "把儲匯收支與其他業務分開記帳，才看得出儲匯業務本身的結果。", "政風處理廉政等事項，第 7 條談的是帳務。", "客戶資料要保密，但「保密」和「獨立記帳」是不同要求。"], "1122-10": ["劃撥帳戶可以申請劃撥支票。先對上帳戶，再對上支票，兩個名稱都有「劃撥」。", "存簿可以隨時存提，不表示有名為活期支票的業務。", "支票名稱對了，但把可申請這種支票的帳戶換成了存簿。", "帳戶選對了，法條用的是「劃撥支票」，後半段名稱不合。"], "1122-11": ["票匯正確，另一種法定方式是電匯，這組把它換成信匯。", "先按地區分國內、國際，再按方式分票匯、電匯。兩地都用同一組分類。", "電匯在名單內，缺少的是票匯。", "第 21 條只列兩種，多列一個信匯就不能選。"], "1122-12": ["題幹 A 漏掉「外匯」兩字，會擴張成郵局全部業務，且此組漏了通知交通部。", "央行可在一定期間停止全部或一部外匯業務，並通知交通部。題幹 B 是其中一種做法，搭配 C。", "即使 B、C 正確，加入範圍過大的 A，整組仍不成立。", "D 又加上通知金管會及另處罰鍰，第 12 條第 2 項沒有這樣列。"], "1122-13": ["郵政匯票可作憑證，但還有另一種郵政禮券。", "排除電匯後，法定憑證是郵政匯票或郵政禮券，兩者擇一即可。", "漏掉郵政匯票，又放進旅行支票。", "美金旅行支票不在第 21 條的憑證清單內。不能因為都能兌付就列入。"], "1122-14": ["少了投資受益憑證、上市櫃股票及同業拆款。", "只考慮證券投資，漏掉轉存央行和同業拆款。", "漏掉公債、公司債、金融債券與短期票券，這些也能運用。", "四項都列在第 18 條。記成轉存、投資、拆款三類，投資再分股與債等工具。可投資仍有相關限制。"], "1122-15": ["保費是繳進去的錢。繳足一年是申請條件，累計繳多少並非借款上限。", "保額是保險事故發生時約定給付的基礎，和現在能借多少不同。", "責任準備金關係到保險人未來給付責任，題目問個別保單可供借款的額度。", "先確認保費付足一年，再看保單價值準備金。若為 8 萬元，借款不得超過 8 萬元。"], "1122-16": ["假設實收資本 100 萬元，10% 只繳 10 萬，少 5 萬。", "第 29 條按實收資本總額的 15% 計算。100 萬 × 0.15＝15 萬元，繳存國庫。", "20% 會算出 20 萬元，比法定數額多 5 萬。", "25% 等於四分之一，100 萬就要繳 25 萬，比規定多 10 萬。"], "1122-17": ["能平均領取的是其他受益人，故意加害者不參與分配。", "若沒有其他受益人，保險金列入被保險人的遺產，不能讓加害者改領準備金。", "題目問受益人的死亡保險金請求權，不能改成請求退保費。", "抓住「故意」。即使未致死，加害的受益人也喪失請求死亡保險金的權利。"], "1122-18": ["金管會負責金融監督，並未以保險人身分承保這份契約。", "交通部是主管機關。主管業務和負責給付保險金是兩種角色。", "問出險時誰依契約給付，就找承保的中華郵政公司。", "保險局辦理保險監理業務，不是保單上的給付義務人。"], "1122-19": ["第 6 條規定免健康檢查，「一律檢查」剛好相反。", "免體檢仍要誠實回答保險人的書面詢問。把「去做檢查」和「回答問題」分開。", "這一條沒有依投保金額大小設定體檢門檻。", "本題限簡易人壽保險。法條沒有再按險種區分是否體檢。"], "1122-20": ["一年容易和保單借款的繳費條件混淆。這題問權利多久未行使會消滅。", "兩年可聯想到停效後的復效申請期間，起點和權利都不同。", "三年是郵政匯票受款人兌領的時效，不能搬來套用保險契約。", "先找已經可以請求的日子，從這一天算，逾五年不行使才消滅。別從買保單當天算。"], "1122-21": ["例如在購物平台結帳時直接付款，商務和金融服務在同一個流程裡完成。", "新業者把設計、資料分析等方法帶進金融服務，原有業者也得重新思考流程。", "把競爭帶來的改變說成築高門檻保護既有業者，方向相反。監理要管風險，不能直接等同保護市占。", "例如轉帳從臨櫃走到手機，分行原有的服務方式和成本結構都可能改變。"], "1122-22": ["漏了 D。即使由廠商代管，廠商服務中斷仍可能影響銀行。", "漏了 C。蒐集身分資料時，資料外洩或超出用途都涉及個資。", "漏了 A。系統中斷、操作失誤都可能妨礙日常作業。", "四種都可能出現。記成系統會不會停、規定有沒有守、資料有沒有保護、廠商能不能管好。"], "1122-23": ["例如說明審核結果受到哪些資料影響，讓當事人理解原因。", "政府間協調標準屬於政策合作。題目問的是如何讓人理解某一次模型決策。", "比較圖、文字說明或具體案例，都能把抽象結果轉成看得懂的原因。", "不同模型在準確程度和容易解讀之間可能有取捨，選擇時要兼顧。"], "1122-24": ["Volume 看資料有多少，例如一年累積幾百萬筆交易。", "Value 看資料能帶來什麼用處，例如從紀錄找出尖峰時段，改善排班。這才回答「最終目標」。", "Velocity 看資料來得多快、要多快處理。速度是條件之一。", "Variety 看資料形式有幾種，例如文字、影像和交易數字。"], "1122-25": ["多方共同維護，已確認的紀錄難以任意改動，也可以循紀錄查歷史。這是題目採用的典型特性。", "地址未必直接顯示真實姓名，但交易歷史仍可能被追蹤。匿名程度和可追溯性不同。", "同時把難以任意改寫和可追溯兩項特徵倒過來了。", "保留了可追蹤性，卻把既有紀錄說成可任意更改。補登一筆更正和改掉舊帳不同。"], "1122-26": ["監理機關提出監理要求，也可能利用技術檢視申報資料。", "金融業者負責把法遵要求落實在交易與申報流程。", "原卷的使用者指一般終端客戶。客戶會受影響，但題目列的核心三方是監理、金融和科技業者。", "科技業者負責提供工具，例如自動整理申報資料的系統。"], "1122-27": ["若重點是減少重複登打、改善跨單位協作，才偏這一類。", "把不同來源的交易欄位統一，讓資料能一起讀取，是整合與標準化。", "題目說要當下判斷詐欺風險，對應從既有案例學習、預測新交易是否可疑。", "這裡已明確說出辨識風險的任務，依原卷分類應挑有預測與學習的那組。"], "1122-28": ["聲紋比對說話聲音的特徵，輸入是聲音。", "同樣看手指，但通常用近紅外線觀察皮下血管分布。", "題幹說手指表面的紋路，找的是指腹上紋線的分岔、端點等特徵。", "人臉辨識比對臉部影像的特徵，和手指無關。"], "1122-29": ["依原卷年度，愛金卡在專營電子支付機構範圍。不要只看它也有實體卡。", "一卡通雖有票證業務，原卷同樣把它列入電子支付機構。", "全盈支付是原卷列入的專營機構，名稱中的金融科技不改變這項分類。", "112 年考的是「連加網路商業」這個法人。日後即使品牌推出電子支付服務，也要看實際持照公司及年度。"], "1122-30": ["投資人保護看資訊揭露、申訴與權益救濟等制度。", "看到系統遭入侵或帳號遭盜用，先抓技術與資訊安全這條線索。", "若重點是假借款資料誘使人出資，才偏向詐欺。題幹強調網路系統遭攻擊。", "想拿回資金卻找不到人承接債權，才是變現困難。"], "1122-31": ["把錢存起來供日後使用，就是保存價值。", "轉帳或付款，讓錢從一個人移給另一個人。", "透過貸款取得目前可用的資金，日後再償還。", "前三項都回答客戶能做什麼。獲利是業者的經營目標，和客戶使用的基本功能不同。"], "1122-32": ["樣本要足夠，也要能代表實際要處理的情境，才能評估模型是否可靠。", "「完全取代」忽略了異常案件覆核、結果監督和責任歸屬。自動化仍要有人把關。", "先訂出可衡量的目標，例如減少多少人工整理時間，才知道導入是否有效。", "先小範圍試用、檢查錯誤，再決定是否擴大，可以控制影響範圍。"], "1122-33": ["不受臨櫃時間地點限制，顧客可以自行比較與填寫資料。", "通路成本若降低，部分商品可能較便宜。注意選項寫「可以」，沒有保證每張都便宜。", "保戶可登入平台查詢內容和狀態，這是數位通路的便利性。", "道德危險例如投保後降低防範意願。把投保流程搬到網路，並不會自然改變投保後的行為。"], "1122-34": ["這把名人當成受害者。題目說的是利用名人的知名度取信一般民眾。", "真有授權代言和盜用名人照片不同。這題的核心是冒名。", "這裡被冒充的是券商，受騙對象是名人，兩個角色都放反了。", "看到熟悉的名人照片容易放下戒心。詐騙者借用名人身分，誘導民眾投入資金。"], "1122-35": ["公有雲面向廣泛使用者。要登入帳號並不代表限定同一產業。", "私有雲供單一組織專用，題目是不同組織的會員共同使用。", "混合雲看是否整合不同雲端環境，題目沒有說把幾朵雲接在一起。", "社群雲的判準是多個組織有共同需求，例如同業共用符合法遵需求的環境。"], "1122-36": ["自建環境通常連硬體和執行環境都由自己照管，與題幹的分工不合。", "IaaS 租的是基礎設施，使用者通常還要管作業系統。", "PaaS 連執行環境都由供應商管理，使用者專心部署自己的程式。記「給我平台，我放程式」。", "SaaS 提供可直接使用的成品，例如網路信箱，使用者不用自行部署應用程式。"], "1122-37": ["依這份試卷選美國。可用美國平台 Kickstarter 幫助記憶，但平台例子不能證明所有集資史都始於美國。", "英國也有早期樂迷集資案例。若從個別活動談起源，和原卷採用的答案可能不同。", "中國也發展出網路集資平台，後來的市場規模不能用來判斷誰最早。", "有活躍的新創募資活動，不代表本題指定的起源國。這題按原卷記，勿把年份不明的說法當定論。"], "1122-38": ["出錢主要為支持理念，通常沒有約定取得等值商品。", "先集合訂單和資金，達標後交付商品或服務。看到「預購」就找取得實物回饋。", "出資換公司股權，重點在成為股東，和收到商品不同。", "出資形成借貸關係，按約定收回本金和利息，重點是償還。"], "1122-39": ["錯在「一定」。自動化可能節省人工作業費，平台也可能另收費，總成本要逐項比較。", "線上流程與較低的服務門檻，有機會接觸過去未使用傳統理財服務的人。", "個人可以自行檢視資訊、比較方案及下單，增加參與決策的機會。", "手機可以整合資訊、互動與分析工具，服務管道更有彈性。"], "1122-40": ["先了解客戶沒錯，但第二步就監控，這時投資組合還沒有建好。", "第一步就進入自動管理，連客戶的需求都還不知道。", "先了解客戶 B，再提建議 C，接著建立組合並交易 A，最後持續監控 D。", "監控放在最前面，還先給建議才問需求，兩個順序都反了。"], "1122-41": ["國際的三種都選到了，但漏了小包和包裹。兩者也不屬第 6 條限定遞送的文件。", "少了國際明信片、國際郵簡。跨境文件有例外，不能照國內明信片的規定判斷。", "包裹也可自行訂價。別因為包裹體積大就以為要另報核定。", "先排除跨境文件，再看小包、包裹都不在限定清單內，所以五項都由公司自行訂定。"], "1122-42": ["第 8 條有「非依法律」的前提。有法律依據才可能檢查、徵收或扣押。", "免稅有範圍。第 9 條針對遞送郵件業務及供該業務使用的公用物、單據，不能擴大到公司所有業務。", "原卷按郵政公用物理解。精讀第 4 條要補上「專供」中華郵政使用的條件，不能只看物品名稱。", "共同海損是海難中共同分擔的損失。第 9 條明定郵件不參與分擔。"], "1122-43": ["警察可以調查，但無權直接判處第 38 條的拘役或罰金。", "原卷給分的是 B。拾獲後若無故隱匿，可討論第 38 條，但交通部不能自行判刑。僅在家中尋獲也不足以直接認定犯罪。", "第 39 條的前提是誤收，例如郵差錯投到家裡。本題說在路上拾獲，事實不同。", "即使交通部是主管機關，也要先符合「誤收且故意不返還」。不能看見主管機關就跳過行為要件。"], "1122-44": ["第 20 條只點名存簿儲金的利息。請把「存簿」和「利息」一起圈起來。", "劃撥儲金是另一類帳戶，沒有列在這條免稅規定中。", "郵政儲金還包括定期、劃撥。拿整個大類替換存簿，就把範圍放大了。", "法條沒有把存簿利息免稅限在公司成立後五年。這個時間條件是多加的。"], "1122-45": ["要讓顧客在辦理業務的場所看得到利率，這是揭示地點的要求。", "利率用年率表示。先統一時間單位，才容易比較。", "未以年率為準，落在第 26 條第 1 款，罰鍰為 30 萬至 150 萬元。", "未揭示和未採年率在同一款，都是 30 萬至 150 萬。不能把未揭示換到 50 萬至 250 萬那一級。"], "1122-46": ["一人或一團體只開一戶存簿儲金，這是帳戶數量的規則。", "郵政公司負責擬訂，最後由交通部會同央行和金管會定之。擬案與定案分兩步。", "超過限額一般不計息，但這三種主體被列為例外。選項把一般規則套到了例外對象。", "憑儲金簿或約定方式隨時存提，是存簿儲金的定義。"], "1122-47": ["一個月是保險人「知道解除原因」後行使解除權的期間。本題從訂約或復效開始算。", "兩個月和法條中的一個月、兩年都不同。先核對起算事件，再看單位。", "從訂約或復效到事故只滿一年，尚未達本題的兩年限制。", "訂約或復效到事故發生已滿兩年，即使有前條的解除原因，也不得據此解除。"], "1122-48": ["要保人替別人投保，就查投保的人與被保障的人之間有沒有保險利益。", "受益人負責領取給付，這一組漏了風險發生在誰身上。", "這組漏掉訂契約的要保人，無法回答誰替誰投保。", "第 9 條只指定一對關係，沒有要求三人彼此都具保險利益。"], "1122-49": ["先以人壽保險為主，再附加健康或傷害保障。看到附約就想生病和受傷。", "傷害保險可以附加，但把人壽保險本身也放進附約清單就錯了。", "健康保險可以，另一個應是傷害保險，條文沒有列年金。", "傷害保險可以，年金不在這兩種附約內，還漏掉健康保險。"], "1122-50": ["要保人可以隨時聲明終止。終止向後生效，不會把以前的保障期間抹掉。", "停效後有兩年可申請復效。第一年當然也能申請，但把完整期限縮成一年就不正確。", "先要保險人同意，恢復效力的日期再回推到繳清應繳保費和利息的那一天。", "訂約和申請復效時都要據實回答書面詢問。免健康檢查並不免除這項義務。"], "1122-51": ["在限制範圍內測試，仍要事前評估風險、安排保護及補償措施。", "金融業者也有業務試辦途徑。看到金融創新，不要立即認定只能進沙盒。", "第 7 條要求評估風險與對策，沒有指定只重機率而輕金額。即使少見，單次損失很大仍要考慮。", "未涉及法律或法規命令禁止事項時，可依適用規定申請業務試辦。可以申請和自動獲准不同。"], "1122-52": ["靠順暢的開戶和操作流程吸引客戶，是體驗導向的模式。原卷接受 A。", "用轉帳等費用優惠吸引顧客，是價格競爭的一種。原卷也接受 B。", "「排除金融業者」過於絕對。可以有跨業股東，不能推論金融業一定不能參與。", "把支付、購物與銀行服務串在一起，讓顧客在同一環境完成多項需求。原卷也接受 D。"], "1122-53": ["先建模才開始收集資料，缺少訓練這個模型所需的樣本。", "本題指分析已取得的資料。事前能規劃要分析什麼，但實際分析要先有資料。", "先收集過去交易，分析特徵，再用資料訓練模型，最後預測新交易。", "把預測放在最前面。要先有資料和能運作的模型，才有預測依據。"], "1122-54": ["「不可以容忍」過於絕對。原始資料可能有錯，分析前要檢查、清理和驗證，並非放任錯誤。", "大量資料可用來觀察單靠少數樣本不易看出的趨勢。這是資料量的面向。", "來源可以同時包括交易明細、客服文字與影像，這是多樣性。", "原卷強調文字、影音等非結構化資料占重要地位。不同資料集比例可不同，大數據也能包含表格。"], "1122-55": ["用甲的公鑰加密，需要甲的私鑰才能解讀，和讓乙讀取的目的相反。", "這組是甲的金鑰。若要驗證甲的簽章會用到甲的公鑰，題目要保護的是訊息內容。", "先找收件人乙。甲用乙公開的金鑰加密，乙保留自己的私鑰來解密。", "順序倒了。乙的私鑰應由乙保管，甲寄出訊息時不需要取得它。"], "1122-56": ["人臉可當作身分驗證方式之一，仍須搭配適當保護措施。", "事先有合法取得的比對資料並串接服務系統，才可能辨認來客並提供對應服務。", "看板可以按估計的受眾類別調整顯示內容。這種分類不必然知道每人的姓名。", "錯在「無法」。連續畫面可估計停留時間及部分外觀特徵，但估計可能不準，也要注意個資與使用限制。"], "1122-57": ["原卷寫 NCF，通常要辨認的是 NFC。手機靠近感應機付款，屬近端支付。", "支付代碼可以替代實際卡號用於交易，減少商家接觸完整卡號的機會。", "在網銀 App 遠端繳費或轉帳，不必把手機靠近收款設備。使用手機不等於近端。", "HCE 是主機卡片模擬，可由主機端軟體處理，不以把卡片放進機內安全元件為必要條件。"], "1122-58": ["平台可事先揭露流程與風險供雙方評估。能看到風險不等於風險消失。", "除了銀行之外，媒合平台提供另一種找資金的途徑，仍可能借不到。", "出借形成債權，並非在銀行存款。平台媒合不代表保本，借款人不還款可能有損失。", "不同期限、利率和信用條件，讓出借人按風險承受能力選擇。"], "1122-59": ["多方保留一致的紀錄，有助核對資料是否變動。但不能因此省略個資保護和備份。", "把約定條件寫成程式，例如在收到可信的航班延誤資料後觸發理賠流程。", "即時分析靠資料處理和分析工具。可以與區塊鏈搭配，但不是共享帳本本身提供的分析能力。", "參與者可透過共享紀錄核對資金流向及理賠，這是互助保險平台可能的用途。"], "1122-60": ["虛擬資產服務商也有防制洗錢義務，不能靠網路營運就免除。", "本題問虛擬資產服務的洗錢防制，金融監理要看金管會，不能只因服務是數位的就選數位發展部。", "原卷用「實名」概括兩件事。業者須依規定辦理登記，建立客戶關係時要辨識並驗證身分。", "監控異常交易和確認身分各有目的，不能只看交易是否可疑就省略核身。"]})
Object.assign(explanations19,{"1122-1": "甲是向郵局交寄郵件，符合第 12 條的特別規定。這次交寄有效，不能推論甲做其他交易也都有效。", "1122-5": "先看損失原因，再看是哪種郵件。報值遇戰事不能求償。保價的例外是把不可抗力中的不補償情形縮到戰事，所以颱風與戰事要分開。", "1122-7": "發行要層轉行政院，廢止則由主管機關核定。廢止前一個月公告停售，廢止後六個月內可換新票。", "1122-12": "央行能停的是外匯業務的全部或一部，還要通知交通部。A 少了「外匯」，變成整家公司所有業務，所以只留 B、C。", "1122-16": "保證金＝實收資本總額 × 15%。假設實收資本為 100 萬元，就要繳存 15 萬元。", "1122-29": "這題按 112 年的法人名稱作答。品牌名稱和實際持照的公司要分開，別用今天看到的 App 名稱回推當年答案。", "1122-37": "這題依原卷選美國。題幹沒有區分早期集資活動和現代網路平台，遇到問歷史起源的題目要先看定義。", "1122-40": "先問需求，再給建議，成交後持續追蹤。字母換了位置也一樣，按「了解、建議、執行、監控」四步排列。", "1122-42": "第 9 條按用途限定免稅範圍。只有遞送郵件業務，以及供這項業務使用的郵政公用物和業務單據，不能擴成公司所有業務。", "1122-43": "原卷選 B，考點是拾獲後隱匿與誤收後故意不還的差別。第 38 條的拘役、罰金是刑罰，須由法院判處。第 39 條的罰鍰則是行政罰。", "1122-45": "年率與營業場所揭示都在第 9 條，違反其中一項都看第 26 條，罰鍰同為 30 萬至 150 萬元。", "1122-47": "知道解除原因後算一個月。從訂約或復效算到事故日則看兩年。這題問後者。", "1122-50": "停效後兩年內可申請復效。題目把期限縮成一年，所以選 B。終止和停效不同，別把兩者當成同一件事。", "1122-51": "第 7 條要求評估可能風險並安排對策，沒有說要輕忽曝險金額。機率低但可能損失很大，仍需要保護措施。", "1122-52": "原卷列的三種模式分別靠操作體驗、費用優惠、整合生活服務吸引顧客。C 的「排除金融業者」才是問題。", "1122-60": "原卷選 C。業者要辦理洗錢防制登記，並在建立業務關係時核實客戶身分。業者登記和客戶核身是兩件事。"})
Object.assign(related21,{"1122-3": ["0:4"], "1122-4": ["0:29"], "1122-5": ["0:29"], "1122-7": ["0:15", "0:16"], "1122-10": ["1:3"], "1122-19": ["2:15"], "1122-41": ["0:6"], "1122-42": ["0:8", "0:4"], "1122-43": ["0:39", "0:2"], "1122-45": ["1:9"], "1122-46": ["1:3"], "1122-47": ["2:15"], "1122-50": ["2:18", "2:15"], "1122-51": ["8:6"], "1122-60": ["3:8"]})
const guide22={"1122-1": ["甲做的是買禮物還是交寄？", "留意這個行為的對象是中華郵政。"], "1122-2": ["先確定兩套規定已經牴觸。", "再依是否跨境分開判斷，題目找錯誤說法。"], "1122-3": ["分清寄送和發行。", "找哪些物件本身就能證明已付郵資。"], "1122-4": ["把「函件」想成一個大抽屜。", "信函旁邊還有哪些並列的小格？找放錯格的選項。"], "1122-5": ["先分報值與保價。", "再看不可抗力那一款的但書特別保留了哪種災害。"], "1122-6": ["題目只說無法投遞。", "有沒有交代也無法退還？別跳過第一步。"], "1122-7": ["發行和廢止分兩條流程。", "比較最後核定的機關，再核對公告和換票的起點。"], "1122-8": ["先找匯票上的哪個日期啟動時效。", "這是受款人的兌領權，不是保險契約的請求權。"], "1122-9": ["想想怎樣才能單獨看出儲匯業務的盈虧。", "哪一類紀錄會列出這項業務的收入與支出？"], "1122-10": ["先找可以申請支票的帳戶。", "帳戶和支票的名稱有相同的兩個字。"], "1122-11": ["國內、國際是地區。", "題目問法定方式，不要把所有聽過的匯款方法都算進去。"], "1122-12": ["先圈出「外匯」。", "比較停全部業務與停全部外匯業務，還要找通知對象。"], "1122-13": ["把電匯先拿掉。", "看哪兩種是郵政自己使用的憑證。"], "1122-14": ["把選項分成轉存、投資和拆款。", "投資可再分股票和債券，別漏掉其中一類。"], "1122-15": ["繳足一年回答的是能否申請。", "借多少還要查這張保單已經累積的價值。"], "1122-16": ["先找要乘上百分比的基數。", "把實收資本想成 100 元，回想應繳存多少元。"], "1122-17": ["分清故意加害者與其他受益人。", "即使沒有造成死亡，也要檢查請求權是否保留。"], "1122-18": ["誰監督，誰承保？", "看出險後應由誰依契約給付。"], "1122-19": ["分開想體檢與回答健康問題。", "題目只問是否必須接受檢查。"], "1122-20": ["先鎖定「得為請求之日」。", "別套用復效或解除契約的期限。"], "1122-21": ["題目要找不合趨勢的一句。", "比較服務跨界和保護既有市場的方向。"], "1122-22": ["想像銀行把系統交給雲端廠商。", "從當機、違規、資料外洩和廠商管理各檢查一次。"], "1122-23": ["誰需要了解 AI 作出決定的理由？", "找談國際政策、沒有談如何說明結果的選項。"], "1122-24": ["問的是最終目的。", "想想分析完對決策有什麼用。"], "1122-25": ["想像多人共同保存同一本帳。", "可否追查交易，和能否知道本人姓名要分開。"], "1122-26": ["列出制定要求、實行要求、提供工具的三方。", "誰是一般服務對象？"], "1122-27": ["題目要在交易發生時判斷有沒有異常。", "哪一類能用過往案例推估新的風險？"], "1122-28": ["先看輸入的是聲音還是影像。", "如果都是手指，再分表面與皮下。"], "1122-29": ["先看試卷年度和法人全名。", "品牌相似的兩家公司不一定持有同一張執照。"], "1122-30": ["抓出造成損失的直接原因。", "是系統被入侵、借款人騙錢，還是無法變現？"], "1122-31": ["站在銀行客戶的角度看。", "找描述業者獲利、沒有描述客戶需求的選項。"], "1122-32": ["想一想模型判斷失準時誰負責。", "檢查選項有沒有把輔助工作說成全面替代。"], "1122-33": ["通路改變會直接改變哪些事情？", "想想投保後的行為會不會因為線上投保就改變。"], "1122-34": ["名人是受騙的人，還是被借用身分的人？", "再分清本人代言與身分被冒用。"], "1122-35": ["先數有幾個組織能用。", "看它們是否因共同需求而限定成員資格。"], "1122-36": ["找出供應商和使用者的分工界線。", "使用者還要管作業系統嗎？自己部署程式嗎？"], "1122-37": ["這題依原卷的國家分類作答。", "可借用 Kickstarter 所屬國家幫助回想。"], "1122-38": ["看支持者最後拿回什麼。", "預購通常換回商品，而非股份或利息。"], "1122-39": ["先找語氣過於肯定的地方。", "想一想自動化節省的成本，能否推論所有費用都上升。"], "1122-40": ["要提建議，得先知道什麼？", "有了實際投資組合才能持續監控。"], "1122-41": ["先看前三項有沒有跨境。", "剩下的小包、包裹是否在第 6 條限定名單？"], "1122-42": ["圈出免稅優惠所對應的業務。", "「遞送郵件」和「公司所有業務」範圍有多大？"], "1122-43": ["先分清路上拾獲和郵差投錯。", "原卷選項有爭議，答完記得看刑罰和行政罰的差別。"], "1122-44": ["題目問哪一種儲金的利息。", "比較大類與個別帳戶名稱。"], "1122-45": ["先確認利率用什麼單位、在哪揭示。", "兩種違規在同一款，對照罰鍰上下限。"], "1122-46": ["先看一般儲戶超過限額會怎樣。", "再讀最後一項的例外對象。"], "1122-47": ["起點是知道原因還是訂約、復效？", "題目終點是事故發生日，依這組起訖點選期間。"], "1122-48": ["先找訂立契約的人。", "再找風險發生在誰身上，不要只想誰拿錢。"], "1122-49": ["分開主約與附約。", "回想生病與意外受傷各對應哪一種保障。"], "1122-50": ["分清終止、停效和恢復效力。", "題目要找錯誤敘述，注意有沒有把申請期間縮短。"], "1122-51": ["先區分一般業務試辦和創新實驗。", "低機率事件如果損失很大，還能忽略嗎？"], "1122-52": ["本題問可能的經營特色。", "留意哪句把某類股東完全排除。"], "1122-53": ["還沒有資料時可以直接訓練嗎？", "模型建好後才有辦法拿它預測新資料。"], "1122-54": ["區分原始資料和清理後的資料。", "收進來有雜訊，跟分析時放任錯誤是兩回事。"], "1122-55": ["先找誰應該能讀到內容。", "收件人能公開哪把鑰匙，哪把要自己保管？"], "1122-56": ["靜態照片和連續影像能提供的資訊不同。", "能估計但有誤差，跟完全無法偵測一樣嗎？"], "1122-57": ["先看交易需不需要靠近感應設備。", "再分辨替代卡號的技術和手機模擬實體卡的技術。"], "1122-58": ["先問出借人取得的是存款還是債權。", "有人介紹借款人，是否就代表有人保證還款？"], "1122-59": ["把共同留存紀錄和分析資料分開。", "哪個任務需要另外的分析工具？"], "1122-60": ["先分平台業者和往來客戶。", "建立關係時的核身與事後監控都要考慮。"]}
const pairs22={"1122-1": 114208, "1122-3": 115202, "1122-4": 115243, "1122-5": 114202, "1122-6": 114204, "1122-7": 115202, "1122-9": 115211, "1122-10": 114212, "1122-11": 114211, "1122-12": 114209, "1122-13": 114211, "1122-14": 115245, "1122-15": 114215, "1122-16": 114251, "1122-19": 115214, "1122-21": 114219, "1122-23": 115222, "1122-24": 114223, "1122-25": 115224, "1122-26": 114226, "1122-27": 114227, "1122-28": 114228, "1122-30": 114232, "1122-31": 114233, "1122-32": 114254, "1122-33": 115232, "1122-34": 115233, "1122-35": 115235, "1122-36": 114238, "1122-37": 114239, "1122-38": 114259, "1122-39": 114260, "1122-40": 115239, "1122-41": 114242, "1122-44": 114210, "1122-45": 114245, "1122-46": 115212, "1122-49": 114213, "1122-50": 115250, "1122-52": 114253, "1122-53": 115254, "1122-54": 114223, "1122-56": 115227, "1122-57": 114230, "1122-58": 114231}
for(const q of Q)if(q[5]==='1122-51')q[7]='8:7'
function comparison16(q,v){
 const [s,t,o,a,e,g,kind]=q
 const rows=groups[g]
 let notes=notes16[g];if(notes&&q.optionOrder27)notes=q.optionOrder27.map(i=>notes[i]);let tip=g==='1051-3'?'產品看賣什麼，功能看做什麼，混合看分法，矩陣看向誰報告。':''
 if(rows){
  const correct=o[+a-1].split(' ／ ')
  notes=o.map(x=>{
   const parts=x.split(' ／ ')
   if(parts.length===2){
    return parts.map((p,i)=>{
     const [w,d]=rows.find(r=>r.includes(p))
     return (i?'②':'①')+(p===correct[i]?'符合':'不符')+'，'+(p===w?d:w)
    }).join('。')+'。'
   }
   const [w,d,c]=rows.find(r=>r.includes(x))
   return (x===w?d:w)+'。例子｜'+c.replace('___',w)
  })
 }
 if(!notes)return ''
 return '<details class="compare16" '+(g==='1051-3'||g==='1051-13'||g==='1122-43'||g==='1050-8'||a.length>1||v&&!a.includes(v)?'open':'')+'><summary>四個選項一起學</summary>'+
 (tip?'<p class="cue15">'+tip+'</p>':'')+notes.map((note,i)=>{
  const ok=a.includes(i+1)
  const label=o[i]
  return '<div class="option16"><strong>'+abc[i]+'　'+esc(label)+'</strong>'+(ok?'<small>本題答案</small>':v==i+1?'<small>妳選的</small>':'')+'<p>'+esc(note)+'</p></div>'
 }).join('')+'</details>'
}

const supplement25={"1090":{"paper":["https://drive.google.com/file/d/1R2UODS9SouVtbuQwv8CSFMqD8_ZQQDZD/view","861035f942dff75a853a211f0a9bc2d9dab6ef2f2bdf5182c7f41579253a5050",{"1":["4"],"2":["2"],"3":["3"],"4":["4"],"5":["1"],"6":["3"],"7":["4"],"8":["3"],"9":["1"],"10":["2"],"11":["2"],"12":["3"],"13":["3"],"14":["1"],"15":["2"],"16":["2"],"17":["1"],"18":["1"],"19":["2"],"20":["3"],"21":["2"],"22":["4"],"23":["3"],"24":["1"],"25":["3"],"26":["1"],"27":["4"],"28":["2"],"29":["3"],"30":["3"],"31":["2"],"32":["3"],"33":["2"],"34":["4"],"35":["1"]}],"rows":[["作者把春天比作講究對偶、辭藻的駢儷文，把夏天比作簡潔的絕句。都市裡各式聲音連綿不斷，日常忙碌讓人沒有留意自然的聲音，她想起許由洗耳的故事，希望洗去耳中日常的雜音。某天上文學史課時，教室外忽然傳來群蟬一齊鳴叫的聲音，彷彿浪潮湧來，隨即又歸於安靜。她這才意識到夏天已至，並重新體會自然聲音的韻味：如果肯用心聽，大自然就是最寬廣的音響空間。","下列事物，何者最有可能是作者心中「春天」與「夏天」差異的原因？","草木的繁盛","天色的晴朗","雨量的豐沛","蟬聲的韻味","作者在忙碌生活中忽略蟬鳴，直到課堂上突然聽見群蟬，才意識到夏天。文章以聽覺連結季節，草木、雨量、天色都不是這段對比的焦點。",true],["作者把春天比作講究對偶、辭藻的駢儷文，把夏天比作簡潔的絕句。都市裡各式聲音連綿不斷，日常忙碌讓人沒有留意自然的聲音，她想起許由洗耳的故事，希望洗去耳中日常的雜音。某天上文學史課時，教室外忽然傳來群蟬一齊鳴叫的聲音，彷彿浪潮湧來，隨即又歸於安靜。她這才意識到夏天已至，並重新體會自然聲音的韻味：如果肯用心聽，大自然就是最寬廣的音響空間。","下列何者非屬「駢儷文」文體上的特色？","對偶工整","押韻嚴謹","富含典故","詞藻華美","駢文重對偶、用典、辭藻與聲律節奏，但不是必須嚴格押韻的詩歌。注意題目問「非屬」；對偶工整、用典與華麗詞藻都是典型特色。",true],["作者把春天比作講究對偶、辭藻的駢儷文，把夏天比作簡潔的絕句。都市裡各式聲音連綿不斷，日常忙碌讓人沒有留意自然的聲音，她想起許由洗耳的故事，希望洗去耳中日常的雜音。某天上文學史課時，教室外忽然傳來群蟬一齊鳴叫的聲音，彷彿浪潮湧來，隨即又歸於安靜。她這才意識到夏天已至，並重新體會自然聲音的韻味：如果肯用心聽，大自然就是最寬廣的音響空間。","依上文，作者希望洗去耳中日常雜音，含意為何？","現代河川污染情況嚴重，已難覓得清澈溪流","人的聽力會漸漸老化，以清澈河水洗淨耳朵可以對抗老化","以古代許由「為隔離世俗雜音而洗耳」的典故來表達無奈","酷愛親近清澈河水，激發以水洗耳的創意","洗耳在這裡是比喻：日常噪音使作者失去感受自然的能力，想隔開世俗聲音、重新聆聽。不是河川污染、治療老化，也不是字面的洗耳。",true],["作者把春天比作講究對偶、辭藻的駢儷文，把夏天比作簡潔的絕句。都市裡各式聲音連綿不斷，日常忙碌讓人沒有留意自然的聲音，她想起許由洗耳的故事，希望洗去耳中日常的雜音。某天上文學史課時，教室外忽然傳來群蟬一齊鳴叫的聲音，彷彿浪潮湧來，隨即又歸於安靜。她這才意識到夏天已至，並重新體會自然聲音的韻味：如果肯用心聽，大自然就是最寬廣的音響空間。","依上文，作者發現夏天的來臨是在下列何種情況之下？","評點文學史的時候","看海浪跌向沙灘的時候","聽朋友在耳邊說祕密的時候","在教室被蟬叫聲包圍的時候","關鍵是上文學史課時，群蟬忽然一起鳴叫。其他選項把文章比喻或先前的日常經驗誤當成發現夏天的情境。",true],["作者把春天比作講究對偶、辭藻的駢儷文，把夏天比作簡潔的絕句。都市裡各式聲音連綿不斷，日常忙碌讓人沒有留意自然的聲音，她想起許由洗耳的故事，希望洗去耳中日常的雜音。某天上文學史課時，教室外忽然傳來群蟬一齊鳴叫的聲音，彷彿浪潮湧來，隨即又歸於安靜。她這才意識到夏天已至，並重新體會自然聲音的韻味：如果肯用心聽，大自然就是最寬廣的音響空間。","下列敘述，何者符合本段文章主旨？","聆聽也是藝術。大自然的寬闊是最佳的音響設備","歷代絕句作品蘊藏作者無限的生命樂章","季節的門檻隨時在人的身邊展現","四面楚歌時，更容易看清自己的軟弱","作者從習慣忽略環境聲音到專心聽見蟬鳴，感受到自然的節奏。主旨重在重新學會聆聽，而非詩歌研究或人性軟弱。",true],["余昔少年讀書,竊嘗怪顏子以簞食瓢飲,居於陋巷,人不堪其憂,顏子不改其樂。私以為雖不欲仕,然抱關擊柝,尚可自養,而不害於學,何至困辱貧窶自苦如此!及來筠州,勤勞鹽米之間,無一日之休,雖欲棄塵垢,解羈縶,自放於道德之場,而事每劫而留之。然後知顏子之所以甘心貧賤,不肯求斗升之祿以自給者,良以其害於學故也。(蘇轍〈東軒記〉)","下列敘述何者最接近作者在少年時期讀書時，對顏回「簞食瓢飲，居於陋巷」的看法？","不以為意","立志效法","不以為然","充滿好奇","「竊嘗怪」表示起初覺得奇怪，後面反問何必自苦，表明不贊同顏回甘於貧窮。後來的理解不能倒推成少年時已立志效法。",false],["余昔少年讀書,竊嘗怪顏子以簞食瓢飲,居於陋巷,人不堪其憂,顏子不改其樂。私以為雖不欲仕,然抱關擊柝,尚可自養,而不害於學,何至困辱貧窶自苦如此!及來筠州,勤勞鹽米之間,無一日之休,雖欲棄塵垢,解羈縶,自放於道德之場,而事每劫而留之。然後知顏子之所以甘心貧賤,不肯求斗升之祿以自給者,良以其害於學故也。(蘇轍〈東軒記〉)","「抱關擊柝」的意思為何？","戍守邊疆的士兵","衙門掌管秩序的差役","慶典時演奏音樂的樂工","守門和巡夜報更的小吏","抱關是守門，擊柝是敲木梆巡夜報更，合指基層小吏的工作。作者認為即使做小吏也能養活自己並讀書。",false],["余昔少年讀書,竊嘗怪顏子以簞食瓢飲,居於陋巷,人不堪其憂,顏子不改其樂。私以為雖不欲仕,然抱關擊柝,尚可自養,而不害於學,何至困辱貧窶自苦如此!及來筠州,勤勞鹽米之間,無一日之休,雖欲棄塵垢,解羈縶,自放於道德之場,而事每劫而留之。然後知顏子之所以甘心貧賤,不肯求斗升之祿以自給者,良以其害於學故也。(蘇轍〈東軒記〉)","依上文，作者到了筠州，不曾經歷過的事情為何？","處理鹽務","管理米糧","打掃街道","公務纏身","「勤勞鹽米之間，無一日之休」說明鹽務、米糧與公務繁重，但未提打掃街道。題目問沒有經歷者。",false],["余昔少年讀書,竊嘗怪顏子以簞食瓢飲,居於陋巷,人不堪其憂,顏子不改其樂。私以為雖不欲仕,然抱關擊柝,尚可自養,而不害於學,何至困辱貧窶自苦如此!及來筠州,勤勞鹽米之間,無一日之休,雖欲棄塵垢,解羈縶,自放於道德之場,而事每劫而留之。然後知顏子之所以甘心貧賤,不肯求斗升之祿以自給者,良以其害於學故也。(蘇轍〈東軒記〉)","「解羈縶」的意思為何？","解除牽絆","釋放囚犯","打開門戶","綑好韁繩","羈為馬的絡頭，縶為繫絆；合用引申為束縛。解除俗務牽絆才能自由追求學問，不是釋放被拘禁者。",false],["余昔少年讀書,竊嘗怪顏子以簞食瓢飲,居於陋巷,人不堪其憂,顏子不改其樂。私以為雖不欲仕,然抱關擊柝,尚可自養,而不害於學,何至困辱貧窶自苦如此!及來筠州,勤勞鹽米之間,無一日之休,雖欲棄塵垢,解羈縶,自放於道德之場,而事每劫而留之。然後知顏子之所以甘心貧賤,不肯求斗升之祿以自給者,良以其害於學故也。(蘇轍〈東軒記〉)","下列敘述，何者符合本文主旨？","道德放任的人，最後會導致盜劫的行為","生活上的俗務，往往會阻礙進德修業的努力","唯有甘心貧窮的人，才能養成勤勞的生活習慣","貧窮並不可怕，害怕貧窮才是真正可怕之事","蘇轍親歷繁忙俗務後，才理解顏回寧可貧窮求學。文章對比生計負擔與修道學習，重點是俗務可能妨礙進德修業。",false],["","An oversupply of bananas has caused a great drop in prices. The government is urging purchase to ease the farmers’ ______.","actions","worries","degrees","bargains","ease 是減輕；價格下跌使農民擔心，worries 是憂慮。actions 行動、degrees 程度或學位、bargains 便宜貨都不合語境。",false],["","The foreigner has studied Taiwanese hard in the hope of speaking it ______ and making friends with the locals.","frankly","friendly","fluently","formally","修飾 speaking 需副詞，fluently 流利地。frankly 坦白地，friendly 友善的（形容詞），formally 正式地。學語言與當地人交朋友最符合流利。",false],["","I just know there will be a meeting tomorrow, but I don’t know the ______ time when it will take place.","common","normal","specific","general","知道有會議但不知道確切時間，specific 是具體、特定的；common 普通、normal 正常、general 一般的，與「確切」相反。",false],["","My parents plan to live in the countryside and enjoy a relaxing ______ life when they become old.","rural","minor","urban","hectic","countryside 是鄉村，rural 即鄉村的；urban 城市的、hectic 忙亂的、minor 次要的。relaxing 與 rural 互相呼應。",false],["","Lily ______ in fright the moment she saw a seagull flying toward her to snatch the food in her hand.","chuckled","screamed","quarreled","expanded","in fright 表示恐懼；scream 是尖叫。chuckle 輕笑、quarrel 爭吵、expand 擴大，均非驚嚇時的反應。",false],["","The teacher is ______ the possibility of effective teaching. So far, she has tried videos and field trips.","avoiding","exploring","removing","predicting","explore the possibility 表示探索可能性；老師已試過影片和校外教學，正在找有效方法。avoid 避免、remove 移除、predict 預測。",false],["","If you want to be happy, do not _____ in the past or worry about the future. Just focus on living fully in the present.","dwell","gather","appear","escape","dwell in/on the past 意為沉溺過去（更常見 dwell on the past）；後面對照擔心未來與活在當下。gather 聚集、appear 出現、escape 逃離。",false],["","An e-payment makes ______ possible to do our shopping without the use of checks or cash. What a great convenience!","it","us","one","that","make it possible to + V 是固定句型，it 形式受詞，真正受詞是後面的不定詞。us、one、that 無法在此承接該句型。",false],["","Mr. Chen expects his kids to spend time ______ their hobbies rather than use their phones all day.","pursue","pursuing","to pursue","which pursues","spend time + V-ing 表示花時間做某事；pursue hobbies 是從事興趣。不能在此直接接原形、不定詞或關係子句。",false],["","As soon as the noisy flock of tourists came into the museum, they ______ by the guard right away.","hushed","had hushed","were hushed","were hushing","by the guard 表明旅行者是被警衛要求安靜；過去式 came 對應 were hushed（被動語態）。hushed 或 were hushing 都是主動。",false],["","Many people feel more relaxed riding their bikes along the country roads than ______ in big cities.","bikes","biking","to bike","go biking","than 前後結構宜平行：riding 對應 biking 兩個動名詞；不是名詞 bikes 或不定詞 to bike。",false],["","In the orientation, the coach gave all the participants two minutes to briefly introduce ______ to the whole class.","them","theirs","oneself","themselves","introduce oneself 是自我介紹。participants 為複數人，故用 themselves；them 是受格、theirs 所有格代名詞，oneself 為泛稱單數。",false],["","Endorphins are ______ the body produces after you get some exercise. These chemicals give you a sense of happiness.","how","that","what","which","what = the thing(s) that，在句中引導名詞子句「身體產生的物質」。how 問方式；that、which 在此沒有先行詞。",false],["","My mom gets up early every day ______ she can get our breakfast ready before we leave for school.","so that","in case","so as to","in order to","so that + 完整子句表目的。後面 she can 是主詞和動詞；so as to、in order to 應接原形動詞，in case 表以防萬一。",false],["","Mr. Lee used to eat lots of junk food, but recently for the sake of his health, he ______ the bad habit and looks thinner now.","was kicked","will kick","has kicked","had kicked","recently 與現在看起來較瘦表示先前改變延續到現在，使用現在完成式 has kicked。kick a habit 意為戒掉習慣。",false],["In March 2020, as the pandemic worsened, organizers delayed Tokyo’s Olympic Games until 2021. The event, [26] scheduled for that summer, was moved to July and August the next year. The [27] followed discussions between Japan and the International Olympic Committee. Their leaders agreed that the Games might offer hope [28] the flame might become a sign of better days ahead. [29] the announcement disappointed fans, few were shocked. This would be the first Olympic Games to [30]. Three earlier editions had been cancelled due to world wars.","請選出第 26 格最合適的答案。","originally","reasonably","particularly","fortunately","原訂夏季開幕、後來延期的時間對比，originally 是原本；reasonably 合理地、particularly 特別地、fortunately 幸運地。",true],["In March 2020, as the pandemic worsened, organizers delayed Tokyo’s Olympic Games until 2021. The event, [26] scheduled for that summer, was moved to July and August the next year. The [27] followed discussions between Japan and the International Olympic Committee. Their leaders agreed that the Games might offer hope [28] the flame might become a sign of better days ahead. [29] the announcement disappointed fans, few were shocked. This would be the first Olympic Games to [30]. Three earlier editions had been cancelled due to world wars.","請選出第 27 格最合適的答案。","disease","kickoff","concept","decision","延期是作出的決定，decision 可接 was announced。disease 疾病、kickoff 開始、concept 概念都不符合消息內容。",true],["In March 2020, as the pandemic worsened, organizers delayed Tokyo’s Olympic Games until 2021. The event, [26] scheduled for that summer, was moved to July and August the next year. The [27] followed discussions between Japan and the International Olympic Committee. Their leaders agreed that the Games might offer hope [28] the flame might become a sign of better days ahead. [29] the announcement disappointed fans, few were shocked. This would be the first Olympic Games to [30]. Three earlier editions had been cancelled due to world wars.","請選出第 28 格最合適的答案。","with that","and that","which","on which","兩個 that 子句並列，第一個 that 接 agreed，第二個以 and that 連接；which 會變成關係子句。",true],["In March 2020, as the pandemic worsened, organizers delayed Tokyo’s Olympic Games until 2021. The event, [26] scheduled for that summer, was moved to July and August the next year. The [27] followed discussions between Japan and the International Olympic Committee. Their leaders agreed that the Games might offer hope [28] the flame might become a sign of better days ahead. [29] the announcement disappointed fans, few were shocked. This would be the first Olympic Games to [30]. Three earlier editions had been cancelled due to world wars.","請選出第 29 格最合適的答案。","Since","Where","Though","Despite","Though 引導讓步，雖失望卻不意外。Despite 後接名詞或動名詞，不能直接接完整句；Since 表原因或時間。",true],["In March 2020, as the pandemic worsened, organizers delayed Tokyo’s Olympic Games until 2021. The event, [26] scheduled for that summer, was moved to July and August the next year. The [27] followed discussions between Japan and the International Olympic Committee. Their leaders agreed that the Games might offer hope [28] the flame might become a sign of better days ahead. [29] the announcement disappointed fans, few were shocked. This would be the first Olympic Games to [30]. Three earlier editions had been cancelled due to world wars.","請選出第 30 格最合適的答案。","postpone","postponing","be postponed","have postponed","奧運是被延期而非主動推遲，因此 to 後用 be postponed（不定詞被動）。",true],["An annular eclipse occurs when the moon blocks the center of the sun but a bright rim remains. This article discusses two events: June 2020 and June 2039. Taiwan witnessed the first but lies outside the path of the latter.\n\nOn June 21, 2020, sunny conditions encouraged many people around Taiwan to gather outdoors, wearing protective viewing glasses. Several regions, including Chiayi, saw the entire sequence.\n\nIn Chiayi, a short ring-of-fire phase created a spectacle that drew visitors from other areas. Bus travel to the city increased compared with the previous weekend. Taipei saw only a partial eclipse. Its astronomical museum reported about 10,000 visitors, and a representative said an annular eclipse with a similarly large fraction covered would not be seen in Taiwan again until 2215. Those who missed it can view our school’s recording and educational resources online.","What does “the latter” refer to in the first paragraph?","The annular solar eclipse in 2020.","The annular solar eclipse in 2039.","The ring of fire around the moon.","The path that is shaded by the moon.","the latter 指兩者之後者，文中先提 2020 再提 2039，因此指 2039 年日環食。",true],["An annular eclipse occurs when the moon blocks the center of the sun but a bright rim remains. This article discusses two events: June 2020 and June 2039. Taiwan witnessed the first but lies outside the path of the latter.\n\nOn June 21, 2020, sunny conditions encouraged many people around Taiwan to gather outdoors, wearing protective viewing glasses. Several regions, including Chiayi, saw the entire sequence.\n\nIn Chiayi, a short ring-of-fire phase created a spectacle that drew visitors from other areas. Bus travel to the city increased compared with the previous weekend. Taipei saw only a partial eclipse. Its astronomical museum reported about 10,000 visitors, and a representative said an annular eclipse with a similarly large fraction covered would not be seen in Taiwan again until 2215. Those who missed it can view our school’s recording and educational resources online.","Which of the following is true about the 2020 eclipse in Taiwan?","It happened on different days from city to city.","Many cities couldn’t see the eclipse due to a bad weather.","People watched it with some eye protection.","Only in Chiayi did people see the entire process of the eclipse.","文中提到使用護眼設備觀賞。各地同日、天氣多晴，且不只嘉義可見完整過程。",true],["An annular eclipse occurs when the moon blocks the center of the sun but a bright rim remains. This article discusses two events: June 2020 and June 2039. Taiwan witnessed the first but lies outside the path of the latter.\n\nOn June 21, 2020, sunny conditions encouraged many people around Taiwan to gather outdoors, wearing protective viewing glasses. Several regions, including Chiayi, saw the entire sequence.\n\nIn Chiayi, a short ring-of-fire phase created a spectacle that drew visitors from other areas. Bus travel to the city increased compared with the previous weekend. Taipei saw only a partial eclipse. Its astronomical museum reported about 10,000 visitors, and a representative said an annular eclipse with a similarly large fraction covered would not be seen in Taiwan again until 2215. Those who missed it can view our school’s recording and educational resources online.","Which of the following is closest in meaning to the word “spectacle” in the third paragraph?","Time.","Scene.","Traffic.","Darkness.","spectacle 指值得觀看的景象；scene 最接近。time 時間、traffic 交通、darkness 黑暗。",true],["An annular eclipse occurs when the moon blocks the center of the sun but a bright rim remains. This article discusses two events: June 2020 and June 2039. Taiwan witnessed the first but lies outside the path of the latter.\n\nOn June 21, 2020, sunny conditions encouraged many people around Taiwan to gather outdoors, wearing protective viewing glasses. Several regions, including Chiayi, saw the entire sequence.\n\nIn Chiayi, a short ring-of-fire phase created a spectacle that drew visitors from other areas. Bus travel to the city increased compared with the previous weekend. Taipei saw only a partial eclipse. Its astronomical museum reported about 10,000 visitors, and a representative said an annular eclipse with a similarly large fraction covered would not be seen in Taiwan again until 2215. Those who missed it can view our school’s recording and educational resources online.","What do we learn from Taipei Astronomical Museum?","People saw a perfect annular eclipse in Taipei in 2020.","People in Taipei saw a total solar eclipse on June 21, 2009.","As many as ten thousand people visit the museum every year.","The next annular eclipse covering a similarly large part of the sun in Taiwan is 195 years from 2020.","由 2215 − 2020 = 195 年可知 D。注意這裡限於遮蔽比例相近的日環食，不能擴大為所有日環食。A 把台北偏食說成環食；B 沒有文中證據；C 把當天人數誤說成每年。材料及 D 已調整以維持此範圍。",true],["An annular eclipse occurs when the moon blocks the center of the sun but a bright rim remains. This article discusses two events: June 2020 and June 2039. Taiwan witnessed the first but lies outside the path of the latter.\n\nOn June 21, 2020, sunny conditions encouraged many people around Taiwan to gather outdoors, wearing protective viewing glasses. Several regions, including Chiayi, saw the entire sequence.\n\nIn Chiayi, a short ring-of-fire phase created a spectacle that drew visitors from other areas. Bus travel to the city increased compared with the previous weekend. Taipei saw only a partial eclipse. Its astronomical museum reported about 10,000 visitors, and a representative said an annular eclipse with a similarly large fraction covered would not be seen in Taiwan again until 2215. Those who missed it can view our school’s recording and educational resources online.","Who is most likely to be the writer of this article?","A school teacher.","A travel magazine editor.","A Taipei Astronomical Museum official.","A YouTuber who streams eclipses online.","結尾邀讀者造訪「我們學校」網站，因此推測作者是學校教師；前文引用天文館資訊不表示作者任職天文館。",true]],"refs":{}},"1091":{"paper":["https://drive.google.com/file/d/1J1_gxX98lmn9h25Ln4yEwLK2hIGeA-a0/view","cb1fbf7143f6e56ac8a2a2c804a1475632e8a3dc3107f938b215d336988c3f24",{"1":["1"],"2":["1"],"3":["4"],"4":["1"],"5":["1"],"6":["1"],"7":["3"],"8":["4"],"9":["2"],"10":["3"],"11":["2"],"12":["3"],"13":["2"],"14":["1"],"15":["1"],"16":["2"],"17":["1"],"18":["1"],"19":["3"],"20":["1"],"21":["2"],"22":["4"],"23":["2"],"24":["1"],"25":["2"],"26":["2"],"27":["2"],"28":["2"],"29":["1"],"30":["1"],"31":["2"],"32":["1"],"33":["3"],"34":["3"],"35":["3"],"36":["4"],"37":["4"],"38":["2"],"39":["3"],"40":["3"],"41":["1"],"42":["4"],"43":["1"],"44":["4"],"45":["1"],"46":["1"],"47":["1"],"48":["4"],"49":["4"],"50":["1"],"51":["1"],"52":["3"],"53":["2"],"54":["4"],"55":["1"],"56":["3"],"57":["1"],"58":["2"],"59":["3"],"60":["4"]}],"rows":[["","「行銷組合(marketing mix)」四個基本要素，包括產品(product)、定價(pricing)、通路(place)及下列何者？","促銷(promotion)","定位(positioning)","人員(people)","程序(process)","4P＝Product 產品、Price 價格、Place 通路、Promotion 促銷。促銷負責將商品訊息傳給目標市場，例如廣告或活動。",false],["","企業的「應付帳款」屬於下列何者？","企業的負債","企業的業主權益","企業的長期資產","企業的資產","應付帳款是已購貨或接受服務、尚未付款的義務，列流動負債；應收帳款才是別人欠企業的資產。",false],["","下列何者代表「企業的所有權」？","基金","公債","債權","股票","股票代表股東對公司所有權的持分；債券代表債權，並不因持有債券而成為股東。",false],["","「消費者購買決策過程或步驟」，始於下列何者？","問題/需求的確認","資訊搜尋","方案評估","購買決策","消費者先察覺需求或現況落差，才搜尋資訊、評估替代方案、購買與購後評價。",false],["","「詳列企業的收入與費用，最終得出一個反映企業年度盈餘或虧損」的財務報表，是指下列何者？","損益表","權益變動表","現金流量表","資產負債表","損益表呈現一段期間收入減費用的結果。資產負債表是某一時點的財務狀況，現金流量表看現金流入流出。",false],["","有關「零售商與批發商」的敘述，下列何者正確？","零售商是將產品直接賣給最終消費者的中間商","零售商是將產品直接賣給其他企業，以便轉售給最終消費者的中間商","批發商是將產品直接賣給最終消費者的中間商","批發商是零售商","零售賣給最終消費者；批發主要賣給零售商或其他企業。判斷重點是買方用途，不是商店大小。",false],["","下列何者是「公司型態企業」的優點？","無限債務清償責任","公司的延續性，受創辦人或業主壽命的影響","有限債務清償責任","不容易籌募到資金","公司型態股東通常以出資額為限承擔責任，與獨資或普通合夥的無限責任不同；公司仍對自身債務負責。",false],["","產品生命週期可分為導入期、成長期、成熟期與衰退期。下列何者銷售量與獲利持續下滑？","導入期","成長期","成熟期","衰退期","衰退期是銷量與獲利下降；成熟期成長放慢但不一定下降，成長期上升，導入期初上市。",false],["","監控、比較、與修正活動的過程，稱之為下列何者？","計劃","控制","協調","領導","控制的三步是衡量實績、與標準比較、採取修正。規劃訂目標、組織分工、領導帶人。",false],["","下列何者之進行為高階管理者的主要責任？","作業性計畫","功能性計畫","策略性計畫","重複性計畫","高階主管負責全企業長期方向與資源安排，中階著重戰術轉譯，基層執行日常作業。",false],["","企業面臨潛在競爭者的挑戰是屬於何種環境因素？","內在環境","產業環境","總體環境","國際環境","潛在競爭者屬產業環境（五力之一），不是企業內部能力或總體經濟環境。",false],["","下列何者非屬計畫經濟的特徵？","通常會建立中長期計畫","工廠的生產計畫是由政府做規劃的","交易的價格是由供需所決定的","工廠會根據政府設定的盈餘目標規劃生產的目標","計畫經濟由政府計畫配置資源和價格，市場經濟才由供需形成價格。題目找不屬計畫經濟者。",false],["","策略聯盟和合資，係指下列何者？","兩家或更多個別公司之間的非正式協議，公司仍需獨力奮戰成長","暫時集結了不同獨立公司的網路，透過資訊科技的結合，以分享技術、攤銷成本，並進入彼此的市場","兩家或更多個別公司之間的正式協議，透過互補讓參與的個別公司受益","將營運範疇拓展到相關或無關的產品或市場區隔，能幫助企業分散風險","策略聯盟是企業保有獨立性合作共享資源；合資另常共同出資設立組織。原卷選項強調技術、成本和市場共享，並非所有聯盟一定靠資訊科技。",false],["","有關當代管理者對於社會責任之敘述，下列何者錯誤？","管理者除了追求利潤最大以外並沒有其他的責任","社會責任的承擔有助於提升形象","社會責任的承擔對於社會大眾的福祉可以有所提升","企業承擔社會責任並不一定需要花費高昂的成本","社會責任包括對員工、顧客、社區、環境等利害關係人的責任，不能只看利潤最大化。",false],["","下列何者係指「評估組織的優勢與劣勢及評估環境的機會與威脅的程序」？","SWOT 分析","組織分析","目標分析","定位分析","SWOT：S 優勢、W 劣勢是內部；O 機會、T 威脅是外部。整合內外部情況形成策略。",false],["","有關「決策」的敘述，下列何者錯誤？","決策是指從解決問題的可行方案中，做出選擇","制定決策的範圍很狹隘，只有在大型企業進行商業行為時才會發生","決策一般可分為例行性決策與非例行性決策","在制定決策的過程中，必然會有資訊不完整的風險與不確定性","決策是在多個可行方案中選擇，個人、小組、小企業及各層管理者都會做，不是大型企業專屬。",false],["","一位管理者監督管轄部屬的人數，稱之為何？","控制幅度","指揮鏈","分工化的程度","權力的大小","控制幅度是直接向同一主管報告的部屬人數；大幅度較扁平，窄幅度通常需較多層級。",false],["","高階主管擁有較多之權力，其組織偏向：","集權","分權","平權","下放權力","集權指決策權集中高層；分權是適度下授。看權力在哪裡，不是看組織人數。",false],["","控制過程的第一個步驟是下列何者？","衡量績效","採取管理行動","建立標準","將實際績效與標準進行比較","先有可衡量標準，再量實績、比差距、修正。沒有標準就無法判斷是否達成。",false],["","近代的組織為求生存以順應趨勢而進行組織變革，下列何者非屬組織變革的類型？","公司名稱的改變","組織結構的改變","技術的改變","人員的改變","常見組織變革類型為結構、技術、人員等；更改名稱本身不等於這些實質變革。",false],["","激勵理論中，以自己之投入與產出與他人投入與產出相比，稱為：","期望理論","公平理論","雙因子理論","內容理論","公平理論比較個人報酬／投入與參考對象的比例；期望理論則比較努力、績效與報酬的連結。",false],["","下列何者非屬平衡計分卡的績效衡量指標？","財務指標","顧客指標","內部流程指標","銷售指標","平衡計分卡四構面是財務、顧客、內部流程、學習成長；銷售可放在財務或顧客構面，不是第五個獨立構面。",false],["","「列出為成功完成某項工作，員工需具備的資格條件」係指下列何者？","工作分析(Job Analysis)","工作規範(Job Specification)","工作說明書(Job Description)","工作設計(Job Design)","工作規範描述任職者的技能、學歷等資格；工作說明書描述職務內容與責任。",false],["","下列何者是創新企業先行者的缺點？","競爭者爭相模仿","擁有產業領導者的聲譽","控制稀少資源","建立顧客忠誠度的好機會","先行者可能搶得市場，但需承擔試錯成本，也可能被後進者模仿或改善，先行並非永遠領先。",false],["","下列何者非屬在建立控制標準時所需注意的原則？","控制標準必須能被衡量","控制標準需與經理人的利益一致","控制標準必須公平合理","控制標準的設計必須有助於績效的提升","控制標準應符合組織目標、可衡量且可實行，不應以經理個人利益為基準。",false],["","今日所盛行的專業分工的概念，最早出現在亞當‧史密斯的哪一本著作中？","科學管理的原則","國富論","效率的十二原則","一般管理與工業管理","亞當史密斯在《國富論》中以製針分工說明專業化提升生產力；不是泰勒的時間研究作品。",false],["","隨著管理者在組織中職位晉升，何項能力會越來越重要？","人際能力","概念化能力","技術能力","電腦操作能力","層級愈高愈需整體視野的概念化能力；技術能力通常基層較重要，人際能力各層都需要。",false],["","資產負債表中三大項目之間的關係為何？","資產+負債＝股東權益","資產-負債＝股東權益","資產+股東權益＝負債","股東權益-負債＝資產","會計恆等式：資產＝負債＋股東權益，移項即資產減負債等於股東權益。",false],["","製造商透過自設的官網直接將產品賣給消費者，屬於何種行銷通路？","零階通路","一階通路","二階通路","三階通路","零階通路沒有中間商：製造商直接賣顧客。一階通常一個中間商，依此類推。",false],["","某企業內部的一條產品線，獨立面對某特定產業內的競爭，必須單獨規劃本身的經營策略，以追求在該產業內的競爭優勢。這條產品線可稱為何？","策略事業單位","策略聯盟","內部創業","研發團隊","策略事業單位有可辨識市場和競爭者，能獨立規劃策略；不是所有產品線必然構成 SBU。",false],["","在組織內分屬不同單位或部門、且地位或層級不相同的人員彼此之間的溝通，稱為：","水平溝通","斜向溝通","向上溝通","向下溝通","同部門上下層是垂直，同層跨部門是水平；不同部門又不同層級是斜向。",false],["","企業以低價格作為競爭的主要手段，追求生產上的規模經濟，對成本嚴格控制，是何種競爭策略？","全面成本領導策略","差異化策略","集中策略","區隔策略","成本領導是在廣大市場取得成本優勢；差異化靠特色，焦點策略鎖定特定區隔。",false],["","公司安排員工在下班後到外部機構接受其他管理知識及專業技能之訓練，此種訓練稱為何？","職前訓練","在職訓練","職外訓練","工作輪調","職外訓練在日常工作以外的環境進行，如外部課程；在職訓練則融入工作現場。",false],["","SWOT 分析中的O 代表：","優勢","劣勢","機會","威脅","O 是 Opportunity 外部機會，例如需求成長；S、W 是內部，T 是外部威脅。",false],["","下列何者係指有系統的管理與運用企業的經營智慧，讓組織成員可以獲得知識並與其他成員分享？","企業資源規劃","顧客關係管理","知識管理","供應鏈管理","知識管理涵蓋創造、整理、儲存、分享及應用知識，讓經驗不因人員離開而消失。",false],["","下列何種管理觀點強調不同的組織面對不同的情境時，應採取不同的管理方式？","程序觀點","系統觀點","官僚觀點","權變觀點","權變觀點強調管理沒有唯一最好方式，要依環境、規模、技術等情境調整。",false],["","管理者常以損益平衡分析來呈現成本與利潤的關係，下列何者非屬損益平衡分析會使用到的成本概念？","總成本","固定成本","變動成本","沉没成本","損益兩平使用固定成本、變動成本、售價及數量；沉沒成本是先前已不可回收的支出，不應影響當前方案判斷。",false],["","某銀行設有存款、授信、信用卡、基金四個部門，這是何種部門化？","地區別","產品別","流程別","功能別","以存款、授信等服務產品分部門，屬產品別；功能別依財務、行銷等專業工作分組。",false],["","下列何者屬於赫茲伯格雙因子理論中的保健因子？","成就感","工作本身內涵","薪水","個人成長","赫茲伯格將薪資、工作條件等列保健因子，缺乏易造成不滿；成就、認可、成長等才是激勵因子。",false],["","一個人因為擁有某些獨特魅力或特質，而獲得他人喜愛與認同，並進而願意接受其影響與指揮，此種領導權力的基礎稱為：","法定權","獎賞權","參考權","專家權","參考權來自魅力與認同；專家權來自專業知識，合法權來自正式職位，獎賞權來自給予資源。",false],["","波士頓顧問公司的BCG 策略模式中，「一個事業單位有低的市場成長率卻有高的相對市場占有率」，係指何種事業？","金牛事業","明星事業","落水狗事業","問題事業","BCG 金牛是低成長、高市占；明星高高、問號高成長低市占、落水狗低低。",false],["","管理者有不同角色，下列何者為決策角色？","發言人","聯絡人","監督者","資源分配者","明茲伯格決策角色包含創業者、危機處理者、資源分配者、談判者；其他人際或資訊角色不屬此類。",false],["","在中華郵政集郵電子購物商城上交易可使用信用卡或Web ATM 付款。請問付款機制屬於電子商務四流當中的哪一項？","金流","物流","商流","資訊流","電子商務金流處理付款結算；物流是寄送，資訊流是資料交換，商流是交易活動。",false],["","有機式組織(Organic Organizations)與機械式組織(Mechanistic Organizations)的差異在於：","有機式組織的正式化及複雜化程度低，但集權化程度比機械式組織高","機械式組織的集權化及正式化程度均較高，但複雜化程度比有機式組織低","專案式組織接近機械式組織，功能式組織接近有機式組織","有機式組織成員的工作內容較機械式組織多樣化","有機式組織權責較彈性、低正式化、跨職務協作；機械式組織高度分工、規則及集中控制。",false],["","在一個社會當中，如果其____很大，則代表著這個社會對於頭銜、身份及地位的接受程度較高。","權力距離(power distance)","男子氣概(masculinity)","不確定之規避(uncertainty avoidance)","個人主義(individualism)","權力距離是社會成員接受權力不平等的程度；高權力距離通常更重視階級與頭銜。",false],["","在產品與市場發展上，透過積極的行銷活動，鼓勵現有顧客增加使用次數及使用時機，稱為：","市場滲透策略","市場發展策略","產品發展策略","多角化策略","Ansoff 矩陣：既有產品＋既有市場是市場滲透；新市場是市場開發，新產品是產品開發，兩者皆新是多角化。",false],["","依照古典理論，矩陣式的組織結構違反了何種原則？","命令統一(unity of command)","分工(division of work)","指揮鏈(scalar chain)","公平(equity)","矩陣式員工常向功能主管與專案主管雙重報告，違反古典命令統一的一人一主管原則。",false],["","追求成長、發揮個人潛力是符合馬斯洛需要層級的哪一個層級特性？","生理","尊重","歸屬感","自我實現","自我實現是發揮潛能與成長；其下為尊重、社交、安全、生理需求。",false],["","產業進入障礙及政府政策的影響等是屬於五力分析中何者的影響因素？","現有企業間的競爭強度","採購者的議價能力","供應商的議價能力","潛在進入者的威脅","進入障礙愈高，潛在新進者威脅通常愈低；政策與取得資源都是障礙來源。",false],["","在某公司中，年資久的員工被視為新進員工的導師與角色模範，成員所認知的規範高度影響其行為。請問這間公司可能屬於何種文化類型？","派閥文化(clan culture)","官僚文化(bureaucratic culture)","創業文化(entrepreneurial culture)","市場文化(market culture)","派閥（clan）文化像大家庭，重視導師、認同、共同規範與凝聚；不是競爭績效或僵化規則為主。",false],["","中華郵政推出i 郵箱，提供全年無休、自助領取、交寄包裹及退貨之服務，這是行銷組合4P 當中的哪一項？","產品","定價","通路","推廣","產品包含商品和服務本身。i 郵箱的新功能與服務利益是產品；實際布點亦涉及通路，但題幹著重新服務。",false],["","根據公平理論，當員工覺得自己的報酬與付出之比例高於其參考對象時，可能會有何種行為？","維持現狀","要求加薪","更加努力工作","怠工","感到過度報酬時，員工可能增加投入以恢復公平；公平理論是可能的反應，不是每個人一定如此。",false],["","決策者思考各項替代方案的最小收益，然後從各方案的最小收益裡選取最好的，是採用哪一項決策準則？","極大極大準則","極大極小準則","極小極大遺憾準則","拉普拉斯準則","極大極小（maximin）先取每個方案最壞收益，再選其中最大者；極大極大則挑各方案最佳收益的最大值。",false],["","一個設計良好的目標應有的特徵不包括下列何者？","可以量測或量化","合理且具有挑戰性","制定完成期限","與報酬系統無關","目標應明確、可衡量、具挑戰且可達成、具時限，並可與績效回饋及報酬連結；全然無關不是必要特性。",false],["","一個企業之管理職位集中在幕僚職位的程度，稱為：","管理強度(administrative intensity)","控制幅度(span of control)","指揮鏈(chain of command)","授權(delegation)","管理強度衡量管理／幕僚職位相對組織人力的集中程度，與控制幅度（直接部屬數）不同。",false],["","具有高創新能力的企業，其組織文化通常具有何種特性？","對衝突的容忍度低","極度強調具體性和明確性","對風險的容忍度高","外控程度高","創新需允許合理試錯，因此高創新組織通常容忍風險與不確定性；這不表示不做風險管理。",false],["","企業的六項基本功能中，哪兩項主要是在處理企業從購買原物料、加工製造、轉換、銷售到售後服務的過程，故被稱為企業的直線功能或主要活動？","行銷管理、生產與作業管理","人力資源管理、財務管理","資訊管理、研究發展管理","薪資管理、稅務管理","生產與作業把投入轉換為產出，行銷連接市場銷售與售後服務；財務、人資等支援主要活動。",false],["","科學管理學派的學者主張，為了提升工作效率，工作設計應依循3S 原則。下列何者非屬3S 之一？","專業化","系統化","標準化","簡單化","3S 是標準化（standardization）、簡單化（simplification）、專業化（specialization），不是系統化。",false],["","下列何者非屬簡單的組織結構(simple structure)的特性？","低部門化","階層數少","高度倚賴正式化溝通途徑","職權集中於單一個人","簡單結構通常小規模、權力集中、低正式化，更多靠直接溝通；高度依正式化途徑不是其特性。",false],["","有關企業進行標竿學習的敘述，下列何者正確？","只有競爭力低落的企業才需要進行標竿學習","標竿學習的對象僅限於同產業的競爭者","直接模仿標竿企業的作業流程可達到最佳學習效果","進行標竿學習時必須同時蒐集並分析企業內部資料與標竿企業資料","標竿學習先量自己的現況，再找優良實務、比較差距、調整改善；不能只抄別人或只看外部數據。",false]],"refs":{}},"1092":{"paper":["https://drive.google.com/file/d/1tGm0_3dVy-oIdQlvU-HQlT7UjyrnFvNE/view","4cf33e5d420f166f7a0d8111dbc9d93f84539fe4804f5bed6b176fb50a879e57",{"1":["4"],"2":["3"],"3":["2"],"4":["4"],"5":["1"],"6":["2"],"7":["4"],"8":["1"],"9":["2"],"10":["1"],"11":["3"],"12":["3"],"13":["1"],"14":["3"],"15":["3"],"16":["3"],"17":["1"],"18":["2"],"19":["1"],"20":["4"],"21":["4"],"22":["4"],"23":["4"],"24":["4"],"25":["3"],"26":["3"],"27":["2"],"28":["2"],"29":["3"],"30":["4"],"31":["3"],"32":["2"],"33":["2"],"34":["4"],"35":["3"],"36":["4"],"37":["2"],"38":["4"],"39":["2"],"40":["4"],"41":["3"],"42":["2"],"43":["4"],"44":["3"],"45":["2"],"46":["2"],"47":["1"],"48":["2"],"49":["3"],"50":["4"]}],"rows":[["","依郵政法第4 條用詞定義規定，何者非屬「信函」？","信封封面同時書寫收件人姓名及地址，以傳達訊息之文件","信封封面僅書有收件人姓名，以傳達訊息之文件","信封封面僅書有收件人地址，以傳達訊息之文件","明信片、郵簡、印刷物、盲人文件","第4條的信函是傳達訊息並寄交特定人或地址的文件；明信片、郵簡、印刷物、盲人文件另列，屬函件大類但不是信函。",false],["","依郵政法第4 條用詞定義規定，下列專供中華郵政公司使用之特定物，何者非屬「郵政公用物」？","物品","機具","張貼之政府機關宣傳海報","設備","郵政公用物須專供公司使用的物品、機具、設備。政府宣傳海報不因張貼於郵局就成為郵政公用物。",false],["","依郵政法第5 條規定，中華郵政公司得經營遞送郵件業務。所稱「遞送」不包括文件或物品之何種作業程序？","收寄","處理","運輸","投遞","第4條定義遞送包含收寄、運輸、投遞；「處理」未單列於此定義。第5條則列營業範圍，勿混淆。",false],["","依郵政法規定，中華郵政公司或其服務人員，有事實足認郵件有下列情事之一，且經寄件人或收件人同意者，即得依法開拆檢查郵件，但有下列何種情事郵局即不得檢查郵件？","內裝之物為郵政禁寄物品","不適用優惠資費","違反郵政法規","以信函計費之通知開會","第10條開拆需有具體事實加上寄件人或收件人同意。普通會議通知本身不是禁寄、優惠不符或違法的理由。",false],["","中華郵政公司依法規不得拒絕遞送郵政法第5 條之1 第2 項各款之文件或物品。下列何種郵件，中華郵政公司不得拒絕遞送？","郵政專營之信函、明信片及郵簡","郵件規格不符中華郵政公司公告者","寄往國外之郵件","郵件內裝禁寄物品","第19條原則不得拒絕遞送普及服務範圍的文件物品，但禁寄物或規格不符除外。第5條之1規範國內普及服務。",false],["","有關郵政法之名詞定義，下列敘述何者錯誤？","印刷物：指新聞紙、雜誌、書籍、型錄等印刷文件","小包：指寄交特定人或特定地址不逾3 公斤之文件","郵票：指中華郵政公司發行，具有交付郵資證明之票證","郵政資產：指中華郵政公司經營業務所使用之動產、不動產及其他權利","第4條的小包定義與題述三公斤文件不符。勿把函件的普及服務二公斤限制和小包定義混為一談。",false],["","依郵政法規定，除中華郵政公司及受其委託者外，任何人不得以遞送郵政專營之文件為營業。違反者將處多少罰鍰，並通知其停止該等行為；未停止者，得按次處罰？","新臺幣10 萬元以上50 萬元以下罰鍰","新臺幣10 萬元以上100 萬元以下罰鍰","新臺幣20 萬元以上50 萬元以下罰鍰","新臺幣20 萬元以上100 萬元以下罰鍰","第40條就違反第6條專營規定設二十萬至一百萬元罰鍰，並命停止；未停止得按次處罰，與標示義務罰鍰有別。",false],["","依郵政法規定，下列何種郵件發生部分遺失或被竊時，不得向中華郵政公司請求補償？","掛號函件","包裹郵件","快捷郵件","報值郵件","第29條包裹、快捷、報值、保價包含部分損失；其他掛號郵件原則要全部遺失或被竊才適用該款。",false],["","依郵政法規定，有關郵件之資費訂定，下列敘述何者錯誤？","郵件之資費訂定須適當反映成本","郵件之資費訂定毋須包含合理利潤","印刷物、包裹之資費，由中華郵政公司自行訂定後實施","信函、明信片、郵簡之資費，由中華郵政公司擬訂，報請交通部核定後實施","第14條資費應反映成本及合理利潤；專營文件由公司擬、主管機關核定，其他自行訂定。現行專營範圍另見第6條。",false],["","依郵政法規定，中華郵政公司於履行補償後，發現原寄郵件之全部或一部時，應通知受領補償者，得於收到通知之日起，多久內，退還補償金之全部或一部，請求交付該項發現之原寄郵件？","3 個月","6 個月","1 年","2 年","第33條補償後找回原寄郵件，自收到通知起三個月內可退還相應補償金請求交付。",false],["","依郵政法規定，有關郵件補償請求權之行使人，下列敘述何者錯誤？","郵件之補償請求權原則由寄件人行使","收件人提出證據，證明已由寄件人授與求償權，得由收件人行使","郵件一部毀損或被竊，收件人拒絕收受剩餘部分郵件，仍得由收件人行使補償請求權","寄件人或收件人除依郵政法規定請求補償外，不得依其他法律向中華郵政公司請求賠償","第29條求償一般由寄件人；收件人需有授權證據，或收受其餘部分且聲明保留。拒收其餘部分不是該款要件。",false],["","依郵政法規定，有關郵件無法投遞之處理程序，下列何者錯誤？","應先退還寄件人","郵件無法退還者，由中華郵政公司招領揭示之","招領揭示經過相當時期，無人領取時，送交當地警察局處理","招領揭示經過相當時期，無人領取時，由中華郵政公司處分","第22條順序：按址投遞、無法投遞退寄件人、無法退還則招領、無人領由公司處分，非交警察處理。",false],["","依郵政法第6 條之1 規定，經營函件之何種型態業者，應於函件封面上標示其名稱、商標或其他足資識別之符號？","函件之投遞","無收件人名址之函件之收寄","函件之運輸、處理","無收件人名址之函件之投遞","第6條之1要求函件收寄或投遞業者標示識別符號；無收件人名址者免標。四個選項中只有一般函件投遞符合。",false],["","依郵政法規定，郵件之收件地址係地面層以外樓層之郵件投遞方式，下列敘述何者錯誤？","地面層設有管理服務人員或郵件收發處者，各類郵件得交管理服務人員或郵件收發處收領","地面層未設有管理服務人員或郵件收發處而僅設置受信設備者、對講機或電鈴者，平常郵件投入受信設備","地面層未設有管理服務人員或郵件收發處而僅設置受信設備者、對講機或電鈴者，掛號郵件繕發招領通知單請收件人至鄰近郵局領取","地面層未設有管理服務人員或郵件收發處而僅設置受信設備者、對講機或電鈴者，欠資郵件請收件人至地面層補付欠資後投遞","第24條若無管理員、僅有受信設備等，平常郵件投入設備，掛號請收件人到地面層領；欠資補付後投遞。",false],["","有關郵票之發行及廢止等相關規定，下列敘述何者錯誤？","郵票之式樣、圖案及價格由中華郵政公司擬訂","郵票由中華郵政公司發行","郵票之廢止，中華郵政公司應於6 個月前公告，並停止該郵票售賣","除中華郵政公司外，任何人不得發行、製作與郵票類似，且具有交付郵資證明之票證","第17條廢止須一個月前公告並停售，廢止日起六個月內換新票；不要把兩個期間對調。",false],["","依郵政法規定，有關得按「盲人文件」交寄之規定，下列何者錯誤？","愛盲基金會寄交臺北市啟明學校之專供盲人使用之錄音帶、錄音片、錄音線及特製紙張","臺北市啟明學校寄給一般盲生使用之錄音帶、錄音片、錄音線及特製紙張","愛盲基金會寄給一般盲生使用之錄音帶、錄音片、錄音線及特製紙張，交寄時並在封面註明「盲人文件」字樣","愛盲基金會寄給一般盲生使用之印有點痕或凸出字樣，交寄時並在封面註明「盲人文件」字樣","第4條另有盲人文件類別及交寄要件。題目考發寄對象、物品與標示，不是任意錄音物均可免資費；請對照現行全文。",false],["","依郵政法規定，郵政公司有關郵政、郵局之名稱專用權，下列敘述何者錯誤？","任何人無論如何皆不得使用","該名稱專用權範圍包含郵政、郵局之中文及外文","該名稱專用權包含與郵政、郵局相同之文字、圖形、記號或其聯合式","該名稱專用權係用為表彰其營業名稱、服務或產品者","第7條名稱專用權有例外：經中華郵政同意者得使用；絕對禁止所有人是錯誤。",false],["","依郵政法規定，下列何者得請求補償？","遞送快捷郵件時，因疫情嚴峻，收件人遭居家隔離，致郵件延誤送達","信箱之標單掛號郵件未依中華郵政公司公告之處理規定遞送","普通掛號函件內件部分毀損","報值郵件因颱風淹水致損失者","第29條掛號郵件未依公告處理規定遞送是補償事由，仍須核對同條限制及第31條例外。",false],["","依郵政法規定，郵件遞交收件人或退還寄件人時，不得主張郵件有毀損或損失之情形，下列敘述何者錯誤？","封面有破裂痕跡，但重量未減少，不得以毀損論","封面無破裂痕跡，重量亦未減少，不得以毀損論","重量雖減少，其原因由於該物件之性質者，不得以毀損論","郵件因時間關係或市價變動致減損其全部或一部價值者，不得以損失論","第32條封面無破裂且重量未減少才不得以毀損論。封面已有破裂不能只以重量未減少直接排除。",false],["","依郵政法規定，COVID-19（武漢肺炎）防疫期間政府公告禁止口罩郵寄出口，民眾倘因所交寄之國際包裹或國際快捷郵件遭海關查獲夾寄口罩而沒入郵件者，下列敘述何者正確？","得向中華郵政公司請求補償，但郵資不退還","得向中華郵政公司請求補償，並返還未利用郵資","不得向中華郵政公司請求任何補償，但可請求返還未利用郵資","不得向中華郵政公司請求任何補償，郵資亦不退還","第31條排除禁寄或依法不得遞送物品的補償。題目涉及109年防疫出口限制，不應當成2027仍禁止寄送口罩的規定。",false],["","有關郵政劃撥儲金，下列何者錯誤？","存款人得以其帳戶辦理提款","存款人得以其帳戶辦理轉帳","得接受他人存款","劃撥支票業務，不得準用票據法有關支票之規定","第16條郵政劃撥支票準用票據法有關支票之規定；題述「不得準用」錯。",false],["","有關郵政禮券，下列何者錯誤？","郵政匯兌種類之一","中華郵政公司發行","屬無記名有價證券","中華郵政公司對禮券持有人有條件付款","郵政禮券是用於郵政匯兌的憑證之一；原卷考無記名禮券付款性質。第21條是憑證及記載事項依據，具體付款條件請查當期禮券規章。",false],["","無行為能力人，關於郵政儲金及匯兌事務，對中華郵政公司所為之行為，其效力為何？","其行為無效","應得法定代理人之同意方有效","僅辦理劃撥儲金存款有效","視為有行為能力人之行為","第5條對郵政儲金匯兌事務有特別規定，無行為能力人或限制行為能力人的行為視為有行為能力。",false],["","有關郵政儲金之敘述，下列何者錯誤？","存款人得憑郵政儲金簿或依約定方式，提取其存簿儲金","存簿儲金得隨時提取","劃撥儲金存款人得以其帳戶辦理匯款","存簿儲金存款人得以其帳戶申請領用劃撥支票","第3條存簿隨時存提，定期有期間限制，劃撥帳戶可領用劃撥支票。存簿帳戶不具該功能。",false],["","中華郵政公司辦理郵政儲金匯兌業務，適用法律之順序，下列何者正確？","應優先適用銀行法","應優先適用民法","應優先適用郵政儲金匯兌法","依契約自由約定","第1條規定本法未規定才依其他法律，故郵政儲金匯兌法優先處理其規範事項。",false],["","中華郵政公司辦理外匯業務違反外匯法令之規定者，中央銀行得停止其一定期間經營全部或一部外匯之業務，並應通知下列何者？","外交部","金融監督管理委員會檢查局","交通部","經濟部","第12條外匯違規由央行視情節停止一定期間全部或部分外匯業務，並通知交通部；不是金管會核准。",false],["","依郵政儲金匯兌法規定，其施行日期應如何定之？","由中華郵政公司擬訂後報交通部核定","授權由行政院以命令訂定","由交通部訂定","由金融監督管理委員會訂定","第31條施行日期由行政院以命令定之；公布與施行不同。",false],["","郵政禮券之應記載事項，由下列何者擬訂？","交通部郵電司","中華郵政公司","金融監督管理委員會","財政部","第21條郵政匯票及禮券應記載事項由公司擬訂，報交通部核定，題目問擬訂者。",false],["","何種郵政儲金，每一人或每一團體僅得為一戶？","劃撥儲金","定期儲金","存簿儲金","零存整付之定期儲金","第19條存簿儲金一人或一團體原則一戶；政府、自治團體或符合條件等例外另看全文。",false],["","中華郵政公司辦理郵政儲金匯兌業務違反法令時，金融監督管理委員會得視情節之輕重所為之處分，下列何者錯誤？","撤銷法定會議之決議","命令解除辦理該項郵政儲金匯兌業務之負責人之職務","命令停止辦理該項郵政儲金匯兌業務之職員於一定期間內執行職務","停止全部郵政儲金匯兌業務","第12條金管會得停止部分郵政儲金匯兌業務，不是全部。全部或一部外匯業務是央行針對外匯違規的另一款。",false],["","有關中華郵政公司辦理郵政儲金匯兌業務，下列敘述何者錯誤？","應建立內部控制及稽核制度，以促進公司健全發展，維護金融安定","其內部控制及稽核制度之辦法，係依郵政儲金匯兌法第十條規定訂定","未建立內部控制及稽核制度由交通部處罰之","其內部控制及稽核制度之辦法，由交通部會同金融監督管理委員會定之","第10條須設內控稽核，第26條明定罰鍰，第29條一般由金管會處罰並通知交通部，不是交通部開罰。",false],["","郵政匯票逾兌領請求權之時效期間仍未經兌款者，下列何者正確？","中華郵政公司應通知受款人領回","中華郵政公司應通知匯款人領回","中華郵政公司得對匯款人主張時效抗辯","中華郵政公司應退還匯款及匯費","第22條兌領請求權三年，第23條逾期未兌通知匯款人領回，不退匯費。注意受款人與匯款人不同。",false],["","依郵政儲金匯兌法規定，有關郵政儲金之利息，下列何者正確？","存簿儲金之利息，僅於中華郵政公司成立之日起五年內，免納一切稅捐","存簿儲金之利息，應免一切稅捐","劃撥儲金之利息，應免一切稅捐","存簿儲金之利息，應納所得稅","第20條存簿儲金利息免一切稅捐；不應直接推論所有定期儲金亦免稅。",false],["","儲戶之郵政儲金簿或印鑑遺失時，下列敘述何者錯誤？","應向中華郵政公司辦理掛失止付","儲戶辦理掛失止付後，若遭冒領存款，中華郵政公司應負責任","在儲戶未辦妥掛失止付前，中華郵政公司對於依規定程序並已盡善良管理人注意義務所為之給付，縱係冒領，亦不負責任","儲戶只要向警察機關申報遺失即可完成止付程序","第15條要向中華郵政辦理掛失止付。只報警不能代替；未辦妥前公司依程序並盡注意義務給付則有免責條件。",false],["","有關中華郵政公司辦理郵政儲金之利率，下列敘述何者錯誤？","應以年率為準","應依規定揭示","中華郵政公司違反郵政儲金匯兌法第九條規定，由中央銀行處罰鍰","如未以年率為準，處新臺幣三十萬元以上一百五十萬元以下罰鍰","第9條年率及營業場所揭示，違者依第26條罰鍰，由第29條金管會處罰，不是央行（外匯例外另論）。",false],["","依簡易人壽保險法規定，簡易人壽保險得經營之保險種類，下列敘述何者正確？","僅包括生存保險及生死保險","僅包括死亡保險及生死保險","得以主約方式經營健康保險及傷害保險","得以附約方式經營健康保險及傷害保險","第4條主約生存、死亡、生死合險；健康與傷害得以附約經營。",false],["","依簡易人壽保險法規定，郵政簡易人壽保險之最高、最低保險金額，下列敘述何者正確？","由交通部會同經濟部定之","由交通部會同金融監督管理委員會定之","由財政部會同金融監督管理委員會定之","由經濟部會同金融監督管理委員會定之","第5條最高最低金額及同一被保險人總額由交通部會同金管會定，超過部分無效並無息退費。",false],["","依簡易人壽保險法規定，下列敘述何者正確？","簡易人壽保險對於要保人，得施以健康檢查","簡易人壽保險對於被保險人，得施以健康檢查","簡易人壽保險對於要保人，免施以健康檢查","簡易人壽保險對於被保險人，免施以健康檢查","第6條簡易人壽保險免對被保險人施健康檢查；這不代表可不據實告知書面詢問。",false],["","依簡易人壽保險法規定，以未滿十五歲之未成年人為被保險人訂立之簡易人壽保險契約，除何種保險外，其死亡給付於被保險人滿十五歲之日起發生效力，下列敘述何者正確？","生死合險","健康保險","傷害保險","年金保險","第7條現行規定未滿15歲，健康保險及喪葬費用給付除外，其餘死亡給付滿15歲生效。原卷只列健康保險，現在複習須記完整例外。",false],["","依簡易人壽保險法規定，喪葬費用之保險金額，不得超過遺產及贈與稅法第十七條有關遺產稅喪葬費扣除額之多少，下列敘述何者正確？","五分之一","四分之一","三分之一","二分之一","第7條喪葬費保額不得超過遺產稅喪葬費扣除額二分之一，不能背固定金額取代法定比例。",false],["","依簡易人壽保險法規定，以他人為被保險人時，下列敘述何者正確？","要保人與受益人須有保險利益","要保人與保險人須有保險利益","要保人與被保險人須有保險利益","受益人與被保險人須有保險利益","第9條以他人為被保險人須有保險利益；第8條另須書面同意及約定保額，兩者不能互相取代。",false],["","依簡易人壽保險法規定，經保險人同意恢復效力之保險契約，自何日起恢復效力，下列敘述何者正確？","溯自要保人電話申請恢復契約效力之日起","溯自要保人繳清應繳保險費及其利息之日起","溯自保險人收到要保人申請恢復契約效力之日起","溯自保險人同意恢復契約效力之日起","第14條復效須經同意，溯自繳清應繳保費及利息日起恢復，而非申請日或同意日。",false],["","依簡易人壽保險法規定，因續期保險費未交付致保險契約停止效力後，被保險人發生之保險事故，下列敘述何者正確？","保險人應負全部保險責任","保險人應負二分之一保險責任","保險人應負四分之一保險責任","保險人不負保險責任","第13條寬限期屆滿仍未繳費才停效；停效期間發生保險事故，保險人不負責任。",false],["","有關郵政簡易人壽保險之資本，下列敘述何者正確？","由交通部會同金融監督管理委員會定之","由財政部會同金融監督管理委員會定之","由交通部報請行政院核定","由交通部報請金融監督管理委員會核定","原卷 C 依當年規定。第29條於112年11月29日修正，現行為交通部會商金管會後核定，不再是交通部報行政院核定。請以現行條文備考。",false],["","依簡易人壽保險法規定，下列敘述何者正確？","續期保險費自繳費日起二個月未交付者，保險人應於十日內催告","續期保險費未繳付者，除保險人應催告外，並自當期繳費日起算三個月為寬限期間","寬限期間屆滿仍未交付續期保險費時，保險契約失其效力","保險契約停止效力後，要保人得於一年以內申請恢復契約效力","第13條從當期繳費日算三個月寬限；一個月未繳，十日內催告，不是催告日起再算三個月。",false],["","依簡易人壽保險法規定，未指定受益人時，下列敘述何者錯誤？","非以被保險人死亡為保險給付事由者，以被保險人為受益人","非以被保險人死亡為保險給付事由者，其保險金額作為被保險人之遺產","以被保險人死亡為保險給付事由者，其保險金額作為被保險人之遺產","保險金給付前被保險人死亡時，其保險金額或保單價值準備金作為被保險人之遺產","第17條未指定受益人：死亡給付為遺產；非死亡給付以被保險人為受益人，但給付前死亡另有例外。",false],["","依簡易人壽保險法規定，保險契約有各款情事之一者，保險人不負給付保險金額之責任，下列敘述何者錯誤？","被保險人在保險契約發生效力或恢復效力後二年以內故意自殺者","要保人故意致被保險人於死","被保險人因犯罪處死、拒捕或越獄致死者","被保險人因戰爭或其他變亂致死者","第20條第一款是契約生效或復效後一年內，非二年。此題考法定期間而非一般保險法條。",false],["","依簡易人壽保險法規定，保險單借款未清償前，保險契約有下列情形時，其所欠之本息，應於給付之金額內扣抵之，下列敘述何者錯誤？","契約效力停止或終止","契約失其效力","契約滿期","契約發生保險事故","第23條列停止、終止、滿期或保險事故；失其效力不是此款用語。注意停止效力與契約無效的差異。",false],["","依簡易人壽保險法規定，郵政簡易人壽保險有關核保理賠人員資格、業務員管理之辦法，下列敘述何者正確？","交通部會同經濟部定之","交通部會同財政部定之","交通部會同金融監督管理委員會定之","行政院會同金融監督管理委員會定之","第31條核保理賠資格、業務員管理等辦法由交通部會同金管會定之。",false],["","依簡易人壽保險法規定，保險費已付足一年以上者，要保人得依規定，申請返還其應得之保單價值準備金，下列敘述何者錯誤？","保險人依規定解除保險契約時","要保人向保險人聲明終止保險契約","被保險人因犯罪處死、拒捕、越獄或因戰爭或其他變亂致死者","傷害保險之被保險人故意自殺，或因犯罪行為所致傷害、失能或死亡","第21條返還準備金須保費付足一年以上，並符合第16、18或20條第一、第三款等事項；傷害保險所列第20條第四款不在此列。",false]],"refs":{"1":"0:4","2":"0:4","3":"0:4","4":"0:10","5":"0:19","6":"0:4","7":"0:40","8":"0:29","9":"0:14","10":"0:33","11":"0:29","12":"0:22","13":"0:6-1","14":"0:24","15":"0:17","16":"0:4","17":"0:7","18":"0:29","19":"0:32","20":"0:31","21":"1:16","22":"1:21","23":"1:5","24":"1:3","25":"1:1","26":"1:12","27":"1:31","28":"1:21","29":"1:19","30":"1:12","31":"1:29","32":"1:23","33":"1:20","34":"1:15","35":"1:29","36":"2:4","37":"2:5","38":"2:6","39":"2:7","40":"2:7","41":"2:9","42":"2:14","43":"2:13","44":"2:29","45":"2:13","46":"2:17","47":"2:20","48":"2:23","49":"2:31","50":"2:21"}}}
for(const [k,book] of Object.entries(supplement25)){
 papers[k]=book.paper;decks[k]=book.rows
 sets[k]=book.rows.map(([p,t,a,b,c,d,e],z)=>{
  const num=z+1,id=k+'-'+num,ref=book.refs[num]||undefined
  if(ref)refs[id]=ref
  const unit=+k===1090?(num<=10?6:7):+k===1091?0:(num<=20?2:num<=35?3:4)
  const j=Q.push([subs[unit],t,[a,b,c,d],book.paper[2][num][0],e,id,6,ref,[+k,num]])-1
  quizIds.push(j);return j
 })
}

const rows26=[["企業管理","組織經創業及快速擴張，已建立穩定制度與市場地位，依四階段組織生命週期，接下來尚未衰退時最接近哪一階段？",["設立期","成長期","衰退期","成熟期"],"4","成熟期的重點是制度化、穩定營運；雖可能增長放慢，仍未進入衰退。","台112-1","台112",1,["剛創立並建立基本生存能力。","快速擴張人力與市場。","營運或需求持續收縮。","制度與市場已趨穩定，符合題意。"],"從快速擴張到營運穩定，想想還沒有衰退的階段。"],["企業管理","某主管調任後，不再能以原本主管身分核准該組公文。消失的是哪種權力？",["專家權","參考權","職權（法定權）","資訊權"],"3","職權由職位授予，離開職位即失去原職權；專業或人際影響力卻可能仍在。","台112-2","台112",2,["源於知識與技能，調職不一定消失。","源於他人認同或敬佩。","正式職位授與的核准指揮權。","源於掌握重要資訊。"],"想一想，若卸下職務，知識、人格魅力與核准權哪一項會消失？"],["企業管理","依 ERG 需求理論，員工希望薪水足以支付家用，主要屬何種需求？",["關係需求","生存需求","成長需求","自我實現需求（馬斯洛五層）"],"2","ERG 把需要分為生存（E）、關係（R）、成長（G）。基本生活與物質安全屬 E。","台112-3","台112",3,["與他人建立交往與認同。","生理、安全及物質生活所需。","學習、發揮潛力及個人成長。","這是馬斯洛理論用語，ERG 將相關需求整合為成長。"],"把 ERG 三個字母與基本生活、人際、能力發展連在一起。"],["企業管理","櫃員先把想傳達的服務流程寫成易懂文字與圖示，依溝通模型，這個步驟為何？",["編碼","解碼","回饋","雜訊"],"1","編碼是發訊者把想法轉成可傳輸的符號。解碼則是接收者理解符號。","台112-4","台112",4,["把想法轉成文字、聲音或圖示。","接收者將符號轉成意思。","接收者回傳是否理解。","妨礙訊息傳遞的干擾。"],"先辨認是誰把意思變成符號，還是誰理解符號。"],["企業管理","要看未來一週各包裹分揀機每天的使用時間，負荷圖除了橫軸的時間，縱軸通常表示什麼？",["資源（設備或人力）","產品售價","庫存金額","顧客滿意度"],"1","負荷圖呈現資源的排程與使用情況，讓主管分配機器或人力，發現重疊與空閒。","台112-5","台112",5,["每一列代表要安排的機台或人員。","屬定價資料，不能顯示機台負荷。","是存貨價值而非排程對象。","是服務結果指標，非負荷圖的資源列。"],"橫軸是日期，想想每一列是要排誰的工作。"],["企業管理","局長代表單位對媒體說明新服務政策，依明茲伯格分類，最符合哪個角色？",["聯絡人","資源分配者","監督者","發言人"],"4","發言人屬資訊角色，負責把單位資訊向外傳達；聯絡是維繫網絡，監督者收集資訊，資源分配屬決策角色。","台112-6","台112",6,["連結人脈與不同單位。","決定資源投入與分配。","主動蒐集、監測資訊。","面向外界發布政策與成果。"],"對外公布消息與對內蒐集資訊不同。"],["企業管理","完成市場區隔後，主管評估各客群的規模及需求，決定服務其中兩群。在 STP 中進行哪一步？",["市場區隔","市場定位","目標市場選擇","市場滲透"],"3","STP 先分群，再選群，最後建立相對競爭者的定位。此處已完成分群，正在選客群。","台112-7","台112",7,["把需求相似的消費者歸類。","建立顧客心中的產品形象。","選定要服務的群體。","既有產品向既有市場增加銷售。"],"分群、選群、建立形象是三個不同動作。"],["企業管理","若設計研發、品牌行銷兩端創造的附加價值高於標準化組裝階段，這最接近哪個概念？",["學習曲線","微笑曲線","需求曲線","BCG 矩陣"],"2","微笑曲線以價值鏈不同階段的附加價值呈現兩端較高、中間較低的典型示意；它是策略概念，不代表所有產業皆如此。","台112-8","台112",8,["累積經驗與效率或成本的關係。","描述價值鏈兩端較高的典型形狀。","價格與需求量之間的關係。","用市場成長率、相對市占率比較事業。"],"觀察研發、組裝、品牌三段的價值高低，而非成本隨時間變化。"],["企業管理","主管先邀集組員討論排班方案，再與大家共同決定。依專制、民主、放任三種領導風格，何者最接近？",["民主式","專制式","放任式","交易式"],"1","民主式強調成員參與決定；專制由主管單方面決定，放任讓成員自行處理且少干預。","台112-9","台112",9,["讓團隊參與討論與決策。","主管主導命令，成員參與少。","領導者極少干預與指導。","以績效交換報酬，是另一分類。"],"注意主管是否讓成員參與，而非只用獎懲。"],["企業管理","投資人以每股 20 元買 1,000 股，期間收到每股現金股利 2 元及 100 股股票股利，年底以每股 30 元賣出全部股份；不計稅費，總報酬率多少？",["75%","50%","60%","65%"],"1","本金 20,000 元；出售 1,100 股得 33,000 元，現金股利 2,000 元；總收益 35,000 元減本金 20,000 元後，15,000÷20,000＝75%。","台112-10","台112",10,["包含原股、股票股利及現金股利。","只算原股價差 10÷20。","計入現金股利，漏計配發股份。","計入股票股利，漏計現金股利。"],"先算實際出售股數，再把現金股利加入，最後除以本金。"],["企業管理","某經理直接督導 8 位組長，每位組長另有 5 位員工。經理的直接管理人數所代表的概念是？",["指揮鏈","組織層級","正式化","控制幅度"],"4","控制幅度衡量一位主管能直接有效管理多少人；此例直接部屬是 8 位，而非所有下屬總數。","台112-11","台112",11,["自上而下的權責關係。","組織垂直分為多少階層。","工作由規則與程序規範的程度。","主管的直接督導人數。"],"只算直接報告的人，不是全公司所有人。"],["企業管理","理性決策流程中，主管已比較所有可行方案並選定最佳方案，接著要做什麼才有結果可供評估？",["重新界定問題","決定評估權重","執行選定方案","直接評估結果"],"3","選擇只是作出決定，還需安排資源、執行方案，才能評估成果與目標差距。","台112-12","台112",12,["屬決策流程較早階段。","比較方案之前應先設定權重。","把選定方案落實成行動。","沒有執行就缺少實際成果。"],"選定方法與確認結果中間少了哪個實際動作？"],["企業管理","公司向投資人借款，約定定期付息並於到期還本，發行的長期債務證券為何？",["普通股","公司債","保留盈餘","特別股"],"2","公司債是債權，發行公司依條款付息還本；股票代表權益，保留盈餘是內部資金。","台112-13","台112",13,["股東權益，非固定還本債權。","借款憑證，通常有到期日及利息條款。","保留於企業的累積利潤。","通常有優先股利或清算權，仍屬權益性工具。"],"辨別投資者是債權人還是股東。"],["企業管理","改善流程已經試行一週，主管蒐集實際候時並比較原先設定的目標。這是 PDCA 哪一步？",["Check（檢核）","Plan（規劃）","Do（執行）","Act（處置改善）"],"1","Plan 設計目標，Do 試行，Check 比較實績與標準，Act 將結果用於修正或標準化。","台112-14","台112",14,["檢查試行結果是否達標。","事前訂定目標與方法。","實際執行計畫。","依檢查結果修正或制度化。"],"題目在問量結果，還是依結果再修正？"],["企業管理","新辦公室改善照明、通風與薪資制度後，抱怨減少。依赫茲伯格雙因子理論，這些改善屬哪一類？",["保健因素","激勵因素","成就需求","自我實現需求"],"1","工作環境、薪資、政策等保健因素可減少不滿；成就、認可及工作責任屬激勵因素，能促進滿足。","台112-15","台112",15,["外在條件改善，使不滿減少。","工作本身的成就與責任使滿足增加。","麥克利蘭的需求分類。","馬斯洛需求層級的概念。"],"減少不滿與增加內在滿足不完全相同。"],["企業管理","工廠評估多生產一份產品時，總成本會增加多少，再以此為定價參考。此成本為何？",["平均成本","固定成本","沉沒成本","邊際成本"],"4","邊際成本是增加一單位產量引致的總成本變動，例如總成本由 1,000 變 1,018 元，邊際成本為 18 元。","台112-16","台112",16,["總成本除以總產量。","短期不隨產量改變的成本。","已支出且無法收回的成本。","多生產一單位所增加的成本。"],"只比較多一單位前後的總成本。"],["企業管理","依費德勒權變領導模型，極有利或極不利的領導情境通常較適合哪種導向？",["關係導向","放任型領導","任務導向","轉換型領導"],"3","費德勒模型中，任務導向在情境極有利與極不利時較有效，關係導向通常在中度有利時較適合。","台112-17","台112",17,["著重人際關係，通常適配中間情境。","低干預風格，非該模型的兩分法。","聚焦任務完成，符合模型兩端情境。","著重願景與改變，非該模型分類。"],"將情境畫成兩端與中間，辨別兩種導向。"],["企業管理","企業公布董事會監督、風險管理及利益衝突制度，屬 ESG 哪個面向？",["環境（E）","公司治理（G）","社會（S）","市場行銷（M）"],"2","ESG 的 G 是治理，包括透明、內控及董事會監督；E 是環境，S 是對員工、顧客與社會的責任。","台112-18","台112",18,["節能、減碳、污染控制。","監督、透明與風險管理。","勞動權益、社區及顧客。","行銷不是 ESG 三個字母之一。"],"想想董事會的監督與公司如何被管理有關。"],["企業管理","BCG 矩陣以相對市場占有率為一軸，另一軸用什麼衡量市場吸引力？",["市場成長率","總資產報酬率","產品毛利率","員工流動率"],"1","BCG 以市場成長率及相對市占率分成明星、金牛、問題與瘦狗；企業自身的利潤不是這兩條坐標。","台112-19","台112",19,["衡量市場需求成長快慢。","衡量資產創造收益的能力。","衡量銷售扣除直接成本後的比率。","衡量人力流失情形。"],"一軸看公司相對競爭力，一軸看市場未來成長。"],["企業管理","某公司流動資產 50 萬元、非流動資產 80 萬元、流動負債 25 萬元及長期負債 30 萬元，其淨營運資金為何？",["25 萬元","55 萬元","80 萬元","20 萬元"],"1","淨營運資金＝流動資產−流動負債＝50−25＝25 萬元。非流動資產與長期負債不直接列入。","台112-20","台112",20,["依短期資產減短期負債公式。","並非流動資產減流動負債。","是題目非流動資產，不能代替淨額。","錯把長期負債 30 萬元扣自流動資產。"],"公式只需要兩筆「流動」項目。"],["英文","The little boy asked an ______ question because he had no idea what the joke meant.",["temporary","gradual","previous","innocent"],"4","小男孩不知道笑話的意思，問了一個天真的問題。形容詞 innocent 指天真、無辜。","聯英113-1","聯英113",1,["暫時的，指時間長短。","漸進的，指變化速度。","先前的，指時間順序。","天真的、無辜的，符合不明白笑話的情境。"],"空格形容 question；思考小孩不知情時的特質。"],["英文","There is a clear ______ between the code on each parcel and its record in the tracking system.",["reminder","permission","correspondence","competition"],"3","每件包裹的代碼與系統紀錄有明確的對應關係。Correspondence between A and B 表兩者之間的對應。","聯英113-4","聯英113",4,["提醒物或提醒訊息。","許可。","對應、相符；也可表示通信。","競爭。"],"代碼與紀錄是一對一關係，找表示「相符」的名詞。"],["英文","Could you ______ why the delivery was delayed?",["prefer","explain","cancel","travel"],"2","請解釋為何配送延遲。Could you 後接原形動詞；explain why 引導原因。","聯英113-6","聯英113",6,["偏好，表示較喜歡某物。","解釋，可接 why 子句。","取消，不表示說明原因。","旅行，與原因子句不相配。"],"後面是 why，句子要請對方說明原因。"],["英文","The town is ______ for its traditional crafts and attracts many visitors.",["renowned","edible","captive","mournful"],"1","這個城鎮以傳統工藝聞名，因此吸引許多訪客。Be renowned for = be famous for。","聯英113-9","聯英113",9,["著名的。","可食用的。","被囚禁的、受控制的。","悲傷的。"],"for 後面是吸引訪客的特色，找表示「聞名」的形容詞。"],["英文","Please keep the counter ______ so the next customer can use it.",["clean","cleanly","cleanliness","to clean"],"1","請保持櫃台乾淨。keep + 受詞 + 形容詞（受詞補語），表示維持某種狀態。","聯英113-11","聯英113",11,["形容詞「乾淨的」，描述 counter 的狀態。","副詞，修飾動作而非櫃台狀態。","名詞「清潔」，不能直接當此補語。","不定詞，與 keep 受詞加狀態結構不合。"],"空格描述 counter 是什麼狀態，不是描述如何執行動作。"],["英文","Before opening an account, please ______ this application form.",["find out","fit in","feel like","fill out"],"4","開戶前請填寫申請表。fill out a form 是常用搭配。","聯英113-12","聯英113",12,["查明、發現資訊。","適應、融入。","想要做某事，常接名詞或 V-ing。","填寫表格。"],"看到 application form，想想櫃台請顧客做的事。"],["英文","Three clerks are on duty. One is serving a customer, and ______ are checking parcels.",["the other","other","the others","another"],"3","三位櫃員，一位服務顧客，其餘兩位檢查包裹。總數已知且剩下多人，使用 the others。","聯英113-13","聯英113",13,["其餘的一個，通常搭配單數。","形容詞，須修飾名詞，不能單獨作這裡的主詞。","已知集合內剩餘的兩人或多人。","另一個，不是全部剩餘兩位。"],"一共有三位，已提一位，剩下幾位？是否指確定的剩餘成員？"],["英文","He promised an unbelievable discount, so I took his claim ______.",["with flying colors","with a grain of salt","with open arms","with one stone"],"2","他承諾難以置信的優惠，所以我對其說法抱持保留。take something with a grain of salt 表不完全相信。","聯英113-14","聯英113",14,["以優異成績或大獲成功。","有所保留，別全盤接受。","熱情歡迎。","單獨使用並非此句慣用語；one stone 常見於一石二鳥的片語。"],"unbelievable 是關鍵，說話者是在接受還是懷疑？"],["英文","By the end of next week, all trainees ______ to the new procedures in the practice sessions.",["will have been exposed","will expose","will have exposed","will be exposing"],"1","到下週末，所有受訓者將已接觸新流程。By + 未來截止時間，強調屆時已完成，用未來完成式；受訓者是被安排接觸，使用被動。","聯英113-15","聯英113",15,["will have been + 過去分詞，未來完成被動。","未來主動，expose 須有受詞。","未來完成主動，語意錯置且缺受詞。","未來進行主動，同樣缺受詞。"],"先找未來截止時間，再判斷 trainees 是主動暴露他物還是被安排接觸新流程。"],["英文","The quiet village is ______, far from the usual tourist routes.",["off the beaten track","in the spotlight","on the right track","under the weather"],"1","這個安靜鄉村遠離常見旅遊路線。Off the beaten track 意指偏離熱門路線、地點偏遠。","聯英113-16","聯英113",16,["遠離人潮或常走的路。","受到公眾注意。","方向正確。","身體不適。"],"far from the usual tourist routes 直接提供同義線索。"],["英文","It is important ______ the address before sending a package.",["to us check","check us","for us checking","for us to check"],"4","寄包裹前，對我們而言核對地址很重要。It is + 形容詞 + for 人 + to V。","聯英113-17","聯英113",17,["字序及結構錯誤。","不是完整的不定詞結構。","此句的真正主詞需要 to check，不是 for us checking。","符合 for + 人 + to 不定詞。"],"It 是形式主詞，真正要做的動作放在後方的不定詞。"],["英文","The trainer recommends that every clerk ______ the customer's identity before accepting the request.",["checks","checking","check","to check"],"3","訓練員建議員工核對顧客身分。recommend that + 主詞 + 原形動詞，是表示建議的假設語氣（美式常用）；亦可用 should check。","聯英113-18","聯英113",18,["一般現在式第三人稱，不是本題要求的建議式。","缺少可構成完整子句的動詞。","原形動詞，符合建議用法。","that 後已有主詞，不能直接改接不定詞。"],"recommend 表建議，that 子句的動詞不隨 every clerk 加 s。"],["英文","After the long walk, she was ______ on the sofa, resting quietly.",["laying","lying","lie","to lay"],"2","長途步行後她躺在沙發上休息。lie（躺）為不及物，現在分詞 lying；lay（放置）通常要有受詞。","聯英113-19","聯英113",19,["lay 的現在分詞，表示放置某物；沒有受詞。","lie 的現在分詞，表示人躺著。","原形，不能接 was 構成過去進行式。","to lay 不表示當時正在躺著。"],"先決定她是躺下，還是把某個東西放下。"],["英文","By the time the manager arrived yesterday, the team ______ the report.",["had completed","has completed","had been completed","has been completed"],"1","昨天主管到達時，團隊已完成報告。兩個過去事件，先發生的用過去完成式；team 是執行者，主動。","聯英113-20","聯英113",20,["had + 過去分詞，過去完成主動。","現在完成式不與昨天的過去基準配合。","過去完成被動，會把 team 當被完成的事物。","現在完成被動，時態及語態皆不合。"],"兩件事都在過去：先完成報告，後到達。先發生的事件用什麼時態？"],["英文","If the system ______ to fail during business hours, we would follow the backup procedure.",["were","is","be","has"],"1","若系統在營業時間故障，我們會採用備援流程。If + 主詞 + were to V, 主詞 + would V，表示假設未來情況。","聯英113-23","聯英113",23,["were to fail 配合 would 的假設語氣。","一般現在式，更常配合 will 的可能條件。","缺少變化的限定動詞。","has to fail 意為不得不故障，語意不合。"],"後半句 would 是線索，前半句要表假設而非已發生。"],["英文","After years of daily use, the service desk showed signs of ______.",["ups and downs","ins and outs","here and there","wear and tear"],"4","每日使用多年後，服務櫃台有自然磨損的跡象。wear and tear 指日常使用造成的耗損。","聯英113-24","聯英113",24,["起伏、順境逆境。","細節、來龍去脈。","到處、各處。","正常磨損、耗損。"],"years of daily use 暗示物品因長期使用而出現什麼變化？"]]
sources['台112']=['https://hc1.taipower.com.tw/media/14ik433p/2023062917283097165.pdf?mediaDL=true','https://hc1.taipower.com.tw/media/qmlc2cdr/2023052511484632100.pdf?mediaDL=true']
sources['聯英113']=['https://www.taipower.com.tw/media/ajjlepfx/113%E5%B9%B4%E5%BA%A6%E6%96%B0%E9%80%B2%E8%81%B7%E5%93%A1%E7%94%84%E8%A9%A6%E8%A9%A6%E9%A1%8C%E8%A7%A3%E7%AD%94_%E5%85%B1%E590%8C%E7%A7%91%E7%9B%AE.pdf?mediaDL=true',null]
const selected26=new Set([1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1732,1733,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1775,1776,1777,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1814,1815,1816,1817,1819,1820,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1855,1856,1857,1858,1859,1861]),hints26={}
for(const [sub,t,o,a,e,id,src,n,notes,hint] of rows26){
 const j=Q.push([sub,t,o,a,e,id,4,'',[src,n]])-1
 quizIds.push(j);selected26.add(j);notes16[id]=notes;hints26[id]=[hint,'仍沒把握？可打開下方觀念教學，再回來選答案。']
}
const rows27=[["企業管理","郵局預估春節前每天將增加 800 件包裹，決定增開兩個受理窗口並增加設備。這項決策最直接屬於哪種規劃？",["產能規劃","設施地點規劃","設施配置規劃","存貨規劃"],"1","題目在估計可處理多少服務量，並安排足夠人員與設備；產能不是實際完成量，而是一定期間內可提供的服務能力。","水111-2","水111",2,["決定每日能處理多少貨物或顧客。","決定服務據點設於哪個地區。","決定現有空間內窗口、設備如何排列。","決定物料的訂購量、時點或庫存水準。"],["注意「每天」及「800 件」，問的是服務量，不是在哪裡營業。","想像同一間郵局不搬家，只增加能服務的人數，改變的是哪個管理量？"],""],["企業管理","某機構強調每層主管的權責與核准程序，員工須按照書面標準作業。依組織文化分類最接近何者？",["派閥文化","市場文化","創業文化","官僚文化"],"4","官僚文化重視內部一致、正式制度與穩定秩序。這不等於制度必然沒效率，而是描述組織看重的價值。","水111-5","水111",5,["以成員凝聚、合作及共同價值為主。","重視外部競爭、績效與達標。","強調冒險、創新及因應變動。","以清晰層級、程序及規章維持穩定。"],["找出情境中什麼被強調：規則、關係、競爭還是創新？","書面程序和清楚權責屬於正式的內部控制。"],""],["企業管理","若郵局希望以平衡計分卡改善服務，先建立同仁數位技能與訓練制度，主要從哪一構面著手？",["財務","顧客","學習與成長","內部流程"],"3","能力與資訊系統是支持流程改善的基礎，流程變好可再提高顧客滿意與財務表現。","水111-10","水111",10,["衡量營收、成本和獲利等最終成果。","衡量顧客滿意、留存或市場占有。","訓練、技能、知識及資訊能力均屬此構面。","衡量服務時間、錯誤率及流程品質。"],["題目尚未問哪項服務成果，而是在問員工的能力。","想想哪個構面提供其他構面長期改善所需的能力。"],""],["企業管理","某主管因員工一次成功推銷，就把該員工出勤、細心程度與團隊合作全部評為優良。這是哪種評估偏誤？",["集中趨勢","暈輪效應","寬鬆偏誤","近因效應"],"2","以某項突出的印象推論其他無直接關係的項目，是暈輪效應。近因效應著重時間最近的表現，題目未強調事件最近。","水111-14","水111",14,["將多數人評為中等以避免極端分數。","一項亮眼特徵掩蓋其他獨立表現。","對多數人給予過高分數。","過度依賴近期事件而忽略整段期間。"],["先看被擴大的資訊，是單項印象還是事件發生時間？","如果一次推銷好不代表出勤好，主管犯了哪類以偏概全錯誤？"],""],["企業管理","顧客反映自助設備發生故障，櫃員立即前往協助並告知預計處理時間。在 SERVQUAL 中最直接反映哪個構面？",["可靠性","反應性","有形性","保證性"],"2","反應性是願意提供協助並且及時服務；可靠性則是正確履行承諾，兩者可以同時改善但題目強調立即協助。","水111-18","水111",18,["正確且一致地履行承諾。","回應需求的速度及協助意願。","設備、設施、外觀等可見要素。","員工知識、禮貌及使顧客信任的能力。"],["「立即」是這題最重要的線索。","把速度、正確性、外觀、信任分開，再找對應構面。"],""],["企業管理","部門每次服務事故後，不只要求個人讀手冊，還共同討論原因、修訂流程並分享經驗。此活動最符合哪個觀念？",["組織學習","個人職務輪調","工作標準化本身","集中決策"],"1","學習型組織把個人經驗轉化為集體能力，反思慣有做法並改善制度，不只增加個別員工知識。","油109-26","油109",26,["組織共同反思、分享與改進。","改換員工的職位以擴展經驗。","建立一致的操作規則，未必涉及共同學習。","由上層集中做決定，未必讓成員學習。"],["題目強調「共同討論」及把經驗變成制度。","員工學會知識之後，知識是否仍留在個人身上？"],""],["企業管理","某公司因所在區域高齡人口比例升高，重新設計大字體帳單。這是因應哪類總體環境變化？",["技術環境","政治法律環境","競爭環境","人口統計環境"],"4","年齡分布是人口統計變數。採用大字體是企業因應變化的做法，不是外部變化本身。","油109-28","油109",28,["技術發明、資訊設備及創新速度。","法令、政策與政治制度。","同業競爭、替代服務等產業條件。","人口數量、年齡、教育及家庭組成。"],["找原因而不是公司採取的方案。","年齡是人的人口特徵，不是所使用的工具。"],""],["企業管理","兩家經營同一區域快遞服務的企業整合，期望共享配送網絡並擴大客戶規模。此為哪種整合？",["向前垂直整合","向後垂直整合","水平整合","無關多角化"],"3","相同產業且位於相近價值鏈階段的公司結合，是水平整合。垂直整合為向供應商或下游通路擴張；多角化跨入不同業務。","油109-32","油109",32,["向下游經銷或銷售端延伸。","向上游原料或零件供應端延伸。","同業同一價值鏈階段整合。","進入與既有業務關聯很低的新領域。"],["先畫供應、配送、銷售三個位置。","兩家都做配送，有沒有跨越上下游階段？"],""],["企業管理","主管原本認為新系統不實用，聽取簡報時只記下支持自己看法的負面意見，忽略同時出現的改善數據。最符合哪項溝通障礙？",["資訊超荷","發訊者過濾","選擇性知覺","語意障礙"],"3","接收者依原有期待、經驗與需求篩選自己注意的資訊，屬選擇性知覺。發訊者過濾則是傳送者刻意修飾或隱藏資訊。","油109-45","油109",45,["資訊量超過個人處理能力。","發送者為使訊息較有利而篩除部分內容。","接收者在認知中篩選訊息。","不同人對字詞或符號的理解不同。"],["找是哪一端出現問題：發送者還是接收者？","資料本身已被完整提供，是主管的既有看法控制了注意力。"],""],["企業管理","某處規定績效評核必須有 20% 優等、60% 中等、20% 待改善，不論整體實際績效如何都得依比例配置。是哪個方法？",["圖尺度評等法","強制分配法","成對比較法","關鍵事件法"],"2","強制分配依預設比例分組，能限制全部評高分，但若整組表現都好可能造成不公平。","油109-48","油109",48,["依各項特質使用評分尺度逐項打分。","先定各等級比例，再依績效分配員工。","將員工逐對比較優劣後排名。","記錄代表性的良好或不良工作行為作評核。"],["注意百分比是事先固定的。","即使大家表現都好，仍有人必須放入低分群。"],""],["企業管理","企業安排年度預算，評估借款與自有資金比例，並管理現金流。以企業五管而言，這些工作主要屬哪一類？",["財務管理","生產管理","人力資源管理","行銷管理"],"1","財務管理處理資金取得、使用及風險；五管另包含生產、行銷、人力與研發，應以工作目的而非部門名稱判斷。","港112-1","港112",1,["融資、投資、資金與現金流的安排。","產品或服務的品質、數量及流程。","人員招募、發展、薪酬與評估。","市場需求、產品價格、通路與宣傳。"],["題目三個動作都和資金有關。","想一想借錢、管現金是為了資源取得還是商品銷售？"],""],["企業管理","一間郵局在離峰時段推出寄件折價券，目的在短期鼓勵客戶使用服務。行銷 4P 中以何者為主要手段？",["產品（Product）","通路（Place）","定價（Price）","推廣（Promotion）"],"4","折價券作為短期促銷工具，主要在刺激購買行為，屬推廣。若題目改成長期重新制定基本價格，才是定價策略。","港112-2","港112",2,["調整服務內容、設計、品質或品牌。","調整服務取得的地點與配送方式。","制定基本價格與長期價格結構。","透過廣告、公關或短期促銷引起需求。"],["辨認是長期改價，還是短期刺激使用的工具。","折價券的角色是促銷，不是永久改變標價。"],""],["企業管理","某經理將總公司三年方向轉換成分行的年度計畫，協調各組執行並回報成果。最接近哪一管理層級？",["高階管理者","第一線管理者","非管理職","中階管理者"],"4","中階管理者承上啟下，將高層目標轉成部門計畫並整合執行。高階定方向；第一線直接帶領執行。","港112-3","港112",3,["決定組織方向、長期策略與重大資源分配。","直接督導現場員工的日常工作。","執行個別專業或服務任務，不負管理職責。","承接策略、擬定部門計畫、跨組協調。"],["看他是否制定整體方向，還是接收方向再分派。","承上啟下且協調多組，位於哪一層？"],""],["企業管理","企業討論是否投入超出法律最低要求的社區服務。何種理由較符合企業社會責任的社會經濟觀點？",["企業唯一目的就是短期盈餘","只要投入公益，就不必守法","企業的決策影響社會，應兼顧利害關係人的長期利益","公益支出必然立即提高每股盈餘"],"3","社會經濟觀點認為企業在社會環境中取得資源並產生影響，經營應同時考量長期社會利益；不是不計成本或保證獲利。","港112-4","港112",4,["較接近只重股東利潤的古典觀點，但短期限定也過度。","法遵仍是基本責任，不能用公益替代。","納入員工、顧客、居民與環境的長期影響。","公益的經濟效益不一定即時發生。"],["此題不是問公益好不好，而是辨別支持的理由。","社會經濟觀點會納入哪些人受到企業決策影響？"],""],["洗錢防制","金融機構針對不同客戶的業務型態、身分背景與交易風險，採取程度不同的客戶審查措施。依洗錢防制法第 8 條，這是什麼原則？",["只依交易金額","以風險為基礎","只依固定行業分類","所有客戶完全相同審查"],"2","第 8 條要求身分確認以風險為基礎，且包括實質受益人審查。風險高者採較強審查；風險低也不是一律免審查。","洗115-7","洗115",7,["金額只是可能的風險指標，並非唯一依據。","依評估結果配置適當審查。","行業只是風險因素之一，不可完全取代評估。","一體適用忽略客戶風險差異。"],["比較客戶風險程度與查核深度是否連動。","高風險客戶需要更仔細的審查，而不是只看金額。"],"3:8"],["洗錢防制","客戶於 115 年開立帳戶、116 年終止業務關係。若無其他法律規定較長期限，其身分確認程序所得資料至少應從何時起保存多久？",["從業務關係終止起五年","從初次開戶起五年","從最後一次查核起一年","從業務關係終止起三年"],"1","第 8 條第 2 項的最低保存期是業務關係終止起至少五年。臨時性交易則從該交易終止起算；必要交易紀錄另見第 10 條。","洗115-9","洗115",9,["起算點與期間皆正確。","開戶後可能仍持續多年，不可從開戶算。","最後查核並非法定起算事件，一年也不足。","起算點對，但少於法定五年。"],["不要先算民國年數，先定位法律的起算事件。","身分資料與交易紀錄不同；本題是在問業務關係結束後。"],"3:8"],["洗錢防制","銀行已發現一筆疑似涉及洗錢防制法第十九條犯罪的交易，但客戶在受理過程中取消交易。依第 13 條應如何處理？",["交易未完成仍應依法申報","未完成所以沒有申報義務","等有罪判決確定才申報","只要交易金額小就一定免申報"],"1","第 13 條明定疑似犯第 19、20 條之罪的交易應向法務部調查局申報，未完成者亦同。疑似交易申報不等於認定顧客有罪。","洗115-2","洗115",2,["未完成仍屬法律明文涵蓋的情況。","取消交易並不消除疑似交易申報義務。","申報是風險防制程序，不需等法院判決。","是否疑似洗錢並非只由金額決定。"],["題目講的是疑似交易，不是大額通貨交易。","注意第 13 條對「未完成」另有特別規定。"],"3:13"],["洗錢防制","某帳戶的實質受益人是曾擔任重要政治性職務者。依洗錢防制法第 8 條，金融機構應採取什麼處理原則？",["因已卸任一律按低風險處理","只審名義開戶人不問受益人","將政治職務身分直接視為洗錢犯罪證據","依風險執行加強客戶審查"],"4","第 8 條涵蓋現任或曾任之重要政治性職務客戶或受益人及其家庭成員、密切關係人，要求以風險為基礎加強審查，不是將身分等同犯罪。","洗115-3","洗115",3,["曾任者也在條文明文範圍。","實質受益人正是應確認的對象之一。","風險指標本身不是有罪證據。","符合風險基礎與加強審查要求。"],["不要假設卸任就失去風險。","條文不只看顧客名義，也看誰真正受益。"],"3:8"],["金融科技","銀行經顧客授權，透過標準 API 讓合法第三方理財工具取得該顧客的帳戶資訊。這個設計最接近何種金融模式？",["純網路銀行","智慧合約","開放銀行","行動支付"],"3","開放銀行的重點是經授權的資料或服務互通。純網銀著重營運型態，兩者並不互斥；並非任何人都可自由取得客戶資訊。","科115-1","科115",1,["主要以數位通路經營，未必向第三方開放資料。","以程式化條件自動執行約定。","銀行與第三方在授權及安全機制下交換資料或提供服務。","以行動裝置發出或接受付款，未必要交換銀行資料。"],["區分銀行在哪裡營業，和資料向誰開放。","題目特別強調客戶授權、第三方與 API。"],""],["金融科技","金融業者利用過去已標註「正常」或「疑似詐欺」的交易紀錄訓練模型判別新交易。屬於哪一種學習？",["非監督式學習","監督式學習","強化學習","傳統加密"],"2","監督式學習使用具有目標標籤的資料，從輸入及正確標籤建立預測關係。實務上標籤品質會影響準確率，模型判疑似不等於證實詐欺。","科115-8","科115",8,["沒有目標標籤，探索群集或資料結構。","使用已知標籤訓練分類或迴歸模型。","透過行動與環境互動，依獎勵調整策略。","將資料轉為難以直接解讀的形式，不是學習方法。"],["找訓練資料是否已知正確分類。","「正常／疑似」標籤就像先給模型一份參考答案。"],""],["金融科技","網路借貸平台的借款人掌握自身還債能力，但出資者只能看到平台提供的有限資料。這首先造成哪種風險？",["利率風險","資訊不對稱","流動性風險","匯率風險"],"2","交易雙方掌握的資訊不相等，出資者難以正確估計借款品質。資訊不對稱可能引發逆選擇等問題，但不等於本身已發生違約。","科115-19","科115",19,["因市場利率改變造成資產價值或成本波動。","一方掌握另一方難以取得的關鍵資訊。","資產難以迅速以合理價格變現或資金無法到位。","因幣別間兌換比率變動產生損益。"],["題目沒有說利率或匯率改變。","觀察借款人知道什麼、出資者不知道什麼。"],""],["金融科技","新創公司透過股權型募資引進新股東，增發股份後，未參與增資的原股東持股比例降低。這是哪一種典型影響？",["股權稀釋","匯率損失","利息違約","存款流失"],"1","原股東持有股數不變但總股數增加，因此持股比例下降。例：持有 10 股，總股數由 100 變 200，比例由 10% 降到 5%。","科115-20","科115",20,["分母增大、原有權益比例下降；不代表股權市值必定下跌。","需有外幣價格波動等條件。","涉及應付利息未依約支付，持股不是借款。","現金由銀行存款流出，與持股比例不同。"],["先區分股數和持股百分比。","原股數沒變，但分母增加，比例會如何？"],""],["金融科技","理財機器人要提出投資組合前，先詢問客戶投資年限、收入狀況、可承受損失及投資經驗。主要目的為何？",["直接執行交易","保證一定獲利","取代身分驗證","了解客戶與風險承受度"],"4","理財建議應先評估客戶需求及風險承受能力，再設計適合的投資組合；演算法並不保證獲利。","科115-23","科115",23,["下單應在建議、同意及必要程序後。","風險調查不會消除市場風險。","身分驗證是另一種程序，不能被風險問卷取代。","建立後續適合度判斷的資訊基礎。"],["問卷內容在了解客戶的能力與目標。","還未選產品，先取得資訊是為了讓建議符合個別條件。"],""]]
const names27={"水111":"台水 111 年企管","油109":"中油 109 年企管","港112":"112 年港務升資企管申論","洗115":"115 年金融犯防中心洗錢防制測驗","科115":"115 年第 22 屆金融科技力"}
Object.assign(sources,{"水111":["https://www.public.com.tw/TestFileManage/18256/anspdf/111%E8%87%AA%E4%BE%86%E6%B0%B4%E8%A9%95%E5%83%B9%E4%BA%BA%E5%93%A1-%E4%BC%81%E6%A5%AD%E7%AE%A1%E7%90%86%E6%A6%82%E8%A6%81.pdf",null],"油109":["https://s3.hicloud.net.tw/webfiles.twstudy.com/MrgUploadFile/PreviousExam/FPE00010543.pdf","https://s3.hicloud.net.tw/webfiles.twstudy.com/MrgUploadFile/PreviousExam/FPE00010544.pdf"],"港112":["https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=901&code=112170&q=1&s=0914&t=Q",null],"洗115":["https://www.iafi.org.tw/tw/ImgAdmin/Down/files/20261123103504.pdf",null],"科115":["https://yamol.tw/exam-115%E5%B9%B4%2B%2B115%2B%E5%8F%B0%E7%81%A3%E9%87%91%E8%9E%8D%E7%A0%94%E8%A8%93%E9%99%A2%E7%AC%AC%2B22%2B%E5%B1%86%E9%87%91%E8%9E%8D%E7%A7%91%E6%8A%80%E5%8A%9B%E7%9F%A5%E8%AD%98%E6%AA%A2%E5%AE%9A%E6%B8%AC%E9%A9%97%E8%A9%A6%E9%A1%8C%EF%BC%9A%E9%87%91%E8%9E%8D%E7%A7%91-146776.htm",null]})
const review27={"1862":["完成正確目標是效能，使用較少資源或時間是效率。題目指出原團隊動作很快卻畫錯牆，表示快卻沒達成預定目標。",["兩者都沒有達到：既浪費資源又未達目標。","過程快但對象錯了，符合本題。","達到正確目標但花費過多資源。","以適當資源達成正確目標。"],["先問有沒有完成被指定的那面牆。","再看題目描述速度快或慢，兩個維度分開。"]],"1864":["替代品是可滿足相同需求的不同產品或服務。顧客越願意轉向替代品，替代威脅越高；其他指標主要對應同業競爭或進入門檻。",["顧客是否願意改用其他產品，會直接影響替代品威脅。","企業退出困難時既有同業競爭往往更激烈。","同業數量主要影響現有競爭者間競爭。","累積經驗形成成本優勢，可能提高新進者進入難度。"],["先辨認替代品和同業：兩者提供的產品是否同類？","替代品威脅取決於客戶會不會轉向另一種滿足需求的方式。"]],"1865":["指揮鏈是從上到下的正式權責與報告路線；本題問誰向誰報告，並非一名主管管幾人。",["共同方向或整體目標的統一，不直接描述報告路線。","正式上下指揮與報告關係。","直接受某主管管理的下屬人數。","依功能、地區、產品等條件分組。"],["題幹不是問分在哪一部門，而是問誰向誰報告。","將報告關係與每位主管帶多少人的概念分開。"]],"1866":["規劃是事先確立目標並決定達成方式；組織安排資源，領導帶動員工，控制核對成果。",["激勵、指導人員是領導。","安排資源、權責及工作是組織。","追蹤結果與標準的差距是控制。","先立目標及決定方法是規劃。"],["哪個動作發生在其他管理活動之前？","先決定做什麼、如何做到，再安排人與資源。"]],"1867":["題目問一般外部變革力量。新興科技是外在環境的變化；組織結構、人力狀況和員工的態度通常是由組織內部產生的壓力。",["外部科技發展迫使企業調整。","內部階層或權責方式改變。","員工組成、需求、技能變動可形成內部力量。","員工態度與工作滿意度屬組織內部因素。"],["找出因素發生於公司內，還是來自外部環境。","題目問「不是」內部力量，找外在技術變動。"]],"1872":["情境領導的共同精神是不存在處處適用的唯一領導方式，要依任務、人員或環境等情況調整。",["以獎酬和績效交換為基礎。","以願景、激勵及價值轉變影響追隨者。","依不同情況採取適合的領導方式。","探討領導者具有何種特質。"],["同一句話強調現在與過去的條件不同。","環境改變時做法也隨之調整，而非固定使用某種特質或獎酬。"]],"1873":["Tuckman 模型依序形成、風暴、規範、績效、解散。成員先相識，經角色磨合建立規則，再穩定執行，最後結束任務。",["把規範放在衝突磨合之前，不符順序。","先相識、再衝突、定規則、執行、結束。","績效早於規範，順序錯。","衝突放到穩定績效之後，順序錯。"],["想像新成立團隊，成員先相識還是先建立高績效？","先磨合衝突，才能建立共識和規範。"]],"1875":["SWOT 先分內外部，再分有利、不利。題目列出的外部變化對公司形成風險，歸為威脅；若外部變化反而帶來新商機，才是機會。",["不利的外部環境變化。","有利的外部環境變化。","有利的內部資源或能力。","不利的內部限制或能力不足。"],["消費者、競爭者、政府是公司內部資源嗎？","外部變化帶來風險還是有利機會？兩次分類。"]],"1876":["有機式組織具有較低正式化、較少僵硬層級、較多彈性與合作，適用於變動環境。機械式則高度規範與集中。",["重標準化與層級，與題幹彈性相反。","正式規章、層級制度明確。","依專業功能分組，並不能單獨說明高度彈性。","低正式化且能因任務調整，符合題幹。"],["找標準作業規章與適應性兩個線索。","沒有大量僵硬程序，員工承擔多樣任務，較像彈性組織。"]],"1877":["指揮統一原則強調同一員工原則上應受一名直屬主管指揮。功能經理與專案經理雙重指揮是矩陣組織的常見特性。",["大家朝共同方向努力，並非主管人數。","下命令及要求遵守的正式權力。","一位員工同時對兩位主管報告，與此原則衝突。","一位主管直接督導的人數。"],["看題目問的是主管帶多少人，還是一個員工向幾位主管報告。","雙重報告最直接違反「一人一主管」的傳統原則。"]],"1880":["工作擴大化指同一層級增加不同工作項目；工作豐富化增加自主權和責任，工作輪調則換到另一工作。",["水平增加任務種類。","非一般工作設計中相對應的標準分類。","垂直增加決策責任、自主性與挑戰。","在不同職務間輪換，不只是增加現職任務。"],["「水平方向」是在增加任務，還是增加決策權？","留在原職而多做不同事情，與換職位是不同概念。"]],"1884":["Katz 概念化能力是了解組織整體及複雜關係、抽象分析與前瞻性思考。所有管理者需要人際能力，高層特別重概念化能力。",["運用影響力和組織政治資源的能力。","看整體、分析關係、判斷未來。","溝通、合作與理解他人。","運用某項專業技術或程序完成工作。"],["題目強調抽象思考和整體分析，而不是技術操作。","判斷未來情境需要看見各因素的相互關係。"]]}
for(const [j,[why,notes,hints]] of Object.entries(review27)){
 const q=Q[+j];q[4]=why;notes16[q[5]]=notes;hints26[q[5]]=hints;selected26.add(+j)
}
for(const [sub,t,o,a,e,id,src,n,notes,hints,ref] of rows27){
 const j=Q.push([sub,t,o,a,e,id,4,ref,[src,n]])-1
 quizIds.push(j);selected26.add(j);notes16[id]=notes;hints26[id]=hints
}

const cross26=j=>[4,5].includes(Q[j][6])
const hold26=new Set(quizIds.filter(j=>cross26(j)&&!selected26.has(j)))

const themes14=[
 [['損益兩平',/損益兩平|損益平衡|邊際貢獻|固定成本/],['存貨管理',/存貨|安全庫存|訂購量|訂購點/],['產品生命週期',/產品生命|導入期|衰退期|成熟期/],['激勵理論',/激勵|需求層|馬斯洛|期望理論|雙因子|赫茲|增強理論|公平理論/],['管理功能',/規劃|控制|管理功能|管理程序|管理職能/],['策略分析',/SWOT|BCG|波特|競爭策略|五力|市場滲透|金牛/],['生產與品質',/生產|品質|品管|製程|作業管理|排程|PERT/],['財務分析',/財務|報酬率|毛利|折現|資產|現值|負債|股東權益/],['行銷與消費者',/行銷|市場|定價|品牌|顧客|通路|銷售/],['人力資源',/訓練|績效評估|徵選|甄選|人力資源|招募|薪酬|薪資|輪調/],['組織與領導',/組織|領導|授權|溝通|部門|團隊/]],
 [['持續審查',/持續審查|定期審查/],['確認客戶身分',/確認客戶|實質受益|客戶身分|匿名|代理人/],['紀錄與申報',/紀錄|申報|通報|保存/],['風險與內控',/內控|風險|稽核|內部控制/]],
 [['郵件補償',/求償|補償/],['郵費與郵票',/郵票|郵費|郵資|資費/],['郵件分類',/函件|郵簡|小包|印刷物|用詞/]],
 [['立法目的',/立法目的|促進資本形成/],['資金運用',/投資|運用/],['匯兌業務',/匯款|匯票|國內匯兌/]],
 [['保險費',/保險費|催告|寬限/],['保險給付',/保險金|受益人|理賠/],['契約效力',/契約|停效|復效/]],
 [['開放銀行',/開放銀行|Open Banking|\bAPI\b/i],['雲端運算',/雲端|IaaS|PaaS|SaaS/i],['生物辨識',/生物辨識|生物特徵|臉部辨識/],['人工智慧',/人工智慧|深度學習|機器學習|神經網路|監督式/],['區塊鏈',/區塊鏈|分散式帳本|比特幣|虛擬通貨/],['資訊安全',/資安|資訊安全|網路安全|驗證|攻擊|惡意/],['支付科技',/支付|行動付款|電子錢包|信用卡/],['投資與借貸',/理財|借貸|募資|投資管理/],['監理科技',/監理|沙盒/],['資料分析',/大數據|資料探勘|巨量資料/]],
 [['字詞辨析',/字形|成語|字義|讀音|注音|詞義|詞語|錯別字/],['閱讀推論',/文章|作者|主旨|文中|文意|上文|文旨/]],[]]
function focus14(j){
 const q=Q[j],[s,t,o,a,e,id,k,ref,p]=q,u=subs.indexOf(s)
 if(id==='1051-13')return '變革代理人'
 if(k===7)return p
 if(u===7){
 if(k===6)return p[1]<=(p[0]===1150?17:18)?'英文詞彙':p[1]<=25?'英文文法':p[1]<=30?'克漏字':'英文閱讀'
 return /時態|分詞|動詞|主詞|文法|介系詞|不定詞|關係代名/.test(e+id)?'英文文法':'英文詞彙'
 }
 if(u===1&&ref==='4:3')return '確認客戶身分'
 if(u===1&&ref==='4:5')return '持續審查'
 if(u===2&&ref==='0:29')return '郵件補償'
 if(u===2&&ref==='0:4')return '郵件分類'
 if(u===2&&ref==='0:16')return '郵費與郵票'
 if(u===4&&ref==='2:12')return '保險費'
 if(u===3&&ref==='1:1')return '立法目的'
 const rules=themes14[u]
 const term=rules.find(x=>x[1].test(t+' '+id))||rules.find(x=>x[1].test(o[+a[0]-1]))
 if(term)return term[0]
 if(ref&&u>=1&&u<=4)return shortNames[+ref.split(':')[0]]+' §'+ref.split(':')[1]
 return ['企管綜合','洗防綜合','郵政法綜合','儲匯綜合','簡壽綜合','金融科技綜合','國文綜合'][u]
}
const topics14=new Map(),tag14=[]
for(const j of [...core,...reserved14,...[110,111,112,114,115].flatMap(y=>[0,1,2].flatMap(i=>sets[y*10+i]))]){
 if(tag14[j])continue
 const q=Q[j],name=focus14(j),key=q[0]+' · '+name
 if(!topics14.has(key))topics14.set(key,{name,s:q[0],list:[],past:[],years:new Set(),id:topics14.size})
 const a=tag14[j]=topics14.get(key)
 if(coreSet.has(j))a.list.push(j)
 if(q[6]===6){a.past.push(j);a.years.add(Math.floor(q[8][0]/10))}
}
const allTags14=[...topics14.values()]
function reportData14(){
 return allTags14.map(a=>{
 const list=a.list.concat(reserved14.filter(j=>tag14[j]===a&&D.log[j]))
 const done=list.filter(j=>log(j).n),miss=list.filter(j=>log(j).wrong||log(j).unsure)
 return {...a,done,miss,ratio:miss.length/Math.max(1,done.length)}
 })
}
function seenStats14(){
 let first=0,right=0,repeat=0,again=0
 for(const j of [...core,...reserved14]){
 const v=log(j)
 if(typeof v.first14==='boolean'){first++;if(v.first14)right++}
 repeat+=v.again14||0;again+=v.againOK14||0
 }
 const fmt=(n,k)=>n?Math.round(100*k/n)+'% · '+k+'/'+n:'尚無紀錄'
 return '<div class="card"><div class="row"><b>首次作答</b><span>'+fmt(first,right)+'</span></div><div class="row"><b>重練</b><span>'+fmt(repeat,again)+'</span></div><small>僅統計改版後的櫃台練習與專屬題。舊題已有紀錄時，新作答歸入重練。未答與不計分試答不計入。</small></div>'
}
function insights14(hot=false){
 const rows=reportData14().filter(t=>hot?t.list.length&&t.past.length&&!t.name.endsWith('綜合'):t.miss.length)
 rows.sort((a,b)=>hot?b.years.size-a.years.size||b.past.length-a.past.length:b.miss.length-a.miss.length||b.ratio-a.ratio)
 show(btn('‹ 總複習','review()','minor')+'<h1>考點分析</h1><div class="wrap">'+btn('需要加強','insights14()','pill '+(!hot?'active':''))+btn('歷屆高頻','insights14(true)','pill '+(hot?'active':''))+'</div>'+
 (hot?'<p class="muted examHint">統計已收錄的 110、111、112、114、115 年 15 份卷。每題依題幹、法條或題型推定一個考點，依出現年數、題數排序，可展開核對。僅列有對應練習的細項，分類可能有誤。</p>':seenStats14()+'<p class="muted">優先列出答錯、漏答或標記沒把握的題目。再練時答對且沒有標記，就會移出清單。</p>')+
 (rows.map(t=>'<details class="card group13"><summary>'+esc(t.name)+'<small>'+t.s+' · '+(hot?[...t.years].sort().join('、')+' 年 · '+t.past.length+' 題':'需回顧 '+t.miss.length+' 題 · 作答正確率 '+rate(t.done))+'</small></summary>'+btn('練這個考點','topicRound14('+t.id+','+hot+')','outline')+(hot?'<small>'+t.past.map(j=>Math.floor(Q[j][8][0]/10)+' 年第 '+Q[j][8][1]+' 題').join('、')+'</small>':'')+'</details>').join('')||'<p class="card">目前沒有待加強題目。練習時碰到猶豫的選項，可以先點「沒把握」。</p>'),3)
}
function topicRound14(i,hot){
 const t=reportData14()[i]
 const l=[...new Set([...(hot?[]:t.miss),...pick(t.list,5)])].slice(0,5)
 start(l,l.length,0,t.name,true)
}
function adaptive14(n,stage){
 const today=day(),data=reportData14(),stars=new Set(D.stars),now=Date.now()
 const count=[Math.round(n*.3),Math.floor((n-Math.round(n*.3))/2),0]
 count[2]=n-count[0]-count[1]
 if((D.days[day()]||0)%2)[count[1],count[2]]=[count[2],count[1]]
 return shuffle(pools.flatMap((l,i)=>{
 const chosen=[],groupsUsed=new Set(),tags=new Set()
 const rank=j=>{
 const v=log(j),t=data[tag14[j].id]
 return (v.wrong?75:v.unsure?65:v.due<=now?50:!v.n?21:0)+(t.miss.length?Math.min(20,6+t.miss.length*3):0)+
 (t.name.endsWith('綜合')?0:t.years.size*2)+((stage===1&&Q[j][6]===6)||(stage===0&&Q[j][6]<3)?6:0)+(stage>=2&&stars.has(j)?12:0)-(v.last14===today?45:0)
 }
 const scores=new Map(l.map(j=>[j,rank(j)]))
 const ranked=shuffle(l).sort((a,b)=>scores.get(b)-scores.get(a))
 function add(j){if(j==null)return;chosen.push(j);tags.add(tag14[j]);groupsUsed.add(Q[j][5])}
 if(count[i]>1)add(ranked.find(j=>!D.log[j]&&data[tag14[j].id].miss.length)??ranked.find(j=>!D.log[j]))
 for(const unique of [true,false])for(const j of ranked){
 if(chosen.length>=count[i])break
 if(groupsUsed.has(Q[j][5])||unique&&tags.has(tag14[j]))continue
 add(j)
 }
 return chosen
 }))
}
function confidence14(b){
 b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
 b.textContent=b.getAttribute('aria-pressed')==='true'?'✓ 沒把握，排入複習':'沒把握'
}
function capture14(j){
 const flag=$('#unsure14')
 if(flag)D.pending14={j,value:flag.getAttribute('aria-pressed')==='true'}
}
function freshSets14(){
 return [0,1,2].map(i=>reserved14.slice(i*10,i*10+10)).filter(l=>l.every(j=>!D.log[j]&&!D.stars.includes(j)))
}
function fresh14(){
 if(D.r?.end)return play()
 const l=freshSets14()[0]
 if(l)start(l,10,12,'陌生題小考',true)
 else exam()
}
function coldScore14(){
 const used=reserved14.filter(j=>D.log[j]),right=used.filter(j=>log(j).first14===true)
 if(!used.length)return ''
 return '<div class="card"><b>陌生題 · 首次交卷</b><p>'+right.length+' / '+used.length+' 題答對</p><small>含漏答，重練不改變這個成績。專屬小考不併入三節模考。</small></div>'
}
function freshCard14(){
 const left=freshSets14().length
 return D.r?.end?'':left?item('target','陌生題小考','10 題 · 12 分鐘 · 尚有 '+left+' 回','fresh14()',2):'<p class="card">三回陌生題都練過了。可以到紀錄看解析，或從總複習訂正。</p>'
}
function order14(j,i,onPick,r=D.r){
 if(onPick!=='answer'||r?.end||Q[j][6]>2||![1,2,3].includes(r?.rotate14))return [0,1,2,3]
 const q=Q[j]
 if(/以上|上述|下列皆|前兩者|皆是|皆非|[①②③④]|選項\s*[ABCD甲乙丙丁]|\b[A-D][、.．)]/.test([q[1],...q[2],q[4]].join(' ')))return [0,1,2,3]
 const shift=(r.rotate14+i)%3+1
 return [0,1,2,3].map(k=>(k+shift)%4)
}

function selectRound(n,stage=phase()[2]){return adaptive14(n,stage)}
function quickRound(n){quick28(n)}
function recap(n=15){
 const weak=recommendations().weak
 const weakList=weak?pick(core.filter(j=>Q[j][0]===weak.s),4):[]
 const list=[...new Set([...recommendations().queue.slice(0,7),...starredIds().filter(j=>coreSet.has(j)).slice(0,4),...weakList,...selectRound(n,2)])].slice(0,n)
 start(list,n,0,'考前總複習',true)
}

const bank24=[...new Set(quizIds)].filter(j=>Q[j]&&trackOf(j)>=0&&Q[j][2].length===4&&/^[1-4]+$/.test(Q[j][3])&&!reserved14.includes(j))
const pools24=tracks.map((_,i)=>bank24.filter(j=>trackOf(j)===i))
const all24=[...bank24,...reserved14]
const topic24=j=>tag14[j]?.name||focus14(j)
const titles24=['國文及英文','企業管理及洗錢防制','郵政三法及金融科技']
function pending24(j){const v=log(j);return !!(v.wrong||v.unsure||v.n&&v.due<=Date.now())}
function queue24(list=all24){return list.filter(j=>!hold26.has(j)&&pending24(j)).sort((a,b)=>Number(!!log(b).wrong)-Number(!!log(a).wrong)||Number(!!log(b).unsure)-Number(!!log(a).unsure)||log(a).due-log(b).due)}
function choose24(l,n){
 l=l.filter(j=>!hold26.has(j))
 const weak=new Map(),used=new Set(),out=[],now=Date.now(),today=day()
 for(const j of l)if(log(j).wrong||log(j).unsure){const k=Q[j][0]+'|'+topic24(j);weak.set(k,(weak.get(k)||0)+1)}
 const score=j=>{const v=log(j),q=Q[j],k=q[0]+'|'+topic24(j)
 return (v.wrong?100:v.unsure?85:v.n&&v.due<=now?65:!v.n?25:0)+(coreSet.has(j)?18:0)+(q[6]===6&&coreSet.has(j)?5:0)+(weak.has(k)?Math.min(18,weak.get(k)*4):0)-(v.last14===today?90:0)}
 const scores=new Map(l.map(j=>[j,score(j)])),ranked=shuffle(l).sort((a,b)=>scores.get(b)-scores.get(a))
 function add(j){if(j==null||out.includes(j))return;out.push(j);used.add(Q[j][5])}
 // Let related questions enter ordinary practice, while keeping current-scope questions dominant.
 const pending=ranked.filter(j=>pending24(j)&&log(j).last14!==today)
 for(const j of pending.slice(0,Math.ceil(n*.35)))add(j)
 const eligible=ranked.filter(j=>selected26.has(j)&&!log(j).n&&!out.includes(j))
 const relatedGoal=Math.min(n,Math.max(n>=3?1:0,Math.floor(n*.2)))
 for(const j of eligible){if(out.length>=n||out.filter(x=>selected26.has(x)).length>=relatedGoal)break;add(j)}
 const extra=ranked.filter(j=>!coreSet.has(j)&&!selected26.has(j)&&![1,2,3,4].includes(subs.indexOf(Q[j][0]))&&!log(j).n)
 const extraCount=Math.floor(n*.2+Math.random())
 for(const j of extra){if(out.length>=n||out.filter(x=>!coreSet.has(x)).length>=extraCount)break;if(!used.has(Q[j][5]))add(j)}
 for(const j of ranked){if(out.length>=n)break;if(!used.has(Q[j][5]))add(j)}
 for(const j of ranked){if(out.length>=n)break;add(j)}
 return out
}
function select24(n,i=null){
 if(i!==null){
 const units=tracks[i].units,weights=i===0?[.45,.55]:i===1?[.6,.4]:[.17,.17,.16,.5]
 let cumulative=0,assigned=0,offset=Math.random()
 const counts=weights.map((w,k)=>{cumulative+=w;const total=k===weights.length-1?n:Math.floor(n*cumulative+offset),count=total-assigned;assigned=total;return count})
 return shuffle(units.flatMap((u,k)=>choose24(pools24[i].filter(j=>Q[j][0]===subs[u]),counts[k])))
 }
 const a=Math.round(n*.30),b=Math.floor((n-a)/2),c=n-a-b,counts=(D.days[day()]||0)%2?[a,c,b]:[a,b,c]
 return shuffle(counts.flatMap((x,k)=>select24(x,k)))
}
function practice24(n,i=null){const l=select28(n,i);start(l,l.length,0,(i===null?'三科混合':titles24[i])+' · 全部題庫',true)}
function recap24(n=15){const l=queue24().slice(0,n);if(l.length)start(l,l.length,0,'弱點複習',true);else review()}
// V28: one practice selector. Existing numeric IDs, paper records and localStorage keys are unchanged.
const sourceTitles28=['郵局歷屆','相關考試','自編題']
const sourceKind28=j=>Q[j][6]===6?0:cross26(j)?1:2
let filter28={subject:null,source:'all',year:'all',count:20,mode:'random'}
const available28=(i=null,src='all',y='all')=>bank24.filter(j=>!hold26.has(j)&&(i===null||trackOf(j)===i)&&(src==='all'||sourceKind28(j)===Number(src))&&(src!=='0'||y==='all'||Math.floor(Q[j][8][0]/10)===Number(y)))
function allocate28(n,weights,caps){
 const out=weights.map(()=>0),total=Math.min(Math.max(0,n),caps.reduce((a,b)=>a+b,0)),sum=weights.reduce((a,b)=>a+b,0)||1
 const goal=weights.map(w=>total*w/sum)
 for(let k=0;k<total;k++){
  let best=-1,score=-Infinity
  for(let i=0;i<weights.length;i++)if(out[i]<caps[i]&&goal[i]-out[i]>score){score=goal[i]-out[i];best=i}
  if(best<0)break
  out[best]++
 }
 return out
}
function plan28(n,i=null,src='all',y='all'){
 const list=available28(i,src,y),size=Math.min(n,list.length)
 const cells=tracks.map((_,t)=>sourceTitles28.map((_,k)=>list.filter(j=>trackOf(j)===t&&sourceKind28(j)===k)))
 const caps=cells.map(row=>row.map(l=>l.length)),rowCaps=caps.map(row=>row.reduce((a,b)=>a+b,0))
 const rowGoal=allocate28(size,[30,35,35],rowCaps),left=[...rowGoal]
 const columnCaps=sourceTitles28.map((_,k)=>caps.reduce((sum,row)=>sum+row[k],0))
 const goal=src==='all'?allocate28(size,[60,25,15],columnCaps):columnCaps.map((_,k)=>k===Number(src)?size:0)
 const counts=tracks.map(()=>[0,0,0])
 // Allocate scarce related items before self-written and historical ones; preserve subject quotas.
 for(const k of [1,2,0]){
  const count=allocate28(goal[k],rowGoal,left.map((r,t)=>Math.min(r,caps[t][k])))
  count.forEach((v,t)=>{counts[t][k]=v;left[t]-=v})
 }
 // If a subject lacks a desired source, keep its subject quota and prefer postal questions.
 for(let t=0;t<3;t++)for(const k of [0,1,2]){
  const v=Math.min(left[t],caps[t][k]-counts[t][k]);counts[t][k]+=v;left[t]-=v
 }
 return {cells,counts,size,sourceCounts:sourceTitles28.map((_,k)=>counts.reduce((a,row)=>a+row[k],0))}
}
function ranked28(list,n){
 if(!n)return []
 const weak=new Set(list.filter(j=>log(j).wrong||log(j).unsure).map(j=>Q[j][0]+'|'+topic24(j)))
 const today=day(),now=Date.now()
 const rank=j=>{
  const v=log(j),q=Q[j],hist=q[6]===6,yr=hist?Math.floor(q[8][0]/10):0
  const specific=q[6]===6?!!(explanations19[q[5]]||notes16[q[5]]||q[4]):true
  return (v.wrong?105:v.unsure?95:v.n&&v.due<=now?68:!v.n?32:0)+(coreSet.has(j)?24:0)+(hist&&yr>=110?12:0)+(specific?8:0)+(weak.has(q[0]+'|'+topic24(j))?12:0)-(v.last14===today?115:0)
 }
 const order=shuffle(list).map(j=>[j,rank(j)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),seen=new Set(),a=[],b=[]
 for(const j of order){const group=Q[j][5];if(seen.has(group))b.push(j);else{a.push(j);seen.add(group)}}
 return a.concat(b).slice(0,n)
}
function select28(n,i=null,src='all',y='all'){
 const {cells,counts}=plan28(n,i,src,y),out=[]
 for(let t=0;t<3;t++)for(let k=0;k<3;k++){
  const list=cells[t][k],size=counts[t][k]
  if(!size)continue
  const units=tracks[t].units,weights=t===0?[.45,.55]:t===1?[.6,.4]:[.17,.17,.16,.5]
  const lists=units.map(u=>list.filter(j=>Q[j][0]===subs[u]))
  const c=allocate28(size,weights,lists.map(l=>l.length))
  lists.forEach((l,z)=>out.push(...ranked28(l,c[z])))
 }
 return shuffle(out)
}
function quick28(n){
 const l=select28(n);start(l,l.length,0,'三科混合 · 全部題庫',true)
}
function pick28(key,value){
 if(key==='subject')filter28.subject=value==='all'?null:+value
 if(key==='source'){
  filter28.source=value;filter28.year='all';filter28.mode='random'
 }
 if(key==='year'){
  filter28.year=value;filter28.mode=value==='all'?'random':'paper'
  if(value!=='all'){year=D.year=+value;save()}
 }
 if(key==='count')filter28.count=+value
 if(key==='mode')filter28.mode=value
 brush28({},true)
}
const sourceLabel28=s=>s==='all'?'全部題庫':s==='0'?'郵局歷屆':s==='1'?'相關考試':'自編模擬題'
function begin28(){
 const f=filter28,total=available28(f.subject,f.source,f.year).length,n=Math.min(f.count,total)
 if(!n)return
 const l=select28(n,f.subject,f.source,f.year)
 const title=(f.subject===null?'三科混合':titles24[f.subject])+' · '+sourceLabel28(f.source)+(f.source==='0'&&f.year!=='all'?' · '+yearName(+f.year):'')
 start(l,l.length,0,title,true)
}
function paperCards28(y,i){
 const selected=i===null?[0,1,2]:[i]
 return '<div class="papers28">'+selected.map(t=>{
  const k=+y*10+t,l=sets[k],n=l.length,c=Object.keys(D['p'+k]||{}).length
  const label=(pname(k)!==titles24[t]?'原卷：'+pname(k)+' · ':'')+(c===0?n+' 題':c===n?'已完成 · 查看成績':'已答 '+c+' / '+n+' 題')
  return item(['book','chart','paper'][t],titles24[t],label,c===n?'paperReport('+k+')':'openDeck('+k+')',t)
 }).join('')+'</div>'+((i===null||i===0)&&essayByYear25[y]!=null?'<div class="writing24">'+item('pen','國文短文寫作','共同科目 · 非選擇題','essay('+essayByYear25[y]+')',0)+'</div>':'')+(+y===109?'<p class="muted"><small>109 年為身心障礙人士專案櫃台甄試，非一般櫃台甄試。</small></p>':'')+'<small class="muted">原卷編排與當年答案保留；部分閱讀材料改寫，已個別標明。</small>'
}
function coverage28(){
 const groups=[['鐵路佐級 100–112 年','rail'],['台電 114 年','台'],['台電 112 年','台112'],['國營聯招 113 年企管','聯'],['國營聯招 113 年英文','聯英113'],...Object.entries(names27).map(([k,t])=>[t,k])]
 return '<details class="card source26"><summary>題庫收錄範圍與來源</summary>'+sourceTitles28.map((t,i)=>'<div class="sourceRow26"><span>'+t+'</span><b>'+available28(null,String(i)).length+' 題</b></div>').join('')+'<p class="muted">45 份郵局歷屆共 2,340 題；113 年未查到一般櫃台業務原卷，109 年為身障櫃台專案。107、108 年身障專案、99 年以前及其他舊卷仍待完整核對。部分閱讀材料改寫，會註明。</p><p>'+ext('https://svc.tabf.org.tw/116post02/Paper/History?EPID=10349','金研院 · 郵局歷屆試題')+'</p><p>'+ext('https://www.post.gov.tw/post/internet/Message/index.jsp?ID=150101&control_type=page&news_no=68393','113 年資訊類科公告')+'</p><p>'+ext('https://www.post.gov.tw/post/internet/Message/index.jsp?ID=150101&control_type=page&news_no=68891','113 年身障半日制公告')+'</p><details><summary>其他考試來源（已選入／收錄）</summary>'+groups.map(([t,k])=>{const a=bank24.filter(j=>cross26(j)&&(k==='rail'?Q[j][6]===5:Q[j][8][0]===k));return a.length?'<div class="sourceRow26"><span>'+ext(k==='rail'?'https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx':sources[k][0],t)+'</span><b>'+a.filter(j=>selected26.has(j)).length+' / '+a.length+' 題</b></div>':''}).join('')+'</details><p class="muted">'+hold26.size+' 題其他考試尚待複核，不自動抽題。原始試題與改編題分開標示；改編非原卷。正式模考不混入其他考試。</p></details>'
}
function brush28(options={},keep=false){
 Object.assign(filter28,options)
 const f=filter28,available=available28(f.subject,f.source,f.year).length
 if(f.source!=='0'||f.year==='all')f.mode='random'
 const sizes=[5,10,20,50],valid=sizes.filter(n=>n<=available)
 if(available&&(!valid.includes(f.count)||f.count>available))f.count=valid.length?valid[valid.length-1]:available
 const n=Math.min(f.count,available),p=plan28(n,f.subject,f.source,f.year)
 const pick=(key,value,label,active,disabled=false)=>'<button type="button" class="filter28 '+(active?'on28':'')+'" aria-pressed="'+active+'"'+(disabled?' disabled':'')+' onclick="pick28(\''+key+'\',\''+value+'\')">'+label+'</button>'
 const yearOpts='<option value="all"'+(f.year==='all'?' selected':'')+'>全部年度</option>'+years.map(y=>'<option value="'+y+'"'+(+f.year===y?' selected':'')+'>'+yearName(y)+(y===100||y===104?'第一次':y===109?'（身障櫃台）':'')+'</option>').join('')
 const yearControl=f.source==='0'?'<div class="pickYear year28"><label for="year">年度</label><select id="year" onchange="pick28(\'year\',this.value)">'+yearOpts+'</select></div>':''
 const mode=f.source==='0'&&f.year!=='all'?'<div class="seg28" aria-label="作答模式">'+pick('mode','paper','按原卷作答',f.mode==='paper')+pick('mode','random','隨機刷題',f.mode==='random')+'</div>':''
 const random='<div class="card practice28"><div class="row"><b>題數</b><small>可練 '+available.toLocaleString('zh-TW')+' 題</small></div><div class="seg28 count28">'+[...new Set([...sizes,...(available>0&&available<5?[available]:[])])].sort((a,b)=>a-b).map(x=>pick('count',x,x+' 題',f.count===x,x>available)).join('')+'</div>'+(f.source==='all'?'<p class="muted mix28"><small>本輪：'+p.sourceCounts.map((v,k)=>sourceTitles28[k]+' '+v).join(' · ')+' 題</small></p>':'')+(available?btn('開始刷題 · '+n+' 題','begin28()','primary'):'<p class="muted">這個條件目前沒有題目，請換個考科或來源。</p>')+'</div>'
 const extras='<details class="card"><summary>短文寫作、法條速查</summary>'+item('pen','國文短文寫作','練習構思與自評','essay(0)')+item('book','法條速查','查閱條文與修法日期','lawPage()')+'</details><details class="card"><summary>搜尋題目</summary><input type="search" placeholder="輸入題目或來源" oninput="findQ(this.value)" aria-label="搜尋題目"><div id="hits"></div></details>'+coverage28()
 show('<h1>開始刷題</h1><section class="card choose28"><h2>考科</h2><div class="subject28">'+pick('subject','all','三科混合',f.subject===null)+titles24.map((t,i)=>pick('subject',i,t,f.subject===i)).join('')+'</div><h2>題目來源</h2><div class="source28">'+pick('source','all','全部題庫（推薦）',f.source==='all')+pick('source','0','只練郵局歷屆',f.source==='0')+pick('source','1','國營、公職、金融考題',f.source==='1')+pick('source','2','自編模擬題',f.source==='2')+'</div>'+yearControl+mode+'</section>'+(f.mode==='paper'?paperCards28(f.year,f.subject):random)+extras,1,!keep)
}

function inventory26(i){
 const l=pools24[i],hist=l.filter(j=>Q[j][6]===6).length,own=l.filter(j=>Q[j][6]<4).length,all=l.filter(cross26),ok=all.filter(j=>selected26.has(j))
 const groups26=[['112–100 年鐵路佐級','rail'],['114 年台電','台'],['112 年台電','台112'],['113 年國營聯招企管','聯'],['113 年國營聯招英文','聯英113'],...Object.entries(names27).map(([k,t])=>[t,k])]
 const li=groups26.map(([t,k])=>{const q=all.filter(j=>k==='rail'?Q[j][6]===5:Q[j][8][0]===k);return q.length?'<div class="sourceRow26"><span>'+t+'</span><b>'+q.filter(j=>selected26.has(j)).length+' / '+q.length+' 題</b></div>':''}).join('')
 const sourcesHtml=groups26.map(([t,k])=>all.some(j=>k==='rail'?Q[j][6]===5:Q[j][8][0]===k)?'<p>'+ext(k==='rail'?'https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx':sources[k][0],t+' 原始試題')+'</p>':'').join('')
 return '<details class="card source26"><summary>題庫來源與收錄範圍</summary><div class="sourceRow26"><span>郵局歷屆選擇題</span><b>'+hist+' 題</b></div><div class="sourceRow26"><span>自編練習與變式</span><b>'+own+' 題</b></div><div class="sourceRow26"><span>相關考試（已選入／收錄）</span><b>'+ok.length+' / '+all.length+' 題</b></div>'+li+(ok.length?btn('只練相關考題 · '+Math.min(ok.length,10)+' 題','crossPractice26('+i+')','outline'):'')+(all.length>ok.length?'<p class="muted">其餘 '+(all.length-ok.length)+' 題尚待逐題複核，暫不自動抽題。既有作答與收藏保留，可搜尋查看。</p>':'')+(i===0?'<p>國營聯招英文已有考點改編；其他國文真題仍待收錄。</p>':i===1?'<p>已加入台水、中油、港務升資與金融犯防中心考點改編。洗錢防制題依現行法條重編，非原卷。</p>':'<p>已加入金融科技力檢定考點改編，原考試完整題組仍待確認。</p>')+ (sourcesHtml?'<details><summary>原始試題來源</summary>'+sourcesHtml+'</details>':'')+'<p class="muted">原題按當年答案；改編題不是原卷。正式模考不混入其他考試。</p></details>'
}
function crossPractice26(i){const l=pools24[i].filter(j=>selected26.has(j)),n=Math.min(l.length,10);start(pick(l,n),n,0,'相關考題 · '+titles24[i],true)}
function group24(i){brush28({subject:i,source:'all',year:'all',mode:'random'})}

function bankTracks(){
 return tracks.map(({t,w,units,desc},i)=>`<details class="card group13"><summary>${t} · ${w}%<small>${desc}</small></summary>
 ${units.map(u=>item('book',subs[u],scope(u).length+' 題 · 正確率 '+rate(scope(u)),'subject('+u+')',i)).join('')}
 ${i===0?item('pen','短文寫作','練習構思與自評','essay(0)'):''}
 ${i===1?'<small>洗錢防制含母法、金融機構防制洗錢辦法，以及銀行與保險郵政機構的內控稽核規定。</small>':''}</details>`).join('')
}
function trackStats(){
 return '<h2>三大考科進度</h2><div class="card">'+pools24.map((pool,i)=>{const l=pool.filter(j=>!hold26.has(j))
 const done=l.filter(j=>log(j).n).length
 return '<strong>'+titles24[i]+'</strong><br><small>已練 '+done+' / '+l.length+' 題 · 正確率 '+rate(l)+'</small>'+meter(done,l.length)
 }).join('')+'</div>'+seriesCard()
}
let page=0,T,mode=0
const tabs=['首頁','刷題','複習','紀錄'],tabIds28=[0,1,3,4],paperNames=['國文與英文','企管與洗錢防制','郵政三法與金融科技']
function show(h,p=-1,top=true){
 clearInterval(T);page=p;main.innerHTML=h;document.body.classList.toggle('taking',!!main.querySelector('.choice'))
 $('header').innerHTML=btn(icon('journal')+' 瑜瑜的練習簿','go(0)','brand')+btn(icon('palette')+'風格','stylePicker()','lookBtn')
 nav.hidden=p<0;nav.style.display=p<0?'none':'flex';nav.innerHTML=tabs.map((t,i)=>btn(icon(['home','book','redo','chart'][i])+t,'go('+tabIds28[i]+')',(tabIds28[i]===p||p===2&&tabIds28[i]===1)?'on':'')).join('')
 if(top)scrollTo(0,0)
}
function go(i){[home,bank,historyPage,review,record][i]()}
const ids=s=>practice.filter(i=>Q[i][0]==s),log=i=>D.log[i]||{},wrong=()=>Object.keys(D.log).filter(i=>(coreSet.has(+i)||reserved14.includes(+i))&&log(i).wrong).map(Number),due=()=>[...core,...reserved14].filter(i=>log(i).due<=Date.now()),rate=l=>{let n=l.reduce((a,i)=>a+(log(i).n||0),0);return n?Math.round(l.reduce((a,i)=>a+(log(i).ok||0),0)*100/n)+'%':'—'}
Object.assign(paths,{lamp:'M9 18h6m-5 3h4M8 15c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7',target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-1 5h-4V4',check:'M5 12l4 4L20 5',next:'M4 12h16m-6-6 6 6-6 6',close:'M6 6l12 12M6 18 18 6'})
function recommendations(){
 let missed=wrong().sort((a,b)=>((log(b).n-log(b).ok)-(log(a).n-log(a).ok))||log(b).due-log(a).due)
 let queue=[...new Set([...missed,...[...core,...reserved14].filter(j=>log(j).unsure),...due().sort((a,b)=>log(a).due-log(b).due)])]
 let weak=subs.map((s,i)=>{let l=core.filter(j=>Q[j][0]===s&&log(j).n),n=l.reduce((u,j)=>u+log(j).n,0),ok=l.reduce((u,j)=>u+log(j).ok,0);return {s,i,n,score:ok/n}}).filter(x=>x.n>=5).sort((a,b)=>a.score-b.score)
 return {missed,queue,weak:weak[0]}
}
function coach(){
 let {missed,queue,weak}=recommendations()
 if(queue.length){
 let n=Math.min(queue.length,5)
 return item('redo',missed.length?'一起回顧 '+Math.min(n,missed.length)+' 題':'回想一下上次學的',missed.length?Q[missed[0]][0]+' · 再熟悉一下':n+' 題可以溫習','targetRound()',3)}
 if(weak&&weak.score<1)return item('target',weak.s+' · 練 5 題','換個角度，再看一次','trainWeak()',1)
 if(Object.keys(D.log).length)return item('paper','練一組歷屆題','優先選沒做過的題目',"start(core.filter(j=>Q[j][6]===6),5,0,'歷屆精選')",0)
 return item('lamp','試做一題','練習看提示、找關鍵、辨別選項','tutorial()',1)
}
function targetRound(){
 let {queue,missed}=recommendations(),l=(missed.length?missed:queue).slice(0,5)
 if(l.length)start(l,l.length,0,missed.length?'錯題加強':'間隔複習',true)
 else home()
}
function trainWeak(){let {weak}=recommendations();if(weak)start(core.filter(j=>Q[j][0]===weak.s&&Q[j][6]!==3),5,0,weak.s+'加強')}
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
letters.push(...[
 "做這本練習簿的時候，我一直在想，妳打開它的第一眼，會想看見什麼？最後我決定先跟妳打聲招呼。嗨，瑜瑜，今天好嗎？",
 "如果我是郵差，今天最想送到妳手上的，是一個剛剛好的擁抱。包裹有點大，可能需要妳張開雙手簽收。",
 "今天有沒有哪一刻，妳突然覺得自己滿厲害的？如果有，我很想聽。如果還沒想到，我也很樂意陪妳一起找。",
 "我想跟妳約一個很簡單的會。買杯喜歡的飲料，走一小段路，聊聊我們最近覺得好笑的事。書，就放在家裡吧。",
 "有時候妳很努力，卻覺得自己好像沒記住什麼。等過幾天翻回來，試試看有沒有哪個字先跳出來跟妳打招呼。",
 "妳來這裡可以當一個學生，也可以只是想看看我今天寫了什麼。不管是哪一個理由，我都很高興見到妳。",
 "有個小秘密想告訴妳。這個平台裡，我最喜歡做的部分，是替妳留一個拆信的地方。因為這裡永遠不用選正確答案。",
 "選項裡差一個字就讓人想半天，真的很傷腦筋。把那兩個字並排寫起來看看。找出差別以後，我們就去吃點東西。",
 "今天這封信沒有讀書技巧。只有一個人想知道，妳餓了嗎？有沒有哪裡痠痠的？有什麼想要我幫忙的嗎？",
 "想像我們坐在一間安靜的小店。妳看妳的書，我做我的事。偶爾抬起頭，我們對看一眼，笑一下就好。",
 "如果妳心裡正裝著好多事情，先挑一件告訴我。可以從最小的那件開始，說到一半想停也可以。",
 "我覺得複習很像走一條剛認識的路。第一次要一直看地圖，後來認得一間店、一棵樹，慢慢就知道怎麼走了。",
 "有時候我們會對喜歡的人說「累了就休息」，輪到自己卻捨不得。今天這句話我來說給妳聽，累了就休息。",
 "下次遇見一個很難懂的詞，妳可以先替它取個只有自己懂的名字。等它熟悉了，再介紹正式名字給我認識。",
 "今天想寄妳一點風。剛好能把窗簾吹起來，剛好能讓妳從一大段文字裡抬起頭，看見外面的天還很漂亮。",
 "如果有一天妳覺得準備考試好孤單，想想這些字是寫給誰的。這麼多封信，每一封我都只想寄給妳。",
 "答對時如果剛好沒人看見，妳可以先在心裡替自己拍拍手。等見面再告訴我，我補一個大大的掌聲。",
 "有些日子事情一件接著一件，想坐下來都不容易。妳終於有空的時候，我希望這幾分鐘是妳自己選擇怎麼過的。",
 "看到「一律」或「任何情況」時，想像我在旁邊小聲問一句，真的連例外都沒有嗎？有時候，這一問就找到線索了。",
 "我喜歡聽妳說自己的打算。哪怕後來換了方向，那些想過、試過、認真看過的風景，都是我們可以一起聊的故事。",
 "有時候，我們可以把「今天讀了多少」換成「今天哪裡比較懂了」。如果一時答不出來，就改問「晚餐想吃什麼」。",
 "如果小信封可以裝味道，我想放進剛烤好的麵包香。希望妳拆開的時候，心裡有一點暖，肚子也剛好有位置。",
 "遇到挫折的時候，妳可以直接跟我說「今天先不要講道理」。我會記得先坐下來，聽妳把委屈說完。",
 "今天這封信有一張隱形的兌換券。可以換一次散步、一次聊天，或者一次什麼都不問的抱抱。妳選哪一個？",
 "讀到一半被事情打斷，好不容易又回來，難免忘記看到哪裡。沒關係，書籤還在，我們從前一句開始。",
 "妳有沒有特別喜歡的筆？有時候換一支寫起來很滑順的筆，連整理筆記都像在給自己寫卡片。",
 "我想像過妳從考場走出來的樣子。那時候我第一句想問的是，肚子餓不餓？走吧，我們找個舒服的地方吃飯。",
 "今天有個小小的邀請。讀完這封信，想想最近有哪件事讓妳覺得日子很可愛。晚一點，我也想和妳交換一件。",
 "妳把難題講給我聽的時候，可以從最簡單的地方開始。如果講到一半突然停下來說「啊，我知道了」，我一定會笑。",
 "這裡有一封寄給睡前的妳的信。如果眼睛已經要閉上了，看到這句就好。晚安，剩下的明天再說。",
 "我想留一點空白給妳。可以拿來想像以後的生活，也可以只拿來發呆。兩種用法都很適合今天。",
 "郵局有好多種寄信的方法，這一封我選平信。沒有急件，沒有催收，哪一天妳想看，它就在這裡。",
 "如果今天讀到一題覺得「出題的人怎麼這麼會繞」，我想先跟妳一起笑一下。再把題目翻成我們平常講的話看看。",
 "我想送妳一個很短的休息時間。看看周圍，找三樣妳喜歡的顏色。找好了嗎？哪一個最像妳今天的心情？",
 "有時候最需要聽到的只有幾個字。瑜瑜，妳辛苦了。今天忙的那些小事，我知道也很花力氣。",
 "想跟妳一起留住那些很普通的畫面。吃完一頓飯、走過熟悉的街、回家坐在一起。這些也是我期待的未來。",
 "如果妳覺得某個觀念好難背，試著幫它找一個生活裡的鄰居。下次排隊、買東西、寄信時，說不定它就自己跑出來了。",
 "今天我想當妳的書籤。妳去忙、去玩、去睡一覺都好。等妳回來，我再輕輕告訴妳，上回讀到這裡。",
 "妳有想做的事，也有累到想把書合起來的時候。我喜歡的是這樣真實的妳，兩種時候都一樣。",
 "有一種好消息很小聲，像是今天再看到同樣的題目，終於懂了當初為什麼會選錯。這種消息，我也很想收到。",
 "給妳一張沒有目的地的明信片。想去海邊、山上，還是家附近常去的小店？有空我們一起挑一個地方吧。",
 "如果今天的題目讓妳很有成就感，就把那一題收進收藏。以後想替自己打氣的時候，也能翻回來看看。",
 "我知道有些話，聽一百次也不一定能讓緊張消失。所以今天我只想坐在妳旁邊，讓妳知道這裡有人。",
 "每個人都有自己的記法。有人畫圖，有人念出聲音，有人需要走來走去。妳用起來舒服的那一種，就很好。",
 "平常寄信要填收件人、地址和郵遞區號。這一封簡單多了，寫上「給瑜瑜」，我就知道心意要送去哪裡。",
 "今天想請妳替自己保留一件小小的期待。可能是一集喜歡的節目，或是一口甜的。想享受的時候就去享受吧。",
 "如果妳讀到這裡只是想看看憲憲有沒有想妳，答案是有。這題不用猜，也沒有陷阱。",
 "妳不必每天都表現得很有信心。偶爾跟我說「我也不知道行不行」，我們就一起想想，眼前有什麼能做的。",
 "今天給妳一個很輕的小任務，找個舒服的地方坐好。好了，任務完成。剩下的時間妳自由安排。",
 "我想像有一天我們回頭看這段日子，聊起某一封好笑的信，某一題怎樣都記不住的答案。那時候，一定很有意思。",
 "如果腦袋裡還有沒收好的念頭，可以先寫在紙上。把紙折起來，當作寄給明天的自己，今晚就讓它安靜待著。",
 "最後想說一件和考試完全無關的事。瑜瑜，謝謝妳出現在我的生活裡。能替妳做這本小小的練習簿，我真的很開心。"
])
const dailyLines=[
 "瑜瑜，今天想讀多少都好，憲憲陪妳。",
 "忙了一天，留一點溫柔給自己，好嗎？",
 "有個地方卡住了嗎？我們就從那裡慢慢看。",
 "今天懂了一件昨天不懂的事，就很棒了。",
 "想偷懶一下也可以，憲憲幫妳留著這一頁。",
 "有些答案晚一點才想起來，也算妳的。",
 "喜歡妳想通一題時，忍不住笑出來的樣子。",
 "把肩膀放鬆，這裡沒有誰在等妳交卷。",
 "今天想從最喜歡的科目開始嗎？",
 "考試還有一段路，沿途也要有好吃的點心。",
 "瑜瑜，今天過得好嗎？憲憲想先問這個。",
 "看不懂的地方，值得我們多花一點時間。",
 "這一頁讀到哪裡，都可以是個好停點。",
 "累了就靠過來，題目可以等一下。",
 "願妳今天也遇見一句「原來是這樣啊」。",
 "只讀一小段，也是在為自己留時間。",
 "妳認真生活的樣子，憲憲一直很欣賞。",
 "要不要先喝口水？我在這裡等妳。",
 "遇到難題的時候，我們可以先看例子。",
 "今天的妳，值得一頓慢慢吃完的晚餐。",
 "好久沒翻到這一頁也沒關係，歡迎回來。",
 "妳想學會的事，我也想陪妳一起弄懂。",
 "答案選錯了，還是可以給自己一個微笑。",
 "有一封不用回信的小信，想看時再拆。",
 "讓昨天的錯題休息一下，今天可以換個口味。",
 "這幾分鐘是妳的，怎麼用都由妳決定。",
 "憲憲關心妳，也在意妳今天睡得好不好。",
 "如果腦袋有點擠，就先去窗邊看看天空。",
 "看到眼熟的題目了嗎？跟它打個招呼吧。",
 "把想問的「為什麼」留下來，我們一起找答案。",
 "今天的心情，也值得妳好好聽一聽。",
 "妳已經走過的路，休息一天也還在。",
 "如果今天很順，就把這份好心情帶回家。",
 "有些字很像，讀慢一點反而看得更清楚。",
 "想像我坐在妳旁邊，安安靜靜陪妳讀。",
 "今天可以先挑一題妳有把握的，暖暖身。",
 "瑜瑜，妳不用考得很好，才值得被疼愛。",
 "多看一次才懂，也是一種很扎實的懂。",
 "有時候散個步，剛才卡住的地方就鬆開了。",
 "願今天留給自己的時間，剛剛好。",
 "想起一個關鍵字，就從這個小線索開始吧。",
 "瑜瑜，今天我想送妳一張可以早點睡的票。",
 "遇見不熟的題目，就當作第一次打招呼。",
 "不管等一下選哪個答案，憲憲都站在妳這邊。",
 "可以在這裡停一停，等心情跟上來。",
 "想跟妳一起，收藏每個小小的「我懂了」。",
 "一條很長的法規，我們也可以一句一句讀。",
 "窗外有陽光的話，替我曬一點暖暖的光吧。",
 "妳為自己做的選擇，值得慢慢實現。",
 "今天沒有讀完的部分，明天還會在這裡。",
 "碰到很繞的句子，試著說成妳自己的話。",
 "瑜瑜，願妳讀書的時候，也有被照顧的感覺。",
 "先把眉頭鬆開，給自己三秒鐘的空白。",
 "妳想說今天很累，我就好好聽。",
 "能分辨兩個很像的選項，是件很厲害的事。",
 "讀到想分享的地方，記得留給憲憲聽。",
 "今天想安靜一下，這裡也可以很安靜。",
 "等車的幾分鐘，讀一題或發個呆都好。",
 "如果發現自己進步了，別忘了誇誇自己。",
 "這一頁沒有截止日期，妳可以慢慢來。",
 "瑜瑜，今天的小確幸會是什麼呢？",
 "偶爾也讓簡單的題目，提醒妳已經會了多少。",
 "一個深呼吸的時間，留給現在的自己。",
 "哪怕今天只記得一個例子，憲憲也替妳開心。",
 "妳願意回來看看，這就很好。",
 "有些努力要過一陣子，才會被自己發現。",
 "如果眼睛痠了，我們就先把手機放下。",
 "這封心意沒有考題，只有憲憲想妳。",
 "妳有自己的速度，也有自己的好方法。",
 "有空的時候，一起去走走，聊聊考試以外的事。",
 "妳可以一邊緊張，一邊慢慢找到自己的節奏。",
 "今天先讀懂題目問什麼，答案晚點再想。",
 "瑜瑜，這一刻讓我陪妳坐一下。",
 "又多認識一個小細節，真好。",
 "為自己泡杯喜歡的飲料，這一頁可以配著喝。",
 "還沒想通也沒關係，先替這題留一顆星。",
 "難的地方可以跳過，妳隨時能回頭。",
 "憲憲想聽妳說的，還有今天開心的小事。",
 "看見熟悉的字眼，試著回想上次的小故事。",
 "今天不跟誰比，看看自己想讀什麼就好。",
 "妳有好多值得喜歡的地方，分數寫不完。",
 "安靜讀一會兒，讓外面的忙碌先等一等。",
 "如果這題讓妳笑了，今天就多賺了一個笑容。",
 "瑜瑜，妳喜歡的未來，我也很期待。",
 "每次發現「差在這個字」，都值得開心一下。",
 "腦袋想放假，我們就給它放個小假。",
 "今天這一頁，留一角給妳畫顆小愛心。",
 "妳慢慢看，我把加油聲調小一點。",
 "念到哪裡都好，晚安的時候就好好睡。",
 "明天見，或等妳想來的那一天見。憲憲都在。",
 "出門前想跟妳說一聲，今天也有我在。",
 "昨晚沒睡飽的話，先把精神養回來吧。",
 "有些題讀第二遍，才會發現出題人藏的小轉彎。",
 "瑜瑜，今天有沒有好好吃一頓飯？",
 "等紅茶涼到剛好的時候，我們再開始。",
 "如果可以，我想把今天的一點好運分給妳。",
 "忙著照顧別人的時候，也替自己留一張椅子。",
 "能安心說「我還不會」，就是學會的開始。",
 "妳肯為喜歡的事留個位置，我很替妳高興。",
 "憲憲今天送來的，是一小包勇氣，慢慢用。",
 "今天就讓第一題決定，我們要聊個什麼故事。",
 "看見好多數字先別怕，找找它們各自的單位。",
 "如果心裡有點吵，來這裡安靜坐一會兒吧。",
 "讀書也可以很隨興，像翻一本想看的雜誌。",
 "有句話想當面跟妳說，妳真的很可愛。",
 "想不出來時，先把肯定不對的放一邊。",
 "下次吃到好吃的甜點，記得也把自己算進去。",
 "妳可以換個舒服的姿勢，再陪這一題一下。",
 "心裡好多事的日子，一次想一件就好。",
 "憲憲的信箱，隨時都收妳的小煩惱。",
 "答對時心裡那聲「耶」，我好像也聽到了。",
 "題目很長的時候，先讀最後那句問話。",
 "伸伸懶腰吧，讓肩膀暫時不用扛那麼多。",
 "妳有沒有發現，有些以前陌生的字已經很親切了？",
 "今天不急著翻頁，先讓剛才的發現住下來。",
 "如果妳有點沒信心，先借妳一點我的。",
 "離開書桌去吹吹風，也可以有新的想法。",
 "這裡的每一顆收藏星星，都可以慢慢打開。",
 "想要放空五分鐘嗎？憲憲贊成。",
 "把今天最有趣的一題，當成晚餐時的小話題吧。",
 "有時候，知道自己卡在哪裡就很有幫助。",
 "如果可以寄一種聲音，我想寄妳聽了會笑的那種。",
 "小聲提醒妳，水杯就在手邊的話，喝一口吧。",
 "妳今天最想先做的事，也可以和讀書無關。",
 "想到什麼就問，憲憲喜歡聽妳的好奇心。",
 "學會看懂「除了」兩個字，偶爾能解開整題。",
 "一個人看書的時候，記得有人惦記著妳。",
 "瑜瑜，願今天的風剛好，心情也剛好。",
 "看過的例子，換成生活裡熟悉的人會更好記。",
 "有一種勇敢，是發現不合適，就換一種讀法。",
 "如果今天想從頭來過，第一頁一直都在。",
 "今天隨信附上一個抱抱，沒有使用期限。",
 "眼睛離開螢幕一下，看看窗外最遠的那棵樹。",
 "想不起完整的句子，記得意思也很寶貴。",
 "妳願意花時間理解一件事，我覺得很美。",
 "今天的問題，可以帶去散步，回來再答。",
 "把難懂的名字，配上一個好笑的小故事試試。",
 "我喜歡妳認真，也一樣喜歡妳窩著休息。",
 "有些事不需要現在決定，先過好這一小段。",
 "妳看，平常寄包裹的經驗也能拿來解題呢。",
 "在別人的進度之外，妳有自己舒服的日子。",
 "下雨天適合找個乾爽的角落，做自己喜歡的事。",
 "考卷上有標準答案，生活可以有很多種選擇。",
 "憲憲今天只想說，謝謝妳照顧自己。",
 "碰上不熟的單字，先讓前後句給妳一點暗示。",
 "有些日子適合往前走，有些適合坐下來看風景。",
 "把剛才想通的那一刻，留在心裡久一點吧。",
 "先選妳最好奇的那一科，讓好奇帶路。",
 "如果今天有點悶，想跟憲憲抱怨也可以。",
 "每個重新打開書本的早晨，都有新的讀法。",
 "選項太長時，我們只看它們哪裡不一樣。",
 "走到這裡的妳，已經有好多故事可以講了。",
 "有人幫妳加油，有人陪妳發呆，兩個都是我。",
 "妳可以相信自己的判斷，也可以回頭確認。",
 "日子再忙，還是希望妳有一小段自在的時光。",
 "把「一定要會」換成「我想知道」，輕鬆一點。",
 "今天如果想聽好話，憲憲這裡有很多。",
 "讀懂一個例外，下次遇到它就能打聲招呼。",
 "願妳今天收下的信裡，有一點剛好的甜。",
 "妳不必把每一分鐘都安排得滿滿的。",
 "讀書讀到一半想看雲，那就先看雲。",
 "有些小進步，藏在妳少猶豫的那幾秒鐘。",
 "先陪自己把今天過好，其他的我們慢慢想。",
 "這裡沒有遲到這件事，妳來得正好。",
 "哪個選項最讓妳猶豫？它可能正好藏著線索。",
 "想把妳今天用過的勇氣，晚上悄悄補滿。",
 "瑜瑜，妳認真過的每一天，我都很珍惜。",
 "喜歡哪個章節，就在那裡多待一會兒。",
 "有時候只要換一個例子，整段話就亮了。",
 "今天先讓肩頸下班，手機可以放高一點。",
 "憲憲替妳預留了靠窗的位置，慢慢坐。",
 "會忘記很平常，連郵件都有再投遞的時候。",
 "日子偶爾東忙西忙，想起這裡再來就好。",
 "看到滿滿一頁文字，先挑一句讀給自己聽。",
 "好想知道，今天有什麼事讓妳笑了一下？",
 "如果思緒飄走了，等它逛一圈回來吧。",
 "妳一直很用心，這件事不用靠成績證明。",
 "把今天的小發現，當一張只寄給自己的明信片。",
 "遇到陌生考點，先記住一個最常用的情境。",
 "想休息時，妳不用先做完最後一題。",
 "我想陪妳過的，還有那些平平常常的日子。",
 "今天這張小紙條，寫著「妳已經很好了」。",
 "找出題目裡的「誰」，有時答案就清楚一半。",
 "先把今天好吃的那一口記住，難題晚點再說。",
 "憲憲在這裡，想說話或想沉默都歡迎。",
 "妳學會的新東西，說不定明天就用得上。",
 "用鉛筆輕輕畫個問號，留給以後的自己。",
 "做對一道曾經怕的題，值得偷偷得意一下。",
 "我想把「慢慢來」寫在每一頁的角落。",
 "世界有點趕的時候，我們這裡可以慢一點。",
 "讓今天的第一個答案，是「我想試試看」。",
 "瑜瑜，有時候妳比自己想的更有辦法。",
 "剛才那個小疑問，說不定會變成妳的記憶點。",
 "願妳忙完手邊的事，還有喜歡的歌可以聽。",
 "我們可以一起想辦法，也可以先一起吃飯。",
 "法條裡有個「但」字，後面常有另一段故事。",
 "今天的妳有沒有被好好稱讚？讓我先來。",
 "路過這裡也歡迎，給妳一張微笑郵票。",
 "有一點期待，也有一點怕，兩種心情都能說。",
 "先把耳邊的催促關小聲，聽妳自己的想法。",
 "我會記得妳努力的樣子，也想記得妳玩得開心。",
 "試著把今天的重點濃縮成一句給朋友的話。",
 "如果有一題特別難忘，那就給它取個綽號。",
 "憲憲想陪妳把平凡的今天，過得舒服一點。",
 "沒讀書的日子，也可能學到很有用的事。",
 "當妳發現自己能解釋給別人聽，記得笑一下。",
 "今天的天空值得看，今天的妳也值得被看見。",
 "想按暫停時，我的支持也不會暫停。",
 "題目在問「可以」還是「一定」？慢慢看。",
 "日常裡擠出來的小小空檔，留給自己就好。",
 "每次看到妳對未來有想法，我也跟著期待。",
 "不妨挑個最順眼的選項，再找找支持它的理由。",
 "今天可以換個位置讀，也許會有不同的心情。",
 "憲憲已經把「辛苦了」放進今天的信箱。",
 "懂得先問清楚的人，將來也很會幫人解答。",
 "妳可以很想考上，也可以很想先睡一覺。",
 "有些線索，只有停一下才看得見。",
 "當一條規定太抽象，想像窗口前來了一位客人。",
 "只要妳想聊，我願意聽完整個來龍去脈。",
 "把心裡那句「怎麼又錯了」換成「原來差在這」。",
 "願今天有杯溫飲，陪妳把喜歡的事慢慢做完。",
 "手邊的事一件件來，難題也會變得小一點。",
 "如果想重讀，我們就一起再看一遍，沒關係。",
 "今天我有一件小事想說，和妳在一起很開心。",
 "先把選項遮起來，聽聽腦袋裡第一個想法。",
 "不管讀到第幾頁，記得把今天的笑聲也帶回家。",
 "妳願意好好想過，再改答案也很有勇氣。",
 "這是憲憲的平安信，願妳今天一路順心。",
 "如果今天有點慌，就只看眼前這一行。",
 "喜歡妳把不熟的事，一點點變成自己的本事。",
 "讀累了就閉上眼睛，讓這封信替妳守一會兒。",
 "偶爾看錯題目，說不定只是需要一個小休息。",
 "瑜瑜，妳可以對自己說話再溫柔一點。",
 "明明很忙還記得自己的夢想，我真的很佩服妳。",
 "今天的信不用貼郵票，因為我想親手交給妳。",
 "解開一個誤會，往往比背熟一串答案更有趣。",
 "這一小段時間裡，誰的期待都可以先放旁邊。",
 "別急著給今天打分數，還有許多好事沒算進去。",
 "讀到自己會的地方，安心地翻過去吧。",
 "想像自己是老師，這一題妳會從哪裡講起？",
 "我願意陪妳練習，也願意陪妳什麼都不做。",
 "有時候一張小紙條，就能替腦袋省很多力氣。",
 "今天的晚風如果很舒服，我們就多走一段路。",
 "遇到分不清的兩個詞，把它們放在同一個例子裡。",
 "這裡有給妳的特別掛號，內容是滿滿的惦記。",
 "有一個地方能讓妳放心說「今天就這樣」，真好。",
 "練習的好處，就是可以放心試錯。",
 "瑜瑜，想要的生活，也可以從今天的小快樂開始。",
 "如果心裡有個結，妳不用一個人把它解完。",
 "記得嗎？很多現在會的事，當初也曾經很難。",
 "願今天遇到的第一個難題，剛好有個好懂的例子。",
 "妳喜歡被怎麼鼓勵，也可以慢慢告訴憲憲。",
 "來，先把下巴放鬆，牙齒不用咬得那麼緊。",
 "這題不熟就留一個記號，不用在原地繞圈。",
 "想把今天剩下的時間，還給妳喜歡的事情。",
 "聽妳說「等等，我好像懂了」，是我的小樂趣。",
 "若能替妳寄走一點煩惱，我想選限時專送。",
 "今天讀得慢，或許是因為妳看得更仔細。",
 "練習簿記得妳的答案，憲憲記得妳的用心。",
 "把這一題當作猜謎，看看哪個字最可疑。",
 "瑜瑜，妳可以不用堅強給我看。",
 "眼前這一頁，就留給妳按自己的方法探索。",
 "讀懂一張表格，也值得給自己一個小小的讚。",
 "今天如果想晚一點開始，我陪妳等。",
 "難題留給精神好的時候，現在可以看個小故事。",
 "想念妳輕輕鬆鬆說笑的時候，我們找時間出去玩吧。",
 "這裡有一點不趕時間的陪伴，隨時可以領。",
 "有些知識像拼圖，今天找到一小塊就足夠了。",
 "心情低落的時候，這封小信可以借妳靠一靠。",
 "妳替自己留的每一點時間，我都覺得很珍貴。",
 "做題時突然想到好點子，就先去記下來吧。",
 "憲憲送妳一個小特權，今天可以先選喜歡的。",
 "看不懂的英文，先找出是誰做了什麼。",
 "先讀一小段，剩下的留給下一次的好奇。",
 "沒有排滿的行事曆，也能有很豐富的一天。",
 "妳想走的這條路，我很高興能陪上一段。",
 "今天給自己一個微笑，像見到喜歡的老朋友。",
 "有些題值得想，有些值得先放下，妳說了算。",
 "若今天心裡有好消息，憲憲想跟妳一起開心。",
 "細心的妳，也可以大方地說「我需要休息」。",
 "收到這一句的妳，今天也被好好惦記著。",
 "從一個小問題開始，常會走到意想不到的地方。",
 "身邊有喜歡的音樂，就讓它陪妳一首歌的時間。",
 "如果剛才猜對了，也可以好奇一下為什麼。",
 "憲憲關心妳。忙完記得坐下來，好好吃點東西。",
 "把心裡那些「萬一」留在門外，進來坐坐吧。",
 "願妳在需要幫忙的時候，剛好有人接住妳。",
 "今天想先看提示，還是自己猜猜看？都好。",
 "原本覺得很難的事，現在是不是近了一點？",
 "能從四個選項排除兩個，妳已經找到線索了。",
 "想讓妳知道，我也很喜歡那個還在摸索的妳。",
 "來這裡不用準備好心情，什麼樣子都歡迎。",
 "把不確定的事寫下來，今晚就不用反覆惦記。",
 "每一封小信，都是我坐到妳身邊的一種方式。",
 "希望妳今天有段時間，可以自在地笑出聲。",
 "算式很長，就從知道的那個數字開始。",
 "有一天妳會發現，熟悉的題目越來越多了。",
 "今天的郵差帶來一句話，瑜瑜，妳很棒。",
 "做自己喜歡的事，妳不用先找個理由。",
 "如果有件事一直放在心上，先說出來也好。",
 "今天想陪妳記住一件事，妳的感受很重要。",
 "花點時間看清楚題目的條件，也是在照顧自己。",
 "憲憲想把今天最好吃的那一口留給妳。",
 "翻到舊筆記時，也許會收到過去的自己給的提示。",
 "慢慢讀到句號，讓腦袋有空把意思接起來。",
 "今天的心情如果有顏色，妳會選哪一種？",
 "有時候換個角度，陌生的法條就成了生活常識。",
 "我想陪妳等好消息，也想陪妳好好過今天。",
 "沒關係，剛才分心了，我們就從這裡接回來。",
 "今天遇見新觀念，彼此認個臉就好。",
 "記得照顧一直替妳握筆、滑手機的那雙手。",
 "妳把一件事想明白的樣子，真的很有魅力。",
 "憲憲今天想當妳的小幫手，有事可以叫我。",
 "當兩個答案都像對的，找找誰多說了一個條件。",
 "這幾分鐘，不用顧慮別人怎麼看妳。",
 "一張空白的紙，可以先畫上妳喜歡的東西。",
 "今天一起替心裡的擔心，找個能坐下來的地方。",
 "妳喜歡的那杯飲料，今天想加幾分糖？",
 "不小心記反了，就把兩個詞排在一起看看。",
 "我幫妳把祝福折得很小，剛好放進口袋。",
 "想到妳正在為未來做選擇，我就很想抱抱妳。",
 "今天的好運，說不定藏在最眼熟的那一題。",
 "如果讀累了，剩下的我想聽妳聊聊生活。",
 "有一點小成就，就值得和喜歡的人分享。",
 "這裡的小信隨時能拆，和答對幾題沒有關係。",
 "把不喜歡的背誦，換成一個妳喜歡的笑話吧。",
 "想像有張小板凳，憲憲就坐在妳旁邊。",
 "如果有點沒力氣，今天的加油交給我。",
 "讀著讀著有點睏，那就先讓眼皮合起來。",
 "瑜瑜，今天的妳也有被自己善待嗎？",
 "考題再怎麼換句話說，懂了原理就多一份安心。",
 "要是思緒打結了，換我講個冷笑話給妳聽。",
 "今天的練習裡，妳最想帶走哪一句話？",
 "妳不需要把喜歡的事情，都留到考完以後。",
 "憲憲這裡沒有成績單，只有妳的專屬小信箱。",
 "別急著猜別人讀到哪裡，我們有自己的書籤。",
 "換個順序，先看簡單的，也是一個好辦法。",
 "願妳今天做決定的時候，能多相信自己一點。",
 "剛才那個「喔！」，就是弄懂一件事的聲音。",
 "妳的用心很安靜，我有看見。",
 "有什麼想吃的嗎？休息時一起想一想。",
 "原來記不得的地方，現在能認出來了，真好。",
 "把今天最溫柔的一句話，先說給自己聽。",
 "想到還有很多事要忙，就先替自己留點餘裕。",
 "很喜歡妳笑著說「這個我知道」的語氣。",
 "放心，慢一點讀，信封裡的心意也不會跑掉。",
 "願今天的妳，有勇氣放下暫時解不開的題。",
 "寫給妳的這行字，想換妳一個輕鬆的表情。",
 "不用每次都選最難的路，舒服的那條也能走。",
 "遇到轉折的句子，看一看作者最後站在哪邊。",
 "瑜瑜，想妳了。今天有沒有什麼想跟我分享？",
 "如果天氣不錯，今天的休息時間就去看看樹吧。",
 "偶爾先把手機收起來，去過一段沒題目的時間。",
 "好奇心還在的話，我們就再往下看一點。",
 "憲憲想送妳的好運，今天也準時送達。",
 "今天的妳可以有很多心情，不用只剩下加油。",
 "這一題如果是朋友來問，妳會怎麼陪她想？",
 "也許妳已經走得比自己以為的更遠了。",
 "喜歡妳為自己打算，也喜歡妳偶爾隨興。",
 "寄給現在的妳，一句輕輕的「有我呢」。",
 "難記的名稱可以晚點背，先把它的故事聽完。",
 "把今天過得舒服一點，也是很值得的小心願。",
 "妳的夢想很重要，妳的快樂也一樣。",
 "就算這一頁只留下一個問號，我也陪妳收好它。",
 "瑜瑜，我很開心能陪妳一起走到這裡。",
 "謝謝妳讓憲憲的心意，在妳的日子裡有個位置。"
]
const mailKey='postal.letters.10'
let inMemory={left:[],last:-1}
function drawLetter(){
 let state=inMemory
 try{
  const raw=JSON.parse(localStorage.getItem(mailKey))
  if(raw&&Array.isArray(raw.left)&&new Set(raw.left).size===raw.left.length&&raw.left.every(i=>Number.isInteger(i)&&i>=0&&i<letters.length)) state=raw
 }catch{}
 if(!state.left.length){
  state.left=shuffle(letters.map((_,i)=>i))
  if(state.left[state.left.length-1]===state.last)state.left.unshift(state.left.pop())
 }
 state.last=state.left.pop()
 inMemory=state
 try{localStorage.setItem(mailKey,JSON.stringify(state))}catch{}
 return letters[state.last]
}
function letter(next=false){
 const box=$('#postcard'),toggle=$('#mailbox')
 if(!next&&!box.hidden){box.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true});return}
 $('#letterText').textContent=drawLetter()
 box.hidden=false;toggle.setAttribute('aria-expanded','true')
}
function greeting(date=day()){
 const offset=Math.floor((Date.parse(date+'T00:00:00Z')-Date.UTC(2027,0,2))/86400000)
 return dailyLines[(offset%dailyLines.length+dailyLines.length)%dailyLines.length]
}
function refreshGreeting(){
 const line=$('#dailyLine')
 if(!line)return
 const value=greeting()
 if(line.textContent!==value)line.textContent=value
 const count=$('#readCount'),n=D.days[day()]||0
 if(count)count.textContent=n?'今天已練 '+n+' 題':'';if($('.quick'))$('.quick').innerHTML=planHome()
}
function waitForMorning(){
 const span=86400000
 setTimeout(()=>{refreshGreeting();waitForMorning()},span-(Date.now()+28800000)%span+150)
}
waitForMorning()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshGreeting()})
window.addEventListener('pageshow',refreshGreeting)
paths.camera='M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0'
function starredIds(){return D.stars.filter(j=>Q[j]).reverse()}
let starFilter='',starScroll=0
function collection(restore=false){
 if(!restore){starFilter='';starScroll=0}
 const count=starredIds().length
 show(`<div class="row"><h1>我的收藏</h1><span class="tag">共 ${count} 題</span></div>${count?'<input id="starSearch" type="search" placeholder="搜尋科目、題目或選項" aria-label="搜尋收藏" oninput="starFilter=this.value;listStars()"><div id="starList"></div>':'<section class="card"><h2>把想再看的題目放在這裡</h2><p>作答時點右上角的「☆ 收藏」，下次就能從這裡找到它。</p>'+btn('去選題目','bank()')+'</section>'}`,3)
 if(count){$('#starSearch').value=starFilter;listStars();scrollTo(0,starScroll)}
}
function matchingStars(){return starredIds().filter(j=>Q[j].slice(0,3).join(' ').toLowerCase().includes(starFilter.trim().toLowerCase()))}
function listStars(){
 const ids=matchingStars(),n=Math.min(ids.length,20)
 $('#starList').innerHTML=ids.length?`<div class="row"><small>最近收藏優先</small>${btn('練習 '+n+' 題 →',"start(matchingStars().slice(0,20),"+n+",0,'我的收藏',true)",'minor')}</div>`+ids.map(j=>btn('<small>★ '+esc(source(Q[j]))+'</small><span>'+esc(Q[j][1])+'</span>','starView('+j+')','starCard')).join(''):'<p class="card">沒有符合的收藏，換個關鍵字試試。</p>'
}
let starId
function starView(j,v){
 if(!v){starScroll=scrollY;starId=j}
 drawQuestion({j,v,i:0,n:1,label:'我的收藏',back:'collection(true)',onPick:'starChoice',sample:true,after:btn('回收藏清單','collection(true)')})
}
function starChoice(v){starView(starId,v);readWhy()}

const photoKey='postal.photo.v1'
function readPhoto(){
 try{
 const obj=JSON.parse(localStorage.getItem(photoKey))
 if(/^data:image\/jpeg;base64,[a-zA-Z0-9+\/=]+$/.test(obj?.thumb)&&obj?.src?.startsWith('data:image/jpeg;base64,'))return obj
 }catch{}
 return null
}
function photoButton(){
 const obj=readPhoto()
 const has=obj&&!obj.off
 return `<button id="photoBtn" class="${has?'withPic':''}" onclick="editPhoto()" aria-label="${has?'調整小紙條照片':'設定小紙條照片'}">${has?'<img alt="" src="'+obj.thumb+'">':art+'<span>'+icon('camera')+' 加照片</span>'}</button>`
}
function editPhoto(){
 const dlg=document.createElement('dialog')
 dlg.id='photoDlg'
 dlg.innerHTML=`<div class="row"><h2>小紙條的照片</h2>${btn('取消','this.closest("dialog").close()'.replaceAll('"',"'"),'minor')}</div>
 <p class="muted">選一張喜歡的照片，只留在這個瀏覽器，不會上傳。</p>
 <input hidden type="file" accept="image/*"><button class="outline" id="choosePic">選擇照片</button>
 <p role="alert"></p><div id="crop" hidden><canvas width="480" height="480"></canvas>
 <p>拖曳移動照片，滑動下方調整大小</p>
 <div class="row"><input type="range" min="1" max="4" step="0.01" aria-label="照片縮放"><button class="minor" id="resetPic">置中</button></div>
 <button class="primary" id="keepPic">儲存照片</button></div>
 <button class="minor" id="useArt" hidden>改用花朵插圖</button>`
 document.body.appendChild(dlg)
 const get=s=>dlg.querySelector(s),file=get('[type=file]'),zoom=get('[type=range]'),canvas=get('canvas'),ctx=canvas.getContext('2d'),msg=get('[role=alert]'),old=readPhoto()
 let img,x,y,drag,seq=0
 dlg.addEventListener('close',()=>dlg.remove())
 dlg.showModal()
 function render(){
 const scale=480*Math.max(1/img.width,1/img.height)*Number(zoom.value)
 const w=img.width*scale,h=img.height*scale
 x=Math.max(480-w,Math.min(0,x??(480-w)/2));y=Math.max(480-h,Math.min(0,y??(480-h)/2))
 ctx.drawImage(img,x,y,w,h)
 }
 async function loadPic(src,prev){
 const id=++seq
 msg.textContent='讀取中…';get('#crop').hidden=true
 try{
 const original=new Image();original.src=src;await original.decode()
 if(id!==seq)return
 const buf=document.createElement('canvas'),ratio=Math.min(1,1080/Math.max(original.width,original.height))
 buf.width=Math.max(1,Math.round(original.width*ratio));buf.height=Math.max(1,Math.round(original.height*ratio))
 const g=buf.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,buf.width,buf.height);g.drawImage(original,0,0,buf.width,buf.height)
 img=buf;img.original=prev?.src||buf.toDataURL('image/jpeg',.84)
 x=prev?.x;y=prev?.y;zoom.value=z=prev?.z||1;render()
 get('#crop').hidden=false;msg.textContent='';get('#choosePic').textContent='換一張照片'
 }catch{if(id===seq)msg.textContent='這張照片無法讀取，請試試 JPG 或 PNG。'}
 finally{if(!prev)URL.revokeObjectURL(src)}
 }
 get('#choosePic').onclick=()=>file.click()
 file.onchange=()=>{if(file.files[0])loadPic(URL.createObjectURL(file.files[0]));file.value=''}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y,e.pointerId]}
 canvas.onpointermove=e=>{if(drag&&drag[4]===e.pointerId){const k=480/canvas.clientWidth;x=drag[2]+(e.clientX-drag[0])*k;y=drag[3]+(e.clientY-drag[1])*k;render()}}
 canvas.onlostpointercapture=()=>drag=null
 let z
 zoom.oninput=()=>{let k=zoom.value/z;x=240+(x-240)*k;y=240+(y-240)*k;z=+zoom.value;render()}
 get('#resetPic').onclick=()=>{x=y=null;zoom.value=z=1;render()}
 function persist(obj){
 try{localStorage.setItem(photoKey,JSON.stringify(obj))}
 catch{msg.textContent='空間不足，照片未儲存。原本的設定已保留。';return}
 dlg.close();$('#photoBtn').outerHTML=photoButton();$('#photoBtn').focus({preventScroll:true})
 }
 get('#keepPic').onclick=()=>persist({src:img.original,thumb:canvas.toDataURL('image/jpeg',.86),x,y,z:+zoom.value})
 if(old){
 get('#useArt').hidden=!!old.off;get('#useArt').onclick=()=>persist({...old,off:true})
 loadPic(old.src,old)
 }
}
function mailbox(n){
 return `<div class="noteWrap"><button id="mailbox" aria-controls="postcard" aria-expanded="false" onclick="letter()"><span class="byline">憲憲給瑜瑜的小紙條</span><span id="dailyLine">${greeting()}</span><span class="letterlink">${icon('mail')} 拆一封小信</span></button>${photoButton()}</div>
 <section id="postcard" hidden><div class="row"><strong>親愛的瑜瑜，</strong><span class="postmark">給妳 ♡</span></div><p id="letterText" aria-live="polite"></p><p class="signed">一直惦記妳的憲憲</p><div class="row">${btn('再讀一封','letter(true)','minor')}${btn('收好小信','letter()','minor')}</div></section>`
}
function kindWord(j,correct){
 const r=D.r,fromPaper=document.body.dataset.from==='paper'
 let n=D.days[day()]||0,ids=fromPaper?sets[pk]:r.l,at=fromPaper?idx-1:r.i
 let pick=k=>fromPaper?P[k+1]:r.a[k]
 if(correct&&previousMiss)return '上次卡住的這一題，這次妳答對了。'
 if(n===D.goal)return '今天的小心願達成了。憲憲想先給妳一個抱抱。'
 if(correct&&at>=4&&ids.slice(at-4,at+1).every((id,t)=>Q[id][3].includes(pick(at-4+t)))) {
  let count=5
  while(count<=at&&Q[ids[at-count]][3].includes(pick(at-count)))count++
  if(count%5===0)return ['這幾題很順呢，給妳蓋一枚小郵戳。','越來越熟悉了，憲憲替妳開心。'][count/5%2===1?0:1]
 }
 if(!correct&&n%3===1)return ['不急，這一題憲憲陪妳慢慢看。','選項很像時，先找出不同的那幾個字。','先看懂一個重點就好。'][Math.floor(n/3)%3]
 return ''
}
let previousMiss=false
function showNote(j,v){
 let note=kindWord(j,Q[j][3].includes(v))
 if(note){let el=document.createElement('aside');el.className='softNote';el.innerHTML=(note.includes('郵戳')?'<span class="seal" aria-hidden="true">瑜 ♡</span>':icon('mail'))+'<span>'+note+'</span>';Array.from(document.querySelectorAll('#why .rightAnswer')).pop()?.after(el)}
}
function signoff(total,right){
 return '<div class="signoff">'+icon('mail')+'<span>'+(right===total?'全答對了！瑜瑜，這一刻值得開心一下。':right===0?'先挑一題，陪妳一起看懂它。':'辛苦了，瑜瑜。憲憲關心妳，想休息就先歇一會兒。')+'</span></div>'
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
 </section>${other}${D.series&&!D.r?.end&&D.series.done.length<3?seriesCard():''}
 <section class="card start28"><div class="row"><h2>開始刷題</h2><small>今天已練 ${n} 題</small></div>${btn('選科目、題目來源與題數 '+icon('next'),'bank()','primary')}</section>
 <div class="grid shortcuts home28">${[['time','正式模擬考','單科／三科計時','exam()'],['redo','弱點複習',queue24().length+' 題待複習 · 收藏','review()']].map(([ic,t,u,f],i)=>btn('<span class="tile c'+[2,3][i]+'">'+icon(ic)+'</span><span>'+t+'<small>'+u+'</small></span>',f,'shortcut')).join('')}</div>
 <div class="row footlinks">${btn('讀書安排','planPage()','minor')}${btn('使用說明','help26()','minor')}</div><footer class="made">憲憲為瑜瑜做的練習平台 <span>♡</span><small>2027 郵局內勤 · 照片與進度保存在此瀏覽器</small></footer>`,0)
}
function smartLinks14(){return '<div class="bar links14">'+btn('我的弱點','insights14()','outline')+btn('歷屆高頻','insights14(true)','outline')+'</div>'}
function review(){
 const q=queue24(),miss=q.filter(j=>log(j).wrong),unsure=q.filter(j=>log(j).unsure)
 const row=(ic,name,list,i)=>item(ic,name,list.length+' 題',list.length?'start(['+list.slice(0,20)+'],'+Math.min(list.length,20)+',0,'+JSON.stringify(name).replaceAll('"','&quot;')+',true)':'void 0',i).replace('<button ',list.length?'<button ':'<button disabled ')
 show('<h1>弱點複習</h1><p class="muted">只練曾答錯、沒把握或到期的題目，不混入新題。</p>'+(q.length?btn('開始複習 · '+Math.min(q.length,15)+' 題','recap24()'):'<div class="card"><b>目前沒有待複習題目</b><p>今天可以放心練新題，也可以休息。</p>'+btn('回首頁','home()','outline')+'</div>')+'<details class="card"><summary>想分開複習？</summary>'+row('redo','錯題重練',miss,3)+row('lamp','沒把握再練',unsure,1)+titles24.map((t,i)=>row('book',t,q.filter(j=>trackOf(j)===i),i)).join('')+'</details>'+item('star','我的收藏',starredIds().length+' 題','collection()',1)+'<details class="card"><summary>學習分析</summary>'+smartLinks14()+'<small>詳細考點分析以近年考科為主。</small></details>',3)
}
function bank(){brush28()}

function help26(){
 show(btn('‹ 首頁','home()','minor')+'<h1>怎麼練習？</h1>'+[
 ['開始刷題','選三科或單科、題目來源與題數。預設全部題庫，以郵局歷屆為主，搭配相關考試及自編題。'],
 ['只練郵局歷屆','刷題頁選郵局歷屆，再選全部年度或指定年度；指定年度可按整份原卷作答，也可隨機抽題。'],
 ['正式模擬考','單科 60 分鐘或依正式順序考完三科，交卷後看解析。'],
 ['弱點複習','只練答錯、沒把握或到期的題目，也能查收藏。'],
 ['紀錄','查看練習成果、分析與備份。']
 ].map(([t,d])=>'<section class="card"><b>'+t+'</b><p>'+d+'</p></section>').join('')+btn('試做一道題','tutorial()'),0)
}

function findQ(t){$('#hits').innerHTML=t.trim()?bank24.filter(i=>(Q[i].slice(0,3).join()+' '+source(Q[i])).toLowerCase().includes(t.trim().toLowerCase())).slice(0,50).map(i=>item('book',esc(Q[i][1]),source(Q[i]),'start(['+i+'],1,0)')).join('')||'找不到符合的題目。':''}
const scope=i=>core.filter(j=>Q[j][0]===subs[i]&&(!mode||(mode==1?Q[j][6]===6:Q[j][6]<=3)))
function subject(i){let l=scope(i);show(btn('‹ 題庫','bank()','minor')+'<h1>'+subs[i]+'</h1>'+[...new Set([5,10,20,l.length].filter(n=>n<=l.length))].map(n=>item('bolt',n+' 題練習',n==l.length?'全科練習':'未練過的優先','start(scope('+i+'),'+n+',0)')).join('')+'<details class="card"><summary>重點整理</summary>'+ids(subs[i]).filter(j=>Q[j][6]==0).map(j=>'<p class="card">'+esc(Q[j][4])+'</p>').join('')+'</details>',1)}
function shuffle(l){l=[...l];for(let j=l.length-1;j;j--){let k=Math.floor(Math.random()*(j+1));[l[j],l[k]]=[l[k],l[j]]}return l}
function pick(l,n){let a=shuffle(l).sort((i,j)=>priority(i)-priority(j)),seen=new Set(),b=[],c=[];for(let i of a){let g=Q[i][5];(seen.has(g)?c:b).push(i);seen.add(g)}return b.concat(c).slice(0,n)}
function priority(i){let v=log(i);return v.due<=Date.now()?v.wrong?0:1:v.n?3:2}
function daily(){quickRound(10)}
function start(l,n,min=0,title='隨機練習',ordered=false){
 if(!l.length)return
 if(D.r?.end){alert('目前有計時中的考試，請先完成交卷。');return play()}
 if(D.r&&!confirm('另開練習會結束未完成的一輪。已計分的紀錄會保留，是否繼續？'))return
 D.r={rotate14:1+Math.floor(Math.random()*3),l:ordered?[...l]:pick(l,n),title,i:0,a:{},end:min?Date.now()+min*60000:0};save();play()
}
function mark(i,ok){let v=log(i);
 if(!D.log[i])v.first14=ok
 else{v.again14=(v.again14||0)+1;v.againOK14=(v.againOK14||0)+Number(ok)}
 v.last14=day();v.unsure=D.pending14?.j===i&&D.pending14.value===true;D.pending14=null
 previousMiss=!!v.wrong;v.n=(v.n||0)+1;v.ok=(v.ok||0)+Number(ok);v.wrong=!ok;v.step=ok&&!v.unsure?Math.min(5,(v.step||0)+1):0;v.due=Date.now()+(ok&&v.unsure?1:[0,1,3,7,14,30][v.step])*86400000;D.log[i]=v;D.days[day()]=(D.days[day()]||0)+1}
const order13=[2,0,1]
function examInfo(){
 return '<details class="card"><summary>116 年櫃台業務 · 考試說明</summary>筆試日期 2027/3/21，每節 60 分鐘。'+order13.map(i=>'<p>'+tracks[i].slot+'　'+tracks[i].t+' '+tracks[i].w+'%</p>').join('')+'<p>依 116 年簡章第 11、18–19、24、29–30 頁。題量與單題配分參考 114、115 年試卷，實際依當天試卷為準。本站不含身分加分與口試。</p>'+ext('https://svc.tabf.org.tw/116post02','甄試專區')+'　'+ext('https://byone.tkb.com.tw/file/examList/20261231150020287155.pdf','簡章副本')+'</details>'
}
function examList(i){
 if(i===0){
 const k=shuffle([1150,1140,1120,1110,1100]).sort((a,b)=>sets[a].filter(j=>log(j).n).length-sets[b].filter(j=>log(j).n).length)[0]
 return [...sets[k]]
 }
 const choose=(u,n)=>pick(pools[i].filter(j=>Q[j][0]===subs[u]&&Q[j][6]===6),n)
 if(i===1)return [...choose(0,30),...choose(1,20)]
 const fin=choose(5,30),law=[2,3,4].map(u=>choose(u,10))
 return [...law.flatMap(a=>a.slice(0,6)),...fin.slice(0,22),...law.flatMap(a=>a.slice(6)),...fin.slice(22)]
}
function exam(){
 if(D.r?.end&&Date.now()>=D.r.end)return finish(false)
 const active=D.r?.end
 show('<h1>正式模擬考</h1>'+seriesCard()+(active?btn('繼續計時作答','play()'):(!D.series||D.series.done.length===3?btn('開始完整三科模考','beginExam(2,true)'):''))+
 '<p class="muted">完整三科依正式順序，共三節、每節 60 分鐘；可分段完成。計時中不顯示答案，交卷後看解析。</p><h2>單科模考</h2>'+[0,1,2].map(i=>item(['pen','chart','book'][i],titles24[i],['35 題＋短文 1 篇 · 30%','50 題 · 35%','60 題 · 35%'][i],'beginExam('+i+',false)',i)).join('')+
 '<details class="card"><summary>其他測驗</summary>'+freshCard14()+item('time','20 分鐘小考','三科混合 20 題 · 每題等分',"start(select24(20),20,20,'綜合小考',true)")+'</details>'+examInfo(),1)
}
function beginExam(i,full){
 if(D.r?.end)return play()
 if(D.r&&!confirm('開始模考會結束本輪練習，已作答紀錄會保留。繼續嗎？'))return
 const l=examList(i)
 if(l.length!==[35,50,60][i]||!l.every(j=>coreSet.has(j)))return alert('本節題目不足，請回題庫練習。')
 if(full&&i===2){
 if(D.series?.done.length===3&&D.series.done[1].grade==null&&!confirm('上一輪短文還沒自評，確定開始新一輪嗎？舊成績可從紀錄查看。'))return
 if(D.series?.done.length===3)D.priorSeries=[D.series,...(D.priorSeries||[])].slice(0,5)
 D.series={date:day(),done:[]}
 }
 D.r={l,title:tracks[i].t,i:0,a:{},end:Date.now()+3600000,part:i,full,essayNo:Math.floor(Math.random()*essays.length),draft:''}
 save();play()
}
function writeExam(){
 const r=D.r
 if(!r||r.part!==0)return
 show('<div class="row">'+btn('‹ 選擇題','play()','minor')+'<b id="time"></b>'+btn('交卷','finish(true)','minor')+'</div><h1>短文寫作 · 30 分</h1><p class="muted">和選擇題共用 60 分鐘，草稿自動保存在這裡。</p><h2>'+esc(essays[r.essayNo])+'</h2><textarea id="draft13" rows="12" aria-label="模考短文" placeholder="在這裡寫下妳的短文"></textarea><p id="word13"></p>'+btn('回到選擇題','play()','outline'))
 const box=$('#draft13');box.value=r.draft
 box.oninput=()=>{if(Date.now()>=r.end)return finish(false);r.draft=box.value;$('#word13').textContent=r.draft.replace(/\s/g,'').length+' 字';save()}
 if(Date.now()>=r.end)return finish(false)
 box.oninput();clock(r.end,()=>finish(false))
}
function points(r){return r.l.reduce((s,j,i)=>s+(Q[j][3].includes(r.a[i])?r.part===2&&i<40?1.5:2:0),0)}
function seriesCard(){
 const s=D.series
 if(!s)return ''
 if(s.done.length===3)return item('chart','三節模考報告',s.date+' · '+total13(s),'report13()',2)
 if(D.r?.full)return '<p class="muted">第 '+(s.done.length+1)+' 節 · 倒數中</p>'
 const i=order13[s.done.length]
 return item('time','繼續第 '+(s.done.length+1)+' 節',tracks[i].t+' · 點選開始 60 分鐘','beginExam('+i+',true)')
}
function total13(s){
 const base=s.done.reduce((v,r)=>v+(points(r)+(r.grade??0))*tracks[r.part].w/100,0)
 return s.done[1].grade==null?base.toFixed(2)+'–'+(base+9).toFixed(2)+' 分（短文待評）':base.toFixed(2)+' 分'
}
function grade13(r,change){
 if(r.part!==0)return ''
 return '<div class="card"><strong>短文 · '+esc(essays[r.essayNo])+'</strong><p class="draft13">'+(esc(r.draft)||'未作答')+'</p><p class="muted">自評參考：切題與觀點、例子與組織、文字通順各 10 分。自評只供估算。</p><label>短文自評（0–30）<input type="number" min="0" max="30" step="1" value="'+(r.grade??'')+'" inputmode="numeric" id="score13"></label>'+btn('套用自評',change,'outline')+'</div>'
}
function setGrade(k,hist=-1){
 let s=hist<0?D.series:D.priorSeries[hist],r=k<0?s.done[1]:D.runs[k]
 const v=$('#score13').value
 if(!v||!Number.isInteger(+v)||+v<0||+v>30)return alert('請填寫 0 到 30 的整數。')
 r.grade=+v
 for(const a of [...D.runs,...[D.series,...(D.priorSeries||[])].flatMap(x=>x?.done||[])])if(a.end===r.end&&a.part===0)a.grade=+v
 save();if(k<0)report13(hist);else result(k)
}
function report13(hist=-1){
 const s=hist<0?D.series:D.priorSeries[hist]
 if(s?.done.length!==3)return exam()
 let ids=s.done.flatMap(r=>r.l.filter((j,i)=>!Q[j][3].includes(r.a[i])))
 const weak=tracks.flatMap(t=>t.units).map(u=>{
 const list=ids.filter(j=>Q[j][0]===subs[u])
 const all=s.done.flatMap(r=>r.l).filter(j=>Q[j][0]===subs[u]).length
 return [subs[u],list.length,all,list]
 }).filter(x=>x[1]).sort((a,b)=>b[1]/b[2]-a[1]/a[2])
 const breakdown=weak.map(([name,n,all,list])=>item('redo',name,'答錯或未答 '+n+' / '+all+' 題 · 點選訂正',"start(["+list+"],"+n+",0,'單元訂正',true)",3)).join('')
 show('<h1>三節模考報告</h1><div class="card"><small>'+esc(s.date)+' · 筆試加權估分</small><h2>'+total13(s)+'</h2>'+s.done.map((r,i)=>'<p>'+tracks[r.part].t+'　'+(r.part===0?'（'+points(r)+' ＋ 短文 '+(r.grade??'待評')+'）':points(r))+' 分 × '+tracks[r.part].w+'%</p>').join('')+'</div>'+ (ids.length?'<p>先看 '+weak[0][0]+'，有 '+weak[0][1]+' 題可回顧。</p>'+btn('重練錯題與未答題 '+ids.length+' 題',"start(["+ids+"],"+ids.length+",0,'模考訂正',true)"):'<p>選擇題全對，辛苦了！</p>')+(ids.length?'<details class="card"><summary>依單元訂正 · 失分題比例由高到低</summary>'+breakdown+'</details>':'')+grade13(s.done[1],'setGrade(-1,'+hist+')')+'<h2>逐科看解析</h2>'+s.done.map((r,i)=>item('book',tracks[r.part].t,'選擇題答對 '+r.good+' / '+r.l.length,'seriesReview('+i+','+hist+')')).join('')+btn('回模擬考','exam()','outline'),4)
}
function seriesReview(i,hist){
 let r=(hist<0?D.series:D.priorSeries[hist]).done[i]
 show(btn('‹ 模考報告','report13('+hist+')','minor')+'<h1>'+tracks[r.part].t+'</h1>'+answerReview(r),4)
}
function answerReview(r){
 return r.l.map((j,i)=>{const q=Q[j],v=r.a[i];return '<details class="card"><summary>'+(i+1)+'. '+(q[3].includes(v)?'✓ ':'✗ ')+esc(q[1])+'</summary>'+contextHtml(q)+q[2].map((o,n)=>'<p>'+abc[n]+'　'+esc(o)+(v===n+1?'（妳的答案）':'')+'</p>').join('')+teach(j,v).replace('id="why"','').replace('</section>',(q[3].includes(v)&&D.log[j]?flag16(j):'')+'</section>')+'</details>'}).join('')
}
function sectionResult(k){
 const r=D.runs[k]
 show('<h1>'+tracks[r.part].t+'</h1><p>選擇題 '+points(r)+' / '+(r.part===0?70:100)+' 分 · 答對 '+r.good+' / '+r.l.length+' 題</p><small>'+['選擇題每題 2 分，短文 30 分。','每題 2 分。','前 40 題各 1.5 分，後 20 題各 2 分。'][r.part]+'</small>'+grade13(r,'setGrade('+k+')')+(r.full?seriesCard():'')+(r.good<r.l.length?btn('訂正錯題與未答題','retry('+k+')','outline'):'')+btn('回模擬考','exam()','minor')+'<h2>逐題解析</h2>'+answerReview(r),4)
}
function clock(end,done){
 function tick(){let n=Math.max(0,Math.ceil((end-Date.now())/1000));$('#time').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(T);done()}}
 T=setInterval(tick,500);tick()
}
const guides20={"1022-55": ["先把長、寬、高相加，找出尺寸級距。", "級距決定補償上限。若有問退郵資，再看是全部遺失還是部分毀損。"], "1012-56": ["先把長、寬、高相加，找出尺寸級距。", "級距決定補償上限。若有問退郵資，再看是全部遺失還是部分毀損。"], "1042-60": ["標出收寄和理賠兩個時間點。", "想想哪個時間、哪個地點的實價才是基準，再看保價額的限制。"], "1012-39": ["標出收寄和理賠兩個時間點。", "想想哪個時間、哪個地點的實價才是基準，再看保價額的限制。"], "1002-28": ["支票面額很大，先別急著用它計算。", "檢查是普通掛號、報值還是保價。三種補償方式不同。"], "1002-55": ["先用物品實價和損失比例算出實際損失。", "最後才拿損失額和保價上限比較。"], "1022-25": ["國際包裹要分成每件固定額和按重量增加的金額。", "先統一計算單位，有匯率再換算。最後留意實損上限。"], "10422-32": ["國際包裹要分成每件固定額和按重量增加的金額。", "先統一計算單位，有匯率再換算。最後留意實損上限。"], "10022-33": ["先把公斤數放進正確的重量級距。", "看清楚題目問補償上限，還是連退還郵資都算進去的總額。"], "10422-53": ["先把公斤數放進正確的重量級距。", "看清楚題目問補償上限，還是連退還郵資都算進去的總額。"], "10022-54": ["把郵件本身的補償和退還費用分成兩筆。", "逐項檢查郵資、代收貨款費、報值費和保價費，別把所有費用都加回去。"], "1012-55": ["把郵件本身的補償和退還費用分成兩筆。", "逐項檢查郵資、代收貨款費、報值費和保價費，別把所有費用都加回去。"], "1042-58": ["把郵件本身的補償和退還費用分成兩筆。", "逐項檢查郵資、代收貨款費、報值費和保價費，別把所有費用都加回去。"], "1012-28": ["先分清楚郵件是延誤送達還是遺失。", "把寄件費用拆開，想想哪些費用專門保障物品的價值。"], "1022-54": ["先分清楚郵件是延誤送達還是遺失。", "把寄件費用拆開，想想哪些費用專門保障物品的價值。"], "10422-27": ["先分清楚郵件是延誤送達還是遺失。", "把寄件費用拆開，想想哪些費用專門保障物品的價值。"], "10022-53": ["先分清楚郵件是延誤送達還是遺失。", "把寄件費用拆開，想想哪些費用專門保障物品的價值。"], "1022-56": ["把「查詢」與「請求補償」分成兩條時間線。", "同樣算六個月，起算點是交寄日還是隔天？"], "1002-7": ["這是舊卷，先看考的是哪一種違規。", "核對當年的最低額與最高額，別把兩種級距拼在一起。"], "1052-20": ["這是舊卷，先看考的是哪一種違規。", "核對當年的最低額與最高額，別把兩種級距拼在一起。"], "1022-44": ["題目已經給了繳納期限，期限也過了。", "找下一個執行步驟，別回到決定罰多少的階段。"], "1072-7": ["題目已經給了繳納期限，期限也過了。", "找下一個執行步驟，別回到決定罰多少的階段。"], "1022-8": ["留意題目只問「協助」。", "想想舊條文明文指定的是哪個單位的人員。"], "1002-23": ["把「資本」和「保險金額」分開。", "先聽取另一個機關意見，和兩個機關一起訂規則，程序有什麼不同？"], "1002-49": ["把「資本」和「保險金額」分開。", "先聽取另一個機關意見，和兩個機關一起訂規則，程序有什麼不同？"], "1072-50": ["把「資本」和「保險金額」分開。", "先聽取另一個機關意見，和兩個機關一起訂規則，程序有什麼不同？"], "1072-46": ["先圈出「費率」和「核定」。", "舊卷問的是最後核定者，和誰訂投保規則要分開看。"], "1072-49": ["先確認分子是自有資本，分母是風險資本。", "選項是百分比，先換成倍數，再回想當年的最低要求。"], "1072-47": ["分清楚第一次施行與後來的修正。", "找最初開始適用這部法律的日子。"], "1002-14": ["從最後一次往來開始算。", "把本金、利息與帳戶是否繼續存在分成三件事。"], "1022-49": ["這題問的是死亡給付中保留的例外。", "哪一筆費用是為了處理身後事？"], "1022-40": ["先看寄送範圍是國內還是國際。", "留意原卷年度，當年的重量上限可能和妳現在看到的不同。"], "1042-56": ["這題在考舊制的「快遞」。", "逐項核對寄達地區，別直接套用快捷郵件的範圍。"], "1012-58": ["先確認能不能退回去補收郵資。", "再依函件種類判斷接下來怎麼處理。"], "10022-1": ["留意題目問的是以遞送為業。", "想想自行經營和接受委託有什麼差別。"]}
const guides23={"1050-1": ["先分辨字的聲母和聲調。佚讀ㄧˋ、瓞讀ㄉㄧㄝˊ，這組不同。", "邪讀ㄒㄧㄝˊ、訝讀ㄧㄚˋ；鵪與閹聲母、韻母也不同。剩下的一組和「沾」同音。"], "1050-2": ["把成語想成畫面。軒輊是高低，甑塵釜魚形容貧窮，鐘鳴鼎食是富貴。", "玉兔代月、金烏代日。「日居月諸」也是感嘆時光推移。找意象與重點最接近的一組。"], "1050-3": ["原句用人和豬類比，兩句都在說一種特質可能招來麻煩。", "找同樣以人的境遇對照動物境遇的俗語；和尚與廟是另一種因果關係。"], "1050-4": ["鶼鰈用於夫妻，喬梓用於父子，先妣指已故母親。", "孔子是男性師長；懿德長昭在傳統輓辭多用於女性，要留意場合和身分。"], "1050-5": ["觴是酒杯時，可以拿、滿斟或讓它漂流。當動詞時是喝酒。", "找與另一個動作並列的詞。「詠」是吟詩，前面也可能是一個動作。"], "1050-6": ["泗水在古魯國，杏壇是傳授學問的典故。", "儒家四人中，誰被尊為至聖先師，與禮樂教化、杏壇講學最直接相關？"], "1050-7": ["一桿稱仔寫日治時期小人物遭到不公平對待。", "吳晟主要是現代詩人，徐志摩是新月派詩人，洪醒夫主要寫戰後臺灣鄉土。找日治時期新文學的重要作家。"], "1050-8": ["「頗曉書疏」是頗懂書信文書；「伏事公卿」是侍奉權貴；「無不寵愛」是受到貴人寵愛。「俯而不答」是低頭沉默。", "這位父親教兒子技能，目的是迎合權貴。顏之推不認同這種做法，顧炎武引用來批評缺乏廉恥。找出直接指出士人失去羞恥心後，行為不受約束的選項。"], "1050-9": ["偏義複詞是兩個字合在一起，但句意只需要其中一字。", "握手和解要消除的是怨恨。恩情需要消除嗎？試著把其中一個字單獨代入。"], "1050-10": ["原句的「難甚於日」是比太陽還難看見，於引出比較對象。", "逐一代入「比」：其餘選項的於可能表示被、在、向。找能自然比較老師與學生程度的一句。"], "1050-11": ["第一格修飾歌聲突然發出，第二格描述態度先傲慢後恭敬。", "遽有突然之義，倨有傲慢之義，詎多表示反問。把兩個語意分別放回句中。"], "1050-12": ["四海指天下。宇內、八荒、六合都和空間範圍有關。", "九五來自易經爻位，常借指君主地位，想想它是否在談天下地域。"], "1050-13": ["航空廣告想傳達原本遙遠的地方也能很快抵達。", "咫尺天涯是近而像很遠；天涯比鄰是遠而像鄰居。其他兩句著重克服困難或消息傳播。"], "1050-14": ["這是古代拆字謎，每兩個字拆解成一個字。黃絹可想為有色的絲，幼婦可想為少女。", "色加糸、少加女、女加子，齏臼則是受辛，合起來是評價文章寫得好的四個字。"], "1050-15": ["南畝是田地，東山借用隱居的地方。", "一位以歸田耕作聞名，另一位有東山再起的典故，不要只看作者關漢卿的年代。"], "1050-16": ["縕袍是舊絮衣，胼胝是手腳長繭；三天不生火表示生活困苦。", "衣物都很缺乏，找形容沒有多餘財物的詞。食前方丈反而是食物豐盛。"], "1050-17": ["看月亮，思故鄉，已直接點出感情。", "找同樣因景物或聲音引起在外之人思念家鄉的句子，與戰爭功業或閨怨區分。"], "1050-18": ["櫛是梳頭，懸梁典故把頭髮繫在樑上；首如飛蓬比喻頭髮蓬亂。", "青絲常比喻黑髮；綠絲縧出自詠柳，指柳條。逐項做記號再數。"], "1050-19": ["不敏、駑鈍、不佞都在謙稱自己的能力不足。", "足下通常用來尊稱對方。「自謙」的對象一定是自己。"], "1050-20": ["稗原指小草，後來也可比喻瑣碎、不登大雅之堂的記述。", "這裡在談儒林外史的小說傳世，找和民間傳聞、街巷言談相關的選項。"], "1050-21": ["繁飾禮樂指過度講究禮樂，久喪指出喪期過長。", "哪個學派強調節用、節葬、非樂？儒家較重視禮樂教化。"], "1050-22": ["呦呦常寫鹿鳴，關關常寫鳥鳴，幽幽常寫深遠或微弱狀態。", "剩下一個是風吹草木時常聽到的聲響，試著大聲念出來。"], "1050-23": ["「代下司職」是代替下屬辦他的工作。作者問君主何必如此辛苦。", "治國應任用人才，使各人各司其職。找君主不用事事親自處理的典故。"], "1050-24": ["先想自然意象：蜉蝣生命短暫，一粟非常渺小，飆塵是疾風中的塵土。", "另一組水流雖然都談逝者，一句說未嘗往、一句說不舍晝夜，觀點不同。找兩句都感嘆生命短暫的一組。"], "1050-25": ["把可望不可及想成看得到、走過去卻仍然很遠。", "哪首詩把理想寫成一直退向遠方的景物？離別、過客及互相看風景都不是追逐的主題。"], "1050-26": ["advanced program 是進階課程，academic discipline 是學科。", "空格與 school 組成教育階段，應該是大學畢業後進修之處，不是場館、許可或搖籃。"], "1050-27": ["句意是替媽媽找生日禮物，但沒找到任何＿＿的東西。", "historical 歷史的、apparent 明顯的、humorous 幽默的。看哪個詞表示符合需要。"], "1050-28": ["mathematical skills 是數學能力，such as 表示舉例。", "四個名詞中只有一個是基本算術運算；dumpling 水餃，tunnel 隧道，principle 原則。"], "1050-29": ["recession 是經濟衰退，small businesses 指小企業。", "go 加形容詞可表示進入某狀態。找「財務無力清償」的形容詞。"], "1050-30": ["soap opera 是連續劇，sensational 是聳動的。", "all the ___ of 表示具備某事物的各種構成部分；其餘為損害、嗜好、人口。"], "1050-31": ["honest 是誠實的，空格要修飾形容詞。", "找表示完全、非常程度的副詞。multiply、apply 是動詞，costly 通常是形容詞。"], "1050-32": ["rainy days 下雨天，without getting wet 不會弄濕。", "proof 放在字尾可表示能抵禦某物。把 rain 的情境和能抵禦的東西連起來。"], "1050-33": ["email 沒回，便傳到他的手機。", "空格和 message 組成常見搭配。test 是測試，tester 是測試者，textile 是紡織品。"], "1050-34": ["Only by... 是限制性副詞片語放在句首，主句需倒裝。", "倒裝時情態助動詞 can 提到主詞 you 前面，後面接原形動詞。"], "1050-35": ["比較山上和地面空氣的溫度，不要重複整個 air。", "air 是不可數名詞，代替它要用單數的指示代名詞，而不是複數。"], "1050-36": ["這裡在說甘迺迪就任總統時的年齡區間。", "英文用 in one's + 年代複數表達幾十多歲，例如 in her twenties。"], "1050-37": ["dance with 表示與某人共舞。", "空格的代名詞在 they invite 中當受詞，正式用法採受格，先確認介系詞沒有漏掉。"], "1050-38": ["句尾 that 引出結果，前面要接「如此勤奮的學生」。", "兩種結構都可能成立：so + 形容詞 + a + 名詞；such + a + 形容詞 + 名詞。注意冠詞位置。"], "1050-39": ["本句想說他打算像同學一樣努力念書。", "as + 原級 + as 是同等比較；hard 是努力地，hardly 是幾乎不，意思差很多。"], "1050-40": ["more 本身是比較級；空格要能加強「遠多於」。", "very 直接修飾原級，far 可以修飾比較級。檢查哪個搭配最自然。"], "1050-41": ["by chance 偶然，off guard 措手不及，out of reach 搆不到，in detail 詳細地。", "回看第 41 格周圍是在描述怎麼發現或遇到某事，找不是特意安排的語意。"], "1050-42": ["看第 42 格之前有沒有 spend 和一段時間。", "spend time + V-ing 是花時間做某事；bring to life 是使某事變得生動。"], "1050-43": ["第 43 格前面有 birds 等生物的例子。", "gestures 是手勢，mixtures 是混合物，temperatures 是溫度。找可概括鳥等生物的字。"], "1050-44": ["studio 是工作室這個地點。", "後面 she worked 已經有主詞和動詞，要補的是地點關係副詞。"], "1050-45": ["看第 45 格前後是否在新增另一項資訊。", "Firstly 開頭列第一點，Shortly 不久，Remarkably 值得注意；找表示「此外、另外」的一個。"], "1050-46": ["題目問兩人如何認識，meet 在這裡指相識的方式。", "找文章描述兩人各自加入某一項服務的句子，別被後來約會的地點帶走。"], "1050-47": ["companion 是伴侶，both 指兩人共同希望的特質。", "找原文 make them laugh 一類的說法；knowledge 知識、security 安全感、wealth 財富。"], "1050-48": ["題目問第一次外出時吃了什麼、喝了什麼。", "回到 first date 那句，over 可表示一邊吃喝一邊聊天，注意是否同時列了飲料和一餐。"], "1050-49": ["NOT true 是找不符合文章的一句。", "回看他們加入服務時有沒有告訴家人；如果沒有，能推論是孩子說服他們嗎？"], "1050-50": ["題目問再次獲得快樂所需要的條件。", "到末段找 take a risk，重點是敢不敢重新嘗試，並非付出多少金錢或時間。"]}
Object.assign(explanations19,{"1050-8": "這句話原本是顏之推在《顏氏家訓》裡的回應，顧炎武引用它批評士人為了仕途迎合權貴。士人若失去羞恥心，就可能什麼事都做得出來，故原卷選 C。不是反對學語言或音樂，重點在學習的目的。", "1050-28": "addition 在數學中是「加法」，例如 2＋3＝5。mathematical skills 是數學能力，such as 引出例子。其餘三個詞與基本算術無關。", "1050-38": "兩種句型都成立。so diligent a student 與 such a diligent student 都能接 that 子句，表示她如此勤奮，以致一直名列前茅。原卷接受 A、C。", "1050-18": "櫛風沐雨的櫛是梳髮，懸梁刺股的懸梁指把頭髮繫於屋梁，首如飛蓬描寫頭髮蓬亂，青絲指黑髮。綠絲縧則指柳條。故四項；原卷題幹寫作「懸樑刺骨」，通行成語為「懸梁刺股」。"})
Object.assign(notes16,{"1050-8": ["孟子的意思是，能以自己原本不知羞恥為恥，就有機會改過而免於羞恥。偏重反省後的改善。", "這句話提倡為人有羞恥心、守住取捨原則，是正面的道德要求。題目更直接批評士大夫的無恥行為。", "本題要找對大夫迎合權貴的批判，這句直接說明士人沒有羞恥心便失去行為約束，與文意最貼合。", "這句談恕道，自己不願承受的事情別施加給別人。本文並未著重設身處地。"], "1050-28": ["dumpling 是水餃或餃類食物。", "tunnel 是隧道。", "addition 在數學中指加法，例如 2＋3＝5；符合 basic mathematical skills。", "principle 是原則或原理，非此處具體的基本算術運算。"], "1050-38": ["so + 形容詞 + a/an + 單數可數名詞，正確。", "冠詞 a 不能放在 so diligent 前面，這個語序不合。", "such + a/an + 形容詞 + 單數可數名詞，也正確。", "such 應放在 a 前面，而不是 a such。"]})
function groupGuide23(q){
 const rows=groups[q[5]]
 if(!rows||q[6]>2)return null
 if(q[6]===1){
  const r=rows.find(row=>row[0]===q[5].slice(q[0].length))
  if(r)return ['用這個例子想一想：'+r[2].replace('___',r[0]),rows.map(row=>row[0]+'＝'+row[1]).join('。')+'。']
 }
 return [rows.map(row=>row[0]+'＝'+row[1]).join('。')+'。',rows.map(row=>row[0]+'的例子：'+row[2].replace('___',row[0])).join('。')+'。']
}
function prompts(j){
 if(hold26.has(j))return ['這題還在核對，建議先練近期已篩選的考題。']
 if(hints26[Q[j][5]])return hints26[Q[j][5]]
 if(guides23[Q[j][5]])return guides23[Q[j][5]]
 const groupHint=groupGuide23(Q[j])
 if(groupHint)return groupHint

 if(guide22[Q[j][5]])return guide22[Q[j][5]]
 if(guides20[Q[j][5]])return guides20[Q[j][5]]
 const [s,t,o,a,e,g,kind,ref]=Q[j], neg=/不正確|錯誤|不符合|何者非|何者為非|不包括|不包含|不屬|不是|不適|不宜|有誤|\bNOT\b|\bEXCEPT\b/.test(t)
 if(g==='1051-13')return ['先圈出「誰」和「管理整個過程」。','想想誰能向上反映困難，又能往下協調不同單位。']
 if(g==='1112-26')return ['先把容量單位由小排到大。','從 MB 往上數到 GB、TB，再看哪個選項把大小顛倒。']
 if(g==='1101-7')return ['按英文字母順序想想 PDCA。','哪個步驟負責核對成效？']
 if(kind===3)return ['只讀空格前後一小句，找出誰做什麼。','把每個選項放回去，留意主詞、動作、時限有沒有被換掉。']
 const rules=[
 [/管理職能|管理功能|管理四大功能|管理四大職能/,'圈出主管實際做的動作。這件事發生在執行前，還是已經有結果之後？','試著把四個選項分成訂目標、分配工作、帶人，以及檢查落差。'],
 [/產品生命週期|產品的生命週期/,'先分開看銷售總量和成長速度。','假設銷量從 100 到 120 再到 125，成長變慢，總量有下降嗎？'],
 [/毛利率|成本加成/,'先寫出毛利等於售價減進價。','題目要求的百分比是占售價，還是占成本？先決定分母。'],
 [/損益兩平|損益平衡|邊際貢獻/,'先分出固定成本和每多賣一件才會發生的成本。','每件售價扣除單位變動成本後，還能拿多少來支付固定成本？'],
 [/償債|流動比率|速動比率/,'先判斷要衡量短期還款能力，還是長期負債結構。','想一想，存貨和現金能同樣迅速用來還款嗎？'],
 [/權力|職權/,'把職位、專業、個人認同分開。','如果主管卸下職務，這項影響力還會存在嗎？'],
 [/通路|配銷/,'先畫出商品從生產者到消費者的路線。','通路層級看中間商有幾層，配銷密度則看有多少據點。'],
 [/存貨|訂購點|訂購量/,'辨別在問何時下單、一次訂多少，還是持有成本。','統一天數與數量單位，檢查有沒有安全存量或交貨等待期。'],
 [/折現|現值|年金|複利/,'畫出每筆金額發生的時間，先看期初或期末。','先讓所有金額換算到同一個時間點，再比較或相加。'],
 [/幾日|幾年|幾個月|多久|期限|期間|時效/,'找出期間從哪一件事開始起算。','逐一核對起算日、天數單位和是否有例外或延長條件。'],
 [/罰鍰|罰金|徒刑|拘役/,'先辨認違反規定的是哪個人或機構。','留意罰鍰與罰金的用字，再核對金額上下限。'],
 [/字音|讀音|注音/,'把字放回完整詞語中讀一遍。','分別比較聲母、韻母、聲調。多音字要用句意決定讀法。'],
 [/成語|錯別字|字形/,'把容易混淆的字拆出來，先想它在句中表達什麼。','試著用自己的話解釋整句，再比較同音字、形近字的意思。'],
 [/題辭|題詞|賀|書信/,'先找出收信人與寫信人的關係，以及使用場合。','確認是婚嫁、壽慶、喪禮或一般問候，別只看字面吉不吉利。']
 ]
 let match=rules.find(([re],i)=>(i>=10?s==='國文':i>=8?!!ref:s==='企業管理')&&re.test(t)&&!(i===0&&!/規劃|組織|控制|領導/.test(o.join('')))&&!(i===6&&!/通路|配銷/.test(o.join('')))&&!(i===7&&!/訂購|存貨成本|訂貨/.test(t)))
 if(s==='企業管理'&&!match&&groups[g]){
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
function guide23Lesson(details,j){
 if(!details.open||details.dataset.loaded)return
 details.dataset.loaded='1'
 const f=$('#unsure14')
 if(f&&f.getAttribute('aria-pressed')!=='true')confidence14(f)
 const panel=document.createElement('div')
 panel.innerHTML=teach(j,+Q[j][3][0])
 const heading=panel.querySelector('h3'),target=details.querySelector('.hintLesson23')
 let node=heading?.nextElementSibling,added=0
 while(node&&node.tagName==='P'){
  const p=document.createElement('p')
  p.textContent=node.textContent
  target.appendChild(p);added++;node=node.nextElementSibling
 }
 if(!added){
  const p=document.createElement('p')
  p.textContent='本題的詳細引導尚待補充，可先查看作答後的解析。'
  target.appendChild(p)
 }
 const p=document.createElement('p')
 p.className='hintSmall23'
 p.textContent=f?'已標記沒把握，答完會放入複習。':'這是學習提示，請試著用自己的話說出判斷理由。'
 target.appendChild(p)
}
function guide(j,auto){
 const [a,b]=prompts(j),q=Q[j],g=q[5]
 const specific=!!(hints26[g]||guides23[g]||guide22[g]||guides20[g]||groupGuide23(q)||['1051-13','1112-26','1101-7'].includes(g))
 const strong='<details class="hintStrong23" ontoggle="guide23Lesson(this,'+j+')"><summary>看本題解法（含答案線索）</summary><div class="hintLesson23"></div></details>'
 if(!specific)return '<details class="guide" ontoggle="guide23Lesson(this,'+j+')"><summary>'+icon('lamp')+'本題解題提示（含答案線索）</summary><div class="hintLesson23"></div><details><summary>一般解題方向</summary><p>'+esc(a)+'</p><p>'+esc(b)+'</p></details></details>'
 return '<details class="guide" '+(auto?'open':'')+' ontoggle="if(this.open&&!this.dataset.seen){this.dataset.seen=1;const u=document.getElementById(\'unsure14\');if(u&&u.getAttribute(\'aria-pressed\')!==\'true\')confidence14(u)}"><summary>'+icon('lamp')+'給我提示</summary><p>'+esc(a)+'</p>'+(b&&!b.startsWith('仍沒把握？')?'<details><summary>再提示一步</summary><p>'+esc(b)+'</p></details>':'')+strong+'</details>'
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
 const directions=label==='我的收藏'&&sample?'<p class="tip">自由試答 · 不計分</p>':sample?'<p class="tip">'+(demo?(done?'看完解析，試著說出判斷關鍵。':'先看提示，再選一個答案。答完可以收藏，方便日後複習。'):'遮住解析，憑記憶再選一次。')+' 這次不計分。</p>':''
 let order=order14(j,i,onPick)
 let choices=order.map((k,pos)=>'<button class="choice '+(done?a.includes(k+1)?'good':v==k+1?'bad':'':v==k+1?'pick':'')+'" onclick="'+onPick+'('+(k+1)+')" '+(done?'disabled':'')+(end?' aria-pressed="'+(v==k+1)+'"':'')+'><b>'+abc[pos]+'</b><span>'+esc(o[k])+'</span></button>').join('')
 let lesson=done?teach(j,v,order):''
 if(done&&!sample&&a.includes(v)&&D.log[j]){
  lesson=lesson.replace('<details class="compare16"',flag16(j)+'<details class="compare16"');if(!lesson.includes('flag16'))lesson=lesson.replace('</section>',flag16(j)+'</section>')
  if(log(j).unsure)lesson=lesson.replace(/<details class="compare16"\s*>/,'<details class="compare16" open>')
 }
 let action=done&&!sample?conceptTask(j)+btn(icon('redo')+' 遮住答案再試','openPreview('+j+')','retryBtn'):''
 show(`<div class="row qtop">${btn('‹ '+(sample?'返回':back==='historyPage()'?'刷題':'暫離'),back,'minor')}<b id="time">${esc(label)}</b><button class="minor" aria-pressed="${starred}" onclick="remember(${j},this)">${starred?'★ 已收藏':'☆ 收藏'}</button></div>
 <div class="row qmeta"><small>${src}</small><b>${i+1} / ${n}</b></div>${meter(i+1,n)}
 ${directions}${contextHtml(q)}<p class="stem">${end?esc(t):esc(t).replace(warning,'<mark>$&</mark>')}</p>
 ${!end&&!done?'<div class="row help14">'+guide(j,demo)+(!sample?'<button class="minor" id="unsure14" aria-pressed="false" onclick="confidence14(this)">沒把握</button>':'')+'</div>':''}<div class="answers">${choices}</div>
 ${lesson}${done&&!sample&&!a.includes(v)&&log(j).unsure?'<p class="tip">已放入「複習 → 沒把握再練」。</p>':''}${action}${sheet}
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
 if(r.part===0)after=btn('短文','writeExam()','minor')+after
 if(r.part!=null)sheet='<small>'+tracks[r.part].t+' · '+(r.part===2&&i<40?'1.5':'2')+' 分</small>'+sheet
 drawQuestion({j,v,i,n:l.length,label:r.title,end,back:'home()',onPick:'answer',after,sheet})
}
function paper(i){
 idx=+i;document.body.dataset.from='paper'
 D.lastDeck=pk;D.lastNum=idx;D.resumePaper=true;save()
 const l=sets[pk],j=l[idx-1],n=l.length,v=P[idx],next=idx<n?idx+1:l.findIndex((_,z)=>!P[z+1])+1
 let after=(idx>1?btn('上一題','paper(idx-1)','outline'):'')+btn('題號','paperReport('+pk+')','minor')+(next?btn(idx==n?'回未答題':v?'下一題 →':'先跳過 →','paper('+next+')'):btn('看成績','paperReport('+pk+')'))
 drawQuestion({j,v,i:idx-1,n,label:'歷屆練習',back:'historyPage()',onPick:'choose',after})
}
// Contrast similar concepts with a second, unscored question.
const linked17={}
for(const [k,pairs] of [[1121,[[1,17],[2,16],[8,26],[32,37],[33,39],[34,47],[35,44],[36,48],[42,43],[49,50]]],[1141,[[1,14],[3,6],[7,16],[8,28],[10,15],[11,27],[17,20],[18,19],[22,24],[25,26]]],[1152,[[1,6],[16,18],[27,57],[3,41],[10,48],[15,50],[23,53],[5,44],[28,58],[19,21],[35,36],[37,38],[39,40],[22,54]]],[1151,[[39,40],[36,43],[32,35],[37,38],[33,41],[45,46],[47,48],[49,50],[7,23],[2,18],[5,9],[13,17],[14,25],[15,22],[6,29],[4,16]]]]){
 for(const [a,b] of pairs){
  const x=sets[k][a-1],y=sets[k][b-1]
  linked17[x]=y;linked17[y]=x
 }
}
for(const [x,y] of [[4,1],[12,19],[29,16],[30,21],[21,3],[2,14]]){
 const a=sets[1141][x-1],b=sets[1151][y-1]
 linked17[a]=b
 if(linked17[b]==null)linked17[b]=a
}
// Map 114 exercises to unscored transfer questions. Do not use passage-dependent prompts.
for(const [k,pairs] of [[1141,[[31,43],[32,35],[34,38],[35,41],[36,49],[39,50],[40,46],[41,37],[43,45],[44,44],[45,39],[46,33],[47,48],[48,37],[49,47]]],[1142,[[1,3],[3,4],[5,44],[6,42],[8,8],[9,7],[10,12],[11,47],[12,9],[14,49],[17,18],[19,19],[20,19],[21,53],[22,54],[23,23],[26,26],[28,27],[29,57],[30,28],[31,59],[34,32],[35,33],[37,35],[38,60],[39,37],[40,39],[41,41],[42,2],[43,1],[44,42],[45,46],[46,10],[49,15],[50,52],[51,16],[52,49],[53,21],[54,22],[55,54],[58,53],[59,37],[60,40]]]]){
 for(const [a,b] of pairs)linked17[sets[k][a-1]]=sets[k+10][b-1]
}
for(const id of ['1142-35','1142-22'])linked17[Q.findIndex(q=>q[5]===id)]=undefined
for(const [i,year,n] of [[6,1151,18],[7,1141,26],[11,1141,3],[13,1151,21],[19,1141,23],[24,1141,7],[27,1141,12],[30,1151,16],[41,1141,35]])linked17[sets[1121][i-1]]=sets[year][n-1]
function nextConcept(j){
 if(guide22[Q[j][5]]){
  const link=pairs22[Q[j][5]]
  if(link)return sets[Math.floor(link/100)][link%100-1]
  return
 }
 if(['1121-39','1121-40'].includes(Q[j][5]))return sets[1121][Q[j][5]==='1121-39'?39:38]
 if(lawLessons20[Q[j][5]])return
 if(linked17[j]!=null)return linked17[j]
 const [s,t,o,a,e,g,kind,ref]=Q[j]
 if(groups[g]){
   const pattern=groups[g]
   return quizIds.find(k=>k!==j&&Q[k][6]===0&&Q[k][5]!==g&&pattern.some(([w])=>s+w===Q[k][5]))
 }
 if(ref){
  if(kind===6&&!e&&!tips17[g]&&!explanations19[g])return
  return quizIds.find(k=>k!==j&&Q[k][6]===3&&Q[k][7]===ref&&(!['0:4','1:4'].includes(ref)||Q[k][2][+Q[k][3]-1]===o[+a-1]))
 }
 if(Q[j][8]==='calc')return quizIds.find(k=>k!==j&&Q[k][5]===g)
 if(s==='企業管理'&&a.length===1&&!/何者非|何者為非|不屬|不包括|不是|不正確|錯誤|不符|有誤|不包含/.test(t)){
  const key=s+o[+a-1].trim()
  if(groups[key])return quizIds.find(k=>k!==j&&Q[k][5]===key&&Q[k][6]===0)
 }
}
function conceptTask(j){
 let k=Q[j][5]==='1051-3'?quizIds.find(i=>Q[i][5]==='企業管理矩陣式組織'&&Q[i][6]===0):nextConcept(j)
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
 r.a[r.i]=v;let j=r.l[r.i];if(!r.end){capture14(j);mark(j,Q[j][3].includes(v))}save();play();if(!r.end)showNote(j,v);readWhy()
}
function finish(ask){
 let r=D.r;if(!r)return
 if(ask&&!confirm('尚有 '+(r.l.length-Object.keys(r.a).length)+' 題未答。'+(r.part===0&&!r.draft.trim()?'短文尚未填寫。':'')+'確定交卷？'))return
 let bad=r.l.filter((j,i)=>!Q[j][3].includes(r.a[i]));if(r.end)r.l.forEach((j,i)=>{
 if(r.a[i])mark(j,Q[j][3].includes(r.a[i]))
 else{let v=log(j);D.log[j]={...v,n:v.n||0,ok:v.ok||0,wrong:true,step:0,due:Date.now()}}
 })
 D.r=null;D.runs.unshift({...r,day:day(),good:r.l.length-bad.length});D.runs=D.runs.slice(0,30)
 if(r.full&&D.series&&order13[D.series.done.length]===r.part)D.series.done.push(D.runs[0])
 save();result(0)
}
function result(k){
 if(D.runs[k].part!=null)return sectionResult(k)
 if(D.runs[k].l.every(j=>Q[j][6]===7)){
 const r=D.runs[k]
 return show('<h1>'+esc(r.title)+'</h1>'+stats([[r.l.length,'題數'],[r.good,'答對'],[r.l.length-Object.keys(r.a).length,'未答']])+coldScore14()+(r.good<r.l.length?btn('訂正錯題與漏答','retry('+k+')'):'')+btn('回模擬考','exam()','minor')+'<h2>逐題解析</h2>'+answerReview(r),4)
 }
 let r=D.runs[k],l=r.l,bad=l.filter((j,i)=>!Q[j][3].includes(r.a[i]))
 show('<h1>'+esc(r.title)+' · 結果</h1>'+stats([[l.length,'總題數'],[r.good,'答對'],[Math.round(r.good*100/l.length)+'%','正確率']])+signoff(l.length,r.good)+(bad.length?btn('重練錯題 '+bad.length+' 題','retry('+k+')'):'')+'<div class="row"><h2>逐題回顧</h2>'+btn('下一組建議','home()','minor')+'</div>'+l.map((j,i)=>{let [s,t,o,a,e]=Q[j],v=r.a[i],ord=order14(j,i,'answer',r);return `<details class="card" ${!a.includes(v)?'open':''}><summary>${i+1}. ${a.includes(v)?'✓':'✗'}　${s}　${esc(t)}</summary><p>你的答案　${v?abc[ord.indexOf(v-1)]+' '+esc(o[v-1]):'未作答'}</p>${teach(j,v,ord).replace('id="why"','').replace('</section>',(a.includes(v)&&D.log[j]?flag16(j):'')+'</section>')}</details>`}).join(''),4)
}
function retry(k){let r=D.runs[k];start(r.l.filter((j,i)=>!Q[j][3].includes(r.a[i])),999,0,'訂正練習')}

function record(){
 show('<h1>練習紀錄</h1>'+stats([[Object.keys(D.days).length,'練習天數'],[Object.values(D.days).reduce((a,b)=>a+b,0),'累計作答'],[rate(all24),'作答正確率']])+trackStats()+'<details class="card"><summary>詳細學習分析</summary>'+seenStats14()+coldScore14()+smartLinks14()+'</details>'+(D.priorSeries||[]).map((s,i)=>item('chart',esc(s.date)+' 模考',total13(s),'report13('+i+')')).join('')+'<details class="card"><summary>最近 30 輪</summary>'+D.runs.map((r,i)=>item('chart',esc(r.title),esc(r.day)+' · 答對 '+r.good+'/'+r.l.length,'result('+i+')')).join('')+'</details><h2>每日小心願</h2><p class="muted">今天已練 '+(D.days[day()]||0)+' 題。這裡可以調整自己喜歡的步調。</p><div class="wrap">'+btn('依階段','D.personalGoal=false;save();record()','pill '+(!D.personalGoal?'active':''))+[5,10,20,30,50].map(n=>btn(n+' 題','D.personalGoal=true;D.goal='+n+';save();record()','pill '+(D.personalGoal&&D.goal==n?'active':''))).join('')+'</div><details class="card"><summary>備份與還原</summary><p class="muted">使用同一瀏覽器會共用紀錄。清除資料前請備份。備份含作文和作答紀錄，不含試卷 PDF。</p>'+btn('匯出備份','backup()','outline')+'<p>還原本站備份</p><input type="file" accept=".json" onchange="restore(this.files[0])"></details><div class="note">自編題依一般考點設計，非命中保證。正式考科、配分與修法請以當期簡章和現行法規為準。</div>'+links,4)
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
 const savedPart=r=>run(r)&&[0,1,2].includes(r.part)&&num(r.good)&&num(r.essayNo)&&r.essayNo<essays.length&&typeof r.draft==='string'&&(r.grade==null||num(r.grade)&&r.grade<=30)
 const savedSeries=s=>obj(s)&&typeof s.date==='string'&&Array.isArray(s.done)&&s.done.length<=3&&s.done.every((r,i)=>savedPart(r)&&r.part===order13[i])
 if(v.series&&!savedSeries(v.series)||v.priorSeries&&(!Array.isArray(v.priorSeries)||!v.priorSeries.every(s=>savedSeries(s)&&s.done.length===3))||v.r?.part!=null&&!savedPart({...v.r,good:0}))throw Error()
 if(x.postal!==1||!obj(v)||!Array.isArray(v.stars)||!v.stars.every(valid)||!Array.isArray(v.runs)||!v.runs.every(r=>run(r)&&(r.part==null||savedPart(r))&&num(r.good)&&typeof r.day==='string')||!map(v.log,(l,j)=>valid(j)&&obj(l)&&[l.n,l.ok,l.step,l.due].every(num))||!obj(v.days)||!Object.entries(v.days).every(([k,n])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&num(n))||!map(v.essay,t=>typeof t==='string')||![5,10,20,30,50].includes(v.goal)||(v.r!=null&&!run(v.r)))throw Error()
 for(let k of Object.keys(papers))if(v['p'+k]!==undefined&&!map(v['p'+k],(a,j)=>papers[k][2][j]&&num(a)&&a>=1&&a<=4))throw Error()
 if(!confirm('還原會取代目前的進度。請先確認已有備份，繼續？'))return
 let old=D;try{D=v;pk=null;year=years.includes(+D.year)?+D.year:115;record();save()}catch{D=old;record();throw Error()}
 }catch{alert('無法讀取，請選擇本站匯出的備份。')}
}
const essays=['面對焦急的顧客，如何兼顧效率與同理心','一次從錯誤中學到的事','數位服務如何照顧不熟悉科技的長者','誠信在金融服務中的重要性','如果我是偏鄉郵局的櫃員','如何在忙碌中保持細心','從團隊合作談責任','遇到疑似詐騙的匯款人，我會如何溝通','便利與個人隱私之間的取捨','一封讓我難忘的信']
essays.push('115 年歷屆（題意整理）｜規劃得當，效率自來（約 350～400 字）請從自己的經驗或觀察出發，說明如何透過規劃提升效率。')
essays.push(...["107 年歷屆（題意整理）｜聆聽（250～350 字）說明有意識的聆聽如何幫助理解他人與自己。","108 年歷屆（題意整理）｜關注臺灣網路成癮問題（250～350 字）討論如何善用網路而不陷入沉迷。","109 年歷屆（題意整理）｜樂在其中（250～350 字）說明如何在忙碌與困難中創造有意義的樂趣。","110 年歷屆（題意整理）｜憶（約 300 字）寫出生命中感受深刻的事及自己的應對方式。","111 年歷屆（題意整理）｜論孤獨（約 300～500 字）說明如何看待孤獨，以及如何面對孤獨。","112 年歷屆（題意整理）｜過猶不及（300～600 字）以經驗或見聞探討適度的重要性。","114 年歷屆（題意整理）｜旅行的意義（約 400 字）結合個人旅行經驗，說明旅行如何改變觀點。"])
const essayByYear25={"115":10,"107":11,"108":12,"109":13,"110":14,"111":15,"112":16,"114":17}
const essayGuides25={"10":["先寫沒有規劃時的混亂，再交代排序、分工或預留緩衝的方法，最後用實際結果證明效率改善。","我先把家庭採買項目依區域分類，再安排路線；少走回頭路，也留下處理突發狀況的時間。"],"11":["區分聽見與傾聽；寫一次願意停下聽他人說完的經歷，再說明溝通或學習改變。","同事抱怨流程太慢時，我先問清卡在哪一步，才發現他需要的不是安慰，而是資訊。"],"12":["舉出生活中失控的情境，分析影響；提出可操作的使用時間、通知管理或替代活動。","我曾因反覆滑手機拖延就寢，後來設定固定離線時段，才把注意力留給真正重要的事情。"],"13":["先寫一件原本令人煩惱的事，再寫改變做法或心態的轉折，以學到的價值收束。","練習時我不再只看答對多少，而是記下今天弄懂的一個觀念。原本單調的複習因此有了意義。"],"14":["聚焦一件事件，交代情境、感受、當時的選擇與事後的理解。","第一次工作失誤時，我很怕承認錯誤；直到向同事求助，才明白負責不是假裝不會犯錯。"],"15":["區分獨處的自主與孤立的寂寞；用個人經驗說明何時需要獨處、何時適合主動求助。","週末獨自散步時，我能整理思緒，但遇到難題時也會主動約朋友聊聊。"],"16":["用同一件事對比做得太少和太多的後果，說明如何判斷恰當程度。","為了準時完成工作，我曾把每分鐘排得太滿，反而沒有時間應對突發狀況。"],"17":["選一個具體場景，而非列行程；描述遇到的事、反思與回到日常後的改變。","在陌生小鎮迷路時，有人耐心指路，讓我發現旅行的價值不只是抵達目的地。"]}
function essay(i){
 show('<h1>短文練習</h1><select aria-label="作文題目" onchange="essay(+this.value)">'+essays.map((s,j)=>`<option value="${j}" ${j==i?'selected':''}>${j+1}. ${s}</option>`).join('')+'</select><p class="stem">'+essays[i]+'</p><div class="bar"><span id="count"></span>'+btn('開始計時 20 分鐘',"this.disabled=true;clock(Date.now()+1200000,()=>alert('練習時間到，草稿已保留'))",'minor')+'<b id="time"></b></div><textarea placeholder="先寫出你的主張，再舉例說明。離開會保留草稿，計時會停止。"></textarea><details class="card"><summary>寫作架構與自評</summary><p>'+esc(essayGuides25[i]?.[0]||'開頭用一個場景點出問題，中段說明具體行動、理由與結果，結尾回扣題目。')+'\n\n檢查是否切題、有具體事例、段落清楚、沒有錯字。本站不對作文自動評分。</p></details>'+(essayGuides25[i]?'<details class="card"><summary>本題示範段落</summary><p>'+esc(essayGuides25[i][1])+'</p></details>':i===0?'<details class="card"><summary>本題示範段落</summary><p>排隊的人愈來愈多，一位伯伯還在翻找單據。我先告訴他缺少哪一張，再請同事協助分流。</p></details>':'')+'',1)
 let a=$('textarea');a.value=D.essay[i]||'';a.oninput=()=>{D.essay[i]=a.value;$('#count').textContent=a.value.replace(/\s/g,'').length+' 字';save()};a.oninput()
}


const years=[115,114,112,111,110,109,108,107,105,1042,104,102,101,1002,100]
let year=years.includes(+D.year)?+D.year:115,pk=0,idx=1,P
const crossLink=()=>item('paper','跨考試企管（補充）','台電、國營聯招、鐵路佐級','crossPage()',1)
const yearName=y=>y>999?Math.floor(y/10)+' 年第二次':y+' 年',pname=k=>+k===1092?'郵政三法大意':k%10==0?paperNames[0]:+String(k).slice(0,3)>=110?paperNames[k%10]:k%10==1?'企業管理大意':'郵政法規'
function historyPage(){
 const y=years.includes(+year)?+year:115
 brush28({source:'0',year:String(y),mode:'paper'})
}

function openDeck(k,n){
 year=D.year=Math.floor(k/10);const selected=filter28.source==='0'&&+filter28.year===year&&filter28.mode==='paper'?filter28.subject:k%10;Object.assign(filter28,{source:'0',year:String(year),subject:selected,mode:'paper'});pk=k;P=D['p'+k]??={};save()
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
 capture14(sets[pk][idx-1]);P[idx]=j;mark(sets[pk][idx-1],papers[pk][2][idx][0].includes(j));save();paper(idx);showNote(sets[pk][idx-1],j);readWhy()
}

function readWhy(){let w=$('#why');if(w)w.scrollIntoView({block:'start'})}

function paperReport(k){
 let l=sets[k],p=D['p'+k]||{},m=l.filter((j,i)=>p[i+1]),b=l.filter((j,i)=>p[i+1]&&!Q[j][3].includes(p[i+1]))
 show(btn('‹ 刷題','historyPage()','minor')+'<h1>'+yearName(Math.floor(k/10))+' · '+pname(k)+'</h1>'+stats([[l.length-m.length,'未作答'],[m.length-b.length,'答對'],[b.length,'答錯']])+(m.length===l.length?signoff(l.length,l.length-b.length):'')+(m.length<l.length?btn('繼續作答','openDeck('+k+')'):btn('整份重練','start(sets['+k+'],'+l.length+',0,\'歷屆重練\',true)'))+(b.length?btn('重練錯題 '+b.length+' 題','start(['+b+'],'+b.length+',0,\'歷屆訂正\')','outline'):'')+'<h2>原卷作答紀錄</h2><p class="muted">點題號看題目與解析。重練成績另存於紀錄。</p><div class="wrap">'+l.map((j,i)=>btn((i+1),'openDeck('+k+','+(i+1)+')','num '+(p[i+1]?Q[j][3].includes(p[i+1])?'good':'bad':''))).join('')+'</div>',2)
}
function hint(k,i){
 let id=k+'-'+i
 return ({'1102-17':'第三人訂立契約須注意書面同意與約定保額。撤銷也要以書面通知保險人及要保人，電話通知不符法定形式。','1102-43':'先看第 7 條是否包含外文，再查第 41 條的罰鍰。應取得中華郵政公司同意，違反者的罰鍰範圍是新臺幣 2 萬至 10 萬元。','1102-13':'這題問的是存入款項的效力。第 5 條針對儲金、匯款行為有特別規定，不能把未成年人的其他契約規則直接套用。','1122-16':'以實收資本總額為基數，乘上 15%，勿使用保費收入。','1122-43':'郵政法第 38 條所列拘役或罰金屬刑罰。注意罰金和行政罰鍰不同。','1142-6':'此處核對郵政法第 4 條的定義，儲金和匯兌列入，勿自行加上壽險。','1141-50':'注意交易種類及索取資料的請求。第 5 條只供對照，跨境情形須一併查相關規定。','1011-1':specialControl,'1021-1':specialControl})[id]||lessons[k]?.[i-1]||''
}
const specialControl='題幹已經形成計畫，接著檢驗成果並修正，屬控制。例：目標 5 分鐘、實際 8 分鐘，超標 3 分鐘，調整排班再驗證。規劃是事前訂目標，組織是分配職責，領導則是激勵團隊。'
const names={'台':'台電 114','聯':'國營聯招 113'}
function source(q){
 if(q[6]===7)return q[0]+' · 專屬模擬題'

 if(q[6]===6&&Math.floor(q[8][0]/10)===109)return '郵局歷屆 · 109 年身障櫃台 · '+q[0]+' 第 '+q[8][1]+' 題'+(decks[q[8][0]][q[8][1]-1][7]?' · 材料改寫':'')
 if(q[6]===6)return '郵局歷屆 · '+yearName(Math.floor(q[8][0]/10))+' · '+q[0]+' 第 '+q[8][1]+' 題'+(decks[q[8][0]][q[8][1]-1][7]?' · 材料改寫':'')

 if(q[8]==='calc')return '自編 · 企業管理計算變式'
 if(q[6]===5)return '鐵路佐級 '+q[8][0]+' 年 · 原題 '+q[8][1]+(hold26.has(Q.indexOf(q))?' · 待複核':'')
 if(q[6]===4&&names27[q[8][0]])return names27[q[8][0]]+' · 考點改編自第 '+q[8][1]+' 題'
 if(q[6]===4&&['台112','聯英113'].includes(q[8][0]))return (q[8][0]==='台112'?'台電 112 年':'國營聯招 113 年英文')+' · 考點改編自第 '+q[8][1]+' 題'
 if(q[6]===4)return names[q[8][0]]+' · 改編自第 '+q[8].slice(1)+' 題'
 return '自編 · '+q[0]+' · '+['情境','觀念','應用','條文填空'][q[6]]
}
const ext=(u,t)=>'<a target="_blank" rel="noopener" href="'+u+'">'+t+' ↗</a>'
function crossPage(){
 const section=k=>{
 let l=quizIds.filter(i=>(Q[i][6]===4||Q[i][6]===5)&&Q[i][8][0]==k), paper=sources[k]
 return '<section class="card"><b>'+(names[k]||k+' 年 · 鐵路佐級')+'</b><p>'+l.length+' 題 · '+(k=='台'?'填充題改編為單選':k=='聯'?'企業概論考點改編':k==112?'原題附詳解':'原題附考點')+'<br>已練 '+l.filter(i=>log(i).n).length+' 題　正確率 '+rate(l)+'</p><div class="wrap">'+btn('依序練習','crossStart(\''+k+'\',false)','pill active')+btn('隨機 5 題','crossStart(\''+k+'\',true)','pill')+'</div><p>'+ext(paper[0],'看原卷')+(paper[1]?'　'+ext(paper[1],'考選部答案'):'')+'</p></section>'
 }
 show(btn('‹ 歷屆','historyPage()','minor')+'<h1>跨考試企管（補充）</h1><p>國營與鐵路考題，練同一個企管考點。</p>'+btn('混合練習 10 題',"start(quizIds.filter(i=>selected26.has(i)),10,0,\'企管詳解\')")+'<h2>國營事業 · 改編</h2>'+section('台')+section('聯')+'<details class="card"><summary>鐵路佐級 · 依年度練習</summary><p>鐵路人員佐級運輸營業類科。排除部分圖表、答案更正及辨識不全題，文字或排版疑義以考選部試卷為準。</p>'+Array.from({length:13},(_,i)=>section(112-i)).join('')+'</details>',2)
}
function crossStart(k,r){const l=quizIds.filter(i=>selected26.has(i)&&Q[i][8][0]==k).sort((a,b)=>Q[a][8][1]-Q[b][8][1]);start(l,r?5:l.length,0,'同科練習',!r)}
function lawCard(ref,open=false){
 if(!ref)return ''
 let [i,n]=ref.split(':'),[code,name,date,art]=laws[i],u='https://law.moj.gov.tw/LawClass/'
 if(!art[n])return ''
 if(i==10)return '<details class="law" '+(open?'open':'')+'><summary>郵務營業規章 第 '+n.replace('-',' 條之 ')+(n.includes('-')?'':' 條')+' · 查看條文</summary><small>民國 112 年 12 月 29 日版 · 請核對後續修訂</small>'+art[n].map(v=>'<p>'+esc(v)+'</p>').join('')+ext(code,'中華郵政 · 政府資料開放平臺')+'</details>'
 return '<details class="law" '+(open?'open':'')+'><summary>'+esc(shortNames[i])+' 第 '+n.replace('-',' 條之 ') +(n.includes('-')?'':' 條')+' · 查看條文</summary><small>'+articleDate(i,n)+'<br>全法最近'+([6,8].includes(+i)?'公布／發布':'修正')+'　'+date+'</small><p>'+esc(name)+'</p>'+art[n].map(t=>'<p>'+esc(t)+'</p>').join('')+'<p>'+ext(u+'LawSingle.aspx?pcode='+code+'&flno='+n,'核對法條')+'　'+ext(u+'LawHistory.aspx?pcode='+code,'查修法沿革')+'</p></details>'
}
function lawPage(i=0){
 let l=quizIds.filter(j=>Q[j][6]==3&&Q[j][7].split(':')[0]==i)
 show(btn('‹ 題庫','bank()','minor')+'<h1>法條速查</h1><select aria-label="選法規" onchange="lawPage(+this.value)">'+shortNames.map((v,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+(j>=9?'舊制 · ':j>=7?'延伸 · ':'')+v+'</option>').join('')+'</select><p>'+laws[i][1]+'</p><p class="muted">'+(i==10?'採用中華郵政 112 年 12 月 29 日版本，請另核對後續修訂。':'本條日期按全國法規資料庫沿革逐條整理，含全文修正、增訂及刪除。公布或發布日與生效日可能不同。資料整編截止民國 115/12/24。應試請再核對生效日與最新簡章。')+'</p>'+(l.length?btn('練這部法規 · 5 題','start(['+l+'],5,0,\'條文填空\')'):'')+'<p><input id="lookup" type="search" placeholder="輸入條號或關鍵字，如 13、催告" oninput="filterLaw('+i+',this.value)"></p><div id="articles"></div>',1);filterLaw(i,'')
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
function notesFor(q){return explanations19[q[5]]||''}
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
 if(explanations19[key])reason.push(explanations19[key])
 else if(tips17[key])reason.push(notes16[key][Number(a)-1])
 else if(old&&!e)reason.push(old)
 const background=!explanations19[key]&&!tips17[key]&&!old&&!e&&ref
 if(e&&!tips17[key]&&!explanations19[key])reason.push(e)
 if(ref){

  let extras=({'1141-34':['4:6'],'1141-43':['4:6'],'1141-48':['4:3'],'1142-2':['0:29'],'1142-6':['0:19','0:27','0:3'],'1142-10':['1:20'],'1142-11':['1:4'],'1142-41':['0:19'],'1142-42':['0:6','0:16'],'1142-44':['0:36','0:38','0:37'],'1142-45':['1:27'],'1142-50':['2:16'],'1142-52':['2:17','2:15','2:12'],'1142-56':['7:4'],'1152-1':['0:35','0:33'],'1152-6':['0:34','0:33'],'1152-12':['1:3','1:20'],'1152-14':['2:15'],'1152-16':['2:27'],'1152-17':['2:7'],'1152-18':['2:29'],'1152-41':['0:4'],'1152-46':['1:26'],'1152-48':['1:22','1:23'],'1152-49':['2:22'],'1151-44':['4:3'],'1152-52':['2:15','2:16'],'1102-43':['0:41'],'1102-4':['0:3'],'1102-17':['2:8'],'1052-8':['0:19'],'1002-7':['0:6'],'1101-41':['4:3'],'1122-43':['0:11'],'1042-42':['0:38']})[key]||[]
  extras=[...extras,...({"1002-2": ["0:6"], "1012-4": ["0:6"], "1072-15": ["0:6"], "1102-4": ["0:6"], "1022-3": ["0:6"], "1052-11": ["0:6"], "1072-3": ["0:6"], "1082-14": ["0:6"], "10422-6": ["0:6"], "1102-7": ["0:6"], "1002-3": ["0:15"], "1042-3": ["0:4"], "1102-42": ["0:4"], "1002-4": ["0:16"], "1022-4": ["0:16"], "1042-43": ["0:16"], "1052-15": ["0:16"], "1072-2": ["0:16"], "1082-11": ["0:16"], "1042-1": ["0:3"], "1022-45": ["1:4"], "1002-45": ["1:4"], "1012-16": ["1:4"], "1052-24": ["1:4"], "10022-46": ["1:4"], "10422-10": ["1:4"], "1102-9": ["1:4"], "1042-13": ["1:26"], "10422-15": ["1:26"], "10422-45": ["1:26"], "1002-16": ["1:23"], "1012-9": ["1:23"], "1042-45": ["1:23"], "1072-28": ["1:23"], "1082-25": ["1:23"], "10422-12": ["1:23"], "1002-46": ["1:29"], "1022-11": ["1:29"], "1052-33": ["1:29"], "1052-31": ["1:29", "1:27"], "1022-15": ["1:27"], "1022-46": ["1:27"], "1042-10": ["1:27"], "1082-35": ["1:27"], "1102-46": ["1:27"], "10022-47": ["1:27"], "1022-17": ["2:5"], "1022-22": ["2:4"], "10422-17": ["2:6"], "1012-49": ["2:14"], "1022-20": ["2:14"], "10022-24": ["2:14"], "10422-21": ["2:14"]}[key]||[])]
  if(related21[key])extras=related21[key]
  if(lawLessons20[key])extras=lawLessons20[key].refs.slice(1)
  let oldrule=ref.startsWith('10:')||ref.startsWith('9:')
  append='<p class="muted">'+(lawLessons20[key]?'相關條文 · 點開看收錄版本':oldrule?'舊制題 · 依關鍵字配對相關規章，請核對適用條次及版本。':'依當年答案計分，法規版本可能不同。')+'</p>'+[...new Set([ref,...extras])].map(x=>lawCard(x,false)).join('')
  if(ref==='0:46'&&lawLessons20[key])append+='<p>'+ext('https://www.president.gov.tw/Page/294/34331?DTitle=%E4%BF%AE%E6%AD%A3%E9%83%B5%E6%94%BF%E6%B3%95','總統府公報 · 舊郵政法第 46 條')+'</p>'
 }else if(s==='英文'&&e&&(!row[0]||row[0].includes('['+i+']'))){
  let f=row[0]||t
  if(row[0])f=f.replace(/\[(\d+)\]/g,(_,n)=>{let a=papers[k][2][n][0];return decks[k][n-1][+a[0]+1]})
  else f=f.replace(/_+/g,()=>o[+a[0]-1])
  append='<details><summary>看完整英文'+(row[7]?' · 材料改寫':'')+'</summary><p>'+esc(f)+'</p></details>'
 }else{
  
  if(row[0])append='<details class="pass"><summary>回看題組'+(row[7]?' · 改寫':'')+'</summary><p>'+esc(row[0])+'</p></details>'
 }
 if(background){
  append='<p class="muted">本題依當年答案計分，逐題解析尚待核對。下方為相關條文索引，請留意適用年度。</p>'+(plain15[ref]?'<details><summary>條文背景補充</summary><p>'+esc(plain15[ref])+'</p></details>':'')+append.slice(append.indexOf('</p>')+4)
 }
 if(['1012-10','1072-27','1082-24','1012-46','1002-15'].includes(key))append+=ext('https://www.post.gov.tw/post/internet/Customer_service_2/index.jsp?ID=16020402&defaultAllOpen=1&sn=B5586F61-54EE-457C-BB46-9ED21B5B5184','中華郵政 · 存簿開戶說明')
 if(key==='1122-60')append+='<details class="law"><summary>虛擬資產服務商核身規定 · 第 3 條</summary>'+ext('https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380268&flno=3','全國法規資料庫')+'</details>'
 if(key==='1122-43')append+='<p>'+ext('https://svc.tabf.org.tw/_File/Download/114post01/HistoryPaper/14952354025.pdf','核對 112 年原卷第 43 題')+'</p>'
 if(key==='1141-50')append+='<details class="law"><summary>外匯匯款 · 查看央行規範</summary>'+ext('https://www.law.cbc.gov.tw/Law/ArticleContentShow?LawID=LA04C008011','中央銀行 · 銀行業辦理外匯業務作業規範')+'</details>'
 if(key==='1142-32')append='<details class="law"><summary>網路借貸平臺 · 查看指導原則</summary>'+ext('https://www.fsc.gov.tw/uploaddowndoc?file=news%2F202310191505300.pdf&filedisplay=%E7%B6%B2%E8%B7%AF%E5%80%9F%E8%B2%B8%E5%B9%B3%E8%87%BA%E6%A5%AD%E5%8B%99%E4%BA%8B%E6%A5%AD%28P2P%29%E6%8C%87%E5%B0%8E%E5%8E%9F%E5%89%87%28%E6%96%B0%E8%81%9E%E7%A8%BF%E9%99%84%E4%BB%B6%29.pdf&flag=doc#page=3','金管會 · 112 年 10 月附件（PDF）')+'</details>'
 if(key==='1152-55')append='<details class="law"><summary>GDPR 第 22 條 · 查看條文</summary>'+ext('https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng#art_22','歐盟法規資料庫 · Article 22')+'</details>'
 if(key==='1152-38')append='<details class="law"><summary>股權群眾募資 · 核對投資限額</summary>'+ext('https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL076790&FLNO=26','證交所法規分享知識庫 · 第 26 條')+'</details>'
 if(key==='1152-31')append='<details class="law"><summary>保險業設立許可及管理辦法 第 29 條之 1 · 查看條文</summary>'+ext('https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0390079&flno=29-1','全國法規資料庫 · 第 29 條之 1')+'</details>'
 if(key==='1151-45')append='<details class="law"><summary>認定標準 第 2 條 · 查看條文</summary>'+ext('https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0030048','重要政治性職務之人與其家庭成員及有密切關係之人範圍認定標準')+'</details>'
 return feedback(q,v,reason,append)
}
function feedback(q,v,points,extra){
 const [s,t,o,a,e,g,kind,ref]=q,ok=a.includes(v),wrongPick=v&&!ok
 let keys=[...a].map(d=>abc[d-1]),title=ok?'✓ 答對了':wrongPick?'妳選了 '+abc[v-1]:'未作答'
 let correct=[...a].map(d=>'<div class="rightAnswer"><b>'+abc[d-1]+'</b><span>'+esc(o[d-1])+'</span></div>').join('')
 let why=points.filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join('')
 let compare=''
 if(wrongPick&&/不正確|錯誤|不符合|何者非|不屬|不是|\bNOT\b|\bEXCEPT\b/.test(t))compare='<p class="caution">留意否定詞，題目要找的是例外。</p>'+compare
 let cue=kind===6&&supplement15[q[8][0]]?decks[q[8][0]][q[8][1]-1][6].split('|')[0]:''
 if(tips17[g])cue=tips17[g]
 if(g==='1051-13')cue='高層定方向，中階接上下，基層帶現場。'
 if(!cue&&kind!==3&&why&&!explanations19[g]&&!ref){
  
  const tips=[
   [/管理職能|管理功能|企業管理(控制|領導|規劃|組織)$|「控制」|「規劃」/,'定目標是規劃，分工是組織，帶人是領導，比對落差再修正是控制。'],
   [/產品生命週期|衰退期|成熟期|導入期|成長期/,'成長變慢，銷量可能還在升。衰退看銷量持續下滑。'],
   [/損益兩平|損益平衡/,'先算每件能攤多少固定成本，再用固定成本除以它。'],
   [/工作豐富化|工作擴大化/,'擴大看工作項目，豐富看自主權。'],
   [/訂購點|訂購量/,'訂購點問何時補貨，訂購量問一次買多少。'],
   [/SWOT|優勢 S|劣勢 W/,'優劣看內部，機會與威脅看外部。'],
   [/毛利率|成本加成/,'毛利率＝毛利÷售價，成本加成率＝毛利÷成本。'],
   [/雙因子|赫茲伯格/,'保健因素減少不滿，激勵因素增加滿足。'],
   [/速動比率/,'看快速還款能力，先從流動資產扣掉存貨和預付款。'],
   [/市場滲透|市場開發|產品開發/,'舊品找新客群是市場開發，新品給老客群是產品開發。']
  ]
  if(s==='企業管理'&&groups[g])cue=tips.find(([re])=>re.test(g))?.[1]||''
  if(s==='企業管理'&&q[8]==='calc'&&/毛利率|成本加成/.test(t))cue='毛利率＝毛利÷售價，成本加成率＝毛利÷成本。'
 }
 const reverse18=kind===6&&(notes16[g]||explanations19[g])&&a.length===1&&/何者錯誤|何者為錯|何者非屬|不包含下列|何者不屬|非屬|何者並非|何者不是|不包括下列|何者無須|何種情形時，無須|不宜於下列|「不適用」|何者非金融|\bNOT\b/.test(t)
 if(reverse18||g==='1121-34')compare=''
 if(g==='1122-43')correct='<p class="caution"><b>原卷用語有疑義</b>　按 B 計分。交通部不能判處拘役或罰金，請勿照背選項。</p>'+correct
 if(lawLessons20[g]?.legacy)correct+='<p class="caution"><b>舊題提醒</b>　這題按當年答案計分。複習時，先看看下方的版本差異。</p>'
 const takeaway=cue?'<p class="cue15"><b>'+(why?'這樣記':'解題提示')+'</b>　'+esc(cue)+'</p>':''
 return '<section id="why" class="card feedback '+(ok?'good':'bad')+'" role="status"><div class="row"><b>'+title+'</b><small>'+(kind===6?'當年答案':'正解')+' '+keys.join('、')+'</small></div>'+correct+(reverse18?'<p class="caution">題目要找錯誤或例外。選對了，仍要記住正確的說法。</p>':'')+takeaway+(why?'<h3>怎麼判斷</h3>'+why:'')+compare+comparison16(q,v)+extra+'</section>'
}

function teach(j,v,order=[0,1,2,3]){
 if(Q[j][6]===7)return feedback(Q[j],v,[Q[j][4]],lawCard(Q[j][7],false))

 if(Q[j][6]===6)return course(Q[j],v)

 let q=Q[j]
 if(order.some((k,i)=>k!==i)){
 const orig=q;q=[...orig];q[2]=order.map(k=>orig[2][k]);q[3]=String(order.indexOf(+orig[3]-1)+1)
 if(v)v=order.indexOf(v-1)+1
 q.optionOrder27=order
 }
 let [s,t,o,a,e,g,type,ref,extra]=q,rows=groups[g],yes=v==a,k=g.slice(s.length),why=e,more=''
 if(rows){
 let r=rows.find(x=>x[0]===k)
 if(r&&type!==2)why=r[0]+'的判斷重點是「'+r[1]+'」。\n'+(s==='英文'?'完整例句':'實際例子')+'　'+r[2].replace('___',r[0])


 ref=({持續審查:'4:5',辨識實質受益人:'4:3'})[k]||related[k]
 }else if(j>=232&&j<249){why+='\n'+special[j-232];ref=basics[j-232]}
 if(type===5&&!why)why=notesFor(q)
 if(type>=4){let [url,key]=sources[extra[0]];more='<p>'+source(q)+'<br>'+ext(url,type===4?'參考試卷（非本題原文）':'原始試卷')+(key?'　'+ext(key,'原卷答案'):'')+'</p>'}
 if(hold26.has(j))return '<section id="why" class="card feedback" role="status"><h3>本題待複核</h3><p>依原卷答案計分：'+abc[+Q[j][3]-1]+'。保留既有作答與原卷，尚待核對解析，不作為現階段自動出題。</p>'+more+'</section>'
 if(type==3)why=gap19(q)

 
 return feedback(q,v,[why],lawCard(ref,false)+more)
}

if(D.r?.end&&D.r.end<=Date.now())finish(false);else home()
setInterval(()=>{if(D.r?.end&&D.r.end<=Date.now()&&!document.hidden)finish(false)},1000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&D.r?.end&&D.r.end<=Date.now())finish(false)})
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
