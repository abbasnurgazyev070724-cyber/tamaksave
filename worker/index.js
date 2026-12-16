// All venues share one versioned inventory. A conditional update commits all items
// in an order together. A concurrent writer forces a retry with the newer stock.
function checkPhoto(data){
 if(!data)return ''
 if(typeof data!=='string'||data.length>68000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data))fail('Выберите другое фото')
 return data
}
const fail=message=>{throw new Error(message)}
const valid=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi
function release(data,o,status){
 o.status=status
 for(const line of o.lines) data.places[o.place].menu[line.id].qty+=line.n
}
function expire(data,now){
 let changed=false
 for(const o of data.orders)if(o.status<3&&o.until<=now){release(data,o,4);changed=true}
 return changed
}
function apply(data,a,user,now){
 const p=data.places[a.place]
 if(!p||!Number.isInteger(a.place))fail('Выберите заведение')
 const item=p.menu[a.item]
 const o=data.orders.find(o=>o.id===a.id)
 switch(a.op){
 case 'order':{
  if(!/^\d{7}$/.test(a.id)||typeof a.id!=='string')fail('Обновите номер заказа')
  if(o){if(o.owner===user)return;fail('Номер занят. Откройте оплату заново')}
  if(!['MBANK','O!Bank','Карта','Наличные'].includes(a.pay))fail('Выберите способ оплаты')
  if(!Array.isArray(a.lines)||!a.lines.length||a.lines.length>p.menu.length)fail('Пустая корзина')
  const lines=a.lines.map(([id,n])=>{
   const it=p.menu[id]
   if(!Number.isInteger(id)||!it?.enabled||!valid(n,1,it.qty))fail('Остатки изменились. Проверьте корзину')
   it.qty-=n
   return {id,n,name:it.name,img:it.img,g:it.g,price:it.price}
  })
  data.orders.unshift({id:a.id,place:p.id,address:p.address,lat:p.lat,lng:p.lng,pay:a.pay,owner:user,lines,time:now,until:now+1800000,status:0})
  break
 }
 case 'cancel':
  if(!o||o.owner!==user||o.status>=3)fail('Бронь уже закрыта')
  release(data,o,5); break
 case 'advance':
  if(!o||o.place!==p.id||o.status>=3||a.status!==o.status+1)fail('Статус заказа уже изменился')
  o.status++;break
 case 'list':
  if(!item||!Number.isInteger(a.item)||!valid(a.qty,0,999)||typeof a.enabled!=='boolean')fail('Проверьте остаток')
  if(item.qty!==a.before)fail('Остаток изменился. Попробуйте ещё раз')
  Object.assign(item,{qty:a.qty,enabled:a.enabled}); break
 case 'product':
  if(!valid(a.price,1,99999)||!valid(a.g,1,25000)||!valid(a.qty,1,999)||!photos.includes(a.img)||typeof a.name!=='string'||!a.name.trim()||a.name.length>70)fail('Проверьте название, вес, цену и количество')
  p.menu.push({id:p.menu.length,name:a.name.trim(),price:a.price,g:a.g,img:a.img,qty:a.qty,enabled:true});break
 case 'photo':{
   const target=a.item===-1?p:item
   if(!target||!Number.isInteger(a.item))fail('Позиция не найдена')
   target.photo=checkPhoto(a.photo)
   break
 }
 case 'address':
  if(typeof a.address!=='string'||a.address.trim().length<3||a.address.length>130||!Number.isFinite(a.lat)||!Number.isFinite(a.lng)||a.lat<42.7||a.lat>43||a.lng<74.35||a.lng>74.85)fail('Укажите адрес и точку в Бишкеке')
  Object.assign(p,{address:a.address.trim(),lat:a.lat,lng:a.lng});break
 default:fail('Неизвестное действие')
 }
}
const reply=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})
async function api(req,env,url){
 const token=req.headers.get('X-Visitor')||''
 if(!/^[a-z0-9-]{36}$/i.test(token))return reply({error:'Неверная сессия'},403)
 const user=req.headers.get('oai-authenticated-user-id')||token
 const db=env.DB.withSession?.('first-primary')||env.DB
 const a=req.method==='POST'?await req.json():null
 for(let i=0;i<8;i++){
  let row=await db.prepare('SELECT rev,body FROM jarim WHERE id=1').first()
  if(!row){await db.prepare('INSERT OR IGNORE INTO jarim VALUES(1,0,?)').bind(JSON.stringify(initial())).run();continue}
  const now=Date.now(),data=JSON.parse(row.body)
  const changed=expire(data,now)
  if(a)try{apply(data,a,user,now)}catch(err){return reply({error:err.message},409)}
  if(changed||a){
   const write=await db.prepare('UPDATE jarim SET body=?, rev=rev+1 WHERE id=1 AND rev=?').bind(JSON.stringify(data),row.rev).run()
   if(!write.meta.changes)continue
   row.rev++
  }
  if(!a&&url.searchParams.get('rev')===String(row.rev))return reply({now})
  const seller=Number(url.searchParams.get('seller')??-1)
  const orders=data.orders.filter(o=>o.owner===user||o.place===seller).map(({owner,...o})=>({...o,mine:owner===user}))
  const g=data.orders.reduce((sum,o)=>sum+(o.status===3?o.lines.reduce((s,x)=>s+x.g*x.n,0):0),0)
  return reply({now,rev:row.rev,places:data.places,orders,g})
 }
 return reply({error:'Повторите через секунду'},409)
}
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(url.pathname==='/api'){
  if(!['GET','POST'].includes(req.method))return reply({error:'Неверный метод'},405)
  if(req.method==='POST'&&(!req.headers.get('Content-Type')?.startsWith('application/json')||Number(req.headers.get('Content-Length'))>76000))return reply({error:'Проверьте данные заказа'},400)
  return api(req,env,url)
 }
 const file=url.pathname==='/'?'/index.html':url.pathname
 const asset=ASSETS[file]
 if(!Array.isArray(asset))return new Response('Not found',{status:404})
 const data=atob(asset[1]),bytes=new Uint8Array(data.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=data.charCodeAt(i)
 return new Response(bytes,{headers:{'Content-Type':asset[0],'Cache-Control':/\.(jpg|webp|png|woff2|svg)$/.test(file)?'public, max-age=86400':'no-cache','X-Content-Type-Options':'nosniff'}})
}}
