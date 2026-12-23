import './film.js?v=2'
import './ritual-films.js?v=4.1'
import {categories as cats,contacts,rooms,programs,faq} from './data.js'
import {initBooking} from './visit.js'
const $=s=>document.querySelector(s),all=cats.flatMap(c=>c.items)
const lookup=k=>all.find(s=>s.key===k)
const totals=list=>list.reduce((n,s)=>n+s.min,0)+' мин'
const cart=new Set(),masters={}
const dialog=$('#detail')
let index=0
const booking=initBooking({cats,cart,masters,lookup,totals})
function book(keys=[],i=index){
 dialog.close()
 keys.forEach(k=>cart.add(k))
 booking(i)
}
function modal(html){
 dialog.innerHTML='<button class="close" aria-label="Закрыть">×</button>'+html
 dialog.showModal();dialog.scrollTop=0
}
function img(file,alt){return `<img loading="lazy" src="media/${file}.webp" alt="${alt}">`}
function service(s){
 const c=cats[s.i]
 modal(`<small>${c.name} · Демо</small><h3 id="detailTitle">${s.name}</h3><p>${s.desc}</p><p>${totals([s])}</p><button class="pill" data-pick="${s.key}">${cart.has(s.key)?'К программе':'Добавить в программу'} <i></i></button>`)
}
$('#directions').innerHTML=cats.map(c=>`<a href="#${c.id}">${c.name}</a>`).join('')
let dispose,watch
function render(i){
 index=i
 const c=cats[i]
 dispose?.();dispose=null;watch?.disconnect()
 document.querySelectorAll('#directions a').forEach((a,n)=>a.setAttribute('aria-current',n===i))
 $('#catalog').innerHTML=`<div class="art">${img(c.art,c.name)}<div id="model"></div><button class="circle" id="mode" hidden aria-label="Показать 3D">3D</button></div>
 <div><h3>${c.name}</h3><p>${c.desc}</p>
 ${c.items.map(s=>`<button class="row" data-service="${s.key}"><span>${s.name}</span><small>${s.min} мин</small><i class="ne"></i></button>`).join('')}
 <button class="pill" data-book>Составить программу <i></i></button></div>`
 const mount=$('#model'),mode=$('#mode')
 if(!window.WebGL2RenderingContext)return
 let pending=false
 async function setup(){
 if(pending)return
 pending=true
 try{
 const module=await import('./objects.js')
 if(!mount.isConnected)return
 const context=document.createElement('canvas').getContext('webgl2',{alpha:true,antialias:innerWidth>750})
 if(!context){mode.hidden=true;return}
 dispose=module.show(mount,i,context)
 mode.hidden=false
 mode.onclick=()=>{
 const on=mount.classList.toggle('full')
 if(on)mount.scrollIntoView({block:'center'})
 mode.textContent=on?'×':'3D'
 mode.setAttribute('aria-label',on?'Вернуть фото':'Увеличить 3D')
 }
 }catch{mount.hidden=true;mode.hidden=true}
 }
 if(navigator.connection?.saveData||navigator.deviceMemory<4){mode.hidden=false;mode.onclick=setup}
 else{
 watch=new IntersectionObserver(([e],observer)=>{if(e.isIntersecting){observer.disconnect();setup()}},{rootMargin:'100px'})
 watch.observe(mount)
 }
}
const meta=$('meta[name=description]'),homeTitle=document.title,description=meta.content
function route(){
 const n=cats.findIndex(c=>'#'+c.id===location.hash)
 document.title=n<0?homeTitle:cats[n].name+' — VELORA'
 meta.content=n<0?description:cats[n].desc
 if(n>=0){render(n);$('#services').scrollIntoView()}
}
render(0);route();window.addEventListener('hashchange',route)
$('#directions').onclick=e=>{if(e.target.hash===location.hash)route()}
$('#zones').innerHTML=rooms.map(([name],i)=>`<button data-zone="${i}">${name}</button>`).join('')
function room(i){
 const [name,file,info,n]=rooms[i]
 $('#room').innerHTML=img(file,name)
 $('#roomText').textContent=info
 $('#roomLink').innerHTML=cats[n].name+' <i></i>'
 $('#roomLink').onclick=()=>location.hash=cats[n].id
 document.querySelectorAll('[data-zone]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
room(0)
$('#people').innerHTML=cats.map((c,i)=>`<button data-person="${i}">${img(c.photo,c.person)}<strong>${c.person}</strong>${c.role}</button>`).join('')
$('#gallery').innerHTML=cats.map((c,i)=>`<button data-work="${i}">${img(c.art,c.name)}${c.name} <i class="ne"></i></button>`).join('')
$('#sets').innerHTML=programs.map(([name,keys])=>{
 const list=keys.split(' ').map(lookup)
 return `<button class="row" data-set="${keys}"><strong>${name}</strong><span>${list.map(s=>s.name).join(' + ')}</span><span>${totals(list)}</span><i></i></button>`
}).join('')
$('#faq > div:last-child').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
const {address,hours,phone,email,links}=contacts
$('#address').innerHTML=[address,hours,phone&&`<a href="tel:${phone}">${phone}</a>`,email&&`<a href="mailto:${email}">${email}</a>`,...links.map(([name,url])=>`<a href="${url}">${name}</a>`)].filter(Boolean).join('<br>')||'VELORA — демонстрационная студия. Адрес, часы работы и контакты пока не указаны.'
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(b.matches('.close,.closeForm'))b.closest('dialog').close()
 if('book' in d)book()
 if(d.zone)room(+d.zone)
 if(d.service)service(lookup(d.service))
 if(d.pick)book([d.pick],lookup(d.pick).i)
 if(d.set)book(d.set.split(' '),lookup(d.set.split(' ')[0]).i)
 if(d.person){
 const c=cats[d.person]
 modal(`<small>Демопрофиль · ${c.role}</small><h3 id="detailTitle">${c.person}</h3><p>${c.items.map(s=>s.name).join(', ')}</p><div class="actions"><button data-master="${d.person}" class="pill">Записаться</button><button data-work="${d.person}">Портфолио ↗</button></div>`)
 }
 if(d.master){masters[d.master]=cats[d.master].person;book([],+d.master)}
 if(d.work){
 const c=cats[d.work]
 modal(`<h3 id="detailTitle">${c.name}</h3>${img(c.art,c.name)}<a class="link" href="#${c.id}">К услугам <i></i></a>`)
 dialog.querySelector('a').onclick=()=>dialog.close()
 }
})

