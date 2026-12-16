import './build.mjs'
import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
const app=(await import('./dist/server/index.js')).default
const db=new DatabaseSync(process.env.TEST_DB||'tamaksave.sqlite')
if(!db.prepare("select 1 from sqlite_master where name='jarim'").get())db.exec(fs.readFileSync('drizzle/0000_jarim.sql','utf8'))
const DB={prepare(q){const stmt=db.prepare(q);let args=[];return {bind(...a){args=a;return this},first(){return stmt.get(...args)},run(){return {meta:stmt.run(...args)}}}}}
const port=Number(process.env.PORT||4195)
export const server=http.createServer(async(req,res)=>{
 try{
 let contents=''
 for await(const chunk of req){contents+=chunk;if(contents.length>76000)throw Error('Too large')}
 const headers={'X-Visitor':req.headers['x-visitor']||'', 'Content-Type':req.headers['content-type']||''}
 const r=await app.fetch(new Request('http://localhost:'+port+req.url,{method:req.method,headers,body:contents||undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers))
 res.end(Buffer.from(await r.arrayBuffer()))
 }catch(e){console.error(e);res.writeHead(500);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+server.address().port))
server.once('close',()=>db.close())
