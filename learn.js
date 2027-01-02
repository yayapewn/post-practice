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
 {t:'企管與洗錢防制',units:[0,1],w:35,desc:'企業管理大意、洗錢防制法大意',slot:'16:10–17:10'},
 {t:'郵政三法與金融科技',units:[2,3,4,5],w:35,desc:'郵政法、郵政儲金匯兌法、簡易人壽保險法、金融科技知識',slot:'13:00–14:00'}
]
const trackOf=j=>tracks.findIndex(t=>t.units.includes(subs.indexOf(Q[j][0])))
function inCounter(j){
 const [s,t,o,a,e,id,k,ref,p]=Q[j]
 if(!/^[1-4]$/.test(a)||/郵件處理規則|郵務營業規章/.test(t)||[4,5].includes(k))return false
 if(k===3)return +ref.split(':')[0]<=6
 if(k!==6)return k<3
 if(![110,111,112,114].includes(Math.floor(p[0]/10))||/^(9|10):/.test(ref))return false
 if(s===subs[1]&&p[0]!==1141)return false
 if([2,3,4].includes(subs.indexOf(s))&&p[0]!==1142)return false
 return true
}
const core=quizIds.filter(inCounter),coreSet=new Set(core),practice=core.filter(j=>Q[j][6]<3)
const pools=tracks.map((t,i)=>core.filter(j=>trackOf(j)===i))
function phase(date=day()){
 return date<'2027-02-01'?['打好基礎',30,0]:date<'2027-03-01'?['熟悉歷屆',50,1]:date<'2027-03-15'?['考前總複習',20,2]:date<'2027-03-21'?['輕鬆回顧',10,3]:date==='2027-03-21'?['瑜瑜，今天安心應考',0,4]:['自由練習',10,5]
}
function planHome(){
 const [label,count,p]=phase(),n=D.days[day()]||0,goal=D.personalGoal?D.goal:count
 const hint=p===4?'深呼吸，帶著平常的節奏出發。':n>=goal?'今天練了 '+n+' 題，辛苦了 ♡':label+' · 已練 '+n+' 題，建議 '+goal+' 題'
 return '<div class="row"><h2>'+ (p===4?label:'今日練習')+'</h2>'+btn('讀書安排 ›','planPage()','minor')+'</div><small>'+hint+'</small><div class="sizes">'+[5,10,20].map(x=>btn(x+' 題','quickRound('+x+')',x===10?'primary':'outline')).join('')+'</div>'
}
function planPage(){
 const p=phase()[2]
 show(btn('‹ 首頁','home()','minor')+'<h1>櫃台業務 · 讀書安排</h1><p>優先安排待複習、沒把握和常考弱項，也會挑同考點的新題。每次練一小組就好。'+(p===4?'今天安心應考，憲憲替妳加油。':'')+'</p>'+[
 ['1/2–1/31','打好基礎 · 每天 30 題','先看觀念和法條，再用題目確認自己懂了什麼。','quickRound(10)'],
 ['2/1–2/28','熟悉歷屆 · 每天 50 題','選近年題練手感，留意題幹裡的例外。','historyPage()'],
 ['3/1–3/14','考前總複習 · 每天 20 題','先訂正弱項。有整段時間時，試著完成三節模考。','exam()'],
 ['3/15–3/20','輕鬆回顧 · 每天 10 題','看看收藏和曾經卡住的題目，早點休息。','review()']
 ].map(([date,t,h,f],i)=>item(i===2?'time':'book',(p===i?'目前 · ':'')+date+'<br>'+t,h,f,i)).join('')+btn('調整每日題數','record()','minor')+item('pen','短文練筆','每週挑一題，練習寫出觀點、例子與結尾。','essay(0)')+examInfo(),0)
}
const reserved14=[["6", "閱讀推論", "「她把常見問題印在號碼牌背面。月底統計，詢問次數減少，平均候時卻沒縮短。」依文意，何者有直接證據支持？", "來客人數下滑", "詢問減少未伴隨候時縮短", "承辦人數不足", "印刷費高於效益", "2", "兩項觀察可以並列，不能據此判定原因。人數、成本與人力配置都未提供，不能自行補成結論。"], ["7", "英文文法", "By the time the branch opened yesterday, the courier ___ the documents at the front desk.", "leaves", "has left", "had left", "will leave", "3", "opened 是過去的時間點，文件在開門前就已放好。兩個過去動作中較早完成的動作用 had 加過去分詞，leave 的過去分詞為 left。"], ["7", "英文詞彙", "Please ___ your receipt until the refund appears on your statement.", "retain", "resign", "recruit", "reduce", "1", "until 表示保留到退款入帳為止。retain 是保留，resign 是辭職，recruit 是招募，reduce 是減少，後三者都不符合收據的用途。"], ["0", "管理功能", "主管先訂下等候八分鐘的標準。月底發現實際平均為十一分鐘，便查找瓶頸並調整流程。最後比對與修正屬於哪項管理功能？", "規劃", "組織", "領導", "控制", "4", "標準在事前就訂好了。最後一步把實績與標準比較，找出三分鐘差距再修正，屬控制。若問最初設定目標，才是規劃。"], ["0", "損益兩平", "某服務每筆收 85 元，每筆變動成本 55 元，每月固定成本 54,000 元。收支恰好相抵時，每月應完成幾筆？", "900", "1800", "1200", "2700", "2", "每筆能分攤固定成本的金額是 85 減 55，等於 30 元。54,000 除以 30 得 1,800 筆，驗算總收入和總成本皆為 153,000 元。"], ["1", "確認客戶身分", "有人希望用別名建立金融業務關係，主張只辦小額業務。依金融機構防制洗錢辦法，何者正確？", "主管核准即可", "限額後可匿名", "不得以假名建立關係", "首次交易可用假名", "3", "第 3 條把匿名或假名往來列為禁止事項。交易門檻另有用途，不能拿來免除建立業務關係時的身分確認。", "4:3"], ["2", "郵件分類", "同事整理「函件」清單，列出郵簡、包裹、明信片及小包。依郵政法第 4 條，哪一項應移出清單？", "郵簡", "包裹", "明信片", "小包", "2", "小包雖能裝物品，法定分類仍歸入函件。包裹另列，判題時要按法定名稱區分，不能只看內容物。", "0:4"], ["4", "保險費", "簡易人壽保險的保險人想向要保人追討保險費。依簡易人壽保險法第 12 條，哪種方式受明文禁止？", "提起訴訟請求交付保費", "提供繳費通知", "說明繳費管道", "提醒繳費期限", "1", "第 12 條限制的是以訴訟請求保險費。不要把這項限制擴大為不能通知或催告，保費未繳對契約效力的影響還要另查相關條文。", "2:12"], ["5", "雲端運算", "金融機構租用虛擬主機，自行安裝作業系統、資料庫與應用程式。供應商主要提供哪一層服務？", "SaaS", "PaaS", "BaaS（銀行即服務）", "IaaS", "4", "判斷誰管理作業系統。客戶自己維護系統，只向外租基礎運算資源，符合 IaaS。PaaS 連平台環境也代管，SaaS 則直接使用軟體。"], ["5", "生物辨識", "本人使用人臉驗證，因光線不足而被系統判為他人。此例最直接影響哪一指標？", "錯誤接受率", "交易周轉率", "錯誤拒絕率", "資本適足率", "3", "本人遭拒是錯誤拒絕。冒名者通過才是錯誤接受。先分清受測者身分，再核對系統結果。"], ["6", "閱讀推論", "「好的指引像扶手，需要時伸手就能碰到，卻不替人走路。」這句話最強調何者？", "協助應保留自主性", "標準化可取代判斷", "凡事都應代辦", "熟練後不得求助", "1", "扶手提供支持，走路的仍是使用者。後半句排除全程代辦，前半句也沒有禁止熟練的人求助。"], ["7", "英文文法", "Neither the manager nor the two assistants ___ available at the moment.", "is", "was", "has been", "are", "4", "neither A nor B 連接主詞時，動詞通常與較近的 B 一致。此處是複數 assistants，且 at the moment 表示現在，所以選 are。"], ["7", "英文閱讀", "Notice: Parcels collected after 4 p.m. on Friday will be dispatched on Monday. A parcel is collected at 4:20 p.m. on Friday. What does the notice establish?", "It will arrive on Friday.", "It will be sent on Monday.", "It will arrive on Monday.", "It must be collected again.", "2", "4:20 晚於四點，符合公告條件。dispatch 指寄發，並未保證送達日期，也沒有要求重新收件。"], ["0", "產品生命週期", "某服務連三年使用量為 80、110、112 萬次，市場已趨飽和，企業主要靠差異化維持市占。最符合哪個階段？", "導入期", "成長期", "成熟期", "衰退期", "3", "使用量仍上升，但增量由 30 萬縮至 2 萬。市場飽和與成長放緩共同支持成熟期，不能把成長變慢誤認為銷量下降。"], ["0", "存貨管理", "某據點每個工作日平均使用 42 個紙箱，補貨需 6 個工作日，另留安全存量 36 個。連續盤存下，存貨位置降至多少個應下單？", "216", "252", "288", "324", "3", "前置期間需求為 42 × 6 ＝ 252 個，還要加 36 個安全存量。252 只夠平均需求，216 則誤把安全存量扣掉。"], ["1", "持續審查", "已往來多年的客戶，其身分與背景資訊發生重大變動。依金融機構防制洗錢辦法，應採取何種作法？", "等客戶結清後再審查", "僅新客戶需審查", "一定等到年度定期審查", "將重大變動視為審查時機", "4", "第 5 條的持續審查兼有定期與事件觸發兩種時機。已知重大變動時要檢視既有資料是否足夠，不能一律等到下個固定日期。", "4:5"], ["2", "郵件補償", "快捷郵件遞送延誤，寄件人僅就延誤請求補償。依郵政法第 29 條第 1 項第 3 款，須查明何事？", "內裝物價值超過郵資", "延誤係中華郵政公司過失所致", "收件人已支付郵資", "寄件人已另辦保價", "2", "該款處理限時及快捷郵件的延誤，要查明延誤原因。保價與物品價值涉及別的問題，不能代替過失要件。", "0:29"], ["3", "立法目的", "某份簡報要在「郵政儲金匯兌法第 1 條」下列出一項明文立法目的。哪句最合適？", "鼓勵國民儲蓄並促進資本形成", "制定印花稅率", "統一各銀行的存款利率", "規範快遞車輛路線", "1", "先看規範對象是儲金與匯兌。第 1 條兼顧儲蓄、資本形成、便利與安全，並未授權統一銀行利率，也不處理稅率或運輸路線。", "1:1"], ["5", "開放銀行", "顧客授權記帳服務透過銀行指定介面讀取交易明細，不授權轉帳。此模式最符合何者？", "工作量證明", "現金代收", "封閉式電子票證", "開放銀行 API", "4", "重點在授權範圍與標準介面。讀取資料不代表取得付款權限，區塊鏈共識和票證都無法解釋這種分項授權。"], ["5", "人工智慧", "研究人員用已標記「詐騙」與「正常」的歷史交易訓練模型，預測新交易的類別。屬何種方法？", "非監督式分群", "監督式分類", "資料壓縮", "隨機抽樣", "2", "訓練資料已有正確類別，模型從標記學習。若只有交易特徵，要自行找相似群體，才更接近非監督式分群。"], ["6", "閱讀推論", "「公告寫得愈短，來電卻愈多。原來刪去的那行，正是大家想知道的例外。」作者最可能同意何者？", "例外應一律另行收費", "來電多表示服務更好", "文字精簡仍須保留關鍵條件", "公告應盡量增加字數", "3", "來電增加的原因是漏掉必要條件，不能推出文字愈多愈好。重點是資訊是否完整，以及讀者能否據以判斷。"], ["7", "英文文法", "The clerk suggested ___ a copy of the receipt for future reference.", "keeping", "to keep", "keep", "kept", "1", "suggest 後面直接接動作時可用動名詞 keeping。也能用完整的 that 子句，但此處沒有子句主詞，不能直接接 to keep。"], ["7", "英文詞彙", "The second notice replaces the first one. Which word is closest in meaning to replaces here?", "confirms", "delays", "supersedes", "copies", "3", "supersede 表示新文件取代舊文件。confirm 是確認，delay 是延後，copy 是複製，都沒有舊版被取代的意思。"], ["0", "激勵理論", "主管承諾達成目標就能獲獎。員工相信自己能達標，也渴望獎品，卻不相信主管會兌現。按期望理論，哪項最弱？", "努力帶來績效的期望", "績效帶來報酬的工具性", "報酬對自己的價值", "完成工作所需的技能", "2", "員工相信努力能有成果，且重視獎品。斷在績效與獎勵之間，代表工具性低。把努力、績效、報酬依序連起來即可判斷。"], ["0", "管理功能", "主管把窗口工作分成諮詢、收件與覆核，並明訂各職位可以核准的事項。最直接屬於哪項管理功能？", "控制", "領導", "規劃", "組織", "4", "題幹的動作是分工與授權，兩者都在建立工作結構。規劃著重目標與方案，領導著重激勵，控制則需比較實績與標準。"], ["1", "確認客戶身分", "客戶辦理數筆顯有關聯的臨時性交易，單筆均低於身分確認門檻，合計已達法定門檻。依金融機構防制洗錢辦法第 3 條，如何判斷？", "合計已達門檻，應確認身分", "僅看最大一筆", "必須每筆都達門檻", "等年度結算才合計", "1", "關鍵是交易顯有關聯，這時須考慮合計金額。若只看單筆，會漏掉條文明定的合併判斷條件。", "4:3"], ["2", "郵費與郵票", "中華郵政公司已擬訂新郵票的式樣、圖案及價格。依郵政法第 16 條，報請主管機關層轉後，由何機關核定？", "立法院", "行政院", "考試院", "地方政府", "2", "把擬訂、層轉、核定分開。公司負責擬訂，主管機關負責層轉，最後由行政院核定；題目只問最後一站。", "0:16"], ["2", "郵件補償", "某保價郵件一部毀損，收件人收下剩餘部分並聲明保留求償權。依郵政法第 29 條，何者正確？", "收下即一律放棄權利", "須等全部遺失才可請求", "僅主管機關能請求", "收件人得依該情形行使求償權", "4", "第 2 項另列收件人能行使權利的情形。本例同時具備一部毀損、收受其餘部分及聲明保留，無須把另一款的授權證據也當成必要條件。", "0:29"], ["5", "支付科技", "手機付款時，商店收到替代卡號的代碼，原始卡號未直接交給商店。此設計最符合何種技術？", "代碼化（Tokenization）", "光學辨識", "資料分群", "語音辨識", "1", "代碼化用替代值降低原始卡號在交易環境中的暴露。辨識技術負責讀取或判別資料，分群則找相似樣本，目的都不同。"], ["5", "資訊安全", "某系統原本只用密碼登入。再增加下列哪一項，最明確構成兩種不同類別的驗證因素？", "再輸入一組固定密碼", "回答兒時住址", "以指紋辨識本人", "再輸入自訂提示答案", "3", "密碼、住址與提示答案都屬知識因素。指紋屬生物特徵，和密碼分屬兩類。要看因素種類，不能只數輸入次數。"]].map(([u,name,t,a,b,c,d,key,e,ref],i)=>Q.push([subs[+u],t,[a,b,c,d],key,e,'cold14-'+i,7,ref,name])-1)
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
 if(k===7)return p
 if(u===7){
 if(k===6)return p[1]<=18?'英文詞彙':p[1]<=25?'英文文法':p[1]<=30?'克漏字':'英文閱讀'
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
for(const j of [...core,...reserved14,...[110,111,112,114].flatMap(y=>[0,1,2].flatMap(i=>sets[y*10+i]))]){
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
 (hot?'<p class="muted examHint">統計已收錄的 110、111、112、114 年 12 份卷。每題依題幹、法條或題型推定一個考點，依出現年數、題數排序，可展開核對。僅列有對應練習的細項，分類可能有誤。</p>':seenStats14()+'<p class="muted">優先列出答錯、漏答或標記沒把握的題目。再練時答對且沒有標記，就會移出清單。</p>')+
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
function quickRound(n){start(selectRound(n),n,0,'今日練習',true)}
function recap(n=15){
 const weak=recommendations().weak
 const weakList=weak?pick(core.filter(j=>Q[j][0]===weak.s),4):[]
 const list=[...new Set([...recommendations().queue.slice(0,7),...starredIds().filter(j=>coreSet.has(j)).slice(0,4),...weakList,...selectRound(n,2)])].slice(0,n)
 start(list,n,0,'考前總複習',true)
}
function bankTracks(){
 return tracks.map(({t,w,units,desc},i)=>`<details class="card group13"><summary>${t} · ${w}%<small>${desc}</small></summary>
 ${units.map(u=>item('book',subs[u],scope(u).length+' 題 · 正確率 '+rate(scope(u)),'subject('+u+')',i)).join('')}
 ${i===0?item('pen','短文寫作','練習構思與自評','essay(0)'):''}
 ${i===1?'<small>洗錢防制含母法、金融機構防制洗錢辦法，以及銀行與保險郵政機構的內控稽核規定。</small>':''}</details>`).join('')
}
function trackStats(){
 return '<h2>櫃台業務 · 三科進度</h2><div class="card">'+pools.map((list,i)=>{
 const done=list.filter(j=>log(j).n).length
 return '<strong>'+tracks[i].t+' · '+tracks[i].w+'%</strong><br><small>已練 '+done+' / '+list.length+'　正確率 '+rate(list)+'</small>'+meter(done,list.length)
 }).join('')+'<small>上方為練習覆蓋率與答對率。加權成績請看模考報告。</small></div>'+seriesCard()
}
let page=0,T,mode=0
const tabs=['首頁','題庫','歷屆','總複習','紀錄'],paperNames=['國文與英文','企管與洗錢防制','郵政三法與金融科技']
function show(h,p=-1,top=true){
 clearInterval(T);page=p;main.innerHTML=h;document.body.classList.toggle('taking',!!main.querySelector('.choice'))
 $('header').innerHTML=btn(icon('journal')+' 瑜瑜的練習簿','go(0)','brand')+btn(icon('palette')+'風格','stylePicker()','lookBtn')
 nav.hidden=p<0;nav.style.display=p<0?'none':'flex';nav.innerHTML=tabs.map((t,i)=>btn(icon(['home','book','paper','redo','chart'][i])+t,'go('+i+')',i==p?'on':'')).join('')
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
 if(note){let el=document.createElement('aside');el.className='softNote';el.innerHTML=(note.includes('郵戳')?'<span class="seal" aria-hidden="true">瑜 ♡</span>':icon('mail'))+'<span>'+note+'</span>';$('#why .rightAnswer')?.after(el)}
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
 <div class="quick">${planHome()}</div>
 <div class="grid shortcuts">${[['star','我的收藏',starredIds().length+' 題','collection()'],['redo','總複習',wrong().length+' 題錯題','review()'],['paper','歷屆試題','依年份選題','historyPage()'],['book','分科練習','三大考科','bank()'],['time','模擬考試','三節加權','exam()'],['pen','短文練習','動筆寫一篇','essay(0)']].map(([ic,t,u,f],i)=>btn('<span class="tile c'+[1,3,0,2,2,0][i]+'">'+icon(ic)+'</span><span>'+t+'<small>'+u+'</small></span>',f,'shortcut')).join('')}</div>
 <div class="row footlinks">${btn('法條速查','lawPage()','minor')}${btn('操作教學','tutorial()','minor')}</div><footer class="made">憲憲為瑜瑜做的練習平台 <span>♡</span><small>2027 郵局內勤 · 照片與進度保存在此瀏覽器</small></footer>`,0)
}
function smartLinks14(){return '<div class="bar links14">'+btn('我的弱點','insights14()','outline')+btn('歷屆高頻','insights14(true)','outline')+'</div>'}
function review(){
 let {missed,queue,weak}=recommendations(),unsure=queue.filter(i=>log(i).unsure),later=queue.filter(i=>!log(i).wrong&&!log(i).unsure)
 let row=(ic,name,arr,i)=>item(ic,name,arr.length?arr.length+' 題 · 每輪最多 20 題':'尚無題目',arr.length?'start(['+arr.slice(0,20)+'],'+Math.min(arr.length,20)+',0,\''+name+'\',true)':'void 0',i).replace('<button ',arr.length?'<button ':'<button disabled ')
 show('<h1>考前總複習</h1>'+smartLinks14()+btn('開始總複習 · 15 題','recap()')+'<p class="muted examHint">錯題、沒把握和到期題優先，再配合收藏與個人弱項。</p>'+(unsure.length?row('lamp','沒把握再練',unsure,1):'')+row('redo','錯題重練',missed,3)+row('time','間隔複習',later,2)+item('star','我的收藏',starredIds().length+' 題 · 查看清單','collection()',1)+(weak&&weak.score<1?'<h2>可以再看看的科目</h2>'+item('target',weak.s+' · 練 5 題','已答 '+weak.n+' 次，正確率 '+Math.round(weak.score*100)+'%','trainWeak()'):weak?'<p class="muted">目前已練滿 5 次的科目都全對，可以挑戰歷屆題。</p>':'<p class="muted">同一科累計作答 5 次後，這裡會推薦加強科目。</p>')+'<details class="card"><summary>怎麼安排複習？</summary>答錯的題目會先放進錯題，累計錯得越多越優先。答對後，依連續答對次數，間隔 1、3、7、14、30 天再複習。</details>',3)
}

function bank(){
 show(`<h1>櫃台業務 · 分科練習</h1><input type="search" placeholder="搜尋題目或關鍵字" oninput="findQ(this.value)" aria-label="搜尋題目"><div id="hits"></div><div class="wrap">${['全部','近年歷屆','自編題'].map((x,i)=>btn(x,'mode='+i+';bank()','pill '+(mode==i?'active':''))).join('')}</div>${bankTracks()}<h2>專項練習</h2>${item("book","法條速查與填空","關鍵字與條號查詢","lawPage()")}${item('chart','企管計算特訓','10 種公式 · 每次各練一題',"start(quizIds.filter(i=>Q[i][8]==='calc'),10)",2)}${crossLink()}`,1)
}
function findQ(t){$('#hits').innerHTML=t.trim()?subs.flatMap((s,i)=>scope(i)).filter(i=>Q[i].slice(0,3).join().toLowerCase().includes(t.trim().toLowerCase())).slice(0,50).map(i=>item('book',esc(Q[i][1]),source(Q[i]),'start(['+i+'],1,0)')).join('')||'找不到符合的題目。':''}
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
 return '<details class="card"><summary>116 年櫃台業務 · 考試說明</summary>筆試日期 2027/3/21，每節 60 分鐘。'+order13.map(i=>'<p>'+tracks[i].slot+'　'+tracks[i].t+' '+tracks[i].w+'%</p>').join('')+'<p>依 116 年簡章第 11、18–19、24、29–30 頁。題量與單題配分參考 114 年試卷，實際依當天試卷為準。本站不含身分加分與口試。</p>'+ext('https://svc.tabf.org.tw/116post02','甄試專區')+'　'+ext('https://byone.tkb.com.tw/file/examList/20261231150020287155.pdf','簡章副本')+'</details>'
}
function examList(i){
 if(i===0){
 const k=shuffle([1140,1120,1110,1100]).sort((a,b)=>sets[a].filter(j=>log(j).n).length-sets[b].filter(j=>log(j).n).length)[0]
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
 show('<h1>櫃台模擬考</h1>'+seriesCard()+(active?btn('繼續計時作答','play()'):(!D.series||D.series.done.length===3?btn('開始三節模考','beginExam(2,true)'):''))+
 '<p class="muted examHint">各節獨立計時 60 分鐘，交卷後可休息。離開頁面仍會倒數。點開始即計時。</p>'+
 freshCard14()+'<h2>單科練習</h2>'+order13.map((i,k)=>item(['pen','chart','book'][i],tracks[i].t+' · '+tracks[i].w+'%',['35 題＋短文 1 篇','企管 30 題、洗防 20 題','郵政三法、金融科技各 30 題'][i],'beginExam('+i+',false)',k)).join('')+
 item('time','20 分鐘小考','三科混合 20 題 · 每題等分',"start(selectRound(20),20,20,'綜合小考',true)")+
 '<p class="muted">陌生題為專屬自編題，平日不出題。三節模考選擇題取自近年歷屆，部分閱讀材料改寫。法規以 114 年試題為主，依原卷答案批改，可能重複出現。短文為自編題。</p>'+examInfo(),1)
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
 return r.l.map((j,i)=>{const q=Q[j],v=r.a[i];return '<details class="card"><summary>'+(i+1)+'. '+(q[3].includes(v)?'✓ ':'✗ ')+esc(q[1])+'</summary>'+contextHtml(q)+q[2].map((o,n)=>'<p>'+abc[n]+'　'+esc(o)+(v===n+1?'（妳的答案）':'')+'</p>').join('')+teach(j,v).replace('id="why"','')+'</details>'}).join('')
}
function sectionResult(k){
 const r=D.runs[k]
 show('<h1>'+tracks[r.part].t+'</h1><p>選擇題 '+points(r)+' / '+(r.part===0?70:100)+' 分 · 答對 '+r.good+' / '+r.l.length+' 題</p><small>'+['選擇題每題 2 分，短文 30 分。','每題 2 分。','前 40 題各 1.5 分，後 20 題各 2 分。'][r.part]+'</small>'+grade13(r,'setGrade('+k+')')+(r.full?seriesCard():'')+(r.good<r.l.length?btn('訂正錯題與未答題','retry('+k+')','outline'):'')+btn('回模擬考','exam()','minor')+'<h2>逐題解析</h2>'+answerReview(r),4)
}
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
 const directions=label==='我的收藏'&&sample?'<p class="tip">自由試答 · 不計分</p>':sample?'<p class="tip">'+(demo?(done?'看完解析，試著說出判斷關鍵。':'先看提示，再選一個答案。答完可以收藏，方便日後複習。'):'遮住解析，憑記憶再選一次。')+' 這次不計分。</p>':''
 let order=order14(j,i,onPick)
 let choices=order.map((k,pos)=>'<button class="choice '+(done?a.includes(k+1)?'good':v==k+1?'bad':'':v==k+1?'pick':'')+'" onclick="'+onPick+'('+(k+1)+')" '+(done?'disabled':'')+(end?' aria-pressed="'+(v==k+1)+'"':'')+'><b>'+abc[pos]+'</b><span>'+esc(o[k])+'</span></button>').join('')
 let lesson=done?teach(j,v,order):''
 let action=done&&!sample?conceptTask(j)+btn(icon('redo')+' 遮住答案再試','openPreview('+j+')','retryBtn'):''
 show(`<div class="row qtop">${btn('‹ '+(sample?'返回':back==='historyPage()'?'歷屆':'暫離'),back,'minor')}<b id="time">${esc(label)}</b><button class="minor" aria-pressed="${starred}" onclick="remember(${j},this)">${starred?'★ 已收藏':'☆ 收藏'}</button></div>
 <div class="row qmeta"><small>${src}</small><b>${i+1} / ${n}</b></div>${meter(i+1,n)}
 ${directions}${contextHtml(q)}<p class="stem">${end?esc(t):esc(t).replace(warning,'<mark>$&</mark>')}</p>
 ${!end&&!done?'<div class="row help14">'+guide(j,demo)+(!sample?'<button class="minor" id="unsure14" aria-pressed="false" onclick="confidence14(this)">沒把握</button>':'')+'</div>':''}<div class="answers">${choices}</div>
 ${lesson}${done&&!sample&&log(j).unsure?'<p class="tip">已放入「總複習 → 沒把握再練」。</p>':''}${action}${sheet}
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
 show('<h1>'+esc(r.title)+' · 結果</h1>'+stats([[l.length,'總題數'],[r.good,'答對'],[Math.round(r.good*100/l.length)+'%','正確率']])+signoff(l.length,r.good)+(bad.length?btn('重練錯題 '+bad.length+' 題','retry('+k+')'):'')+'<div class="row"><h2>逐題回顧</h2>'+btn('下一組建議','home()','minor')+'</div>'+l.map((j,i)=>{let [s,t,o,a,e]=Q[j],v=r.a[i],ord=order14(j,i,'answer',r);return `<details class="card" ${!a.includes(v)?'open':''}><summary>${i+1}. ${a.includes(v)?'✓':'✗'}　${s}　${esc(t)}</summary><p>你的答案　${v?abc[ord.indexOf(v-1)]+' '+esc(o[v-1]):'未作答'}</p>${teach(j,v,ord).replace('id="why"','')}</details>`}).join(''),4)
}
function retry(k){let r=D.runs[k];start(r.l.filter((j,i)=>!Q[j][3].includes(r.a[i])),999,0,'訂正練習')}

function record(){
 show('<h1>練習紀錄</h1>'+stats([[Object.keys(D.days).length,'練習天數'],[Object.values(D.days).reduce((a,b)=>a+b,0),'累計作答'],[rate(core),'櫃台答對率']])+seenStats14()+coldScore14()+smartLinks14()+trackStats()+(D.priorSeries||[]).map((s,i)=>item('chart',esc(s.date)+' 模考',total13(s),'report13('+i+')')).join('')+'<details class="card"><summary>最近 30 輪</summary>'+D.runs.map((r,i)=>item('chart',esc(r.title),esc(r.day)+' · 答對 '+r.good+'/'+r.l.length,'result('+i+')')).join('')+'</details><h2>每日小心願</h2><p class="muted">今天已練 '+(D.days[day()]||0)+' 題。這裡可以調整自己喜歡的步調。</p><div class="wrap">'+btn('依階段','D.personalGoal=false;save();record()','pill '+(!D.personalGoal?'active':''))+[5,10,20,30,50].map(n=>btn(n+' 題','D.personalGoal=true;D.goal='+n+';save();record()','pill '+(D.personalGoal&&D.goal==n?'active':''))).join('')+'</div><details class="card"><summary>備份與還原</summary><p class="muted">使用同一瀏覽器會共用紀錄。清除資料前請備份。備份含作文和作答紀錄，不含試卷 PDF。</p>'+btn('匯出備份','backup()','outline')+'<p>還原本站備份</p><input type="file" accept=".json" onchange="restore(this.files[0])"></details><div class="note">自編題依一般考點設計，非命中保證。正式考科、配分與修法請以當期簡章和現行法規為準。</div>'+links,4)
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
const crossLink=()=>item('paper','跨考試企管（補充）','台電、國營聯招、鐵路佐級','crossPage()',1)
const yearName=y=>y>999?Math.floor(y/10)+' 年第二次':y+' 年',pname=k=>k%10==0?paperNames[0]:+String(k).slice(0,3)>=110?paperNames[k%10]:k%10==1?'企業管理大意':'郵政法規'
function historyPage(){
 const opts=years.map(y=>'<option value="'+y+'" '+(year==y?'selected':'')+'>'+yearName(y)+(y===100||y===104?'第一次':'')+'</option>').join('')
 let cards=[0,1,2].map(i=>{
 let k=year*10+i,n=sets[k].length,p=D['p'+k]||{},c=Object.keys(p).length
 return item(['book','chart','mail'][i],pname(k),(c==0?n+' 題':c==n?'已完成 · 查看成績':'繼續練習 · '+c+' / '+n+' 題'),c==n?'paperReport('+k+')':'openDeck('+k+')',i)
 }).join('')
 show('<h1>歷屆試題</h1>'+([110,111,112,114].includes(year)?'<p class="muted">近年卷 · 依當年答案計分，法規請對照現行條文。</p>':'<p class="tip">舊制留存 · 題型或範圍有差異，僅供延伸練習。</p>')+'<div class="pickYear"><label for="year">中華郵政</label><select id="year" onchange="year=D.year=+this.value;save();historyPage()">'+opts+'</select></div>'+cards+'<h2>補充練習</h2>'+crossLink()+item('pen','短文寫作','限時練筆與自評','essay(0)',2)+'<details class="law"><summary>收錄範圍與來源</summary><p>39 份試卷，共 2,050 題選擇題。選擇年度後直接點科目。閱讀材料有改寫，歷屆題依當年答案計分。尚未收齊所有年度。</p>'+[0,1,2].map(i=>'<p>'+ext(papers[year*10+i][0],pname(year*10+i)+' 原始資料')+'</p>').join('')+'<p>'+ext('https://www.public.com.tw/exampoint/2026-post','115 年外部資料')+'</p></details>',2)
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
 capture14(sets[pk][idx-1]);P[idx]=j;mark(sets[pk][idx-1],papers[pk][2][idx][0].includes(j));save();paper(idx);showNote(sets[pk][idx-1],j);readWhy()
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
 if(q[6]===7)return q[0]+' · 專屬模擬題'

 if(q[6]===6)return (inCounter(Q.indexOf(q))?'':'補充 · ')+yearName(Math.floor(q[8][0]/10))+' · '+q[0]+' 第 '+q[8][1]+' 題'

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
 show(btn('‹ 歷屆','historyPage()','minor')+'<h1>跨考試企管（補充）</h1><p>國營與鐵路考題，練同一個企管考點。</p>'+btn('混合練習 10 題',"start(quizIds.filter(i=>(Q[i][6]===4||Q[i][6]===5)&&(Q[i][4]||notesFor(Q[i]))),10,0,\'企管詳解\')")+'<h2>國營事業 · 改編</h2>'+section('台')+section('聯')+'<details class="card"><summary>鐵路佐級 · 依年度練習</summary><p>鐵路人員佐級運輸營業類科。排除部分圖表、答案更正及辨識不全題，文字或排版疑義以考選部試卷為準。</p>'+Array.from({length:13},(_,i)=>section(112-i)).join('')+'</details>',2)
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
 let keys=[...a].map(d=>abc[d-1]),title=ok?'✓ 答對了':wrongPick?'妳選了 '+abc[v-1]:'未作答'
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

function teach(j,v,order=[0,1,2,3]){
 if(Q[j][6]===7)return feedback(Q[j],v,[Q[j][4]],lawCard(Q[j][7],false))

 if(Q[j][6]===6)return course(Q[j],v)

 let q=Q[j]
 if(order[0]!==0){
 const orig=q;q=[...orig];q[2]=order.map(k=>orig[2][k]);q[3]=String(order.indexOf(+orig[3]-1)+1)
 if(v)v=order.indexOf(v-1)+1
 }
 let [s,t,o,a,e,g,type,ref,extra]=q,rows=groups[g],yes=v==a,k=g.slice(s.length),why=e,more=''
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
