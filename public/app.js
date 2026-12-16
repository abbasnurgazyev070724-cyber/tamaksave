'use strict'
const $=s=>document.querySelector(s)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M16 16l6 6',
 user:'M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M3 21a9 7 0 0 1 18 0',
 bag:'M4 7h16l1 13q0 2-2 2H5q-2 0-2-2L4 7 M8 9V6a4 4 0 0 1 8 0v3',
 heart:'M12 21 3.6 12C-2 5.5 6-1 12 6c6-7 14-.5 8.4 6Z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
 map:'m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3Z M9 2v17M15 5v17',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 pizza:'M3 3q16-1 18 16L3 22Z M4 7q10-1 13 12 M8 12h.5m2 4h.5M6 17h.5',
 coffee:'M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z M17 10h2a3 3 0 1 1-2 5M6 2v2m4-2v2m4-2v2M2 22h18',
 fork:'M3 2v6q0 3 4 3t4-3V2 M7 2v20 M20 22V2q-6 3-5 12h5',
 cake:'M3 20h18v-9H3zM3 15q2-3 5 0t5 0 5 0 3 0M2 21h20M12 11V7 M11 4l1-2 1 2',
 bread:'M7 17Q-1 16 3 9l4 2M17 17q8-1 4-8l-4 2 M5 12Q3 5 9 6l1 9q-2 4-5-3 M19 12q2-7-4-6l-1 9q2 4 5-3 M9 6q3-4 6 0l-1 9q-2 2-4 0Z',
 store:'M4 10v11h16V10M2 8l2-5h16l2 5q0 6-5 2-2 3-5 0-3 3-5 0-5 4-5-2 M9 21v-6h6v6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M5 19 19 5',down:'M6 9l6 6 6-6',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
 check:'M4 12l5 5L20 6',history:'M3 11a9 9 0 1 1 2 7M3 5v6h6 M12 7v5l3 2',
 settings:'M3 7h5m5 0h8M3 17h10m5 0h3 M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 card:'M2 5h20v14H2zM2 10h20M6 15h4',cash:'M2 5h20v14H2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M6 12h.2M18 12h.2',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 11v6M12 7v.2',
 leaf:'M20 3C18 6 3 0 4 14c1 8 19 10 16-11ZM2 22l13-13',
 trash:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3M10 10v7m4-7v7'
}
const icon=(name,size=20,fill=false)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.9" fill="${fill?'currentColor':'none'}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
const btn=(a,t,cls='',extra='')=>`<button type="button" data-a="${a}" class="${cls}" ${extra}>${t}</button>`
const ib=(a,i,l,c='round')=>btn(a,icon(i),c,`aria-label="${l}" title="${l}"`)
const img=(i,pic)=>`<img loading="lazy" decoding="async" src="${esc(pic||`img/${i}.${[32,33].includes(i)?"png":"jpg"}`)}" alt="">`
const num=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:3})
const money=x=>num(x)+' сом',kg=x=>num(x/1000)+' кг',price=x=>Math.round(x*40)/100
const tm=x=>new Date(x).toLocaleTimeString('ru-RU',{timeZone:'Asia/Bishkek',hour:'2-digit',minute:'2-digit'})
const date=x=>new Date(x).toLocaleDateString('ru-RU',{timeZone:'Asia/Bishkek',day:'numeric',month:'short'})
const statuses=['Новый заказ','В процессе готовки','Готов к выдаче','Выдан','Бронь истекла','Отменён']
const get=(k,d)=>JSON.parse(localStorage.getItem('tamaksave-'+k)||'null')??d
const save=(k,d)=>localStorage.setItem('tamaksave-'+k,JSON.stringify(d))
const uid=get('id',(crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(18)),v=>v.toString(16).padStart(2,'0')).join('')));save('id',uid)
let pref=get('pref',{theme:'light',notify:true}),profile=get('profile',{}),cards=get('cards',[]).filter(x=>/^[0-9]{4}$/.test(x)),fav=get('fav',[]),cart=get('cart',{items:{}})
let db,delta=0,role=-1,mode='buyer',page='home',shop=0,tab='Все',q='',mapped=false,selected='',payment='',draft='',busy=false,noticeTimer,requestNo=0,lastSeen=0
let map,marker,dialog=$('dialog'),connected=true,modal='',tempPoint,productImg=0
const theme=()=>document.documentElement.dataset.theme=pref.theme==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):pref.theme
theme();matchMedia('(prefers-color-scheme:dark)').onchange=theme
const notify=s=>{clearTimeout(noticeTimer);$('#notice').textContent=s;$('#notice').className='on';noticeTimer=setTimeout(()=>$('#notice').className='',3600)}
const pAt=id=>db.places[id],mine=()=>db.orders.filter(o=>o.mine),available=x=>x.enabled&&x.qty>0
const lines=()=>Object.entries(cart.items).map(([id,n])=>({...pAt(cart.place).menu[id],n}))
const total=list=>list.reduce((s,l)=>s+l.price*l.n,0),grams=list=>list.reduce((s,l)=>s+l.g*l.n,0)
const count=()=>Object.values(cart.items).reduce((s,n)=>s+n,0)
const freshId=()=>String(Math.floor(Math.random()*9000000)+1000000)
const timer=o=>`<b class="countdown" data-end="${Number(o.until)}" aria-label="Осталось до конца брони"></b>`
function tick(){
 for(const el of document.querySelectorAll('[data-end]')){
  const sec=Math.max(0,Math.ceil((+el.dataset.end-Date.now()-delta)/1000))
  el.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 }
}
let dbRole=null,refreshing=false
async function sync(action,force=false){
 const seq=++requestNo,seller=role
 const url='/api?seller='+seller+(!force&&db&&dbRole===seller&&!action?'&rev='+db.rev:'')
 const res=await fetch(url,{method:action?'POST':'GET',cache:'no-store',headers:{'X-Visitor':uid,'Content-Type':'application/json'},body:action?JSON.stringify(action):undefined,signal:AbortSignal.timeout?.(12000)})
 if(!res.ok){
  const err=Error((await res.json().catch(()=>null))?.error||'Не удалось связаться с сервером')
  err.status=res.status
  throw err
 }
 const data=await res.json()
 if(seller!==role||seq<lastSeen&&!action)return
 lastSeen=Math.max(seq,lastSeen);delta=data.now-Date.now()
 if(!connected){connected=true;notify('Связь восстановлена')}
 if(!data.places){
  if(action||!Number.isFinite(data.now))throw Error('Не получено подтверждение. Проверьте «Мои заказы».')
  return
 }
 if(db&&data.rev<db.rev)return
 if(db&&dbRole===seller&&pref.notify&&!action){
  const change=data.orders.find(o=>o.status!==db.orders.find(y=>y.id===o.id)?.status&&(mode==='buyer'?o.mine:o.place===role))
  if(change)notify('№ '+change.id+' · '+statuses[change.status])
 }
 db=data;dbRole=seller
 if(pendingOrder&&mine().some(o=>o.id===pendingOrder.id))showReservation(pendingOrder.id)
 if(!action&&!modal&&!(page==='address'&&document.querySelector('#address')))render(document.activeElement?.id==='search')
}
async function act(action,done){
 if(busy)return
 busy=true;document.body.classList.add('pending')
 const trigger=dialog.open?dialog.querySelector('[data-a="approve"]'):$('#paybutton button')
 if(action.op==='order'&&trigger){trigger.disabled=true;trigger.textContent='Оформляем заказ…'}
 try{
  try{await sync(action)}
  catch(e){
   if(action.op==='order'&&e.status===409){
    pendingOrder=null;save('pendingOrder',null)
    if(e.message.startsWith('Номер занят')){closeModal();nav('cart')}
   }
   await sync(null,true).catch(()=>{})
   if(action.op==='order'&&mine().some(o=>o.id===action.id))return
   const message=e instanceof TypeError||e.name==='TimeoutError'?'Нет связи. Проверьте подключение и повторите попытку.':e.message
   if(dialog.open&&$('#err'))$('#err').textContent=message
   else notify(message)
   return
  }
  closeModal();done?.();render()
 }
 finally{
  busy=false;document.body.classList.remove('pending')
  if(trigger?.isConnected&&action.op==='order'){
   if(dialog.open){trigger.disabled=false;trigger.textContent='Подтвердить заказ'}
   else if($('#paybutton'))$('#paybutton').innerHTML=payButton()
  }
 }
}
function nav(name){
 closeModal();page=name;q='';render();window.scrollTo(0,0)
}
function header(){
 const buyer=mode==='buyer',n=count()
 $('header').innerHTML=`<div class="wrap bar ${page==="home"?"":"inner"}">${btn('home','<span>tamak<em>save</em></span>','brand','aria-label="tamaksave, главная"')}
 ${btn('city',icon('pin',19)+'Бишкек'+icon('down',15),'city')}
 <label class="search">${icon('search',22)}<input id="search" type="search" placeholder="${buyer?'Поиск блюд и заведений':'Поиск по заведениям'}" aria-label="Поиск" value="${esc(q)}"></label>
 <div class="toggle">${btn('buyer','Клиент',buyer?'chosen':'')}${btn('seller','Продавец',buyer?'':'chosen')}</div>
 ${ib('profile','user','Профиль','round profile')}
 ${buyer?btn('cart',icon('bag',21)+'<span>'+(n?money(price(total(lines()))):'Корзина')+'</span>'+(n?'<b>'+n+'</b>':''),'orange cart','aria-label="Корзина"'):''}</div>`
 $('footer').innerHTML=`<div class="wrap foot"><span>tamaksave · Бишкек</span>${btn('help','Как это работает')}${btn('history','Мои заказы')}${btn('settings','Настройки')}</div>`
}
const cats={'Все':'grid','Пицца':'pizza','Кофейни':'coffee','Рестораны':'fork','Выпечка':'bread','Десерты':'cake','Магазины':'store','Избранное':'heart'}
const norm=t=>t.toLowerCase().replaceAll('ё','е')
const matches=s=>norm(s).includes(norm(q.trim()))
function places(seller){
 return db.places.filter(p=>(seller||tab==='Все'||tab===p.type||tab==='Избранное'&&fav.includes(p.id)||tab==='Рестораны'&&p.type==='Пицца')&&(matches(p.name+' '+p.type+' '+p.address)||p.menu.some(x=>available(x)&&matches(x.name))))
}
const empty=(title,desc,action='home',label='В каталог')=>`<div class="empty">${icon('bag',35)}<h2>${title}</h2><p>${desc}</p>${btn(action,label,'primary')}</div>`
function placeCard(p,seller){
 const items=p.menu.filter(available),like=fav.includes(p.id)

 const hit=q&&items.find(x=>matches(x.name))
 return `<article class="venue"><button class="open" data-a="${seller?'choose':'place'}:${p.id}">
 <div class="cover logo l${p.id} ${p.photo?'custom':''}">${cover(p)}</div>
 <div class="title"><h3>${p.name}</h3><span class="from">${seller?'Выбрать':items.length?'от '+money(price(Math.min(...items.map(x=>x.price)))):'Распродано'}</span></div>
 <div class="muted small row">${icon('pin',16)}${esc(p.address)}</div>
 ${hit?'<div class="match">'+esc(hit.name)+'</div>':''}</button>
 ${seller?'':btn('fav:'+p.id,icon('heart',21,like),'like '+(like?'loved':''),'aria-label="'+(like?'Убрать из избранного':'В избранное')+'"')}</article>`
}
function hero(){return `<button data-a="help" class="stats"><div><strong>Скидка <em>60%</em></strong><span>Самовывоз за 30 минут</span></div><div><strong>${kg(db.g)}</strong><span>еды спасено</span></div></button>`}
function home(seller=false){
 const list=places(seller)
 const active=mine().filter(o=>o.status<3)
 return `${seller?'':q?'':hero()}${seller?'':active.map(o=>btn('order:'+o.id,icon('bag')+pAt(o.place).name+' · № '+o.id+'<span>'+statuses[o.status]+'</span>'+timer(o),'activeOrder')).join('')}
 <div class="title section"><h2>${seller?'Выберите профиль':q?'Результаты поиска':'Заведения'} <small>${list.length}</small></h2>
 ${seller?'':btn('map',icon(mapped?'grid':'map',19)+(mapped?'Списком':'На карте'),'soft')}</div>
 ${seller?'':'<div class="tabs">'+Object.entries(cats).map(([c,i])=>btn('cat:'+c,icon(i,18)+c,c===tab?'primary':'soft')).join('')+'</div>'}
 ${!list.length?empty('Ничего не найдено','Попробуйте другой запрос или категорию.','home','Сбросить фильтры'):mapped&&!seller?'<div id="map" class="large"></div>':'<div class="grid">'+list.map(p=>placeCard(p,seller)).join('')+'</div>'}`
}
function priceTag(x){return `<div class="prices"><strong>${money(price(x))}</strong><s>${money(x)}</s></div>`}
function amount(x){
 const n=cart.place===shop?cart.items[x.id]||0:0
 return n?`<div class="step">${ib('less:'+x.id,'minus','Уменьшить','')}<b>${n}</b>${btn('add:'+x.id,icon('plus'),'','aria-label="Увеличить" '+(n>=x.qty?'disabled':''))}</div>`:btn('add:'+x.id,icon('plus',18)+'Добавить','soft wide')
}
const back=(a,label)=>btn(a,icon('back',16)+label,'link')
function menu(){
 const p=pAt(shop),items=p.menu.filter(available)
 return `${back('home','Заведения')}<div class="title"><h1>${p.name}</h1>${btn('point',icon('map')+'На карте','soft')}</div>
 <div class="meta row">${icon('pin',17)}${esc(p.address)} <span>·</span> Самовывоз за 30 минут</div>
 <div class="grid menu">${items.map(x=>`<article class="dish"><div class="cover">${img(x.img,x.photo)}<span class="badge">−60%</span></div>${priceTag(x.price)}
 <h3>${esc(x.name)}</h3><p>${x.g} г · Осталось ${x.qty} шт.</p>${amount(x)}</article>`).join('')}</div>
 ${items.length?'':empty('Всё разобрали','Загляните позже или выберите другое заведение.')}
 ${count()?btn('cart',icon('bag')+'Корзина · '+count()+'<span>'+money(price(total(lines())))+'</span>','floatCart orange'):''}`
}
function rows(list,edit=false,place=cart.place){
 return list.map(x=>`<div class="line">${img(x.img,x.photo||pAt(place)?.menu[x.id]?.photo)}<div class="grow"><b>${esc(x.name)}</b><p>${x.n} × ${money(price(x.price))} · ${x.n*x.g} г</p>${edit&&!available(x)||edit&&x.n>x.qty?'<strong class="warn">Остаток: '+(x.enabled?x.qty:0)+'</strong>':''}</div>
 ${edit?amount(x):'<b>'+money(price(x.price*x.n))+'</b>'}</div>`).join('')
}
function summary(list){
 const sum=total(list)
 return `<div class="summary"><div>Стоимость без скидки <s>${money(sum)}</s></div><div class="saving">Скидка 60% <b>−${money(sum-price(sum))}</b></div><div>Вес заказа <span>${grams(list)} г</span></div><div class="total">Итого <b>${money(price(sum))}</b></div></div>`
}
const invalid=()=>!count()||lines().some(x=>!available(x)||x.qty<x.n)
function cartView(){
 const p=pAt(cart.place);shop=cart.place
 return `${count()?back('return','Вернуться в меню'):back('home','Заведения')}<h1>Корзина</h1>${!count()?empty('Корзина пока пуста','Выберите блюдо в одном из заведений.'):
 `<div class="split"><section class="box"><div class="title"><h2>${p.name}</h2>${ib('clear','trash','Очистить корзину')}</div>${rows(lines(),true)}${back('return','Добавить ещё')}</section>
 <section class="box"><h2>Ваш заказ</h2>${summary(lines())}${btn('checkout','Перейти к оплате','orange wide',invalid()?'disabled':'')}<p>Заберите заказ в течение 30 минут после оформления.</p></section></div>`}`
}
const methods=()=>[...cards.map(c=>['card'+c,'Карта •••• '+c,'card']),['mb','MBANK','M'],['ob','O!Bank','O!'],['new','Банковская карта','card'],['cash','Наличными при получении','cash']]
function checkout(){
 const p=pAt(cart.place)
 return `${back('cart','Корзина')}<h1>Заказ № ${draft}</h1><div class="split"><div class="stack">
 <section class="box"><h2>Самовывоз · ${p.name}</h2><p>Бишкек, ${esc(p.address)}</p><div id="map"></div><div class="row hint">${icon('clock')}Заберите за 30 минут после оформления</div></section>
 <section class="box"><h2>Способ оплаты</h2>${methods().map(([id,label,logo])=>`<label class="method"><i class="${id}">${paths[logo]?icon(logo):logo}</i>${label}<input type="radio" name="pay" value="${id}" ${payment===id?'checked':''}></label>`).join('')}
 </section></div>
 <section class="box"><h2>Состав заказа</h2>${rows(lines())}${summary(lines())}<div id="paybutton">${payButton()}</div>${invalid()?back('cart','Проверить остатки'):''}</section></div>`
}
function payButton(){return btn('pay',payment==='cash'?'Забронировать':payment==='new'?'Добавить карту':'Продолжить · '+money(price(total(lines()))),'orange wide',invalid()?'disabled':'')}
function orderCard(o,seller=false){
 const p=pAt(o.place)
 return `<section class="box order"><div class="title"><h3>№ ${o.id} · ${p.name}</h3>${o.status<3?timer(o):''}</div>
 <p>${date(o.time)}, ${tm(o.time)} · ${o.pay}</p><div class="state">${statuses[o.status]}</div>
 ${seller?rows(o.lines,false,o.place):'<p>'+o.lines.map(x=>esc(x.name)+' × '+x.n).join(', ')+'</p>'}
 <div class="title"><b>${money(price(total(o.lines)))}</b>${seller?(o.status<3?btn('advance:'+o.id,['Начать готовить','Готово','Выдать клиенту'][o.status],'primary'):''):btn('order:'+o.id,'Подробнее','soft')}</div></section>`
}
function detail(){
 const o=mine().find(o=>o.id===selected)
 if(!o)return historyPage()
 const p=pAt(o.place)
 return `${back('history','Мои заказы')}<h1>Заказ № ${o.id}</h1><div class="split"><div class="box"><div class="title"><h2>${statuses[o.status]}</h2>${o.status<3?timer(o):''}</div>
 <p>${date(o.time)} · ${tm(o.time)} · ${o.pay}${o.pay==='Наличные'?' при получении':''}</p>
 ${o.status<3?'<div class="hint">Заберите до '+tm(o.until)+'. Покажите номер заказа на кассе.</div>':o.status===3?'<div class="hint">Вы спасли '+kg(grams(o.lines))+' еды</div>':'<p>Бронь закрыта. Товары возвращены в остаток.</p>'}
 <h3>${p.name}</h3><p>Бишкек, ${esc(o.address)}</p><div id="map"></div></div><div class="box"><h2>Ваш заказ</h2>${rows(o.lines,false,o.place)}${summary(o.lines)}
 ${o.status<3?btn('cancel','Отменить бронь','wide soft'):btn('home','В каталог','wide primary')}</div></div>`
}
function historyPage(){
 return back('home','Главная')+'<h1>Мои заказы</h1>'+(mine().length?'<div class="history">'+mine().map(o=>orderCard(o)).join('')+'</div>':empty('Заказов пока нет','Здесь появятся ваши брони и история выдач.'))
}
function panel(){
 const p=pAt(role),orders=db.orders.filter(o=>o.place===role),active=orders.filter(o=>o.status<3)
 return `${back('seller','Сменить заведение')}<h1>${p.name}</h1><p>Кабинет продавца · ${esc(p.address)}</p>
 <div class="tabs">${[['orders','Заказы · '+active.length],['products','Реестр товаров'],['address','Адрес на карте']].map(([id,title])=>btn('panel:'+id,title,page===id?'primary':'soft')).join('')}</div>
 ${page==='orders'?`<div class="history">${active.map(o=>orderCard(o,true)).join('')}</div>${active.length?'':empty('Новых заказов нет','Открытые брони автоматически появятся здесь.','panel:products','Открыть реестр')}${orders.length>active.length?'<h2>Завершённые</h2><div class="history">'+orders.filter(o=>o.status>=3).map(o=>orderCard(o,true)).join('')+'</div>':''}`:page==='products'?`
 <div class="title"><h2>Меню · ${p.menu.length}</h2>${btn('newproduct',icon('plus',17)+'Новый товар','orange')}</div>
 ${btn("photo:-1","Заменить обложку","soft wide")}<p>Нажмите на фото, чтобы заменить его. Включите товар, чтобы показать его в каталоге со скидкой 60%. Нажмите на количество для изменения остатка.</p>
 <div class="box registry">${p.menu.map(x=>`<div class="line">${btn("photo:"+x.id,img(x.img,x.photo)+'<span>Фото</span>',"photoBtn","aria-label=\"Заменить фото\"")}<div class="grow"><b>${esc(x.name)}</b><p>${x.g} г · ${available(x)?'В продаже':!x.qty?'Нет в наличии':'Скрыто'}</p></div>${priceTag(x.price)}${btn('stock:'+x.id,x.qty+' шт.','soft')}${btn('toggle:'+x.id,'','switch '+(x.enabled?'on':''),'role="switch" aria-checked="'+x.enabled+'" aria-label="Публикация '+esc(x.name)+'"')}</div>`).join('')}</div>`:`
 <form id="address" class="box"><h2>Точка самовывоза</h2><p>Введите адрес и отметьте вход на карте нажатием или перетащите метку. Изменения применятся к новым заказам.</p>
 ${field('Адрес в Бишкеке','address',p.address,'required minlength="3" maxlength="130"')}<div id="map" class="large"></div>
 <p id="coords"></p><button class="primary">Сохранить адрес</button></form>`}`
}
function field(l,n,v='',opts=''){return `<label class="field">${l}<input name="${n}" value="${esc(v)}" ${opts}></label>`}
function listButton(id,i,label){return btn(id,icon(i)+label+icon('next',17),'listButton')}
function openModal(id,title,body){
 modal=id;dialog.innerHTML=`<div class="title"><h2>${title}</h2>${ib('close','close','Закрыть')}</div>${body}<div id="err" class="warn"></div>`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function closeModal(){if(dialog.open)dialog.close();modal=''}
function profileModal(){
 openModal('profile',esc(profile.name||'Мой профиль'),`<p>${esc(profile.phone||profile.email||'Личный кабинет tamaksave')}</p>
 ${listButton('edit','user','Личные данные')}${listButton('history','history','Мои заказы')}${listButton('favorites','heart','Избранное')}${listButton('cards','card','Способы оплаты')}${listButton('settings','settings','Настройки')}${listButton('help','info','Как это работает')}`)
}
function cardModal(){
 openModal('card','Добавить карту',`<p>Введите последние четыре цифры, чтобы узнавать карту при следующем заказе. Они сохранятся только на этом устройстве.</p>
 <form id="card">${field('Последние 4 цифры','last','','inputmode="numeric" pattern="[0-9]{4}" required maxlength="4" placeholder="4242" autocomplete="off"')}
 <button class="orange wide">Сохранить карту</button></form>`)
}
function initMap(points,editing=false,all=false){
 if(!$('#map'))return
 if(!window.L||!points[0]){$('#map').textContent='Карта временно недоступна';return}
 if(map)map.remove()
 map=L.map('map',{scrollWheelZoom:false,attributionControl:true}).setView([points[0].lat,points[0].lng],16)
 map.attributionControl.setPrefix(false)
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
 let loaded=0
 tiles.on('tileload',()=>{loaded++;$('.mapWarn')?.remove()})
 tiles.on('tileerror',()=>{if(!loaded&&$('#map')&&!$('.mapWarn'))$('#map').insertAdjacentHTML('afterend','<p class="mapWarn">Не удалось загрузить карту. Проверьте подключение к интернету.</p>')})
 for(const p of points){
  const mark=L.marker([p.lat,p.lng],{draggable:editing,icon:L.divIcon({className:'mapPin',html:icon('pin',28),iconSize:[42,42],iconAnchor:[21,42]})}).addTo(map)
  if(editing){
   const update=ll=>{tempPoint={lat:ll.lat,lng:ll.lng};mark.setLatLng(ll);$('#coords').textContent=ll.lat.toFixed(6)+', '+ll.lng.toFixed(6)}
   update(mark.getLatLng());map.on('click',e=>update(e.latlng));mark.on('dragend',()=>update(mark.getLatLng()))
  }else mark.bindPopup('<b>'+esc(p.name??pAt(p.place).name)+'</b><br>'+esc(p.address)+(all?btn('place:'+p.id,'Открыть меню','primary wide'):''))
 }
 if(points.length>1)map.fitBounds(points.map(x=>[x.lat,x.lng]),{padding:[45,45],maxZoom:16})
}
function render(keepSearch=false){
 if(!db)return
 if(map){map.remove();map=null}
 if(!keepSearch)header();navigation()
 const seller=mode==='seller'
 $('main').innerHTML=page==='home'?home(seller):page==='menu'?menu():page==='cart'?cartView():page==='checkout'?checkout():page==='history'?historyPage():page==='detail'?detail():panel()
 if($('#map'))initMap(page==='home'?places(false):[page==='address'?pAt(role):page==='detail'?mine().find(o=>o.id===selected):pAt(cart.place)],page==='address',page==='home')
 tick()
}
function switchMode(next,id=-1){
 role=id;mode=next;tab='Все';mapped=false
 nav(role>=0?'orders':'home')
 sync(null,true).catch(()=>notify('Не удалось обновить заказы'))
}
let pendingOrder=get('pendingOrder',null)
function showReservation(id){
 const matchesCart=cart.place===pendingOrder.place&&JSON.stringify(cart.items)===JSON.stringify(pendingOrder.items)
 pendingOrder=null;save('pendingOrder',null)
 if(matchesCart){cart={items:{}};save('cart',cart)}
 if(mode==='buyer'&&matchesCart&&['checkout','cart','home'].includes(page)){
  selected=id;closeModal();page='detail';q='';window.scrollTo(0,0)
  notify('Бронь создана · № '+id)
 }
}
function updateCart(id,diff){
 if(cart.place!==shop&&count()){
  openModal('replace','Заменить корзину?',`<p>В заказе могут быть товары только из одного заведения. Удалить товары из ${pAt(cart.place).name}?</p>${btn('replace:'+id,'Заменить','orange wide')}`)
  return
 }
 const x=pAt(shop).menu[id]
 cart.place=shop
 const n=(cart.items[id]||0)+diff
 if(diff>0&&(!available(x)||n>x.qty))return notify('Больше нет в наличии')
 if(n>0)cart.items[id]=n;else delete cart.items[id]
 save('cart',cart);render()
}
function pay(){
 if(payment==='new')return cardModal()
 if(invalid()){closeModal();nav('cart');return notify('Проверьте остатки в корзине')}
 const pay=payment==='cash'?'Наличные':payment==='mb'?'MBANK':payment==='ob'?'O!Bank':'Карта'
 pendingOrder={id:draft,place:cart.place,items:{...cart.items}}
 save('pendingOrder',pendingOrder)
 act({op:'order',id:draft,place:cart.place,lines:lines().map(x=>[x.id,x.n]),pay})
}
function stockModal(i){
 const x=pAt(role).menu[i]
 openModal('stock',esc(x.name),`<form id="stock" data-id="${i}" data-before="${x.qty}">${field('Доступно, шт.','qty',x.qty,'required type="number" min="0" max="999"')}<button class="primary wide">Сохранить и опубликовать</button></form>`)
}
function changeStock(i,qty,enabled,before){
 act({op:'list',place:role,item:i,qty,enabled,before},()=>notify(enabled&&qty?'Предложение опубликовано':'Предложение скрыто'))
}
function productModal(){chosenPhoto=""
 productImg=0
 openModal('newproduct','Новый товар',`<form id="product">${field('Название','name','','maxlength="70" required')}${field('Обычная цена, сом','price','','type="number" min="1" max="99999" required')}<p id="sale"></p><div class="pair">${field('Вес, г','g','','type="number" min="1" max="25000" required')}${field('Количество','qty',1,'type="number" min="1" max="999" required')}</div>
 ${uploadControl()}<p>Или выберите из каталога</p><div class="photos">${photos.map(i=>btn('pic:'+i,img(i),i===0?'picked':'','aria-label="Фото '+(i+1)+'"')).join('')}</div><button class="primary wide">Опубликовать со скидкой 60%</button></form>`)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]')
 if(!el||busy||!db)return
 const [cmd,arg]=el.dataset.a.split(':'),i=Number(arg)
 switch(cmd){
 case 'home':switchMode(mode);break
 case 'seller':case 'buyer':switchMode(cmd);break
 case 'choose':switchMode('seller',i);break
 case 'place':shop=i;nav('menu');break
 case 'close':closeModal();render();break
 case 'cat':tab=arg;render();break
 case 'fav':fav=fav.includes(i)?fav.filter(n=>n!==i):[...fav,i];save('fav',fav);render();break
 case 'favorites':switchMode('buyer');tab='Избранное';render();break
 case 'map':mapped=!mapped;render();break
 case 'city':switchMode('buyer');mapped=true;render();$('#map')?.scrollIntoView({block:'center'});break
 case 'point':openModal('point',pAt(shop).name,'<p>'+esc(pAt(shop).address)+'</p><div id="map"></div>');initMap([pAt(shop)]);break
 case 'replace':cart={items:{}};closeModal();updateCart(i,1);break
 case 'add':case 'less':updateCart(i,cmd==='add'?1:-1);break
 case 'cart':nav('cart');break
 case 'clear':cart={items:{}};save('cart',cart);nav('cart');break
 case 'return':nav(pAt(shop)?'menu':'home');break
 case 'checkout':payment=cards.length?'card'+cards[0]:'cash';draft=pendingOrder&&pendingOrder.place===cart.place&&JSON.stringify(pendingOrder.items)===JSON.stringify(cart.items)?pendingOrder.id:freshId();nav('checkout');break
 case 'pay':{
  if(payment==='new'||payment==='cash')pay()
  else openModal('approve','Подтверждение заказа','<p>'+methods().find(m=>m[0]===payment)[1]+' · заказ № '+draft+'</p><h2>'+money(price(total(lines())))+'</h2><p>Заберите заказ в течение 30 минут после подтверждения.</p>'+btn('approve','Подтвердить заказ','primary wide'))
  break}
 case 'approve':pay();break
 case 'history':mode='buyer';role=-1;nav('history');break
 case 'order':selected=arg;nav('detail');break
 case 'cancel':openModal('cancel','Отменить заказ?','<p>Все позиции вернутся в заведение.</p>'+btn('confirmCancel','Отменить бронь','orange wide'));break
 case 'confirmCancel':act({op:'cancel',id:selected,place:mine().find(o=>o.id===selected).place});break
 case 'profile':profileModal();break
 case 'edit':openModal('edit','Личные данные',`<form id="personal">${field('Имя','name',profile.name,'maxlength="45" required')}${field('Телефон','phone',profile.phone,'type="tel" maxlength="22" placeholder="+996"')}${field('Электронная почта','email',profile.email,'type="email" maxlength="100"')}<p>Профиль хранится на этом устройстве.</p><button class="primary wide">Сохранить</button></form>`);break
 case 'settings':openModal('settings','Настройки',`<form id="settings"><h3>Оформление</h3>${['Светлая','Тёмная','Как в системе'].map((l,i)=>{const v=['light','dark','auto'][i];return '<label class="method">'+l+'<input type="radio" name="theme" value="'+v+'" '+(pref.theme===v?'checked':'')+'></label>'}).join('')}<label class="method">Уведомления о статусе в приложении<input type="checkbox" name="notify" ${pref.notify?'checked':''}></label><button class="primary wide">Сохранить</button></form>`);break
 case 'cards':openModal('cards','Способы оплаты',cards.map(c=>'<div class="line">Карта •••• '+c+ib('remove:'+c,'trash','Удалить карту')+'</div>').join('')+btn('card',icon('plus')+'Добавить карту','primary wide')+'<p>При оформлении доступны MBANK, O!Bank и наличные.</p>');break
 case 'card':cardModal();break
 case 'remove':cards=cards.filter(c=>c!==arg);save('cards',cards);payment='cash';closeModal();render();notify('Карта удалена');break
 case 'help':openModal('help','Как работает tamaksave','<h3>Выберите еду со скидкой 60%</h3><p>Добавляйте товары из одного заведения. Вы платите 40% от исходной цены.</p><h3>Заберите в течение 30 минут</h3><p>Назовите номер на кассе. Если время закончится, бронь снимется. Вес добавляется в общий счётчик после выдачи.</p>');break
 case 'panel':nav(arg);break
 case 'newproduct':productModal();break
 case 'photo':editPhoto(i);break
 case 'savepic':case 'resetpic':act({op:'photo',place:role,item:i,photo:cmd==='resetpic'?'':chosenPhoto},()=>notify('Фото обновлено'));break


 case 'pic':chosenPhoto='';$('#uploadMsg').textContent='';productImg=i;$('.picked')?.classList.remove('picked');el.classList.add('picked');break
 case 'stock':stockModal(i);break
 case 'toggle':{const x=pAt(role).menu[i];if(!x.enabled&&!x.qty)stockModal(i);else changeStock(i,x.qty,!x.enabled,x.qty);break}
 case 'advance':{const o=db.orders.find(o=>o.id===arg)
 if(o.status===2)openModal('issue','Выдать заказ № '+arg+'?',`<p>Сверьте номер с экраном клиента. ${o.pay==='Наличные'?'Примите '+money(price(total(o.lines)))+' наличными.':'Способ оплаты — '+o.pay+'.'}</p>${btn('issue:'+arg,'Подтвердить выдачу','primary wide')}`)
 else act({op:'advance',place:role,id:arg,status:o.status+1})
 break}
 case 'issue':act({op:'advance',place:role,id:arg,status:3},()=>notify('Заказ выдан'));break
 }
})
document.addEventListener('input',e=>{
 const t=e.target
 if(t.id==='search'){
  q=t.value
  if(page!=='home'){role=-1;page='home';tab='Все';mapped=false}
  render(true)
 }
 if(t.name==='price')$('#sale').textContent='Цена со скидкой: '+money(price(+t.value))
 if(t.name==='pay'){payment=t.value;$('#paybutton').innerHTML=payButton()}
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const form=e.target,d=Object.fromEntries(new FormData(form))
 switch(form.id){
 case 'personal':profile=d;save('profile',profile);profileModal();break
 case 'settings':pref={theme:d.theme,notify:!!d.notify};save('pref',pref);theme();closeModal();render();break
 case 'card':if(!/^[0-9]{4}$/.test(d.last))return;cards=[d.last,...cards.filter(c=>c!==d.last)];save('cards',cards);payment='card'+d.last;closeModal();render();notify('Карта добавлена');break
 case 'stock':changeStock(+form.dataset.id,+d.qty,+d.qty>0,+form.dataset.before);break
 case 'product':act({op:'product',place:role,name:d.name,g:+d.g,price:+d.price,qty:+d.qty,img:productImg,photo:chosenPhoto},()=>notify('Товар добавлен'));break
 case 'address':act({op:'address',place:role,address:d.address,...tempPoint},()=>notify('Адрес обновлён'));break
 }
})
dialog.addEventListener('cancel',()=>{modal='';setTimeout(()=>render(),0)})
async function refresh(){
 if(busy||refreshing||document.hidden&&db)return
 refreshing=true
 try{await sync()}catch(e){
 if(!db)$('main').innerHTML='<h2>Нет связи</h2><p>Проверяем соединение…</p>'
 if(connected)notify('Нет связи. Повторяем подключение…')
 connected=false
 }finally{refreshing=false}
}
const seed=initial()
if(!count()||Object.keys(cart.items).every(i=>seed.places[cart.place]?.menu[i])){
 db={...seed,rev:-1,g:0};render()
}
refresh();setInterval(tick,500)
setInterval(()=>{if(!connected||pendingOrder||role>=0||page!=='home'||db?.orders.some(o=>o.status<3))refresh()},1800)
setInterval(()=>{if(connected&&!pendingOrder&&role<0&&page==='home'&&!db?.orders.some(o=>o.status<3))refresh()},8000)
document.addEventListener('visibilitychange',refresh)
window.addEventListener('online',refresh)
