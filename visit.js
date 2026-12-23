export function initBooking({cats,cart,masters,lookup,totals}){
 const $=s=>document.querySelector(s),dlg=$('#booking'),form=$('#visit'),cat=$('#category'),item=$('#service'),review=$('#review'),error=$('#error')
 const fields=['date','time','client','phone','comment'].map(k=>$('#'+k))
 const [date,time,name,phone,comment]=fields
 cat.innerHTML=cats.map((c,i)=>`<option value="${i}">${c.name}</option>`).join('')
 function options(){
 item.innerHTML='<option value="">Выберите услугу</option>'+cats[cat.value].items.map(s=>`<option value="${s.key}" ${cart.has(s.key)?'disabled':''}>${s.name}</option>`).join('')
 }
 cat.onchange=options
 const list=()=>Array.from(cart,lookup)
 function draw(){
 error.textContent=''
 const selected=list()
 $('#selected').innerHTML=cats.map((c,i)=>{
 const group=selected.filter(s=>s.i===i)
 return group.length?group.map(s=>`<div class="chosen">${s.name}<small>${totals([s])}</small><button type="button" data-remove="${s.key}" aria-label="Удалить ${s.name}">×</button></div>`).join('')+`<label>${c.name} · мастер<select data-for="${i}"><option>Любой мастер</option><option ${masters[i]===c.person?'selected':''}>${c.person}</option></select></label>`:''
 }).join('')+(cart.size?'<p>Итого · '+totals(selected)+'</p>':'')
 $('#basket').hidden=!cart.size
 document.querySelectorAll('.count').forEach(n=>n.textContent=cart.size)
 options()
 }
 $('#selected').onchange=e=>masters[e.target.dataset.for]=e.target.value
 $('#selected').onclick=e=>{if(e.target.dataset.remove){cart.delete(e.target.dataset.remove);draw();item.focus()}}
 function fail(field,text){error.textContent=text;field.focus();field.setAttribute('aria-invalid','true');field.oninput=()=>{field.removeAttribute('aria-invalid');error.textContent=''}}
 $('#add').onclick=()=>{if(!item.value)return fail(item,'Сначала выберите услугу.');cart.add(item.value);draw()}
 function edit(){review.hidden=true;form.hidden=false;dlg.scrollTop=0}
 form.onsubmit=e=>{
 e.preventDefault()
 if(item.value){cart.add(item.value);draw()}
 if(!cart.size)return fail(item,'Добавьте хотя бы одну услугу.')
 if(!date.value||date.validity.rangeUnderflow)return fail(date,'Выберите сегодняшнюю или будущую дату.')
 if(!time.value||new Date(date.value+'T'+time.value)<=new Date())return fail(time,'Укажите время в будущем.')
 if(!/^[\p{L}][\p{L} ’'-]{1,69}$/u.test(name.value.trim()))return fail(name,'Введите имя, минимум две буквы.')
 if(!/^\+?[0-9 ()-]+$/.test(phone.value.trim())||!/^\d{10,15}$/.test(phone.value.replace(/\D/g,'')))return fail(phone,'Укажите телефон из 10–15 цифр с кодом страны.')
 const payload={services:list().map(s=>({...s,master:masters[s.i]||'Любой мастер'})),date:date.value,time:time.value,name:name.value.trim(),phone:phone.value,comment:comment.value}
 form.hidden=true;review.hidden=false
 review.innerHTML='<p></p><div class="actions"><button class="pill">Завершить демо</button><button>Изменить</button></div><button class="closeForm">Отмена</button>'
 review.firstChild.textContent=[...payload.services.map(s=>s.name+' · '+s.master),totals(list()),payload.date+' в '+payload.time,payload.name,payload.phone,payload.comment].join('\n')
 review.querySelectorAll('button')[1].onclick=edit
 review.querySelector('button').onclick=()=>finishDemo(payload)
 dlg.scrollTop=0;review.querySelector('button').focus()
 }
 function finishDemo(payload){
 review.innerHTML='<p>Проверка завершена. Заявка не отправлена, запись не создана.</p><button class="pill closeForm">Закрыть</button>'
 form.reset();cart.clear();Object.keys(masters).forEach(k=>delete masters[k]);draw();review.querySelector('button').focus()
 }
 dlg.onclose=()=>{fields.forEach(f=>f.value='');form.querySelectorAll('[aria-invalid]').forEach(f=>f.removeAttribute('aria-invalid'));review.replaceChildren()}
 return i=>{
 edit();cat.value=i;draw()
 const now=new Date()
 date.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 dlg.showModal();dlg.scrollTop=0
 }
}
