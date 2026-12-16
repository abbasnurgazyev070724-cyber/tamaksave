import assert from 'node:assert/strict'
import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
const from=path=>fs.readFileSync(path,'utf8')
const logic=from('worker/menu.js')+'\n'+from('worker/index.js').split('export default')[0]
const {api,initial}=new Function(logic+';return {api,initial}')()
const sources=JSON.parse(from('images.json'))
const seed=initial()
assert.equal(seed.places.length,8)
assert.equal(seed.places.flatMap(x=>x.menu).length,58)
for(const p of seed.places){
 assert.ok(fs.existsSync('public/'+p.logo))
 for(const x of p.menu){
 const path='img/'+x.img+([32,33].includes(x.img)?'.png':'.jpg')
 assert.ok(fs.existsSync('public/'+path)&&sources[path].startsWith('https://'))
 }
}
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE jarim (id INTEGER PRIMARY KEY, rev INTEGER NOT NULL, body TEXT NOT NULL)')
const DB={prepare(q){const stmt=db.prepare(q);let args=[];return {bind(...a){args=a;return this},first(){return stmt.get(...args)},run(){return {meta:stmt.run(...args)}}}}}
const buyer=crypto.randomUUID(),merchant=crypto.randomUUID()
async function call(body,user=buyer,shop=-1){
 const url=new URL('http://localhost/api?seller='+shop)
 const r=await api(new Request(url,{headers:{'X-Visitor':user},method:body?'POST':'GET',body:body?JSON.stringify(body):undefined}),{DB},url)
 return r.json()
}
assert.equal((await call()).g,0)
let data='data:image/jpeg;base64,'+fs.readFileSync('public/logos/3.jpg').toString('base64')
for(const item of [-1,1]){
 await call({op:'photo',place:0,item,photo:data},merchant,0)
 const p=(await call()).places[0]
 assert.equal((item<0?p:p.menu[item]).photo,data)
}
const order={op:'order',id:'2100123',pay:'Карта',lines:[[0,1],[1,1]],place:0}
let o=(await call(order)).orders[0]
assert.equal(o.until-o.time,1800000)
assert.equal((await call(order)).orders.length,1)
assert.equal((await call(null,merchant,0)).orders[0].mine,false)
for(let status=1;status<=3;status++){
 await call({op:'advance',status,place:0,id:o.id},merchant,0)
 let result=await call()
 assert.equal(result.g,status===3?910:0)
 assert.equal(result.orders[0].status,status)
}
const last={...order,id:'2100124',lines:[[0,3]]}
const race=await Promise.all([call(last),call({...last,id:'2100125'},merchant)])
assert.equal(race.filter(x=>x.error).length,1)
const now=Date.now;Date.now=()=>now()+1800001
assert.equal((await call()).places[0].menu[0].qty,3)
assert.equal((await call()).g,910)
Date.now=now
console.log('OK: catalogue, images, uploads, shared orders, 30 minutes, race, grams')
for(const [i,pay] of ['MBANK','O!Bank','Карта','Наличные'].entries()){
 const id=String(6000011+i)
 const d=await call({op:'order',pay,id,place:2,lines:[[0,1]]})
 assert.equal(d.orders.find(x=>x.id===id).pay,pay)
 assert.equal((await call(null,merchant,2)).orders.find(x=>x.id===id).status,0)
 await call({op:'cancel',id,place:2})
}
for(const file of ['public/app.js','public/index.html','public/mobile.js','public/logic.js'])assert.doesNotMatch(from(file),/демо|имитац|имитир|тестовы|demo/i)
console.log('OK: all four methods and visible copy')
db.close()

// Exercise the real HTTP adapter as well as the inventory logic above.
process.env.PORT='0'
process.env.TEST_DB=':memory:'
const {once}=await import('node:events')
const {server}=await import('./start.mjs')
try{
 if(!server.listening)await once(server,'listening')
 const origin='http://127.0.0.1:'+server.address().port
 const request=async(user,place=-1,action)=>{
  const res=await fetch(origin+'/api?seller='+place,{
   method:action?'POST':'GET',
   headers:{'X-Visitor':user,'Content-Type':'application/json'},
   body:action?JSON.stringify(action):undefined
  })
  const result=await res.json()
  assert.equal(res.status,200,result.error)
  return result
 }
 const page=await fetch(origin)
 assert.match(await page.text(),/tamaksave/)
 const stock=(await request(buyer)).places[0].menu[0].qty
 const booked=await request(buyer,-1,order)
 assert.equal(booked.orders[0].id,order.id)
 assert.equal(booked.places[0].menu[0].qty,stock-1)
 assert.equal((await request(merchant)).orders.length,0)
 assert.equal((await request(merchant,0)).orders[0].id,order.id)
 await request(merchant,0,{op:'advance',id:order.id,place:0,status:1})
 assert.equal((await request(buyer)).orders[0].status,1)
 const cancelled=await request(buyer,-1,{op:'cancel',id:order.id,place:0})
 assert.equal(cancelled.places[0].menu[0].qty,stock)
 console.log('OK: local HTTP checkout, seller sync, cancellation and stock recovery')
}finally{server.close()}
