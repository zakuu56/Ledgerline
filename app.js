'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const SHORT=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const date=d=>new Date(d+'T00:00:00');
const today=()=>iso(new Date());
const currentTime=()=>{const d=new Date();return`${pad(d.getHours())}:${pad(d.getMinutes())}`};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const monday=d=>{const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const fmt=v=>new Intl.NumberFormat('en-US',{style:'currency',currency:state.settings.base,maximumFractionDigits:2}).format(v||0);
const fmtPct=v=>(v>=0?'+':'')+Number(v).toFixed(1)+'%';
const fmtCompact=v=>new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(v||0);
const CATS=[['Food & Dining','#e0a458',0],['Transport','#6aa6d0',0],['Housing','#9a7fd0',0],['Utilities','#5fbf9a',0],['Health','#d06a7e',0],['Shopping','#d08ad0',0],['Entertainment','#7ec8d0',0],['Education','#8fbf6a',0],['Personal','#c9c36a',0],['Other','#9aa0a8',0]];
const DEFAULT_CUSTOM_THEME={bg:'#0e1012',bg2:'#181b20',bg3:'#20242a',border:'#2b3038',text:'#e8ebf0',muted:'#9aa2ad',accent:'#35d47b'};
const AI_MODELS={openai:'gpt-4.1-mini',anthropic:'claude-sonnet-4-5-20250929',gemini:'gemini-2.5-flash',groq:'llama-3.3-70b-versatile'};
const ASSETS=[
 {name:'Bitcoin',symbol:'BTC',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'bitcoin'},
 {name:'Ethereum',symbol:'ETH',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'ethereum'},
 {name:'Tether',symbol:'USDT',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'tether'},
 {name:'BNB',symbol:'BNB',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'binancecoin'},
 {name:'Solana',symbol:'SOL',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'solana'},
 {name:'XRP',symbol:'XRP',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'ripple'},
 {name:'Cardano',symbol:'ADA',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'cardano'},
 {name:'Dogecoin',symbol:'DOGE',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'dogecoin'},
 {name:'Polkadot',symbol:'DOT',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'polkadot'},
 {name:'Chainlink',symbol:'LINK',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'chainlink'},
 {name:'Avalanche',symbol:'AVAX',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'avalanche-2'},
 {name:'Litecoin',symbol:'LTC',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'litecoin'},
 {name:'Stellar',symbol:'XLM',type:'crypto',exchange:'Crypto',currency:'USD',priceId:'stellar'},
 {name:'Absa Bank Kenya PLC',symbol:'ABSA',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'BAT Kenya',symbol:'BAT',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'CIC Insurance Group PLC',symbol:'CIC',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Co-operative Bank',symbol:'COOP',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'East African Breweries',symbol:'EABL',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Equity Group',symbol:'EQTY',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'KCB Group',symbol:'KCB',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Kenya Electricity Generating Company PLC',symbol:'KEGN',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'KPC',symbol:'KPC',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Kenya Power & Lighting Company PLC',symbol:'KPLC',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'NCBA Group PLC',symbol:'NCBA',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Safaricom PLC',symbol:'SCOM',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Sanlam Kenya PLC',symbol:'SLAM',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Sameer Africa PLC',symbol:'SMER',type:'stock',exchange:'NSE',currency:'KES'},
 {name:'Apple Inc.',symbol:'AAPL',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Microsoft Corp.',symbol:'MSFT',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'NVIDIA Corp.',symbol:'NVDA',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Amazon.com Inc.',symbol:'AMZN',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Alphabet Inc.',symbol:'GOOGL',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Meta Platforms',symbol:'META',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Tesla Inc.',symbol:'TSLA',type:'stock',exchange:'NASDAQ',currency:'USD'},
 {name:'Berkshire Hathaway',symbol:'BRK.B',type:'stock',exchange:'NYSE',currency:'USD'},
 {name:'JPMorgan Chase',symbol:'JPM',type:'stock',exchange:'NYSE',currency:'USD'},
 {name:'SPDR S&P 500 ETF',symbol:'SPY',type:'etf',exchange:'NYSE Arca',currency:'USD'},
 {name:'Vanguard Total Stock ETF',symbol:'VTI',type:'etf',exchange:'NYSE Arca',currency:'USD'}
];
const assetKey=a=>`${a.type}:${a.symbol}`;
const HOLDING_COLORS=['#8fb0d0','#a58fc9','#7fc9a8','#d0a458','#c98a8a','#8fc96a','#6abfc9','#c98ab8'];
function holdingColor(holding,index=0){return /^#[0-9a-f]{6}$/i.test(holding.color||'')?holding.color:HOLDING_COLORS[index%HOLDING_COLORS.length]}
function assetOptions(holding){
 const current=ASSETS.find(a=>a.symbol===holding.symbol&&a.type===holding.type);
 const selected=current?assetKey(current):(holding.name||holding.symbol?'custom':'');
 return `<option value="">Choose an asset…</option><option value="custom" ${selected==='custom'?'selected':''}>Custom / not listed</option><optgroup label="Cryptocurrency">${ASSETS.filter(a=>a.type==='crypto').map(a=>`<option value="${assetKey(a)}" ${assetKey(a)===selected?'selected':''}>${esc(a.name)} (${a.symbol})</option>`).join('')}</optgroup><optgroup label="Stocks">${ASSETS.filter(a=>a.type==='stock').map(a=>`<option value="${assetKey(a)}" ${assetKey(a)===selected?'selected':''}>${esc(a.name)} (${a.symbol}) · ${a.exchange}</option>`).join('')}</optgroup><optgroup label="ETFs">${ASSETS.filter(a=>a.type==='etf').map(a=>`<option value="${assetKey(a)}" ${assetKey(a)===selected?'selected':''}>${esc(a.name)} (${a.symbol})</option>`).join('')}</optgroup>`;
}

function defaultState(){
 return {settings:{base:'AED',theme:'onyx',customTheme:{...DEFAULT_CUSTOM_THEME},aiProvider:'openai',aiKeys:{openai:'',anthropic:'',gemini:'',groq:''},aiModels:{...AI_MODELS},nseApiKey:'',incomeDefault:0,incomeOverrides:{},dailyTarget:0,weeklyTarget:0,fx:{USD:1,KES:130,QAR:3.64,AED:3.6725},fxUpdated:'',categories:CATS.map((x,i)=>({id:'c'+i,name:x[0],color:x[1],budget:x[2]})),extraCats:{income:['Freelance','Bonus','Gift','Refund','Side hustle','Other'],saving:['Emergency fund','Fixed deposit','Sacco / Chama','Vacation fund','Other'],investment:['Stocks','Crypto','Mutual fund','Real estate','Business','Other']}},
 expenses:[],
 holdings:[],
 extras:[]};
}
let state;
try{state=JSON.parse(localStorage.getItem('ledgerline.v1'))||defaultState()}catch(e){state=defaultState()}
state.settings=Object.assign(defaultState().settings,state.settings||{});
function normalizeAiSettings(settings){
 const legacyKey=settings.aiKey,legacyModel=settings.aiModel;
 settings.aiProvider=['anthropic','gemini','groq'].includes(settings.aiProvider)?settings.aiProvider:'openai';
 settings.aiKeys=Object.assign({openai:'',anthropic:'',gemini:'',groq:''},settings.aiKeys||{});
 if(legacyKey){
  const provider=legacyKey.startsWith('sk-ant-')?'anthropic':legacyKey.startsWith('AIza')?'gemini':legacyKey.startsWith('gsk_')?'groq':'openai';
  if(!settings.aiKeys[provider])settings.aiKeys[provider]=legacyKey;
  if(provider==='anthropic')settings.aiProvider=provider;
 }
 settings.aiModels=Object.assign({},AI_MODELS,settings.aiModels||{});
 if(legacyModel&&legacyModel!==AI_MODELS.openai&&legacyModel!==AI_MODELS.anthropic)settings.aiModels[settings.aiProvider]=legacyModel;
 delete settings.aiKey;delete settings.aiModel;
}
normalizeAiSettings(state.settings);
state.settings.incomeDefault=0;
state.settings.incomeOverrides=Object.assign({},state.settings.incomeOverrides||{});
state.settings.customTheme=Object.assign({},DEFAULT_CUSTOM_THEME,state.settings.customTheme||{});
state.settings.fx=Object.assign({USD:1,KES:130,QAR:3.64,AED:3.6725},state.settings.fx||{});
state.settings.fxUpdated=state.settings.fxUpdated||'';
state.settings.extraCats=Object.assign({income:['Freelance','Bonus','Gift','Refund','Side hustle','Other'],saving:['Emergency fund','Fixed deposit','Sacco / Chama','Vacation fund','Other'],investment:['Stocks','Crypto','Mutual fund','Real estate','Business','Other']},state.settings.extraCats||{});
if(!Array.isArray(state.expenses)) state.expenses=[];
if(!Array.isArray(state.holdings)) state.holdings=[];
if(!Array.isArray(state.extras)) state.extras=[];
const demoExpenseKeys=new Set([
 'Food & Dining|Groceries|42.5','Transport|Fuel|30','Food & Dining|Lunch with team|14',
 'Utilities|Electricity & water|85','Transport|Airport taxi|25','Health|Pharmacy|18',
 'Housing|Monthly rent|900','Shopping|Running shoes|75','Entertainment|Cinema & dinner|40',
 'Education|Online course|29'
]);
const originalBudgets=new Map([['Food & Dining',300],['Transport',150],['Housing',950],['Utilities',120],['Health',80],['Shopping',150],['Entertainment',100],['Education',60],['Personal',100],['Other',60]]);
state.expenses=state.expenses.filter(e=>!demoExpenseKeys.has(`${e.category}|${e.note}|${e.amount}`));
state.holdings=state.holdings.filter(h=>![
 ['BTC',.45,61000,'USD'],['ETH',4.2,2900,'USD'],['SCOM',600,14.5,'KES'],
 ['KCB',250,38,'KES'],['AAPL',12,168,'USD']
].some(([symbol,qty,buy,currency])=>h.symbol===symbol&&h.qty===qty&&h.buy===buy&&h.currency===currency));
state.extras=state.extras.filter(e=>![
 ['income','Freelance','Logo design project',800,'AED'],
 ['saving','Emergency fund','Monthly transfer',500,'AED'],
 ['investment','Crypto','ETH purchase',1000,'AED']
].some(([kind,category,note,amount,currency])=>e.kind===kind&&e.category===category&&e.note===note&&e.amount===amount&&e.currency===currency));
if(state.settings.dailyTarget===150)state.settings.dailyTarget=0;
if(state.settings.weeklyTarget===1000)state.settings.weeklyTarget=0;
state.settings.categories.forEach(c=>{if(c.budget===originalBudgets.get(c.name))c.budget=0});
function save(){localStorage.setItem('ledgerline.v1',JSON.stringify(state))}
function convert(v,f,to=state.settings.base){const fx=state.settings.fx;return(Number(v)||0)/(fx[f]||1)*(fx[to]||1)}
function sumBase(a){return a.reduce((s,e)=>s+convert(e.amount,e.currency),0)}
function catColor(n){const c=state.settings.categories.find(x=>x.name===n);return c?c.color:'#9aa0a8'}
function holdingValue(h){return h.qty*convert(h.current,h.currency)}
function holdingInvested(h){return h.qty*convert(h.buy,h.currency)}
function sumExtras(kind,from='',to=''){return state.extras.filter(e=>e.kind===kind&&(!from||e.date>=from)&&(!to||e.date<=to)).reduce((s,e)=>s+convert(e.amount,e.currency),0)}
function ledgerBalanceThrough(endDate){
 const endMonth=endDate.slice(0,7),income=Object.entries(state.settings.incomeOverrides).filter(([month])=>month<=endMonth).reduce((sum,[,amount])=>sum+(Number(amount)||0),0);
 const extras=sumExtras('income','',endDate),spent=sumBase(state.expenses.filter(e=>e.date<=endDate)),savings=sumExtras('saving','',endDate),investments=sumExtras('investment','',endDate);
 return income+extras-spent-savings-investments;
}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(window.tt);window.tt=setTimeout(()=>t.classList.remove('show'),2600)}
function applyTheme(){
 const body=document.body;
 body.dataset.theme=state.settings.theme;
 ['--bg','--bg2','--bg3','--border','--text','--muted','--accent','--accent-ink','--good'].forEach(v=>body.style.removeProperty(v));
 if(state.settings.theme==='custom'){
  const c=state.settings.customTheme;
  const color=Object.fromEntries(Object.keys(DEFAULT_CUSTOM_THEME).map(k=>[k,/^#[0-9a-f]{6}$/i.test(c[k]||'')?c[k]:DEFAULT_CUSTOM_THEME[k]]));
  const n=parseInt(color.accent.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,ink=(r*.299+g*.587+b*.114)>150?'#101214':'#f4f6f8';
  Object.entries({'--bg':color.bg,'--bg2':color.bg2,'--bg3':color.bg3,'--border':color.border,'--text':color.text,'--muted':color.muted,'--accent':color.accent,'--accent-ink':ink,'--good':color.accent}).forEach(([k,v])=>body.style.setProperty(k,v));
 }
}
function stat(label,value,sub,cls='',display){return `<div class="card stat"><span class="stat-label">${esc(label)}</span><strong class="${cls}">${display||fmt(value)}</strong><span class="stat-sub muted">${esc(sub)}</span></div>`}
function portfolioTotals(){const invested=state.holdings.reduce((s,h)=>s+holdingInvested(h),0),value=state.holdings.reduce((s,h)=>s+holdingValue(h),0),pnl=value-invested;return{invested,value,pnl,pct:invested?pnl/invested*100:0}}
function donut(parts,label){const r=82,C=2*Math.PI*r,total=parts.reduce((s,p)=>s+p.value,0);let off=0;const seg=parts.map(p=>{const len=total?p.value/total*C:0,x=`<circle cx="95" cy="95" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 95 95)"><title>${esc(p.label)} — ${fmt(p.value)}</title></circle>`;off+=len;return x}).join('');return `<svg viewBox="0 0 190 190" class="donut">${seg}<text x="50%" y="46%" text-anchor="middle" class="donut-value">${fmt(total)}</text><text x="50%" y="59%" text-anchor="middle" class="donut-label">${esc(label)}</text></svg>`}

function renderDashboard(){
 const t=new Date(),todayISO=today(),monthF=`${t.getFullYear()}-${pad(t.getMonth()+1)}-01`,monthT=iso(new Date(t.getFullYear(),t.getMonth()+1,0)),yearF=`${t.getFullYear()}-01-01`,yearT=`${t.getFullYear()}-12-31`;
 const mon=monday(t),weekF=iso(mon),weekT=iso(addDays(mon,6)),range=(f,to)=>sumBase(state.expenses.filter(e=>e.date>=f&&e.date<=to));
 const todaySum=range(todayISO,todayISO),weekSum=range(weekF,weekT),monthSum=range(monthF,monthT),yearSum=range(yearF,yearT);
 const ym=`${t.getFullYear()}-${pad(t.getMonth()+1)}`,income=Number(state.settings.incomeOverrides[ym])||0,extra=sumExtras('income',monthF,monthT),totalIncome=income+extra,monthSavings=sumExtras('saving',monthF,monthT),monthInvestments=sumExtras('investment',monthF,monthT),openingBalance=ledgerBalanceThrough(iso(new Date(t.getFullYear(),t.getMonth(),0))),net=openingBalance+totalIncome-monthSum-monthSavings-monthInvestments,rate=totalIncome?(totalIncome-monthSum)/totalIncome*100:0;
 const port=portfolioTotals(),savings=sumExtras('saving'),invest=sumExtras('investment'),netWorth=port.value+savings+invest;
 const by={};state.expenses.filter(e=>e.date>=monthF&&e.date<=monthT).forEach(e=>by[e.category]=(by[e.category]||0)+convert(e.amount,e.currency));
 const parts=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([label,value])=>({label,value,color:catColor(label)}));
 const budgets=state.settings.categories.filter(c=>c.budget>0).map(c=>({...c,spent:by[c.name]||0}));
 const bars=[];for(let i=5;i>=0;i--){const d=new Date(t.getFullYear(),t.getMonth()-i,1),f=`${d.getFullYear()}-${pad(d.getMonth()+1)}-01`,to=iso(new Date(d.getFullYear(),d.getMonth()+1,0)),ym2=`${d.getFullYear()}-${pad(d.getMonth()+1)}`;bars.push({label:SHORT[d.getMonth()],a:range(f,to),b:(Number(state.settings.incomeOverrides[ym2])||0)+sumExtras('income',f,to)})}
 const W=560,H=240,L=52,R=10,T=14,B=30,iw=W-L-R,ih=H-T-B,max=Math.max(1,...bars.flatMap(x=>[x.a,x.b])),gw=iw/bars.length,bw=Math.min(24,gw*.32);let grid='';
 for(let g=0;g<=4;g++){const y=T+ih-ih*g/4;grid+=`<line x1="${L}" y1="${y}" x2="${W-R}" y2="${y}" stroke="var(--border)"/><text x="${L-6}" y="${y+4}" text-anchor="end" fill="var(--muted)" font-size="10">${fmtCompact(max*g/4)}</text>`}
 bars.forEach((x,i)=>{const x0=L+i*gw,h1=x.a/max*ih,h2=x.b/max*ih;grid+=`<rect x="${x0+gw/2-bw-2}" y="${T+ih-h1}" width="${bw}" height="${h1}" rx="3" fill="var(--bad)"/><rect x="${x0+gw/2+2}" y="${T+ih-h2}" width="${bw}" height="${h2}" rx="3" fill="var(--good)"/><text x="${x0+gw/2}" y="${H-8}" text-anchor="middle" fill="var(--muted)" font-size="10">${x.label}</text>`});
 const recent=[...state.expenses].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);
 $('#page-dashboard').innerHTML=`
 <div class="page-head"><div><h2>Dashboard</h2><p class="muted small">${MONTHS[t.getMonth()]+' '+t.getFullYear()} · ${todayISO}</p></div></div>
 <div class="grid stats">${stat('Spent today',todaySum,`${state.expenses.filter(e=>e.date===todayISO).length} entries`)}${stat('This week',weekSum,weekF+' – '+weekT)}${stat('This month',monthSum,MONTHS[t.getMonth()])}${stat('This year',yearSum,String(t.getFullYear()))}</div>
 <div class="grid stats">${stat('Income this month',income,'salary · base: '+state.settings.base,'pos')}${stat('Extra income this month',extra,'freelance, bonuses…','pos')}${stat('Balance left (incl. carryover)',net,'previous balance + income − spend − savings − investments',net>=0?'pos':'neg')}${stat('Savings rate',null,'income remaining after expenses',rate>=0?'pos':'neg',rate.toFixed(1)+'%')}</div>
 <div class="grid stats">${stat('Portfolio value',port.value,`invested ${fmt(port.invested)} · P&L ${fmtPct(port.pct)}`,port.pnl>=0?'pos':'neg')}${stat('Total savings',savings,'all savings entries','pos')}${stat('Investments (extras)',invest,'tracked separately','pos')}${stat('Net worth',netWorth,'portfolio + savings + investments','pos')}</div>
 <div class="split"><div class="card"><h3>Spending by category — ${MONTHS[t.getMonth()]}</h3>${parts.length?donut(parts,SHORT[t.getMonth()]+' spend'):'<p class="muted">No expenses this month.</p>'}<div class="legend">${parts.map(p=>`<span class="legend-item"><i style="background:${p.color}"></i>${esc(p.label)} · ${fmt(p.value)}</span>`).join('')}</div></div><div class="card"><h3>Monthly budgets</h3>${budgets.length?budgets.sort((a,b)=>b.spent/b.budget-a.spent/a.budget).map(b=>{const pct=Math.min(100,b.spent/b.budget*100);return`<div class="budget-row"><div class="budget-top"><span>${esc(b.name)}</span><span class="small muted">${fmt(b.spent)} / ${fmt(b.budget)}</span></div><div class="meter ${b.spent>b.budget?'over':''}"><i style="width:${pct}%"></i></div></div>`}).join(''):'<p class="muted">No budgets set.</p>'}</div></div>
 <div class="card"><h3>Income vs spending — last 6 months</h3><svg viewBox="0 0 ${W} ${H}" style="width:100%" class="chart">${grid}</svg><div class="legend"><span class="legend-item"><i style="background:var(--bad)"></i>Spending</span><span class="legend-item"><i style="background:var(--good)"></i>Income</span></div></div>
 <div class="split"><div class="card"><h3>Recent entries</h3><div class="scroll"><table class="tbl"><thead><tr><th>Date</th><th>Category</th><th>Note</th><th class="num">Amount</th></tr></thead><tbody>${recent.map(e=>`<tr><td>${esc(e.date.slice(8)+' '+SHORT[Number(e.date.slice(5,7))-1])}</td><td><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${catColor(e.category)}"></i> ${esc(e.category)}</td><td>${esc(e.note)}</td><td class="num">${fmt(convert(e.amount,e.currency))}</td></tr>`).join('')}</tbody></table></div></div><div class="card"><h3>Top holdings</h3><div class="scroll"><table class="tbl"><thead><tr><th>Asset</th><th class="num">Qty</th><th class="num">Value</th><th class="num">P&amp;L</th></tr></thead><tbody>${[...state.holdings].sort((a,b)=>holdingValue(b)-holdingValue(a)).slice(0,4).map(h=>{const v=holdingValue(h),iv=holdingInvested(h),p=v-iv;return`<tr><td>${esc(h.name)} <span class="muted small">${esc(h.symbol)}</span></td><td class="num">${h.qty}</td><td class="num">${fmt(v)}</td><td class="num ${p>=0?'pos':'neg'}">${fmtPct(iv?p/iv*100:0)}</td></tr>`}).join('')}</tbody></table></div></div></div>`;
}

function renderExpenses(){
 const q=(window.expenseSearch||'').trim().toLowerCase();
 const list=state.expenses.filter(e=>!q||(`${e.note||''} ${e.category||''}`.toLowerCase().includes(q))).slice().sort((a,b)=>(`${b.date} ${b.time||''}`).localeCompare(`${a.date} ${a.time||''}`));
 $('#page-expenses').innerHTML=`<div class="page-head"><div><h2>Expense Journal</h2><p class="muted small">Record, search, and edit transactions inline</p></div><button class="btn" data-export-csv>Export CSV</button></div><div class="card"><form class="form-grid" id="expenseForm"><label class="ctl"><span>Date</span><input type="date" name="date" value="${today()}" required></label><label class="ctl"><span>Time</span><input type="time" name="time" value="${currentTime()}" required></label><label class="ctl"><span>Category</span><select name="category">${state.settings.categories.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></label><label class="ctl" style="grid-column:span 2"><span>Note</span><input name="note" placeholder="Description (optional)"></label><label class="ctl"><span>Amount</span><input type="number" min="0" step="any" name="amount" required></label><label class="ctl"><span>Currency</span><select name="currency">${['USD','KES','QAR','AED'].map(c=>`<option ${c===state.settings.base?'selected':''}>${c}</option>`).join('')}</select></label><button class="btn primary" type="submit">Add entry</button></form></div><div class="card toolbar" style="margin-top:14px"><label class="ctl" style="flex:1"><span>Search</span><input id="expenseSearch" type="search" value="${esc(window.expenseSearch||'')}" placeholder="Search note or category…"></label></div><div class="card scroll" style="margin-top:14px"><table class="tbl" style="min-width:820px"><thead><tr><th>Date</th><th>Time</th><th>Category</th><th>Note</th><th class="num">Amount</th><th>Currency</th><th class="num">Value</th><th></th></tr></thead><tbody>${list.map(e=>`<tr><td><input class="cell-input" type="date" value="${e.date}" data-eid="${e.id}" data-field="date"></td><td><input class="cell-input" type="time" value="${e.time||''}" data-eid="${e.id}" data-field="time"></td><td><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${catColor(e.category)}"></i> <select class="cell-input" data-eid="${e.id}" data-field="category">${state.settings.categories.map(c=>`<option ${c.name===e.category?'selected':''}>${esc(c.name)}</option>`).join('')}</select></td><td><input class="cell-input" value="${esc(e.note)}" data-eid="${e.id}" data-field="note"></td><td><input class="cell-input num-input" type="number" value="${e.amount}" data-eid="${e.id}" data-field="amount"></td><td><select class="cell-input" data-eid="${e.id}" data-field="currency">${['USD','KES','QAR','AED'].map(c=>`<option ${c===e.currency?'selected':''}>${c}</option>`).join('')}</select></td><td class="num strong">${fmt(convert(e.amount,e.currency))}</td><td><button class="btn sm danger" data-del-exp="${e.id}">×</button></td></tr>`).join('')||'<tr><td colspan="8" class="muted center">No entries yet.</td></tr>'}</tbody><tfoot><tr><td colspan="6">Total — ${list.length} entries</td><td class="num">${fmt(sumBase(list))}</td><td></td></tr></tfoot></table></div>`;
}

function updateQuickEntryCategories(){
 const kind=$('#quickEntryKind').value,items=kind==='expense'?state.settings.categories.map(c=>c.name):state.settings.extraCats[kind]||[];
 $('#quickEntryCategory').innerHTML=items.map(name=>`<option>${esc(name)}</option>`).join('');
}
function openQuickEntry(){
 const form=$('#quickEntryForm');
 form.elements.date.value=activeTab()==='calendar'?selectedCalendarDate:today();
 form.elements.time.value=currentTime();
 $('#quickEntryCurrency').innerHTML=['USD','KES','QAR','AED'].map(c=>`<option ${c===state.settings.base?'selected':''}>${c}</option>`).join('');
 updateQuickEntryCategories();
 $('#quickEntryDialog').showModal();
}

 let calYear=new Date().getFullYear(),calMonth=new Date().getMonth(),selectedCalendarDate=today();
 function monthGrid(){const first=new Date(calYear,calMonth,1),start=monday(first),last=new Date(calYear,calMonth+1,0),end=addDays(monday(last),6),weeks=[];for(let w=new Date(start);w<=end;w=addDays(w,7))weeks.push(Array.from({length:7},(_,i)=>iso(addDays(w,i))));return weeks}
 function renderCalendar(){
  const weeks=monthGrid(),by={};state.expenses.forEach(e=>(by[e.date]||(by[e.date]=[])).push(e));const dayTotal=d=>sumBase(by[d]||[]),monthTotal=weeks.flat().reduce((sum,d)=>sum+dayTotal(d),0);
   const rows=weeks.map(ds=>`<tr>${ds.map(d=>{const total=dayTotal(d),dayExpenses=by[d]||[],has=dayExpenses.length>0,cls=has?(state.settings.dailyTarget&&total>state.settings.dailyTarget?'red':'green'):'',categories=[...new Set(dayExpenses.map(e=>e.category))].slice(0,4),dots=categories.map(category=>`<i style="background:${catColor(category)}" aria-label="${esc(category)}"></i>`).join('');return`<td><button class="cal-cell ${cls} ${d===today()?'today':''} ${d===selectedCalendarDate?'selected':''}" data-cal-date="${d}" aria-label="${d}${has?`, ${fmt(total)} spent`:''}"><span class="cal-day-num">${date(d).getDate()}</span><span class="cal-day-tot" title="${has?fmt(total):''}">${has?fmtCompact(total):''}</span><span class="cal-day-categories">${dots}</span></button></td>`}).join('')}</tr>`).join('');
   const dayEntries=(by[selectedCalendarDate]||[]).slice().sort((a,b)=>(a.time||'').localeCompare(b.time||'')),dayTitle=date(selectedCalendarDate).toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
   const dayList=dayEntries.length?`<div class="scroll"><table class="tbl day-expenses"><thead><tr><th>Time</th><th>Category</th><th>Expenditure</th><th class="num">Amount</th><th>Currency</th><th class="num">Value</th></tr></thead><tbody>${dayEntries.map(e=>`<tr><td>${esc(e.time||'—')}</td><td><span class="day-category"><i style="background:${catColor(e.category)}"></i>${esc(e.category)}</span></td><td>${esc(e.note||'—')}</td><td class="num">${Number(e.amount).toLocaleString()}</td><td>${esc(e.currency)}</td><td class="num strong">${fmt(convert(e.amount,e.currency))}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="5">Day total · ${dayEntries.length} ${dayEntries.length===1?'entry':'entries'}</td><td class="num">${fmt(dayTotal(selectedCalendarDate))}</td></tr></tfoot></table></div>`:'<p class="muted small">No expenditures recorded for this day.</p>';
   $('#page-calendar').innerHTML=`<div class="page-head"><div><h2>Calendar</h2><p class="muted small">Daily spending overview · green under target, red over target</p></div><button class="btn primary" type="button" data-open-quick-entry>+ Add entry</button></div><div class="card"><div class="toolbar calendar-tools"><label class="ctl"><span>Daily target (${state.settings.base})</span><input type="number" id="dailyTarget" min="0" value="${state.settings.dailyTarget}"></label><span class="muted small">Colored dots show expenditure categories; change their colors in Settings → Categories. Set target to 0 to disable alerts.</span></div><div class="page-head calendar-month-head"><h3>${MONTHS[calMonth]} ${calYear}</h3><div class="toolbar"><button class="btn" data-cal-month="-1">← Prev</button><button class="btn" data-cal-month="0">Today</button><button class="btn" data-cal-month="1">Next →</button></div></div><div class="calendar-wrap"><table class="cal-grid"><thead><tr>${DAYS.map(d=>`<th>${d}</th>`).join('')}</thead><tbody>${rows}</tbody><tfoot><tr><td colspan="6" class="small muted" style="text-align:right">Month total</td><td class="week-total" title="${fmt(monthTotal)}">${fmtCompact(monthTotal)}</td></tr></tfoot></table></div></div><div class="card day-expenses-card"><div class="day-expenses-head"><div><h3>Expenditures for the day</h3><p class="muted small">${esc(dayTitle)}</p></div><strong>${fmt(dayTotal(selectedCalendarDate))}</strong></div>${dayList}</div>`;
 }

 function renderPortfolio(){
   const t=portfolioTotals(),alloc=[...state.holdings].sort((a,b)=>holdingValue(b)-holdingValue(a)).map(h=>({label:h.name,value:holdingValue(h),color:holdingColor(h,state.holdings.indexOf(h))}));
   $('#page-portfolio').innerHTML=`<div class="page-head"><div><h2>Portfolio Tracker</h2><p class="muted small">Choose from the built-in crypto, NSE, US stock, and ETF list. Use each holding's color control to customize its allocation color. Manual prices remain editable and available offline.</p></div><div class="toolbar"><button class="btn" data-refresh-prices>↻ Refresh prices</button><button class="btn primary" data-add-holding>+ Add asset</button></div></div><div class="grid stats">${stat('Total value',t.value,'base: '+state.settings.base)}${stat('Invested',t.invested,'cost basis')}${stat('Unrealized P&L',t.pnl,'value − invested',t.pnl>=0?'pos':'neg')}${stat('Return',null,'percent',t.pnl>=0?'pos':'neg',fmtPct(t.pct))}</div><div class="split"><div class="card scroll"><table class="tbl holdings"><thead><tr><th>Choose asset</th><th>Color</th><th>Symbol</th><th>Type</th><th>Exchange</th><th>Cur.</th><th class="num">Qty</th><th class="num">Buy</th><th class="num">Current</th><th class="num">Invested</th><th class="num">Value</th><th class="num">P&amp;L</th><th></th></tr></thead><tbody>${state.holdings.map((h,i)=>{const v=holdingValue(h),iv=holdingInvested(h),p=v-iv;return`<tr><td><select class="cell-input asset-select" data-hid="${h.id}" data-hfield="asset">${assetOptions(h)}</select></td><td><input type="color" value="${holdingColor(h,i)}" data-hid="${h.id}" data-hfield="color" aria-label="Color for ${esc(h.name||h.symbol||'holding')}"></td><td><input class="cell-input" value="${esc(h.symbol)}" data-hid="${h.id}" data-hfield="symbol" aria-label="Symbol"></td><td><input class="cell-input" value="${esc(h.type)}" data-hid="${h.id}" data-hfield="type" aria-label="Type"></td><td><input class="cell-input" value="${esc(h.exchange)}" data-hid="${h.id}" data-hfield="exchange" aria-label="Exchange"></td><td><select class="cell-input" data-hid="${h.id}" data-hfield="currency">${['USD','KES','QAR','AED'].map(c=>`<option ${c===h.currency?'selected':''}>${c}</option>`).join('')}</select></td><td><input class="cell-input num-input" type="number" min="0" step="any" value="${h.qty}" data-hid="${h.id}" data-hfield="qty"></td><td><input class="cell-input num-input" type="number" min="0" step="any" value="${h.buy}" data-hid="${h.id}" data-hfield="buy"></td><td><input class="cell-input num-input" type="number" min="0" step="any" value="${h.current}" data-hid="${h.id}" data-hfield="current"></td><td class="num">${fmt(iv)}</td><td class="num strong">${fmt(v)}</td><td class="num ${p>=0?'pos':'neg'}">${fmtPct(iv?p/iv*100:0)}</td><td><button class="btn sm danger" data-del-h="${h.id}" aria-label="Delete ${esc(h.name)}">×</button></td></tr>`}).join('')}</tbody></table></div><div class="card"><h3>Allocation</h3>${alloc.length?donut(alloc,'portfolio'):'<p class="muted">No holdings.</p>'}<div class="legend">${alloc.map(p=>`<span class="legend-item"><i style="background:${p.color}"></i>${esc(p.label)}</span>`).join('')}</div><p class="muted small">Selecting assets works offline. Price refresh needs a network connection; otherwise enter or keep manual prices.</p></div></div>`;
 }

 function renderExtras(){
  const cards=['income','saving','investment'].map(kind=>{const meta={income:['Extra Income','Money earned outside your salary'],saving:['Savings','Money set aside'],investment:['Investments','Money deployed']}[kind],list=state.extras.filter(e=>e.kind===kind),total=sumExtras(kind),cats=state.settings.extraCats[kind];return`<div class="card"><div class="extras-head"><div><h3>${meta[0]}</h3><p class="muted small">${meta[1]}</p></div><div class="extras-total"><span class="stat-label">Total</span><strong>${fmt(total)}</strong></div></div><form class="extra-form" data-extra-kind="${kind}"><input type="date" value="${today()}" name="date" required><select name="category">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select><input name="note" placeholder="Note"><input type="number" min="0" step="any" name="amount" required><select name="currency">${['USD','KES','QAR','AED'].map(c=>`<option ${c===state.settings.base?'selected':''}>${c}</option>`).join('')}</select><button class="btn primary">Add</button></form><div class="scroll" style="margin-top:10px"><table class="tbl" style="min-width:720px"><thead><tr><th>Date</th><th>Category</th><th>Note</th><th class="num">Amount</th><th>Currency</th><th class="num">Value</th><th></th></tr></thead><tbody>${list.map(e=>`<tr><td><input class="cell-input" type="date" value="${e.date}" data-xid="${e.id}" data-xfield="date"></td><td><select class="cell-input" data-xid="${e.id}" data-xfield="category">${cats.map(c=>`<option ${c===e.category?'selected':''}>${esc(c)}</option>`).join('')}</select></td><td><input class="cell-input" value="${esc(e.note)}" data-xid="${e.id}" data-xfield="note"></td><td><input class="cell-input num-input" type="number" value="${e.amount}" data-xid="${e.id}" data-xfield="amount"></td><td><select class="cell-input" data-xid="${e.id}" data-xfield="currency">${['USD','KES','QAR','AED'].map(c=>`<option ${c===e.currency?'selected':''}>${c}</option>`).join('')}</select></td><td class="num">${fmt(convert(e.amount,e.currency))}</td><td><button class="btn sm danger" data-del-x="${e.id}">×</button></td></tr>`).join('')||'<tr><td colspan="7" class="muted center">No entries yet.</td></tr>'}</tbody></table></div></div>`}).join('');
  $('#page-extras').innerHTML=`<div class="page-head"><div><h2>Extra Income · Savings · Investments</h2><p class="muted small">Three separate ledgers</p></div></div><div class="grid" style="gap:16px">${cards}</div>`;
 }

 function renderIncome(){
  const years=Array.from({length:26},(_,i)=>2025+i);
  let y=window.incomeYear||new Date().getFullYear();
  if(!years.includes(y)){y=Math.max(2025,Math.min(2050,y));window.incomeYear=y}
  const total=MONTHS.reduce((s,_,i)=>s+(Number(state.settings.incomeOverrides[`${y}-${pad(i+1)}`])||0),0);
  const spent=sumBase(state.expenses.filter(e=>e.date.startsWith(String(y))));
  const extra=sumExtras('income',`${y}-01-01`,`${y}-12-31`);
  $('#page-income').innerHTML=`<div class="page-head"><div><h2>Income</h2><p class="muted small">Enter each month's income manually. Unentered months count as zero.</p></div></div><div class="toolbar card" style="margin-bottom:14px"><label class="ctl"><span>Year</span><select id="incomeYear">${years.map(v=>`<option ${v===y?'selected':''}>${v}</option>`).join('')}</select></label></div><div class="card"><table class="tbl"><thead><tr><th>Month</th><th class="num">Income (${state.settings.base})</th><th>Source</th></tr></thead><tbody>${MONTHS.map((m,i)=>{const key=`${y}-${pad(i+1)}`,override=Object.prototype.hasOwnProperty.call(state.settings.incomeOverrides,key),val=Number(state.settings.incomeOverrides[key])||0;return`<tr><td>${m}</td><td class="num"><input class="cell-input num-input" type="number" min="0" step="any" value="${val}" data-income-month="${key}"></td><td>${override?'<span class="badge">Manual</span>':'<span class="muted small">Not entered</span>'}</td></tr>`}).join('')}</tbody><tfoot><tr><td>Year total</td><td class="num">${fmt(total)}</td><td></td></tr></tfoot></table></div><div class="grid stats" style="margin-top:14px">${stat('Year income',total,String(y))}${stat('Extra income',extra,String(y),'pos')}${stat('Year spending',spent,String(y))}${stat('Year net',total+extra-spent,'income − spending',total+extra>=spent?'pos':'neg')}</div>`;
 }

 function renderSettings(){
  const s=state.settings,themes=[['onyx','Onyx Green'],['graphite','Graphite'],['midnight','Midnight Navy'],['emerald','Emerald Dark'],['noir','Noir AMOLED'],['ivory','Ivory Light'],['sand','Sand Warm']];
  const paletteNames={bg:'Page background',bg2:'Cards and panels',bg3:'Raised surfaces',border:'Borders',text:'Main text',muted:'Secondary text',accent:'Accent'};
  $('#page-settings').innerHTML=`<div class="page-head"><div><h2>Settings</h2><p class="muted small">Currency, appearance, categories and data</p></div></div><div class="split"><div class="card"><h3>Base currency & exchange rates</h3><label class="ctl" style="max-width:220px"><span>Base currency</span><select id="setBase">${['USD','KES','QAR','AED'].map(c=>`<option ${c===s.base?'selected':''}>${c}</option>`).join('')}</select></label><table class="tbl" style="margin-top:10px"><thead><tr><th>Currency</th><th class="num">1 USD =</th></tr></thead><tbody>${['KES','QAR','AED'].map(c=>`<tr><td>${c}</td><td class="num"><input class="cell-input num-input" type="number" step="any" value="${s.fx[c]}" data-fx="${c}"></td></tr>`).join('')}</tbody></table><div class="toolbar" style="margin-top:10px"><button class="btn" type="button" data-refresh-fx>Refresh rates online</button><span class="small muted">${s.fxUpdated?`Last refreshed ${esc(new Date(s.fxUpdated).toLocaleString())}`:'Free rates via open.er-api.com · manual rates work offline'}</span></div></div><div class="card"><h3>Theme</h3><div class="swatches">${themes.map(([k,n])=>`<button class="swatch ${k===s.theme?'active':''}" data-set-theme="${k}" aria-label="${n}" title="${n}" style="background:${k==='onyx'?'linear-gradient(135deg,#121418 55%,#3ddd97 55%)':k==='ivory'?'linear-gradient(135deg,#f4f2ec,#e2ddd2)':'linear-gradient(135deg,var(--bg2),var(--accent))'}"></button>`).join('')}<button class="swatch ${s.theme==='custom'?'active':''}" data-set-theme="custom" aria-label="Custom colors" title="Custom colors" style="background:linear-gradient(135deg,${s.customTheme.bg} 50%,${s.customTheme.accent} 50%)"></button></div><p class="small muted">Choose a preset or edit your own palette.</p><div class="theme-colors">${Object.entries(paletteNames).map(([key,label])=>`<label class="theme-color"><span>${label}</span><input type="color" aria-label="${label}" value="${s.customTheme[key]}" data-theme-color="${key}"></label>`).join('')}</div></div></div><div class="card" style="margin-top:14px"><h3>Online assistant</h3><p class="small muted">Choose your AI provider and add its API key. The key stays in this browser and is sent only to that provider with your question; ledger entries are never sent. GroqCloud receives only the question you ask, not your ledger data; API usage may incur charges.</p><label class="ctl" style="max-width:420px"><span>AI provider</span><select id="aiProvider"><option value="openai" ${s.aiProvider==='openai'?'selected':''}>OpenAI</option><option value="anthropic" ${s.aiProvider==='anthropic'?'selected':''}>Anthropic (Claude)</option><option value="gemini" ${s.aiProvider==='gemini'?'selected':''}>Google Gemini</option></select></label><label class="ctl" style="max-width:420px;margin-top:10px"><span>${s.aiProvider==='anthropic'?'Anthropic':s.aiProvider==='gemini'?'Google Gemini':'OpenAI'} API key (optional)</span><input type="password" id="aiKey" value="${esc(s.aiKeys[s.aiProvider])}" autocomplete="off" placeholder="${s.aiProvider==='anthropic'?'sk-ant-…':s.aiProvider==='gemini'?'AIza…':'sk-…'}"></label><label class="ctl" style="max-width:420px;margin-top:10px"><span>Model</span><input id="aiModel" value="${esc(s.aiModels[s.aiProvider])}" placeholder="${AI_MODELS[s.aiProvider]}"></label><p class="small muted">Without an API key, online questions use Wikipedia search. Offline, the assistant answers from saved ledger totals.</p></div><div class="card" style="margin-top:14px"><h3>Spending targets</h3><div class="toolbar"><label class="ctl"><span>Daily</span><input type="number" id="settingsDaily" value="${s.dailyTarget}"></label><label class="ctl"><span>Weekly</span><input type="number" id="settingsWeekly" value="${s.weeklyTarget}"></label></div></div><div class="card" style="margin-top:14px"><h3>Categories & monthly budgets</h3><div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th>Color</th><th class="num">Monthly budget</th><th></th></tr></thead><tbody>${s.categories.map(c=>`<tr><td><input class="cell-input" value="${esc(c.name)}" data-cid="${c.id}" data-cfield="name"></td><td><input type="color" value="${c.color}" data-cid="${c.id}" data-cfield="color"></td><td class="num"><input class="cell-input num-input" type="number" value="${c.budget}" data-cid="${c.id}" data-cfield="budget"></td><td><button class="btn sm danger" data-del-cat="${c.id}" title="Delete category">×</button></td></tr>`).join('')}</tbody></table></div><form class="toolbar" id="categoryForm" style="margin-top:10px"><label class="ctl" style="max-width:220px"><span>New category</span><input name="name" placeholder="Category name" required></label><label class="ctl"><span>Budget</span><input name="budget" type="number" min="0" step="any" placeholder="0"></label><label class="ctl"><span>Color</span><input name="color" type="color" value="#35d47b"></label><button class="btn primary" type="submit">Add category</button></form></div><div class="card" style="margin-top:14px"><h3>Data</h3><div class="form-row"><button class="btn" data-export>Export JSON</button><button class="btn" data-export-csv>Export expenses CSV</button><button class="btn" data-import>Import JSON</button><input type="file" id="importFile" accept="application/json" hidden><button class="btn danger" data-reset>Reset everything</button></div><p class="small muted">${state.expenses.length} expenses · ${state.holdings.length} holdings · ${state.extras.length} extras · stored locally in this browser</p></div>`;
  const providerNames={openai:'OpenAI',anthropic:'Anthropic (Claude)',gemini:'Google Gemini',groq:'GroqCloud'};
  $('#aiProvider').innerHTML=Object.entries(providerNames).map(([id,name])=>`<option value="${id}" ${s.aiProvider===id?'selected':''}>${name}</option>`).join('');
  $('#aiKey').closest('label').querySelector('span').textContent=`${providerNames[s.aiProvider]} API key (optional)`;
  $('#aiKey').placeholder=s.aiProvider==='groq'?'gsk_…':s.aiProvider==='anthropic'?'sk-ant-…':s.aiProvider==='gemini'?'AIza…':'sk-…';
  if(s.aiProvider==='groq')$('#aiKey').closest('label').insertAdjacentHTML('afterend','<p class="small muted">Create a Groq API key at <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer">console.groq.com/keys</a>. Groq requests answer general questions and do not include your ledger data.</p>');
  $('#page-settings').insertAdjacentHTML('afterbegin',`<div class="card" style="margin-bottom:14px"><h3>Nairobi Stock Exchange prices</h3><p class="small muted">Add your RapidAPI key for the Nairobi Stock Exchange API. It is stored only in this browser and sent to RapidAPI when you refresh prices. Do not share it or include it in exports.</p><label class="ctl" style="max-width:420px"><span>RapidAPI key</span><input type="password" id="nseApiKey" value="${esc(s.nseApiKey||'')}" autocomplete="off" placeholder="Enter your RapidAPI key"></label><p class="small muted">Get a key by subscribing to the <a href="https://rapidapi.com/iancenry/api/nairobi-stock-exchange-nse" target="_blank" rel="noopener noreferrer">Nairobi Stock Exchange API on RapidAPI</a>. Usage limits or charges depend on your plan.</p></div>`);
  const aiSettings=$('#page-settings #aiProvider')?.closest('.card');
  aiSettings?.insertAdjacentHTML('beforeend','<button class="btn" type="button" data-open-ai>Open assistant</button>');
 }

async function refreshExchangeRates(){
 if(!navigator.onLine){toast('Offline — using your saved exchange rates');return}
 const button=$('[data-refresh-fx]');if(button)button.disabled=true;
 try{
  const response=await fetch('https://open.er-api.com/v6/latest/USD');
  if(!response.ok)throw new Error(`Exchange-rate service returned ${response.status}`);
  const data=await response.json();
  if(data.result!=='success'||!data.rates)throw new Error(data['error-type']||'The service returned invalid exchange-rate data');
  const rates={USD:1};
  for(const currency of ['KES','QAR','AED']){
   const rate=Number(data.rates[currency]);
   if(!Number.isFinite(rate)||rate<=0)throw new Error(`No valid ${currency} rate was returned`);
   rates[currency]=rate;
  }
  state.settings.fx=Object.assign({},state.settings.fx,rates);
  const timestamp=Date.parse(data.time_last_update_utc||'');
  state.settings.fxUpdated=new Date(Number.isFinite(timestamp)?timestamp:Date.now()).toISOString();
  save();renderAll();toast('Exchange rates refreshed from open.er-api.com');
 }catch(error){toast(`Exchange-rate refresh failed: ${error.message}`)}
 finally{if(button?.isConnected)button.disabled=false}
}

async function refreshPrices(){
  if(!navigator.onLine){toast('Offline — keeping your saved prices');return}
  const crypto=state.holdings.filter(h=>h.type==='crypto'),ids=[...new Set(crypto.map(h=>ASSETS.find(a=>a.symbol===h.symbol&&a.type==='crypto')?.priceId).filter(Boolean))];
  let updated=0,unavailable=0;
  if(ids.length){
   try{
    const response=await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids.join(','))}&vs_currencies=usd`);
    if(!response.ok)throw new Error(`Crypto price service returned ${response.status}`);
    const prices=await response.json();
    crypto.forEach(h=>{const id=ASSETS.find(a=>a.symbol===h.symbol&&a.type==='crypto')?.priceId,price=id&&Number(prices[id]?.usd);if(price>0){h.current=convert(price,'USD',h.currency);updated++}else unavailable++});
   }catch(error){unavailable+=crypto.length}
  }
  const usStocks=state.holdings.filter(h=>['NASDAQ','NYSE','NYSE Arca'].includes(h.exchange)&&h.symbol);
  for(const h of usStocks){
   try{
    const symbol=h.symbol.toLowerCase().replace('.','-')+'.us',response=await fetch(`https://stooq.com/q/l/?s=${encodeURIComponent(symbol)}&f=sd2t2ohlcv&h&e=csv`);
    if(!response.ok)throw new Error(`Stock price service returned ${response.status}`);
    const line=(await response.text()).split(/\r?\n/)[1]||'',price=Number(line.split(',')[6]);
    if(price>0){h.current=convert(price,'USD',h.currency);updated++}else unavailable++;
   }catch(error){unavailable++}
  }
  const nseStocks=state.holdings.filter(h=>h.exchange==='NSE'&&h.symbol);
  let nseNotice='';
  if(nseStocks.length){
   if(!state.settings.nseApiKey?.trim())nseNotice='NSE not updated: add your RapidAPI key in Settings';
   else try{
     const host='nairobi-stock-exchange-nse.p.rapidapi.com',headers={'X-RapidAPI-Key':state.settings.nseApiKey.trim(),'X-RapidAPI-Host':host};
     const requestNse=async path=>{
      const response=await fetch(`https://${host}${path}`,{headers}),text=await response.text();
      if(!response.ok){const detail=text.replaceAll(headers['X-RapidAPI-Key'],'[redacted]').slice(0,160);const error=new Error(`RapidAPI returned ${response.status}${detail?`: ${detail}`:''}`);error.status=response.status;throw error}
      try{return JSON.parse(text)}catch{throw new Error('RapidAPI returned invalid JSON')}
     };
     const quoteRows=payload=>{const data=payload?.data??payload;return Array.isArray(data)?data:data&&typeof data==='object'?[data]:[]};
     let quotes=[];
     try{quotes=quoteRows(await requestNse('/stocks'))}catch(error){if(error.status!==404)throw error}
     const byTicker=new Map(quotes.map(quote=>[String(quote.ticker||quote.symbol||quote.code||'').trim().toUpperCase(),quote]));
     let nseUpdated=0,nseUnavailable=0,nseError='';
     const endpointNames={ABSA:['Absa Bank Kenya','ABSA'],CIC:['CIC Insurance Group','CIC'],SCOM:['Safaricom','SCOM'],KCB:['KCB Group','KCB'],EQTY:['Equity Group','EQTY'],EABL:['East African Breweries','EABL'],COOP:['Co-operative Bank','COOP'],BAT:['BAT Kenya','BAT'],KEGN:['KenGen','KEGN'],KPC:['KPC'],KPLC:['Kenya Power','KPLC'],NCBA:['NCBA Group','NCBA'],SLAM:['Sanlam Kenya','SLAM'],SMER:['Sameer Africa','SMER']};
     for(const holding of nseStocks){
      let quote=byTicker.get(holding.symbol.trim().toUpperCase());
      if(!quote){
       for(const name of endpointNames[holding.symbol.toUpperCase()]||[holding.name,holding.symbol]){
        try{
         const rows=quoteRows(await requestNse(`/stocks/${encodeURIComponent(name)}`));
         quote=rows.find(row=>String(row.ticker||row.symbol||row.code||'').trim().toUpperCase()===holding.symbol.trim().toUpperCase())||(rows.length===1?rows[0]:null);
         if(quote)break;
        }catch(error){nseError=error.message;if(error.status!==404)break}
       }
      }
      const price=Number(String(quote?.price??'').replace(/,/g,''));
      if(price>0){holding.current=price;updated++;nseUpdated++}else{unavailable++;nseUnavailable++}
     }
     if(nseUnavailable)nseNotice=`NSE: ${nseUpdated} updated; ${nseUnavailable} unavailable`;
     if(nseUnavailable&&!nseUpdated&&nseError)nseNotice=`NSE refresh failed: ${nseError}`;
   }catch(error){unavailable+=nseStocks.length;nseNotice=`NSE refresh failed: ${error.message}`}
  }
  save();renderPortfolio();
  toast(`${updated?`Prices refreshed: ${updated} updated${unavailable?`, ${unavailable} unchanged`:''}`:'No live prices available — saved prices kept'}${nseNotice?` · ${nseNotice}`:''}`);
}

 const RENDER={dashboard:renderDashboard,expenses:renderExpenses,calendar:renderCalendar,portfolio:renderPortfolio,extras:renderExtras,income:renderIncome,settings:renderSettings};
 function activeTab(){return $('.tab-btn.active')?.dataset.tab||'dashboard'}
 function renderAll(){applyTheme();$('#baseCurrency').value=state.settings.base;$('#themeSelect').value=state.settings.theme;RENDER[activeTab()]()}
 function changeBaseCurrency(nextBase){const previousBase=state.settings.base;if(previousBase===nextBase)return;state.settings.incomeOverrides=Object.fromEntries(Object.entries(state.settings.incomeOverrides).map(([month,amount])=>[month,convert(amount,previousBase,nextBase)]));state.settings.incomeDefault=0;state.settings.base=nextBase;save();renderAll()}
 function switchTab(tab){$$('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));$$('.tab-page').forEach(p=>p.classList.toggle('active',p.id==='page-'+tab));RENDER[tab]();window.scrollTo(0,0)}
 $('#tabs').addEventListener('click',e=>{const b=e.target.closest('.tab-btn');if(b)switchTab(b.dataset.tab)});
 $('#baseCurrency').addEventListener('change',e=>changeBaseCurrency(e.target.value));
 $('#themeSelect').addEventListener('change',e=>{state.settings.theme=e.target.value;save();renderAll()});

 document.addEventListener('submit',e=>{
  const f=e.target;
  if(f.id==='quickEntryForm'){
   e.preventDefault();const fd=new FormData(f),kind=fd.get('kind'),entry={id:uid(),date:fd.get('date'),time:fd.get('time')||currentTime(),category:fd.get('category'),note:fd.get('note'),amount:Number(fd.get('amount'))||0,currency:fd.get('currency')};
   if(kind==='expense')state.expenses.push(entry);else state.extras.push({...entry,kind});
   selectedCalendarDate=entry.date;const entryDate=date(entry.date);calYear=entryDate.getFullYear();calMonth=entryDate.getMonth();
   save();$('#quickEntryDialog').close();renderAll();toast('Entry added');return;
  }
  if(f.id==='expenseForm'){e.preventDefault();const fd=new FormData(f);state.expenses.push({id:uid(),date:fd.get('date'),time:fd.get('time')||currentTime(),category:fd.get('category'),note:fd.get('note'),amount:Number(fd.get('amount'))||0,currency:fd.get('currency'),createdAt:Date.now()});save();renderExpenses();toast('Expense added')}
  if(f.dataset.extraKind){e.preventDefault();const fd=new FormData(f);state.extras.push({id:uid(),kind:f.dataset.extraKind,date:fd.get('date'),time:currentTime(),category:fd.get('category'),note:fd.get('note'),amount:Number(fd.get('amount'))||0,currency:fd.get('currency')});save();renderExtras();toast('Entry added')}
  if(f.id==='categoryForm'){e.preventDefault();const fd=new FormData(f),name=String(fd.get('name')||'').trim();if(name){state.settings.categories.push({id:uid(),name,color:String(fd.get('color')||'#3ddd97'),budget:Number(fd.get('budget'))||0});save();renderSettings();toast('Category added')}}
 });
 document.addEventListener('input',e=>{if(e.target.id==='expenseSearch'){window.expenseSearch=e.target.value;renderExpenses();const input=$('#expenseSearch');if(input){input.focus();input.setSelectionRange(input.value.length,input.value.length)}}});
 document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='quickEntryKind')updateQuickEntryCategories();
  if(t.id==='setBase')changeBaseCurrency(t.value);
  if(t.id==='incomeYear'){window.incomeYear=Number(t.value);renderIncome()}
  if(t.id==='dailyTarget'||t.id==='settingsDaily'){state.settings.dailyTarget=Number(t.value)||0;save();renderCalendar()}
  if(t.id==='weeklyTarget'||t.id==='settingsWeekly'){state.settings.weeklyTarget=Number(t.value)||0;save();renderCalendar()}
  if(t.dataset.incomeMonth){state.settings.incomeOverrides[t.dataset.incomeMonth]=Number(t.value)||0;save();renderIncome()}
  if(t.dataset.fx){state.settings.fx[t.dataset.fx]=Number(t.value)||1;save()}
  if(t.id==='nseApiKey'){state.settings.nseApiKey=t.value.trim();save()}
  if(t.dataset.themeColor){state.settings.customTheme[t.dataset.themeColor]=t.value;state.settings.theme='custom';save();applyTheme();$('#themeSelect').value='custom';$$('.swatch').forEach(b=>b.classList.toggle('active',b.dataset.setTheme==='custom'))}
  if(t.id==='aiProvider'){state.settings.aiProvider=t.value;save();renderSettings();updateAssistantMode()}
  if(t.id==='aiKey'){state.settings.aiKeys[state.settings.aiProvider]=t.value.trim();save();updateAssistantMode()}
  if(t.id==='aiModel'){state.settings.aiModels[state.settings.aiProvider]=t.value.trim()||AI_MODELS[state.settings.aiProvider];save()}
  if(t.dataset.field){const x=state.expenses.find(x=>x.id===t.dataset.eid);if(x){x[t.dataset.field]=t.dataset.field==='amount'?Number(t.value)||0:t.value;save();renderExpenses()}}
  if(t.dataset.hfield){const h=state.holdings.find(x=>x.id===t.dataset.hid);if(h){if(t.dataset.hfield==='asset'){const asset=ASSETS.find(a=>assetKey(a)===t.value);if(asset){Object.assign(h,{name:asset.name,symbol:asset.symbol,type:asset.type,exchange:asset.exchange,currency:asset.currency,buy:0,current:0})}else if(t.value==='custom'&&!h.name){Object.assign(h,{name:'Custom asset',type:'other',exchange:'',symbol:''})}}else{h[t.dataset.hfield]=['qty','buy','current'].includes(t.dataset.hfield)?Number(t.value)||0:t.value}save();renderPortfolio()}}
  if(t.dataset.xfield){const x=state.extras.find(x=>x.id===t.dataset.xid);if(x){x[t.dataset.xfield]=t.dataset.xfield==='amount'?Number(t.value)||0:t.value;save();renderExtras()}}
  if(t.dataset.cfield){const c=state.settings.categories.find(x=>x.id===t.dataset.cid);if(c){c[t.dataset.cfield]=t.dataset.cfield==='budget'?Number(t.value)||0:t.value;save()}}
  if(t.id==='importFile'){const file=t.files&&t.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const data=JSON.parse(r.result);if(!data.settings||!Array.isArray(data.expenses))throw new Error('invalid');const defaults=defaultState(),localKeys=state.settings.aiKeys,localNseApiKey=state.settings.nseApiKey;data.settings=Object.assign(defaults.settings,data.settings);normalizeAiSettings(data.settings);data.settings.aiKeys=localKeys;data.settings.nseApiKey=localNseApiKey;data.settings.customTheme=Object.assign({},DEFAULT_CUSTOM_THEME,data.settings.customTheme||{});data.settings.fx=Object.assign(defaults.settings.fx,data.settings.fx||{});data.settings.extraCats=Object.assign(defaults.settings.extraCats,data.settings.extraCats||{});if(!Array.isArray(data.holdings))data.holdings=[];if(!Array.isArray(data.extras))data.extras=[];if(!Array.isArray(data.settings.categories))data.settings.categories=defaults.settings.categories;state=data;save();renderAll();toast('Ledger imported')}catch(err){toast('Import failed — invalid JSON')}};r.readAsText(file)}
 });
 document.addEventListener('click',e=>{
  const t=e.target.closest('button')||e.target;
  if(t.hasAttribute('data-open-quick-entry'))openQuickEntry();
  if(t.hasAttribute('data-close-quick-entry'))$('#quickEntryDialog').close();
  if(t.hasAttribute('data-open-ai'))$('#aiPanel').hidden=false;
  if(t.dataset.setTheme){state.settings.theme=t.dataset.setTheme;save();renderAll()}
  if(t.dataset.aiSuggestion){$('#aiInput').value=t.dataset.aiSuggestion;$('#aiForm').requestSubmit()}
  if(t.dataset.delExp){if(confirm('Delete this expense?')){state.expenses=state.expenses.filter(x=>x.id!==t.dataset.delExp);save();renderExpenses();toast('Expense deleted')}}
  if(t.dataset.delH){if(confirm('Delete this holding?')){state.holdings=state.holdings.filter(x=>x.id!==t.dataset.delH);save();renderPortfolio();toast('Holding deleted')}}
  if(t.dataset.delX){if(confirm('Delete this entry?')){state.extras=state.extras.filter(x=>x.id!==t.dataset.delX);save();renderExtras();toast('Entry deleted')}}
  if(t.dataset.delCat){if(confirm('Delete this category?')){state.settings.categories=state.settings.categories.filter(c=>c.id!==t.dataset.delCat);save();renderSettings();toast('Category deleted')}}
  if(t.hasAttribute('data-add-holding')){state.holdings.push({id:uid(),name:'',symbol:'',type:'',exchange:'',currency:state.settings.base,qty:1,buy:0,current:0});save();renderPortfolio();toast('Choose an asset from the list')}
  if(t.hasAttribute('data-refresh-prices'))refreshPrices();
  if(t.hasAttribute('data-refresh-fx'))refreshExchangeRates();
  if(t.dataset.calDate){selectedCalendarDate=t.dataset.calDate;renderCalendar()}
  if(t.dataset.calMonth){const n=Number(t.dataset.calMonth);if(!n){calYear=new Date().getFullYear();calMonth=new Date().getMonth();selectedCalendarDate=today()}else{calMonth+=n;if(calMonth<0){calMonth=11;calYear--}if(calMonth>11){calMonth=0;calYear++}selectedCalendarDate=iso(new Date(calYear,calMonth,1))}renderCalendar()}
  if(t.hasAttribute('data-export')){const backup=JSON.parse(JSON.stringify(state));delete backup.settings.aiKeys;delete backup.settings.nseApiKey;const b=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ledgerline-export.json';a.click();toast('JSON exported (API keys excluded)')}
  if(t.hasAttribute('data-export-csv')){const csv='Date,Category,Note,Amount,Currency,Value ('+state.settings.base+')\n'+state.expenses.map(e=>[e.date,e.category,`"${(e.note||'').replace(/"/g,'""')}"`,e.amount,e.currency,convert(e.amount,e.currency).toFixed(2)].join(',')).join('\n');const b=new Blob([csv],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ledgerline-expenses.csv';a.click();toast('CSV exported')}
  if(t.hasAttribute('data-import'))$('#importFile').click()
  if(t.hasAttribute('data-reset')&&confirm('Erase all ledger data and restore empty settings?')){state=defaultState();save();renderAll();toast('Data reset')}
 });
 $('#aiClose').addEventListener('click',()=>{$('#aiPanel').hidden=true});
 $('#quickEntryDialog').addEventListener('click',e=>{if(e.target===$('#quickEntryDialog'))$('#quickEntryDialog').close()});
 const assistantSuggestions=['How much have I spent this month?','Which categories are over budget?','What is my portfolio worth?','How much income did I record this month?'];
 function updateAssistantMode(){const el=$('#aiMode');if(!el)return;const provider=state.settings.aiProvider,name={openai:'OpenAI',anthropic:'Claude',gemini:'Gemini',groq:'Groq'}[provider];el.textContent=!navigator.onLine?'Offline · answers use this device only':state.settings.aiKeys[provider]?`Online · ${name}${provider==='groq'?' AI chat':' web research'}`:'Online · Wikipedia search';$('#aiSuggestions').innerHTML=assistantSuggestions.map(q=>`<button type="button" data-ai-suggestion="${esc(q)}">${esc(q)}</button>`).join('')}
 function assistantMessage(text,sources=[]){
  const log=$('#aiLog'),bubble=document.createElement('div');bubble.className='ai-msg ai';bubble.textContent=text;log.append(bubble);
  const safeSources=sources.filter(s=>{try{return new URL(s.url).protocol==='https:'}catch{return false}});
  if(safeSources.length){const list=document.createElement('div');list.className='ai-sources';list.textContent='Sources';safeSources.forEach(s=>{const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.title||s.url;list.append(a)});log.append(list)}
  log.scrollTop=log.scrollHeight;
 }
 function offlineAnswer(q){
  const month=today().slice(0,7),monthExpenses=state.expenses.filter(x=>x.date.startsWith(month)),spend=sumBase(monthExpenses),income=Number(state.settings.incomeOverrides[month])||0,extraIncome=sumExtras('income',`${month}-01`,today()),totals=new Map();
  monthExpenses.forEach(x=>totals.set(x.category,(totals.get(x.category)||0)+convert(x.amount,x.currency)));
  const top=[...totals].sort((a,b)=>b[1]-a[1])[0],word=q.toLowerCase();
  if(/budget|category/.test(word)){const rows=state.settings.categories.map(c=>({name:c.name,budget:Number(c.budget)||0,spent:totals.get(c.name)||0})).filter(c=>c.budget>0).sort((a,b)=>(b.spent/b.budget)-(a.spent/a.budget));if(!rows.length)return 'No monthly category budgets are set yet. You can add them in Settings.';const over=rows.filter(c=>c.spent>c.budget);return over.length?`Over budget this month: ${over.map(c=>`${c.name} (${fmt(c.spent)} spent of ${fmt(c.budget)})`).join('; ')}.`:`No categories are over budget this month. Highest budget use: ${rows[0].name} at ${fmt(rows[0].spent)} of ${fmt(rows[0].budget)}.`}
  if(/portfolio|holding|investment|stock|crypto/.test(word)){const p=portfolioTotals();return state.holdings.length?`Your saved portfolio is valued at ${fmt(p.value)} (cost basis ${fmt(p.invested)}; unrealized ${p.pnl>=0?'gain':'loss'} ${fmt(Math.abs(p.pnl))}).`:'There are no holdings saved in your ledger yet.'}
  if(/income|salary|earned/.test(word))return `Recorded income for this month: ${fmt(income+extraIncome)} (${fmt(income)} regular income and ${fmt(extraIncome)} extra income).`;
  if(/spend|expense|cost|paid/.test(word))return monthExpenses.length?`You have spent ${fmt(spend)} across ${monthExpenses.length} recorded expenses this month${top?`. Largest category: ${top[0]} at ${fmt(top[1])}`:''}.`:'No expenses are recorded for this month.';
  return 'I’m offline, so I can answer questions from your saved ledger only. Try one of the suggested questions below, or connect to the internet for web research.';
 }
 async function onlineResearch(q){
  const provider=state.settings.aiProvider,key=state.settings.aiKeys[provider],model=state.settings.aiModels[provider]||AI_MODELS[provider];
  if(key&&provider==='groq'){
   const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`},body:JSON.stringify({model,messages:[{role:'system',content:'Answer the user clearly and concisely. Be honest about uncertainty and do not claim to have searched the web. The user’s personal ledger data is not provided; never imply that you can see it.'},{role:'user',content:q}],temperature:0.4,max_tokens:1200})});
   const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`Groq request failed (${response.status})`);
   const answer=data.choices?.[0]?.message?.content?.trim();
   if(!answer)throw new Error('Groq returned no answer. Check the API key and model.');
   return{answer,sources:[]};
  }
  if(key&&provider==='anthropic'){
   const response=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model,max_tokens:1200,tools:[{type:'web_search_20250305',name:'web_search',max_uses:5}],messages:[{role:'user',content:`Answer this question using web research. Be concise, distinguish facts from uncertainty, and cite sources when available. Do not assume or access any personal ledger data.\n\nQuestion: ${q}`} ]})});
   const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`Anthropic request failed (${response.status})`);
   const blocks=data.content||[],answer=blocks.filter(b=>b.type==='text').map(b=>b.text).join('\n\n'),sources=[];
   for(const block of blocks){for(const citation of block.citations||[])if(citation.url)sources.push({url:citation.url,title:citation.title});if(block.type==='web_search_tool_result')for(const result of block.content||[])if(result.url)sources.push({url:result.url,title:result.title})}
   if(!answer)throw new Error('Claude returned no answer. Check the API key, model, and web-search access.');
   return{answer,sources};
  }
  if(key&&provider==='gemini'){
   const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:`Answer this question using web research. Be concise, distinguish facts from uncertainty, and cite sources when available. Do not assume or access any personal ledger data.\n\nQuestion: ${q}`}]}],tools:[{google_search:{}}]})});
   const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`Gemini request failed (${response.status})`);
   const candidate=data.candidates?.[0],answer=(candidate?.content?.parts||[]).map(part=>part.text||'').filter(Boolean).join('\n\n'),sources=(candidate?.groundingMetadata?.groundingChunks||[]).map(chunk=>chunk.web).filter(web=>web?.uri).map(web=>({url:web.uri,title:web.title}));
   if(!answer)throw new Error('Gemini returned no answer. Check the API key, model, and Google Search access.');
   return{answer,sources};
  }
  if(key&&provider==='openai'){
   const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`},body:JSON.stringify({model,tools:[{type:'web_search_preview'}],input:`Answer this question using web research. Be concise, distinguish facts from uncertainty, and cite sources when available. Do not assume or access any personal ledger data.\n\nQuestion: ${q}`})});
   const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`OpenAI request failed (${response.status})`);
   const sources=[];for(const item of data.output||[])for(const part of item.content||[])for(const ann of part.annotations||[])if(ann.type==='url_citation'&&ann.url)sources.push({url:ann.url,title:ann.title});
   const answer=data.output_text|| (data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n');
   if(!answer)throw new Error('The assistant returned no answer. Try again or check your model and API key.');
   return{answer,sources};
  }
  const url=`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&origin=*&srlimit=3`;
  const response=await fetch(url);if(!response.ok)throw new Error(`Web search failed (${response.status})`);
  const data=await response.json(),results=data.query?.search||[];
  if(!results.length)return{answer:'No matching Wikipedia pages were found. Add an AI provider API key in Settings for broader web research.',sources:[]};
  const doc=new DOMParser();
  const summaries=results.map(r=>`${r.title}: ${doc.parseFromString(r.snippet,'text/html').body.textContent}`).join('\n\n');
  return{answer:`Wikipedia search results for “${q}”:\n\n${summaries}\n\nFor broader AI research, add an AI provider API key in Settings.`,sources:results.map(r=>({title:r.title,url:`https://en.wikipedia.org/wiki/${encodeURIComponent(r.title.replace(/ /g,'_'))}`}))};
 }
 $('#aiForm').addEventListener('submit',async e=>{e.preventDefault();const i=$('#aiInput'),q=i.value.trim();if(!q)return;const log=$('#aiLog'),send=$('#aiForm button[type=submit]');const user=document.createElement('div');user.className='ai-msg user';user.textContent=q;log.append(user);i.value='';send.disabled=true;updateAssistantMode();try{if(!navigator.onLine){assistantMessage(offlineAnswer(q))}else{const result=await onlineResearch(q);assistantMessage(result.answer,result.sources)}}catch(error){assistantMessage(`I couldn’t complete the online research: ${error.message}`)}finally{send.disabled=false;log.scrollTop=log.scrollHeight}});
 function updateNetworkStatus(){const status=$('#networkStatus');if(status){status.textContent=navigator.onLine?'Online':'Offline · saved data';status.classList.toggle('offline',!navigator.onLine)}}
 window.addEventListener('online',updateNetworkStatus);
 window.addEventListener('offline',updateNetworkStatus);
 window.addEventListener('online',updateAssistantMode);window.addEventListener('offline',updateAssistantMode);
 save();applyTheme();$('#baseCurrency').value=state.settings.base;$('#themeSelect').value=state.settings.theme;renderDashboard();updateAssistantMode();
 updateNetworkStatus();
 if('serviceWorker' in navigator && /^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>registration.update()).catch(error=>console.warn('Offline support could not be enabled:',error));
