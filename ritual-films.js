const $=s=>document.querySelector(s)
const root='media/v4/'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
// Playback is limited to the visible chapter and stops when the tab is hidden.
function clip(video,screen,toggle,initial){
 let visible=false, manualPause=false, forced=false, file=initial, pendingLoad=false, pendingSeek=null
 // Python's local static server may not implement byte-range requests. The small
 // narrative film is buffered as a Blob once when it enters view for reliable seeking.
 const attach=()=>{
  if(video.getAttribute('src'))return true
  if(file!=='journey'){video.src=root+file+'.mp4';return true}
  if(!pendingLoad){
   pendingLoad=true
   fetch(root+file+'.mp4').then(r=>{if(!r.ok)throw Error('video');return r.blob()})
   .then(blob=>{video.src=URL.createObjectURL(blob)})
   .catch(()=>{video.src=root+file+'.mp4'})
   .finally(()=>{pendingLoad=false;sync()})
  }
  return false
 }
 function applySeek(){
  if(pendingSeek!==null&&video.readyState>=1){const seconds=pendingSeek;pendingSeek=null;video.currentTime=seconds}
 }
 video.addEventListener('loadedmetadata',()=>{applySeek();sync()})

 function update(){
  const playing=!video.paused
  toggle.setAttribute('aria-label',playing?'Приостановить видео':'Воспроизвести видео')
  toggle.firstElementChild.textContent=playing?'Ⅱ':'▶'
 }
 function sync(){
  if(visible&&!document.hidden&&!manualPause&&(!reduced.matches||forced)){
   if(attach()){applySeek();video.play().catch(()=>update())}
  }else video.pause()
  update()
 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.28}).observe(screen)
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{forced=false;sync()})
 video.addEventListener('play',update);video.addEventListener('pause',update);video.addEventListener('error',update)
 toggle.onclick=()=>{if(video.paused){forced=true;manualPause=false;sync()}else{manualPause=true;video.pause()}update()}
 return {
  select(name){file=name;video.pause();video.removeAttribute('src');video.poster=root+name+'.webp';video.load();manualPause=false;forced=true;sync()},
  seek(seconds){forced=true;manualPause=false;pendingSeek=seconds;attach();applySeek();sync()},
  sync
 }
}
const ritualRows=[
 ['hair','Движение и форма','Укладка, блеск и мягкая текстура волос.'],
 ['skin','Момент тишины','Мягкие прикосновения и неспешный уход за лицом.'],
 ['nails','Красота в деталях','Точная работа кистью и аккуратный финиш.'],
 ['brows','Выразительный взгляд','Отдельные движения, форма и лёгкий акцент на взгляде.'],
 ['makeup','Последний штрих','Цвет, фактура и индивидуальный образ.']
]
const rv=$('#ritualVideo'),jp=$('#journeyVideo')
const rituals=clip(rv,$('#ritualScreen'),$('#ritualPlay'),'hair')
document.querySelectorAll('[data-ritual]').forEach((b,i)=>b.onclick=()=>{
 const [file,title,description]=ritualRows[i]
 document.querySelectorAll('[data-ritual]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 $('#ritualIndex').textContent='0'+(i+1)+' / 05';$('#ritualName').textContent=title;$('#ritualDesc').textContent=description;$('#ritualLink').href='#'+file
 rituals.select(file)
})
const chapters=[
 [0,'Время для себя','Спокойное начало визита.'],
 [6,'Подготовка','Аккуратная работа над деталями.'],
 [11.5,'Точный штрих','Тон и естественная выразительность.'],
 [17.5,'Последние детали','Мастер завершает образ.'],
 [23,'Ваш образ','Момент, когда всё складывается воедино.']
]
const journey=clip(jp,$('#journeyScreen'),$('#journeyPlay'),'journey')
function chapter(i){
 $('#storyNumber').textContent='0'+(i+1)+' / 05'
 $('#storyName').textContent=chapters[i][1];$('#storyText').textContent=chapters[i][2]
 document.querySelectorAll('[data-story]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
}
jp.addEventListener('timeupdate',()=>{
 let i=0;chapters.forEach((row,j)=>{if(jp.currentTime>=row[0])i=j})
 chapter(i)
 $('#journeyProgress').style.transform='scaleX('+Math.min(1,jp.currentTime/(jp.duration||30))+')'
})
document.querySelectorAll('[data-story]').forEach((b,i)=>b.onclick=()=>{chapter(i);journey.seek(chapters[i][0])})
