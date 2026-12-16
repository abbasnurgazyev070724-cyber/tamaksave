import fs from 'node:fs'
const types={webp:'image/webp',webmanifest:'application/manifest+json',png:'image/png',html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript; charset=utf-8',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain; charset=utf-8',svg:'image/svg+xml'}
const assets={}
for(const path of fs.readdirSync('public',{recursive:true})){
 if(fs.statSync('public/'+path).isFile())assets['/'+path.replaceAll('\\','/')]=[types[path.split('.').pop()],fs.readFileSync('public/'+path).toString('base64')]
}
fs.mkdirSync('dist/server',{recursive:true})
if(fs.existsSync('.openai/hosting.json')){
 fs.mkdirSync('dist/.openai',{recursive:true})
 fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
 fs.cpSync('drizzle','dist/.openai/drizzle',{recursive:true})
}
fs.writeFileSync('dist/server/index.js','const ASSETS='+JSON.stringify(assets)+';\n'+fs.readFileSync('worker/menu.js','utf8')+'\n'+fs.readFileSync('worker/index.js','utf8'))
