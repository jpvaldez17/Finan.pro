'use strict';
const $=s=>document.querySelector(s);
const CATS={'Alimentación':['🍽️','#E88A19'],'Transporte':['🚌','#e11d2e'],'Educación':['🎓','#3D9297'],'Vivienda':['🏠','#92704F'],'Salud':['❤️','#8f1d2c'],'Compras':['🛍️','#7B5EA7'],'Entretenimiento':['🎮','#18A66A'],'Servicios':['💡','#eab308'],'Suscripciones':['📺','#0ea5e9'],'Otros':['📦','#64748b']};
const ICATS=['Salario','Negocios','Trabajos independientes','Becas','Devoluciones','Otros'];
const TYPES={gasto:'Gasto',ingreso:'Ingreso',transferencia:'Transferencia',prestamo:'Préstamo dado',deuda:'Préstamo recibido',ahorro:'Aporte a meta',devolucion:'Devolución',reembolso:'Reembolso'};
const INC=['ingreso','devolucion','reembolso'],IN=[...INC,'deuda'],OUT=['gasto','prestamo','ahorro'];
const LG='<div class="lg"><span><i style="background:#3D9297"></i>Sobre el promedio</span><span><i style="background:#A31B2E"></i>Bajo el promedio</span><b>- - Promedio</b></div>';
const METHODS=['Efectivo','Tarjeta de débito','Tarjeta de crédito','QR','Transferencia','Otros'];
const sv=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICONS={inicio:sv('<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/>'),mov:sv('<path d="M7 4h10v16l-2.5-1.8L12 20l-2.5-1.8L7 20z"/><path d="M10 9h4M10 13h4"/>'),stats:sv('<path d="M5 20V11M12 20V4M19 20v-6"/>'),metas:sv('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>'),mas:sv('<path d="M5 7h14M5 12h14M5 17h14"/>'),eye:sv('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeoff:sv('<path d="M3 3l18 18"/><path d="M10.6 5.1A9.6 9.6 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4M6.5 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.2-1"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/>')};
const NAVS=[['inicio','inicio','Inicio','#336B75'],['mov','mov','Movimientos','#a31b2e'],['stats','stats','Estadísticas','#3D9297'],['metas','metas','Metas','#18A66A'],['mas','mas','Más','#92704F']];
let hide=localStorage.getItem('fp_hide')==='1',hr=30;
const mny=n=>hide?'Bs •••':fmt(n);
const fl=(k,e)=>{const v=+localStorage.getItem(k);return v?new Date(v).toLocaleString('es-BO',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):e};
function ovl(h,c){let o=$('#ovl');if(!o){o=document.createElement('dialog');o.id='ovl';o.onclick=e=>{if(e.target===o)o.close()};document.body.append(o)}o.className=c||'';o.innerHTML=h;o.showModal();return o}
window.openChat=()=>ovl(`<div class="ov"><div class="ovh"><h3>🤖 Pregunta a FinanPro</h3><button class="ovx" aria-label="Cerrar" onclick="this.closest('dialog').close()">✕</button></div><div id="chat" class="mu" style="min-height:70px;max-height:40vh;overflow:auto;margin-bottom:8px">Pregunta sobre tus datos: “¿cuánto gasté este mes?”, “¿en qué categoría gasto más?”, “gastos pequeños”, “¿qué días gasto más?”, “¿puedo ahorrar?”.</div><div class="chips2">${['Resumen','¿Puedo ahorrar?','Proyección del mes','Comparar con mes pasado','Presupuestos','Mis metas'].map(x=>`<button onclick="askq('${x}')">${x}</button>`).join('')}</div><input id="cq" placeholder="Escribe tu pregunta" onkeydown="if(event.key==='Enter')ask()"><button class="btn tq" style="width:100%" onclick="ask()">Preguntar</button></div>`);
window.openCalc=()=>{let cur='0',acc=null,op=null,fresh=true,ex='';
 const o=ovl(`<div class="ov"><div class="ovh"><h3>Calculadora</h3><button class="ovx" aria-label="Cerrar" onclick="this.closest('dialog').close()">✕</button></div><div class="cd"><small id="c1"></small><b id="c2">0</b></div><div class="ck">${['C|cl','⌫|cl','÷|op','×|op','7','8','9','−|op','4','5','6','+|op','1','2','3','=|eq','0|z',','].map(k=>{const[a,b]=k.split('|');return `<button data-k="${a}" class="${b||''}">${a}</button>`}).join('')}</div></div>`,'calc');
 const f=n=>String(+n.toFixed(10)).replace('.',','),v=()=>parseFloat(cur.replace(',','.')),calc=(a,b,p)=>p==='+'?a+b:p==='−'?a-b:p==='×'?a*b:b===0?NaN:a/b,show=()=>{$('#c2').textContent=cur;$('#c1').textContent=ex};
 o.querySelector('.ck').onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
  if(cur==='Error'&&k!=='C'){cur='0';acc=null;op=null;ex='';fresh=true}
  if(k==='C'){cur='0';acc=null;op=null;ex='';fresh=true}
  else if(k==='⌫'){if(!fresh)cur=cur.length>1?cur.slice(0,-1):'0'}
  else if(/\d/.test(k)){cur=fresh||cur==='0'?k:cur+k;fresh=false}
  else if(k===','){if(fresh){cur='0,';fresh=false}else if(!cur.includes(','))cur+=','}
  else if(k==='='){if(op){const b=v(),r=calc(acc,b,op);ex=f(acc)+' '+op+' '+f(b)+' =';cur=isNaN(r)?'Error':f(r);acc=null;op=null;fresh=true}}
  else{if(op&&!fresh){const r=calc(acc,v(),op);acc=r;cur=isNaN(r)?'Error':f(r)}else acc=v();op=k;ex=f(acc)+' '+k;fresh=true}
  show()}};
function toggleHide(){hide=!hide;localStorage.setItem('fp_hide',hide?'1':'0');render()}window.toggleHide=toggleHide;
const SMALL=20;
let S,tab='inicio',per='month',charts=[],q={t:'',type:'',cat:''};
/* ---------- IndexedDB ---------- */
const dbp=new Promise(r=>{const o=indexedDB.open('finanpro',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');o.onsuccess=()=>r(o.result)});
async function kv(m,v){const d=await dbp;return new Promise(r=>{const st=d.transaction('kv',m?'readwrite':'readonly').objectStore('kv');const x=m?st.put(v,'state'):st.get('state');x.onsuccess=()=>r(x.result)})}
const save=()=>kv(1,S);
/* ---------- utilidades ---------- */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmt=n=>'Bs '+(+n||0).toLocaleString('es-BO',{minimumFractionDigits:2,maximumFractionDigits:2});
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t,u){const e=$('#toast');e.textContent=t;if(u){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{u();e.className=''};e.append(b)}e.className='s';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',u?6000:3200)}
function range(p){const n=new Date(),s=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 if(p==='today');else if(p==='week')s.setDate(s.getDate()-((s.getDay()+6)%7));else if(p==='month')s.setDate(1);
 else if(p==='3m'){s.setDate(1);s.setMonth(s.getMonth()-2)}else if(p==='year'){s.setMonth(0,1)}
 return [s,new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)]}
const inR=(m,[a,b])=>{const d=new Date(m.date);return d>=a&&d<b};
const sum=(l,f)=>l.filter(f).reduce((a,m)=>a+m.amount,0);
const exp=l=>l.filter(m=>m.type==='gasto'),inc=l=>l.filter(m=>INC.includes(m.type));
function bal(a){let b=a.initial;S.moves.forEach(m=>{if(m.acc===a.id){if(IN.includes(m.type))b+=m.amount;else b-=m.amount}if(m.type==='transferencia'&&m.acc2===a.id)b+=m.amount});return b}
const cinfo=c=>CATS[c]||['💰','#18A66A'];
/* ---------- demo ---------- */
function demo(){const mv=[],now=new Date();let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 const G=[['Pasaje','Transporte',2],['Refresco','Alimentación',5],['Desayuno','Alimentación',10],['Fotocopias','Educación',3],['Taxi','Transporte',15],['Almuerzo','Alimentación',18],['Cine','Entretenimiento',35],['Internet','Servicios',90],['Medicina','Salud',40],['Ropa','Compras',120]];
 for(let i=89;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i,9+Math.floor(rnd()*10));
  for(let k=0;k<1+Math.floor(rnd()*3);k++){const g=G[Math.floor(rnd()*G.length)];mv.push({id:uid(),type:'gasto',amount:g[2],desc:g[0],cat:g[1],date:d.toISOString(),method:'Efectivo',acc:'a1',demo:1})}
  if(d.getDate()===1||d.getDate()===15)mv.push({id:uid(),type:'ingreso',amount:1500,desc:'Pago quincenal',cat:'Salario',date:d.toISOString(),method:'Transferencia',acc:'a2',demo:1})}
 return {accounts:[{id:'a1',name:'Efectivo',initial:200},{id:'a2',name:'Banco',initial:500},{id:'a3',name:'Caja de ahorros',initial:300}],moves:mv,budgets:{'Alimentación':600,'Transporte':250},goals:[{id:uid(),name:'Computadora',target:6000,saved:1500,date:'2027-06-30',hist:[{d:dkey(now),a:1500}],demo:1}],demo:true}}
function empty(){return {accounts:[{id:'a1',name:'Efectivo',initial:0},{id:'a2',name:'Banco',initial:0},{id:'a3',name:'Caja de ahorros',initial:0}],moves:[],budgets:{},goals:[],demo:false}}
/* ---------- navegación ---------- */
function go(t,k){if(!k)q.m='';tab=t;render()}window.go=go;window.goMov=m=>{q.m=m;go('mov',1)};
const EC={"🍽":"#f26b0f","🚌":"#e11d2e","🎓":"#2fb5b0","🏠":"#b9774a","❤":"#e0336f","🛍":"#a45cf0","🎮":"#22b05a","💡":"#eab308","📺":"#0ea5e9","📦":"#8b97a6","💰":"#22b05a","🏦":"#3b82f6","📏":"#2fb5b0","🤖":"#2fb5b0","💾":"#b9774a"};
const EI={'🧮':'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',"🏦": "<path d=\"M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6z\"/>", "🍽": "<path d=\"M4 3v7a2 2 0 0 0 4 0V3M6 10v11M18 3c-2 2-3 5-3 8h3v10\"/>", "🚌": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"14\" rx=\"3\"/><path d=\"M4 11h16M8 21v-4m8 4v-4\"/>", "🎓": "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11.5V16c3 2.5 9 2.5 12 0v-4.5\"/>", "🏠": "<path d=\"M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6\"/>", "❤": "<path d=\"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z\"/>", "🛍": "<path d=\"M5 8h14l-1 13H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>", "🎮": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"5\"/><path d=\"M7 10v5M4.5 12.5h5M16 11.5h.01M18.5 14h.01\"/>", "💡": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3z\"/>", "📺": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 2l4 4 4-4\"/>", "📦": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4z\"/><path d=\"M3 7l9 4 9-4M12 11v10\"/>", "💰": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M14.5 9c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v1.5M12 16.5V18\"/>", "⬆": "<path d=\"M12 20V5M5 12l7-7 7 7\"/>", "⬇": "<path d=\"M12 4v15M5 12l7 7 7-7\"/>", "🐷": "<path d=\"M5 12a7 6 0 0 1 12-3h2v3l2 1v3h-2l-1 3h-3l-.5-1.5h-4L10 19H7l-1-3c-1-1-1-3-1-4z\"/><path d=\"M14 11h.01\"/>", "💵": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/><path d=\"M6 10v4M18 10v4\"/>", "📏": "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>", "🤖": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M12 4v4M9 13h.01M15 13h.01\"/>", "💾": "<path d=\"M5 3h12l3 3v15H5z\"/><path d=\"M8 3v6h8V3M8 21v-7h8v7\"/>", "⛔": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "🟠": "<circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"currentColor\"/>", "🟡": "<circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"currentColor\"/>"};const ER=new RegExp('('+Object.keys(EI).join('|')+')\\uFE0F?','g'),ET=new RegExp(Object.keys(EI).join('|'));
function iconize(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())if(ET.test(n.nodeValue)&&!/^(OPTION|TEXTAREA|SCRIPT|STYLE)$/.test(n.parentNode.nodeName))L.push(n);L.forEach(n=>{const t=n.nodeValue,f=document.createDocumentFragment();let i=0,m;ER.lastIndex=0;while(m=ER.exec(t)){f.append(t.slice(i,m.index));const e=document.createElement('i');e.className='ei';if(EC[m[1]])e.style.setProperty('--ic',EC[m[1]]);e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+EI[m[1]]+'</svg>';f.append(e);i=ER.lastIndex}f.append(t.slice(i));n.replaceWith(f)})}
const BSR=/Bs(?=\s*[-+•\d])/g;
function wrapBs(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode()){if(/^(OPTION|TEXTAREA|SCRIPT|STYLE|H2|H3|INPUT|BUTTON)$/.test(n.parentNode.nodeName)||n.parentNode.classList.contains('bs'))continue;BSR.lastIndex=0;if(BSR.test(n.nodeValue))L.push(n)}
 L.forEach(n=>{const t=n.nodeValue,f=document.createDocumentFragment();let i=0,m;BSR.lastIndex=0;while(m=BSR.exec(t)){f.append(t.slice(i,m.index));const e=document.createElement('span');e.className='bs';e.textContent='Bs';f.append(e);i=BSR.lastIndex}f.append(t.slice(i));n.replaceWith(f)})}
const MO=new MutationObserver(()=>{MO.disconnect();iconize(document.body);wrapBs(document.body);MO.observe(document.body,{childList:true,subtree:true,characterData:true})});MO.observe(document.body,{childList:true,subtree:true,characterData:true});
window.toggleDark=()=>{const d=document.documentElement.classList.toggle('oscuro');try{localStorage.setItem('fp-oscuro',d?'1':'0')}catch(e){}$('meta[name=theme-color]').content=d?'#000000':'#0b0b0c';render()};
function render(){charts.forEach(c=>c.destroy());charts=[];Chart.defaults.color=document.documentElement.classList.contains('oscuro')?'#9aa3ad':'#5B6B7A';Chart.defaults.font.family="'Winky Sans','Trebuchet MS',sans-serif";
 $('#nav').innerHTML=NAVS.map(n=>`<button class="${tab===n[0]?'on':''}" style="--c:${n[3]}" onclick="go('${n[0]}')"><span>${ICONS[n[1]]}</span>${n[2]}</button>`).join('');
 ({inicio:vInicio,mov:vMov,stats:vStats,metas:vMetas,mas:vMas})[tab]();$('#app').scrollTop=0}
const perSel=()=>`<select onchange="per=this.value;render()">${[['today','Hoy'],['week','Esta semana'],['month','Este mes'],['3m','Últimos 3 meses'],['year','Este año']].map(p=>`<option value="${p[0]}" ${per===p[0]?'selected':''}>${p[1]}</option>`).join('')}</select>`;
const movRow=m=>{const[i,c]=cinfo(m.cat),a=S.accounts.find(x=>x.id===m.acc);const pos=IN.includes(m.type);
 return `<div class="row"><div class="dot" style="--cc:${c}">${i}</div><div class="f"><b>${esc(m.desc||m.cat)}${m.demo?' <span class="chip">demo</span>':''}</b><span class="mu">${new Date(m.date).toLocaleString('es-BO',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})} · ${esc(a?.name)} · ${TYPES[m.type]}</span></div><b class="${m.type==='transferencia'?'bl':pos?'g':'r'}">${pos?'+':m.type==='transferencia'?'':'-'}${mny(m.amount)}</b></div>`};
/* ---------- Inicio ---------- */
function vInicio(){const mr=range('month'),M=S.moves.filter(m=>inR(m,mr)),tr=range('today'),T=S.moves.filter(m=>inR(m,tr));
 const total=S.accounts.reduce((a,x)=>a+bal(x),0),ing=sum(inc(M),()=>1),gas=sum(exp(M),()=>1);
 const days=new Date().getDate(),pr=new Date(mr[0].getFullYear(),mr[0].getMonth()-1,1),pe=new Date(pr.getFullYear(),pr.getMonth(),Math.min(days,new Date(mr[0].getFullYear(),mr[0].getMonth(),0).getDate())+1),PM=S.moves.filter(m=>m.type==='gasto'&&new Date(m.date)>=pr&&new Date(m.date)<pe),pg=sum(PM,()=>1);
 const bc={};exp(M).forEach(m=>bc[m.cat]=(bc[m.cat]||0)+m.amount);const top=Object.entries(bc).sort((a,b)=>b[1]-a[1])[0];
 const sm=exp(M).filter(m=>m.amount<=SMALL),smw=sum(exp(S.moves.filter(m=>inR(m,range('week')))).filter(m=>m.amount<=SMALL),()=>1);
 const cash=S.accounts.find(a=>a.name==='Efectivo'),cashB=cash?bal(cash):0;
 $('#app').innerHTML=`${S.demo?`<div class="card" style="background:#fff3e0"><span class="chip">DATOS DE DEMOSTRACIÓN</span> <p class="mu">Estás viendo movimientos ficticios.</p><button class="btn sm" onclick="clearDemo()">Borrar demo y empezar vacío</button></div>`:''}
 <div class="grid"><div class="card hero"><div style="display:flex;justify-content:space-between;align-items:center"><div class="mu">Dinero total disponible</div><button class="eye" onclick="toggleHide()" aria-label="${hide?'Mostrar dinero':'Ocultar dinero'}">${hide?ICONS.eyeoff:ICONS.eye}</button></div><div class="big">${mny(total)}</div><div class="mu">Suma de todas tus cuentas</div></div>
 <div class="card tap" onclick="openForm(null,{type:'ingreso'})"><div class="mu">⬆️ Ingresos</div><div class="big g">${mny(ing)}</div></div>
 <div class="card tap" onclick="openForm(null,{type:'gasto'})"><div class="mu">⬇️ Gastos</div><div class="big r">${mny(gas)}</div></div>
 <div class="card tap" onclick="openForm(null,{type:'ahorro',cat:'Otros'})"><div class="mu">🐷 Ahorros</div><div class="big">${mny(sum(M.filter(m=>m.type==='ahorro'),()=>1))}</div></div>
 <div class="card tap" onclick="goMov('Efectivo')"><div class="mu">💵 En efectivo</div><div class="big">${mny(cashB)}</div></div>
 <div class="card tap" onclick="go('mas')"><div class="mu">🏦 En cuentas</div><div class="big bl">${mny(total-cashB)}</div></div><div class="tools"><button class="tbtn ia" onclick="openChat()" aria-label="Preguntar a IA">🤖</button><button class="tbtn cal" onclick="openCalc()" aria-label="Calculadora">🧮</button></div></div>
 <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>Comportamiento del dinero</h3><span class="mu">← desliza</span></div><div class="mu">Semana actual. Desliza hacia la izquierda para ver semanas anteriores.</div><div class="chs" id="chs"><div class="chw"><canvas id="ch"></canvas></div></div>${LG}</div>
 <div class="card"><h3>Hoy y este mes</h3><div class="row"><div class="f">Gastos de hoy</div><b class="r">${mny(sum(exp(T),()=>1))}</b></div>
 <div class="row"><div class="f">Promedio diario</div><b>${mny(gas/days)}</b></div>
 <div class="row"><div class="f">Categoría con más gasto</div><b>${top?cinfo(top[0])[0]+' '+top[0]:'—'}</b></div>
 <div class="row"><div class="f">Vs. mismo período del mes anterior</div><b class="${gas>pg?'r':'g'}">${pg?((gas-pg)/pg*100).toFixed(0)+'%':'—'}</b></div></div>
 <div class="card" style="border-left:6px solid var(--o)"><h3>Gastos pequeños (≤ Bs ${SMALL})</h3><div class="mu">Compras cotidianas acumuladas</div><div class="row"><div class="f">Esta semana</div><b>${fmt(smw)}</b></div><div class="row"><div class="f">Este mes (${gas?(sum(sm,()=>1)/gas*100).toFixed(0):0}% del gasto)</div><b>${fmt(sum(sm,()=>1))}</b></div></div>
 <div class="card"><h3>Últimos movimientos</h3>${S.moves.length?[...S.moves].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(movRow).join(''):'<p class="mu">Aún no registras nada. Toca + para empezar.</p>'}</div>`;homeChart()}
function lineChart(el,labels,data,wide){const dk=document.documentElement.classList.contains('oscuro');const n=data.length,avg=data.reduce((x,y)=>x+y,0)/(n||1),pc=data.map(v=>v>=avg?'#3D9297':'#A31B2E'),mx=Math.max(...data),mn=Math.min(...data);
 const lb={id:'lb',afterDatasetsDraw(c){if(hide)return;const x=c.ctx;x.save();x.font='700 11px Trebuchet MS,sans-serif';x.textAlign='center';c.getDatasetMeta(0).data.forEach((p,i)=>{const v=data[i];if(wide?(i>0&&v===data[i-1]):(n>12&&!(v===mx||v===mn||i===n-1)))return;x.fillStyle=pc[i];x.fillText(Math.abs(v)>=1000?(v/1000).toFixed(1)+'k':Math.round(v),p.x,v>=avg?p.y-9:p.y+18)});x.restore()}};
 return new Chart(el,{type:'line',plugins:[lb],data:{labels,datasets:[{label:'Saldo',data,borderColor:dk?'#e5e7eb':'#111',borderWidth:3,tension:0,fill:false,pointBackgroundColor:pc,pointBorderColor:pc,pointRadius:wide||n<=30?5:3,pointHoverRadius:8},{label:'Promedio',data:data.map(()=>avg),borderColor:'#92704F',borderDash:[7,5],borderWidth:2,pointRadius:0,fill:false}]},options:{responsive:true,maintainAspectRatio:false,animation:{duration:600},layout:{padding:{top:18,bottom:6}},interaction:{intersect:false,mode:'index'},plugins:{legend:{display:false},tooltip:{filter:t=>t.datasetIndex===0,callbacks:{label:c=>mny(c.raw)}}},scales:{x:{ticks:wide?{autoSkip:false,maxRotation:0,font:{size:10}}:{maxTicksLimit:6},grid:{display:false}},y:{ticks:{display:!hide&&!wide},grid:{color:'#0001'}}}}})}
function homeChart(){const hr=91,now=new Date(),days=[...Array(hr)].map((_,i)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-hr+1+i));
 const tot=S.accounts.reduce((x,y)=>x+bal(y),0),after=d=>S.moves.filter(m=>new Date(m.date)>=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)&&m.type!=='transferencia').reduce((x,m)=>x+(IN.includes(m.type)?m.amount:-m.amount),0);
 charts.push(lineChart($('#ch'),days.map(d=>d.getDate()+'/'+(d.getMonth()+1)),days.map(d=>tot-after(d)),1));const b=$('#chs');b.scrollLeft=b.scrollWidth}
/* ---------- Movimientos ---------- */
function vMov(){let L=[...S.moves].sort((a,b)=>b.date.localeCompare(a.date)).filter(m=>(!q.type||m.type===q.type)&&(!q.cat||m.cat===q.cat)&&(!q.m||m.method===q.m)&&(!q.t||(m.desc+m.cat).toLowerCase().includes(q.t.toLowerCase())));
 let h='',last='';L.slice(0,150).forEach(m=>{const k=new Date(m.date).toLocaleDateString('es-BO',{month:'long',year:'numeric'});if(k!==last){h+=`<h3 style="margin-top:12px">${k}</h3>`;last=k}
  h+=`<div onclick="openForm('${m.id}')">${movRow(m)}</div>`});
 $('#app').innerHTML=`<h2>MOVIMIENTOS</h2><div class="card"><input placeholder="Buscar" value="${esc(q.t)}" oninput="q.t=this.value;clearTimeout(window._t);window._t=setTimeout(()=>{vMov();const i=$('#app input');i.focus();i.setSelectionRange(i.value.length,i.value.length)},350)">
 <select onchange="q.type=this.value;render()"><option value="">Todos los tipos</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${q.type===k?'selected':''}>${v}</option>`).join('')}</select>
 <select onchange="q.cat=this.value;render()"><option value="">Todas las categorías</option>${[...Object.keys(CATS),...ICATS].filter((c,i,a)=>a.indexOf(c)===i).map(c=>`<option ${q.cat===c?'selected':''}>${c}</option>`).join('')}</select>
 <button class="btn tq sm" onclick="csv()">Exportar CSV</button></div><div class="card">${q.m?`<p><span class="chip">Método: ${esc(q.m)}</span> <button class="btn sm" onclick="q.m='';vMov()">Quitar filtro</button></p>`:''}${h||'<p class="mu">Sin resultados.</p>'}${L.length>150?`<p class="mu">Mostrando 150 de ${L.length}. Usa el buscador o los filtros para ver el resto.</p>`:''}<p class="mu">Toca un movimiento para editarlo o eliminarlo.</p></div>`}
/* ---------- Estadísticas ---------- */
function vStats(){$('#app').innerHTML=`<h2>ESTADÍSTICAS</h2>${perSel()}
 <div class="card"><h3>Ingresos vs gastos</h3><div class="mu">Últimos 6 meses. Toca una barra.</div><div class="chart"><canvas id="c1"></canvas></div></div>
 <div class="card"><h3>Distribución de gastos</h3><div class="mu">Del período seleccionado</div><div class="chart"><canvas id="c2"></canvas><div class="dc"><div><div class="mu">Total</div><b id="dct"></b></div></div></div></div>
 <div class="card"><h3>Evolución del saldo</h3><div class="mu">Últimos 30 días</div><div class="chart"><canvas id="c3"></canvas></div>${LG}</div>
 <div class="card"><h3>Gastos diarios</h3><div class="mu">Los días más altos en rojo</div><div class="chart"><canvas id="c4"></canvas></div></div>`;
 const opt={responsive:true,maintainAspectRatio:false,animation:{duration:600}};
 const now=new Date(),ms=[...Array(6)].map((_,i)=>new Date(now.getFullYear(),now.getMonth()-5+i,1));
 const mt=(d,f)=>sum(S.moves,m=>{const x=new Date(m.date);return x.getFullYear()===d.getFullYear()&&x.getMonth()===d.getMonth()&&(f==='ingreso'?INC.includes(m.type):m.type==='gasto')});
 charts.push(new Chart($('#c1'),{type:'bar',data:{labels:ms.map(d=>d.toLocaleDateString('es-BO',{month:'short'})),datasets:[{label:'Ingresos',data:ms.map(d=>mt(d,'ingreso')),backgroundColor:'#3D9297',borderRadius:8},{label:'Gastos',data:ms.map(d=>mt(d,'gasto')),backgroundColor:'#A31B2E',borderRadius:8}]},options:{...opt,plugins:{tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${fmt(c.raw)}`}}}}}));
 const r=range(per),E=exp(S.moves.filter(m=>inR(m,r))),bc={};E.forEach(m=>bc[m.cat]=(bc[m.cat]||0)+m.amount);const ks=Object.keys(bc),tot=E.reduce((a,m)=>a+m.amount,0);$('#dct').textContent=fmt(tot);
 charts.push(new Chart($('#c2'),{type:'doughnut',data:{labels:ks,datasets:[{data:ks.map(k=>bc[k]),backgroundColor:ks.map(k=>cinfo(k)[1]),borderWidth:2}]},options:{...opt,cutout:'66%',plugins:{legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{label:c=>`${c.label}: ${fmt(c.raw)} (${(tot?c.raw/tot*100:0).toFixed(1)}%)`}}}}}));
 const days=[...Array(30)].map((_,i)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-29+i));let run=S.accounts.reduce((a,x)=>a+bal(x),0);
 const after=d=>S.moves.filter(m=>new Date(m.date)>=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)&&m.type!=='transferencia').reduce((a,m)=>a+(IN.includes(m.type)?m.amount:-m.amount),0);
 const sd=days.map(d=>run-after(d));
 charts.push(lineChart($('#c3'),days.map(d=>d.getDate()+'/'+(d.getMonth()+1)),sd));
 const dd=days.map(d=>sum(exp(S.moves),m=>dkey(new Date(m.date))===dkey(d))),mx=Math.max(...dd);
 charts.push(new Chart($('#c4'),{type:'bar',data:{labels:days.map(d=>d.getDate()),datasets:[{data:dd,backgroundColor:dd.map(v=>v===mx&&v>0?'#A31B2E':(document.documentElement.classList.contains('oscuro')?'#cfd5db':'#111')),borderRadius:4}]},options:{...opt,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>fmt(c.raw)}}}}}))}
/* ---------- Metas ---------- */
function vMetas(){$('#app').innerHTML=`<h2>METAS DE AHORRO</h2>${S.goals.map(g=>{const p=Math.min(100,g.saved/g.target*100),mo=Math.max(1,Math.ceil((new Date(g.date)-new Date())/2.6e9));
 return `<div class="card"><h3>${esc(g.name)} ${g.demo?'<span class="chip">demo</span>':''}</h3><div class="mu">${fmt(g.saved)} de ${fmt(g.target)} · límite ${esc(g.date)}</div><div class="bar" style="margin:8px 0"><i style="width:${p}%;background:var(--g)"></i></div>
 <b>${p.toFixed(0)}%</b> <span class="mu">· Para llegar: ${fmt(Math.max(0,g.target-g.saved)/mo)} / mes</span><div style="margin-top:8px"><button class="btn g2 sm" onclick="contrib('${g.id}')">+ Aporte</button> <button class="btn sm" onclick="delGoal('${g.id}')">Eliminar</button></div>
 <div class="mu" style="margin-top:6px">Aportes: ${g.hist.slice(-5).map(h=>esc(h.d)+' '+fmt(h.a)).join(' · ')||'—'}</div></div>`}).join('')||'<p class="mu">Aún no tienes metas.</p>'}
<button class="btn" onclick="newGoal()">+ Nueva meta</button>`}
function newGoal(){dlg(`<h3>Nueva meta</h3><label>Nombre</label><input id="gn"><label>Cantidad objetivo (Bs)</label><input id="gt" type="number" step="0.01" min="0"><label>Fecha límite</label><input id="gd" type="date">`,()=>{const n=$('#gn').value.trim(),t=+$('#gt').value,d=$('#gd').value;if(!n||!(t>0)||!d)return toast('Completa nombre, objetivo y fecha');S.goals.push({id:uid(),name:n,target:t,saved:0,date:d,hist:[]});save();render()})}
function contrib(id){dlg(`<h3>Aporte</h3><label>Importe (Bs)</label><input id="ga" type="number" step="0.01" min="0"><label>Descontar de la cuenta</label><select id="gc"><option value="">No descontar</option>${S.accounts.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join('')}</select>`,()=>{const a=+$('#ga').value,ac=$('#gc').value;if(!(a>0))return toast('Importe inválido'),false;const g=S.goals.find(x=>x.id===id);g.saved+=a;g.hist.push({d:dkey(new Date()),a});if(ac)S.moves.push({id:uid(),type:'ahorro',amount:a,desc:'Aporte: '+g.name,cat:'Otros',date:new Date().toISOString(),method:'Transferencia',acc:ac,acc2:null,note:''});save();render()})}
function delGoal(id){if(confirm('¿Eliminar meta?')){S.goals=S.goals.filter(g=>g.id!==id);save();render()}}
/* ---------- Más ---------- */
function vMas(){const mr=range('month'),E=exp(S.moves.filter(m=>inR(m,mr))),bc={};E.forEach(m=>bc[m.cat]=(bc[m.cat]||0)+m.amount);
 $('#app').innerHTML=`<h2>MÁS</h2>
 <div class="card"><h3>🏦 Mis cuentas</h3>${S.accounts.map(a=>`<div class="row"><div class="f"><b>${esc(a.name)}</b><span class="mu">Saldo inicial ${fmt(a.initial)}</span></div><b>${fmt(bal(a))}</b><button class="btn sm" onclick="editAcc('${a.id}')">Editar</button></div>`).join('')}<button class="btn tq sm" onclick="editAcc()">+ Cuenta</button></div>
 <div class="card"><h3>📏 Presupuestos del mes</h3>${Object.keys(CATS).map(c=>{const l=S.budgets[c],g=bc[c]||0,p=l?g/l*100:0,col=p>=100?'#A31B2E':p>=90?'#E88A19':p>=70?'#92704F':'#18A66A';
  return `<div style="margin:10px 0"><div class="row" style="border:0;padding:0"><div class="f">${cinfo(c)[0]} ${c} <span class="mu">${l?fmt(g)+' / '+fmt(l)+' · resta '+fmt(Math.max(0,l-g)):'sin límite'}</span></div><button class="btn sm" onclick="setBud('${c}')">Límite</button></div>${l?`<div class="bar"><i style="width:${Math.min(100,p)}%;background:${col}"></i></div><span class="mu">${p.toFixed(0)}%${p>=100?' · ¡límite superado!':p>=90?' · ¡alerta 90%!':p>=70?' · aviso 70%':''}</span>`:''}</div>`}).join('')}</div>
 <div class="card"><h3>🤖 Chat IA (local)</h3><div id="chat" class="mu" style="min-height:40px">Pregunta sobre tus datos: “¿cuánto gasté este mes?”, “¿en qué categoría gasto más?”, “gastos pequeños”, “¿qué días gasto más?”, “¿puedo ahorrar?”.</div><div class="chips2">${['Resumen','¿Puedo ahorrar?','Proyección del mes','Comparar con mes pasado','Presupuestos','Mis metas'].map(x=>`<button onclick="askq('${x}')">${x}</button>`).join('')}</div><input id="cq" placeholder="Escribe tu pregunta" onkeydown="if(event.key==='Enter')ask()"><button class="btn sm" onclick="ask()">Preguntar</button></div>
 <h2 class="rs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"><path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z"/></svg>Respaldo de datos financieros</h2>
  <div class="rsb"><button class="rb up" onclick="$('#imp').click()"><svg viewBox="0 0 24 24"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>Cargar datos</button><button class="rb dn" onclick="backup()"><svg viewBox="0 0 24 24"><path d="M12 4v12M6 10l6 6 6-6M4 20h16"/></svg>Descargar datos</button></div><input id="imp" type="file" accept=".json" hidden onchange="imp(this.files[0])">
  <p class="mu c">Los archivos se descargan y cargan en formato JSON (texto).</p><div class="c"><button class="rb sm" onclick="csv()"><svg viewBox="0 0 24 24"><path d="M12 4v12M6 10l6 6 6-6M4 20h16"/></svg>Descargar CSV (para Excel)</button></div>
  <div class="rl"><b>Última carga</b><span>${fl('fp_ll','Sin cargas todavía')}</span></div><div class="rl"><b>Último respaldo</b><span>${fl('fp_lb','Sin respaldos todavía')}</span></div>
  ${S.demo?'<button class="btn sm" onclick="clearDemo()">Borrar datos demo</button>':''}<p class="mu c">Todo se guarda solo en este dispositivo. Sin bancos, sin credenciales.</p>`}
function setBud(c){dlg(`<h3>Límite mensual: ${c}</h3><label>Bs (0 para quitar)</label><input id="bv" type="number" step="0.01" min="0" value="${S.budgets[c]||''}">`,()=>{const v=+$('#bv').value;if(v>0)S.budgets[c]=v;else delete S.budgets[c];save();render()})}
function editAcc(id){const a=S.accounts.find(x=>x.id===id)||{name:'',initial:0};dlg(`<h3>${id?'Editar':'Nueva'} cuenta</h3><label>Nombre</label><input id="an" value="${esc(a.name)}"><label>Saldo inicial (Bs)</label><input id="ai" type="number" step="0.01" value="${a.initial}">`,()=>{const n=$('#an').value.trim();if(!n)return toast('Pon un nombre');if(id){a.name=n;a.initial=+$('#ai').value||0}else S.accounts.push({id:uid(),name:n,initial:+$('#ai').value||0});save();render()},id?()=>{if(S.moves.some(m=>m.acc===id||m.acc2===id))return toast('Tiene movimientos: no se puede eliminar');S.accounts=S.accounts.filter(x=>x.id!==id);save();render()}:null)}
/* ---------- Chat IA local (arquitectura lista para API vía proxy propio) ---------- */
let CX={i:'resumen',c:null},CL=[];
const SYN={Alimentación:'aliment|comida|almuerzo|desayuno|cena|restaurante|comer|snack',Transporte:'transp|pasaje|bus\b|micro|taxi|uber|gasolina|combustible',Educación:'educ|estudi|univers|fotocop|libro|colegio',Vivienda:'viviend|alquiler|renta|anticr',Salud:'salud|medic|farmacia|doctor|cl[ií]nica',Compras:'compra|ropa|zapato',Entretenimiento:'entreten|cine|juego|fiesta|salida',Servicios:'servicio|\bluz\b|\bagua\b|internet|tel[eé]fono|celular',Suscripciones:'suscrip|netflix|spotify|youtube|streaming',Otros:'\botros\b'};
const catIn=t=>Object.keys(SYN).find(k=>new RegExp(SYN[k]).test(t));
const IT=[['hola',/^(hola|buen|hey|ayuda|qu[eé] puedes)/],['saldo',/saldo|cu[aá]nto tengo|dinero total|mis cuentas/],['compra',/(puedo|podr[ií]a|me alcanza|alcanza|conviene).*(comprar|gastar|pagar|permitir|\d)/],['ahorro',/ahorr|organiz|recort|reduc|econom[ií]z/],['comp',/compar|\bvs\b|versus|m[aá]s que|menos que|sub[ií]|baj[eé]/],['proy',/proyec|fin de mes|voy a gastar|terminar el mes/],['pres',/presupuesto|l[ií]mite|me queda/],['meta',/\bmeta|objetivo/],['prom',/promedio|por d[ií]a|diari/],['mayor',/mayor gasto|m[aá]s caro|gasto m[aá]s grande|\btop\b/],['peq',/peque/],['dia',/qu[eé] d[ií]as?|d[ií]a de la semana/],['metodo',/efectivo|tarjeta|\bqr\b|m[eé]todo|transferencia/],['ing',/ingres|cobr|sueldo|quincena/],['cnt',/cu[aá]ntos movimientos|cu[aá]ntas veces/],['resumen',/resumen|c[oó]mo voy|situaci[oó]n|an[aá]lisis|diagn|estoy gastando|gast[eé]|gasto/]];
function qper(t){const n=new Date(),Y=n.getFullYear(),M=n.getMonth(),D=n.getDate(),w=(n.getDay()+6)%7,k=t.match(/[uú]ltimos\s*(\d+)\s*d/);
 if(/\bhoy\b/.test(t))return['hoy',new Date(Y,M,D),new Date(Y,M,D+1)];if(/\bayer\b/.test(t))return['ayer',new Date(Y,M,D-1),new Date(Y,M,D)];
 if(/semana pasada/.test(t))return['la semana pasada',new Date(Y,M,D-w-7),new Date(Y,M,D-w)];if(/semana/.test(t))return['esta semana',new Date(Y,M,D-w),new Date(Y,M,D+1)];
 if(/mes pasado|mes anterior/.test(t))return['el mes pasado',new Date(Y,M-1,1),new Date(Y,M,1)];if(k)return[`los últimos ${k[1]} días`,new Date(Y,M,D-k[1]+1),new Date(Y,M,D+1)];
 if(/3 meses|trimestre/.test(t))return['los últimos 3 meses',new Date(Y,M-2,1),new Date(Y,M,D+1)];if(/a[ñn]o|anual/.test(t))return['este año',new Date(Y,0,1),new Date(Y,M,D+1)];
 if(/este mes|\bmes\b/.test(t))return['este mes',new Date(Y,M,1),new Date(Y,M,D+1)];return null}
function think(t){const n=new Date(),Y=n.getFullYear(),Mo=n.getMonth(),D=n.getDate(),dim=new Date(Y,Mo+1,0).getDate();
 const P=qper(t);let c=catIn(t),it=(IT.find(x=>x[1].test(t))||[])[0];const follow=!it&&!c;
 if(c&&!['compra','comp','pres','ahorro'].includes(it))it='cat';
 if(follow){it=CX.i;if(it==='cat')c=CX.c}
 if(!it)it='resumen';
 const [pl,a0,b0]=P||['este mes',new Date(Y,Mo,1),new Date(Y,Mo,D+1)];
 const inP=(m,a,b)=>{const d=new Date(m.date);return d>=a&&d<b};
 const M=S.moves.filter(m=>inP(m,a0,b0)),E=exp(M),I=inc(M),g=sum(E,()=>1),i=sum(I,()=>1);
 const by=l=>{const o={};l.forEach(m=>o[m.cat]=(o[m.cat]||0)+m.amount);return Object.entries(o).sort((x,y)=>y[1]-x[1])};
 const bc=by(E),B=x=>`<b>${esc(x)}</b>`,L=(...r)=>r.filter(Boolean).join('<br>'),Pc=(x,y)=>(y?(x/y*100).toFixed(0):0)+'%',cap=x=>x[0].toUpperCase()+x.slice(1);
 const days=Math.max(1,Math.round((b0-a0)/864e5)),tot=S.accounts.reduce((x,y)=>x+bal(y),0);
 const mm=S.moves.filter(m=>inP(m,new Date(Y,Mo,1),new Date(Y,Mo,D+1))),Em=exp(mm),gm=sum(Em,()=>1),im=sum(inc(mm),()=>1),proy=gm/D*dim,bm=by(Em);
 CX.i=it;CX.c=c;
 if(!S.moves.length&&it!=='hola')return 'Aún no tienes movimientos registrados. Registra algunos con el botón + y analizo tus números.';
 const alerts=Object.entries(S.budgets).filter(([k,v])=>v>0).map(([k,v])=>[k,v,(bm.find(x=>x[0]===k)||[0,0])[1]]);
 switch(it){
 case 'hola':return 'Soy tu asesor local: analizo tus datos sin internet. Pregúntame por <b>resumen</b>, <b>saldo</b>, gastos por categoría o periodo (hoy, esta semana, mes pasado, últimos 15 días), <b>comparar</b> con el mes pasado, <b>proyección</b>, <b>presupuestos</b>, <b>metas</b>, <b>ahorro</b> o si puedes comprar algo: “¿puedo gastar 300?”.';
 case 'saldo':return L(`Dinero total: ${B(fmt(tot))}`,...S.accounts.map(a=>`• ${esc(a.name)}: ${fmt(bal(a))}`));
 case 'compra':{const x=(t.match(/(\d+(?:[.,]\d+)?)/)||[])[1];if(!x)return 'Dime el monto, por ejemplo: “¿puedo gastar 300 en ropa?”.';const am=parseFloat(x.replace(',','.')),daily=gm/D,rest=daily*(dim-D),libre=tot-rest,bud=c&&S.budgets[c]?S.budgets[c]-((bm.find(z=>z[0]===c)||[0,0])[1]):null;
  let v=am<=libre*.4?'Sí, puedes permitírtelo.':am<=libre?'Puedes, pero te dejaría ajustado.':'No lo recomiendo ahora.';if(bud!==null&&am>bud)v='Ojo: superarías tu presupuesto de '+c+'.';
  return L(B(v),`Tienes ${fmt(tot)}. Al ritmo actual (${fmt(daily)}/día) aún gastarías ~${fmt(rest)} hasta fin de mes; quedarían libres ~${fmt(Math.max(libre,0))}.`,bud!==null?`En ${esc(c)} te quedan ${fmt(Math.max(bud,0))} de presupuesto.`:'',am>libre?'Espera a tu próximo ingreso o recorta gastos pequeños.':'')}
 case 'ahorro':{const top=bm[0],sm=sum(Em,z=>z.amount<=SMALL);return L(`Este mes: ingresos ${fmt(im)}, gastos ${fmt(gm)} → ${im>=gm?'ahorro':'déficit'} de ${B(fmt(Math.abs(im-gm)))}.`,im?`Tasa de ahorro: ${((im-gm)/im*100).toFixed(0)}% (meta sana: 20%). Para llegar al 20% aparta ${fmt(im*.2)} al mes.`:'Aún no registras ingresos este mes.',top?`Tu mayor gasto es ${esc(top[0])} (${Pc(top[1],gm)}). Recortar 10% ahí libera ${fmt(top[1]*.1)}.`:'',sm>0?`Tus gastos pequeños (≤ Bs ${SMALL}) suman ${fmt(sm)}: suelen pasar desapercibidos.`:'')}
 case 'comp':{const pa=new Date(Y,Mo-1,1),pb=new Date(Y,Mo-1,Math.min(D,new Date(Y,Mo,0).getDate())+1),pv=exp(S.moves.filter(m=>inP(m,pa,pb))),gp=sum(pv,()=>1),o=Object.fromEntries(bm),q=Object.fromEntries(by(pv));
  const ch=[...new Set([...Object.keys(o),...Object.keys(q)])].map(k=>[k,(o[k]||0)-(q[k]||0)]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,3);
  return L(`Gasto del mes a hoy: ${B(fmt(gm))} vs ${fmt(gp)} el mes pasado (mismos días): ${gp?(((gm-gp)/gp)*100).toFixed(0)+'%':'sin base'}.`,ch.length?'Mayores cambios:':'',...ch.map(([k,d])=>`• ${esc(k)}: ${d>=0?'+':'−'}${fmt(Math.abs(d))}`))}
 case 'proy':return L(`Llevas ${fmt(gm)} en ${D} días (${fmt(gm/D)}/día).`,`Proyección a fin de mes: ${B(fmt(proy))}.`,im?`Con ingresos de ${fmt(im)}: ${proy<=im?'cerrarías con '+fmt(im-proy)+' a favor':'te faltarían '+fmt(proy-im)}.`:'');
 case 'pres':{const A=c?alerts.filter(x=>x[0]===c):alerts;if(!A.length)return 'No has definido límites. Ponlos en Más → Presupuestos del mes.';return L('Presupuestos de este mes:',...A.map(([k,v,u])=>`• ${esc(k)}: ${fmt(u)} de ${fmt(v)} (${Pc(u,v)})${u>v?' — superado':u>=v*.9?' — cuidado':''}`))}
 case 'meta':{if(!S.goals.length)return 'Aún no tienes metas. Crea una en la pestaña Metas.';return L(...S.goals.map(x=>{const f=Math.max(x.target-x.saved,0),dl=Math.max(1,(new Date(x.date)-n)/864e5);return `• ${B(x.name)}: ${fmt(x.saved)} de ${fmt(x.target)} (${Pc(x.saved,x.target)}). Faltan ${fmt(f)}; para llegar a tiempo aparta ~${fmt(f/Math.max(1,dl/30))} al mes.`}))}
 case 'prom':return `Promedio ${pl}: ${B(fmt(g/days))} por día en gastos (${days} días, total ${fmt(g)}).`;
 case 'mayor':{const T=[...E].sort((x,y)=>y.amount-x.amount).slice(0,3);return T.length?L(`Tus mayores gastos ${pl}:`,...T.map(m=>`• ${esc(m.desc||m.cat)} (${esc(m.cat)}): ${fmt(m.amount)}`)):'Sin gastos en ese periodo.'}
 case 'peq':{const s2=sum(E,z=>z.amount<=SMALL),k=E.filter(z=>z.amount<=SMALL).length;return `Gastos pequeños (≤ Bs ${SMALL}) ${pl}: ${B(fmt(s2))} en ${k} compras, ${Pc(s2,g)} de tu gasto.`}
 case 'dia':{const d={};exp(S.moves).forEach(m=>{const k=new Date(m.date).toLocaleDateString('es-BO',{weekday:'long'});d[k]=(d[k]||0)+m.amount});const e=Object.entries(d).sort((x,y)=>y[1]-x[1])[0];return e?`El día con más gasto acumulado es ${B(e[0])} (${fmt(e[1])}).`:'Sin datos.'}
 case 'metodo':{const o={};E.forEach(m=>o[m.method]=(o[m.method]||0)+m.amount);const r=Object.entries(o).sort((x,y)=>y[1]-x[1]);return r.length?L(`Gasto por método ${pl}:`,...r.map(([k,v])=>`• ${esc(k)}: ${fmt(v)} (${Pc(v,g)})`)):'Sin gastos en ese periodo.'}
 case 'ing':{const r=by(I);return r.length?L(`Ingresos ${pl}: ${B(fmt(i))}`,...r.map(([k,v])=>`• ${esc(k)}: ${fmt(v)}`)):`Sin ingresos ${pl}.`}
 case 'cnt':return `${pl[0].toUpperCase()+pl.slice(1)}: ${M.length} movimientos (${E.length} gastos y ${I.length} ingresos).`;
 case 'cat':{const Ec=E.filter(m=>m.cat===c),gc=sum(Ec,()=>1),u=Ec.sort((x,y)=>new Date(y.date)-new Date(x.date))[0],b=S.budgets[c];return L(`En ${B(c)} ${pl}: ${B(fmt(gc))} (${Pc(gc,g)} de tus gastos, ${Ec.length} movimientos, promedio ${fmt(gc/(Ec.length||1))}).`,b?`Presupuesto del mes: ${fmt(b)}.`:'',u?`Último: ${esc(u.desc||c)} por ${fmt(u.amount)}.`:'')}
 default:{const tip=i&&g>i?`Gastas más de lo que ingresas: revisa ${bc[0]?esc(bc[0][0]):'tus gastos'}.`:sum(E,z=>z.amount<=SMALL)>g*.2?'Tus gastos pequeños pesan más del 20%: ahí hay margen para ahorrar.':'Vas bien: intenta apartar el 20% de tus ingresos.';
  return L(`${cap(pl)}: ingresos ${fmt(i)}, gastos ${B(fmt(g))}, balance ${fmt(i-g)}.`,bc.length?'Principales gastos:':'Sin gastos en ese periodo.',...bc.slice(0,3).map(([k,v])=>`• ${esc(k)}: ${fmt(v)} (${Pc(v,g)})`),pl==='este mes'&&gm?`Al ritmo actual cerrarías el mes en ~${fmt(proy)}.`:'',...alerts.filter(x=>x[2]>=x[1]*.9).map(x=>`Cuidado con ${esc(x[0])}: ${Pc(x[2],x[1])} del límite.`),tip)}}}
function ask(){const q=$('#cq').value.trim();if(!q)return;let a;try{a=think(q.toLowerCase())}catch(e){a='No pude analizar eso. Prueba: “resumen”, “¿cuánto gasté esta semana?” o “¿puedo gastar 300?”.'}
 CL.push([q,a]);if(CL.length>8)CL.shift();const c=$('#chat');c.innerHTML=CL.map(([x,y])=>`<div class="cm u">${esc(x)}</div><div class="cm a">${y}</div>`).join('');c.scrollTop=1e9;$('#cq').value=''}
window.askq=x=>{$('#cq').value=x;ask()};
/* ---------- Formulario ---------- */
function dlg(html,ok,del){const d=$('#dlg');d.innerHTML=html+`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn g2" id="ok">Guardar</button><button class="btn tq" id="cx">Cancelar</button>${del?'<button class="btn" id="dl" style="background:var(--r)">Eliminar</button>':''}</div>`;
 $('#ok').onclick=()=>{if(ok()!==false)d.close()};$('#cx').onclick=()=>d.close();if(del)$('#dl').onclick=()=>{if(confirm('¿Eliminar?')){del();d.close()}};d.showModal()}
function openForm(id,pre){const m=S.moves.find(x=>x.id===id)||Object.assign({type:'gasto',amount:'',desc:'',cat:'Alimentación',date:new Date().toISOString(),method:'Efectivo',acc:S.accounts[0].id,acc2:S.accounts[1]?.id,note:''},pre);
 const ld=new Date(new Date(m.date)-new Date(m.date).getTimezoneOffset()*6e4).toISOString().slice(0,16);
 const opts=a=>a.map(x=>`<option ${x===m.cat?'selected':''}>${x}</option>`).join('');
 const catList=()=>IN.includes($('#ft').value)?ICATS:Object.keys(CATS);
 dlg(`<h3>${id?'Editar':'Nuevo'} movimiento</h3><label>Tipo</label><select id="ft" onchange="$('#fc').innerHTML=(IN.includes(this.value)?ICATS:Object.keys(CATS)).map(c=>'<option>'+c+'</option>').join('');$('#f2').style.display=this.value==='transferencia'?'block':'none'">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${m.type===k?'selected':''}>${v}</option>`).join('')}</select>
 <label>Importe (Bs)</label><input id="fa" type="number" inputmode="decimal" step="0.01" min="0.01" value="${m.amount}" placeholder="0,50"><label>Descripción</label><input id="fd" value="${esc(m.desc)}">
 <label>Categoría</label><select id="fc">${opts(IN.includes(m.type)?ICATS:Object.keys(CATS))}</select><label>Fecha y hora</label><input id="fx" type="datetime-local" value="${ld}">
 <label>Método de pago</label><select id="fm">${METHODS.map(x=>`<option ${x===m.method?'selected':''}>${x}</option>`).join('')}</select>
 <label>Cuenta (origen)</label><select id="fo">${S.accounts.map(a=>`<option value="${a.id}" ${a.id===m.acc?'selected':''}>${esc(a.name)}</option>`).join('')}</select>
 <div id="f2" style="display:${m.type==='transferencia'?'block':'none'}"><label>Cuenta destino</label><select id="fe">${S.accounts.map(a=>`<option value="${a.id}" ${a.id===m.acc2?'selected':''}>${esc(a.name)}</option>`).join('')}</select></div>
 <label>Observaciones</label><textarea id="fn" rows="2">${esc(m.note||'')}</textarea>`,()=>{
  const a=+$('#fa').value.replace?.(',','.')||+$('#fa').value,t=$('#ft').value;if(!(a>0))return toast('Ingresa un importe mayor a 0'),false;
  if(t==='transferencia'&&$('#fo').value===$('#fe').value)return toast('Origen y destino deben ser distintos'),false;
  const n={id:m.id||uid(),type:t,amount:Math.round(a*100)/100,desc:$('#fd').value.trim(),cat:t==='transferencia'?'Transferencia':$('#fc').value,date:new Date($('#fx').value||Date.now()).toISOString(),method:$('#fm').value,acc:$('#fo').value,acc2:t==='transferencia'?$('#fe').value:null,note:$('#fn').value,demo:m.demo};
  if(id)S.moves[S.moves.findIndex(x=>x.id===id)]=n;else S.moves.push(n);save();render();budAlert(n)},id?()=>{const o=S.moves.find(x=>x.id===id);S.moves=S.moves.filter(x=>x.id!==id);save();render();toast('Movimiento eliminado',()=>{S.moves.push(o);save();render()})}:null)}
window.openForm=openForm;
function budAlert(m){if(m.type!=='gasto'||!S.budgets[m.cat])return;const E=sum(exp(S.moves.filter(x=>inR(x,range('month')))),x=>x.cat===m.cat),p=E/S.budgets[m.cat]*100;
 if(p>=100)toast(`⛔ ${m.cat}: superaste el presupuesto (${p.toFixed(0)}%)`);else if(p>=90)toast(`🟠 ${m.cat}: ya usaste ${p.toFixed(0)}%`);else if(p>=70)toast(`🟡 ${m.cat}: llevas ${p.toFixed(0)}%`)}
/* ---------- Exportar / importar ---------- */
function dl(name,txt,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click()}
const backup=()=>{localStorage.setItem('fp_lb',Date.now());dl('finanpro-copia.json',JSON.stringify(S),'application/json')};
const q2=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
const csv=()=>dl('finanpro-movimientos.csv','\ufeffFecha,Tipo,Categoria,Descripcion,Importe,Metodo,Cuenta,Observaciones\n'+S.moves.map(m=>[m.date,TYPES[m.type],m.cat,q2(m.desc),m.amount,m.method,q2(S.accounts.find(a=>a.id===m.acc)?.name),q2(m.note)].join(',')).join('\n'),'text/csv;charset=utf-8');
function imp(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.accounts)||!Array.isArray(d.moves))throw 0;S={budgets:{},goals:[],...d};save();render();localStorage.setItem('fp_ll',Date.now());toast('Copia importada')}catch{toast('Archivo no válido')}};r.readAsText(f)}
function clearDemo(){if(!confirm('¿Borrar todos los datos de demostración?'))return;S.moves=S.moves.filter(m=>!m.demo);S.goals=S.goals.filter(g=>!g.demo);S.accounts.forEach(a=>a.initial=0);S.budgets={};S.demo=false;save();render()}
/* ---------- inicio ---------- */
(async()=>{S=await kv(0);if(!S){S=demo();await save()}navigator.storage?.persist?.();render();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')})();

/* botón atrás: primero cierra ventanas / vuelve a Inicio; en Inicio hay que presionar dos veces para salir */
(()=>{let armed=0;const cush=()=>history.pushState({a:1},'');if(!(history.state&&history.state.a)){history.replaceState({r:1},'');cush()}
addEventListener('popstate',()=>{const d=document.querySelector('dialog[open]');if(d){d.close();cush();return}
if(tab!=='inicio'){go('inicio');cush();return}
if(armed){history.back();return}armed=1;toast('Presiona atrás otra vez para salir');cush();setTimeout(()=>armed=0,2200)})})();

/* arrastrar hacia abajo para actualizar (estilo del navegador; el nativo no funciona con encabezado fijo) */
(()=>{const m=$('#app'),p=document.createElement('div');p.id='ptr';p.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>';document.body.append(p);let y0=null,d=0,busy=0;
const put=(y,o,r)=>{p.style.opacity=o;p.style.transform='translate(-50%,'+y+'px) rotate('+r+'deg)'};
m.addEventListener('touchstart',e=>{y0=!busy&&m.scrollTop<=0?e.touches[0].clientY:null;d=0},{passive:true});
m.addEventListener('touchmove',e=>{if(y0==null)return;if(m.scrollTop>0){y0=null;put(0,0,0);return}d=Math.max(0,e.touches[0].clientY-y0);if(d>0&&e.cancelable)e.preventDefault();put(Math.min(d*.5,70),Math.min(1,d/70),d*2.5)},{passive:false});
document.querySelector('header').addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
m.addEventListener('touchend',()=>{if(y0!=null&&d>150){busy=1;p.classList.add('spin');put(60,1,0);setTimeout(()=>location.reload(),450)}else put(0,0,0);y0=null;d=0})})();
