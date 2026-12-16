function cover(p){
 return '<img class="'+(p.photo?'customLogo':'')+'" alt="" src="'+esc(p.photo||p.logo)+'">'
}
function uploadControl(){
 return '<label class="uploader">Выбрать из галереи<input type="file" id="upload" accept="image/*"></label><p id="uploadMsg"></p>'
}
let chosenPhoto=''
async function readPhoto(file){
 if(!file)return
 const msg=$('#uploadMsg'),submit=dialog.querySelector('button:not([type="button"]),[data-a^="savepic"]')
 if(submit)submit.disabled=true
 const src=URL.createObjectURL(file)
 msg.textContent='Подготовка фотографии…'
 try{
  const photo=new Image()
  photo.src=src
  await photo.decode()
  const c=document.createElement('canvas')
  for(let max=760;max>=160;max-=80){
   const ratio=Math.min(1,max/Math.max(photo.width,photo.height))
   c.width=Math.max(1,Math.round(photo.width*ratio));c.height=Math.max(1,Math.round(photo.height*ratio))
   const context=c.getContext('2d')
   context.fillStyle='#fff';context.fillRect(0,0,c.width,c.height);context.drawImage(photo,0,0,c.width,c.height)
   const result=c.toDataURL('image/jpeg',.8)
   if(result.length<=68000&&result.startsWith('data:image/jpeg')){
    if(msg!==$('#uploadMsg'))return
    chosenPhoto=result;$('.picked')?.classList.remove('picked')
    msg.innerHTML='<img class="preview" alt="Новое фото" src="'+result+'">'
    return
   }
  }
  throw Error()
 }catch{msg.textContent='Не удалось открыть фото. Выберите JPEG или PNG.'}
 finally{URL.revokeObjectURL(src);if(submit)submit.disabled=false}
}
function editPhoto(i){
 const p=pAt(role),item=i===-1?p:p.menu[i]
 chosenPhoto=item.photo||''
 openModal('photo',i===-1?'Обложка заведения':esc(item.name),`<div class="currentPhoto">${i===-1?cover(p):img(item.img,item.photo)}</div>${uploadControl()}
 ${btn('savepic:'+i,'Сохранить фото','orange wide')}${item.photo?btn('resetpic:'+i,'Вернуть исходное фото','soft wide'):''}`)
}
document.addEventListener('change',e=>{if(e.target.id==='upload')readPhoto(e.target.files[0])})
function nativeBack(){
 if(dialog.open){closeModal();render();return true}
 if(page==='home'&&(q||mapped||tab!=='Все')){switchMode(mode);return true}
 if(page==='home'&&mode==='buyer')return false
 if(page==='checkout')nav('cart')
 else if(page==='cart'&&pAt(shop))nav('menu')
 else if(page==='home')switchMode('buyer')
 else switchMode(mode)
 return true
}
function navigation(){
 let entries=mode==='buyer'?[['home','grid','Главная'],['favorites','heart','Избранное'],['cart','bag','Корзина'],['history','history','Заказы'],['profile','user','Профиль']]:
 role===-1?[['buyer','user','Клиент'],['seller','store','Заведения'],['profile','settings','Настройки']]:[['seller','store','Профили'],['panel:orders','bag','Заказы'],['panel:products','grid','Реестр'],['panel:address','map','Адрес']]
 $('nav').innerHTML=entries.map(([a,i,t])=>btn(a,icon(i,22)+(a==='cart'&&count()?'<b>'+count()+'</b>':'')+'<span>'+t+'</span>',(a===page&&tab!=='Избранное'||a==='panel:'+page||a==='favorites'&&tab==='Избранное'&&page==='home'||a==='history'&&page==='detail'||a==='cart'&&page==='checkout')?'selected':'')).join('')
}
