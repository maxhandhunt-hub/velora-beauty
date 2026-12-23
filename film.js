const $=s=>document.querySelector(s),video=$('#film'),music=$('audio'),vol=$('#volume'),sound=$('#sound')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let paused=reduced.matches||!!navigator.connection?.saveData,visible=true,cover=true,elapsed=0,last=performance.now(),chapter=0
const mobile=matchMedia('(max-width:680px)').matches
function load(){
 if(!video.hasAttribute('src')) video.src='media/V10'+(mobile?'-mobile'+(video.canPlayType('video/webm')?'.webm':'.mp4'):'.mp4')
}
function sync(){
 const stop=paused||!visible||document.hidden
 $('#pause').classList.toggle('play',paused)
 $('#pause').setAttribute('aria-label',paused?'Воспроизвести':'Пауза')
 if(stop||cover)video.pause()
 else video.play().catch(e=>{if(e.name!=='AbortError'){paused=true;go(0)}})
 last=performance.now()
}
function go(i){
 chapter=(i+7)%7
 cover=!chapter
 elapsed=0
 if(!cover){load();video.currentTime=(chapter-1)*5+.26}
 video.classList.toggle('show',!cover)
 sync()
}
video.onended=()=>go(0)
$('#prev').onclick=()=>go(chapter-1)
$('#next').onclick=()=>go(chapter+1)
$('#pause').onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;go(0)}
new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.01;sync()},{threshold:.01}).observe($('#home'))
document.addEventListener('visibilitychange',sync)
function tick(){
 const now=performance.now()
 if(visible&&!document.hidden){
 if(cover&&!paused){
 elapsed+=Math.min(200,now-last)
 if(elapsed>250)load()
 if(elapsed>1700)go(1)
 }
 if(!cover&&video.readyState>=2)chapter=Math.min(6,1+Math.floor(Math.max(0,video.currentTime-.25)/5))
 $('#counter').textContent='0'+(chapter+1)
 $('.track b').style.transform='scaleX('+(cover?elapsed/1700:Math.max(0,Math.min(1,(video.currentTime-.25)/5-chapter+1)))+')'
 }
 last=now
}

sync();setInterval(tick,80)
// User preference is respected; audible autoplay can be blocked by the browser.
let wantsMusic=true, pendingMusic=false
try{wantsMusic=localStorage.getItem('veloraSoundV2')!=='off'}catch{}
music.volume=+vol.value
function soundUI(){
 const on=!music.paused
 sound.setAttribute('aria-pressed',String(on))
 sound.lastElementChild.textContent=on?'Музыка включена':'Включить музыку'
 vol.hidden=!on
}
function saveSound(){try{localStorage.setItem('veloraSoundV2',wantsMusic?'on':'off')}catch{}}
async function tryMusic(){
 if(!wantsMusic||pendingMusic||!music.paused)return
 pendingMusic=true
 try{await music.play()}catch{}finally{pendingMusic=false;soundUI()}
}
sound.onclick=()=>{
 if(!music.paused){wantsMusic=false;saveSound();music.pause();soundUI()}
 else{wantsMusic=true;saveSound();if(+vol.value===0)vol.value=.64;music.volume=+vol.value;tryMusic()}
}
music.addEventListener('play',soundUI);music.addEventListener('pause',soundUI)
music.addEventListener('error',()=>{sound.lastElementChild.textContent='Музыка недоступна';vol.hidden=true})
vol.oninput=()=>music.volume=+vol.value
// Autoplay attempt, then first intentional interaction if browser requires a gesture.
window.addEventListener('load',tryMusic,{once:true})
function gesture(e){if(wantsMusic&&music.paused&&!e.target.closest('#sound,#volume'))tryMusic()}
document.addEventListener('click',gesture)
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')gesture(e)})
soundUI()
const menu=$('#menu')
function toggle(open){menu.setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open)}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})


