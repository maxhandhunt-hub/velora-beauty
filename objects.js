import * as T from './lib/three.module.js'

// V09. All dimensions are local to the tabletop set.
export function show(host,id,context){
 const low=innerWidth<750||navigator.hardwareConcurrency<=4
 const renderer=new T.WebGLRenderer({canvas:context.canvas,context,alpha:true,antialias:!low})
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,40)
 camera.position.set(0,.65,8);camera.lookAt(0,0,0)
 renderer.setPixelRatio(Math.min(devicePixelRatio,low?1.2:1.7))
 renderer.toneMapping=T.ACESFilmicToneMapping
 host.append(renderer.domElement)
 const panel=document.createElement('canvas')
 panel.width=512;panel.height=256
 const ctx=panel.getContext('2d')
 ctx.fillStyle='#423831';ctx.fillRect(0,0,512,256)
 for(const [x,w,y,h,color] of [[0,512,0,60,'#faebce'],[20,70,65,145,'white'],[98,8,70,150,'white'],[140,90,40,124,'#cfb296'],[265,88,42,135,'white'],[375,65,45,190,'#211715'],[456,12,50,160,'white'],[0,512,206,50,'#d4b296']]){
 ctx.fillStyle=color;ctx.fillRect(x,y,w,h)
 }
 const env=new T.CanvasTexture(panel)
 env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
 scene.environment=env;scene.environmentIntensity=1.65
 const light=new T.DirectionalLight(0xffedd7,2.2)
 light.position.set(3,5,4);scene.add(light,new T.HemisphereLight(0xffffff,0x9c7755,1.2))
 const group=(parent,x=0,y=0,angle=0)=>{
 const g=new T.Group();g.position.set(x,y,0);g.rotation.z=angle;parent.add(g);return g
 }
 const root=group(scene)
 const material=(color,metalness=0,roughness=.28,extra={})=>new T.MeshPhysicalMaterial({color,metalness,roughness,...extra})
 const gold=material(0xeabd88,.95,.18),ink=material(0x251917,.2),glass=material(0xffd9a8,.08,.09,{transparent:true,opacity:.38,clearcoat:1,side:T.DoubleSide})
 const mesh=(g,geo,mat)=>{const m=new T.Mesh(geo,mat);g.add(m);return m}
 function lathe(g,mat,...pairs){
 const points=[]
 for(let n=0;n<pairs.length;n+=2)points.push(new T.Vector2(pairs[n],pairs[n+1]))
 return mesh(g,new T.LatheGeometry(points,low?40:72),mat)
 }
 function tube(g,mat,r,y,h,top=r){
 const o=mesh(g,new T.CylinderGeometry(top,r,h,low?36:64),mat)
 o.position.y=y+h/2;return o
 }
 const print=document.createElement('canvas')
 print.width=512;print.height=128
 const lettering=print.getContext('2d')
 lettering.font='60px Georgia';lettering.textAlign='center'
 lettering.fillStyle='#fff1ce';lettering.fillText('V E L O R A',256,75)
 lettering.fillRect(220,106,72,2)
 const brand=new T.CanvasTexture(print)
 brand.colorSpace=T.SRGBColorSpace
 function vial(g,mat,r,base,high){
 lathe(g,mat,0,base,r*.88,base,r,base+.06,r,high-.15,r*.95,high-.06,r*.74,high,0,high)
 lathe(g,glass,0,base-.09,r,base-.09,r+.05,base,r+.05,high-.12,r,high-.04,r*.7,high+.035,0,high+.035)
 tube(g,gold,r*.72,high,.12)
 tube(g,gold,r+.017,base+.14,.018)
 const logo=mesh(g,new T.CylinderGeometry(r+.057,r+.057,r*.52,36,1,true,-1,2),new T.MeshBasicMaterial({map:brand,transparent:true,depthWrite:false}))
 logo.position.y=(base+high)/2;logo.renderOrder=2
 }
 let animate
 if(id===0){
 const bottle=group(root,-.52,0,-.15)
 vial(bottle,material(0x793916,.18,.16),.63,-1.65,.72)
 tube(bottle,gold,.32,.8,.48);tube(bottle,ink,.11,1.28,.24)
 tube(bottle,gold,.21,1.48,.15)
 const spout=tube(bottle,gold,.064,1.48,.75);spout.rotation.z=-1.57;spout.position.set(.39,1.55,0)
 const comb=group(root,1,0,.25)
 mesh(comb,new T.BoxGeometry(.18,3.45,.13),gold)
 for(let i=0;i<24;i++){const t=tube(comb,gold,.039,0,.85,.015);t.rotation.z=-Math.PI/2;t.position.set(.46,1.6-i*.102,0)}
 animate=t=>comb.rotation.z=.25+.18*Math.sin(t)
 }else if(id===1){
 const jar=group(root,0,-.3)
 vial(jar,material(0xbb6726,.23,.12),.79,-1.52,.16)
 tube(jar,gold,.39,.2,.29);tube(jar,ink,.32,.49,.02)
 const pip=group(root,0,1.02,-.22)
 tube(pip,glass,.073,-.42,.94,.11);tube(pip,gold,.38,.45,.4);tube(pip,ink,.19,.85,.35,.15)
 const drop=mesh(root,new T.SphereGeometry(.088,24,18),material(0xffb341,.42,.1))
 animate=t=>{const k=(t*.65)%1;pip.position.y=1.04+.1*Math.sin(t*2);drop.position.set(-.086,pip.position.y-.49-.72*k*k,0);drop.scale.setScalar(Math.min(1,k*5));drop.scale.y*=1.55}
 }else if(id===2){
 const set=[0x853338,0xf1b6a2,0x581b25].map((color,j)=>{
 const g=group(root)
 vial(g,material(color,.12,.15,{clearcoat:1}),.51,-1.3,-.06)
 tube(g,j===1?gold:ink,.34,.05,1.36,.30)
 return g})
 animate=t=>set.forEach((g,j)=>{const a=(j-1)*2.094+.55*Math.sin(t*.75);g.position.set(1.35*Math.sin(a),.28*Math.cos(a),.92*Math.cos(a))})
 }else if(id===3){
 const shell=group(root,-.67,-.26,-.24)
 tube(shell,gold,.29,-1.55,2.6);tube(shell,ink,.3,.58,.35);tube(shell,ink,.19,1.05,.19)
 const wand=group(root,.7,0,.32)
 tube(wand,ink,.26,-1.83,1.47);tube(wand,gold,.27,-.49,.16);tube(wand,gold,.048,-.33,2)
 for(let j=0;j<27;j++)tube(wand,ink,.158-j*.002,.65+j*.041,.033,.082)
 animate=t=>wand.rotation.z=.34+.2*Math.sin(t)
 }else{
 const brushes=[-1,0,1].map(k=>{
 const g=group(root,k*.54,-Math.abs(k)*.29)
 g.position.z=k*.46
 tube(g,ink,.115,-1.75,2,.218)
 tube(g,gold,.22,.22,.69,.265)
 tube(g,gold,.23,.28,.03)
 const r=k?.43:.58
 lathe(g,material(0x60392a,0,.79),.26,.91,r,1.53,r*.98,1.65,r*.85,1.78,r*.59,1.87,0,1.93)
 return g})
 animate=t=>brushes.forEach((g,j)=>g.rotation.z=(1-j)*(.46+.12*Math.cos(t)))
 }
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let x=0,y=0,frame,last=0,active=false
 function draw(t){
 root.rotation.y=x+Math.sin(t*.7)*.28;root.rotation.x=y
 light.position.x=3+5*x
 animate(t);renderer.render(scene,camera)
 }
 function loop(now){
 if(!active||reduced.matches)return
 if(now-last>(low?50:33)){draw(now/1000);last=now}
 frame=requestAnimationFrame(loop)
 }
 function start(){cancelAnimationFrame(frame);if(active){draw(0);loop(performance.now())}}
 const observer=new IntersectionObserver(([e])=>{active=e.isIntersecting;start()})
 observer.observe(host)
 const size=new ResizeObserver(()=>{
 const w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=8/Math.min(1,w/h);camera.updateProjectionMatrix()
 if(active)draw(0)
 })
 size.observe(host);reduced.addEventListener('change',start)
 host.onpointermove=e=>{
 const box=host.getBoundingClientRect()
 x=3*((e.clientX-box.left)/box.width-.5);y=.7*((e.clientY-box.top)/box.height-.5)
 if(reduced.matches)draw(0)
 }
 host.onpointerleave=()=>{x=y=0}
 return ()=>{
 observer.disconnect();size.disconnect();cancelAnimationFrame(frame);reduced.removeEventListener('change',start)
 scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 env.dispose();brand.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()
 }
}
