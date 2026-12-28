const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)]
const hero=$('.hero'), art=$('.landscape'), modal=$('dialog'), video=$('video'), cover=$('.shot')
const works=[
 ['scene0','Eclipse','日蚀'],['scene1','The Rift','冰海裂隙'],['scene2','Beyond the Gate','山门彼岸']
]
const grounds=[
 [
  "canyon-vista",
  "Red Rock Canyon",
  "赤岩峡谷"
 ],
 [
  "glacier-vista",
  "Glacier Lake",
  "极寒冰川"
 ],
 [
  "field-cedar",
  "Cedar Lake",
  "雪松湖"
 ],
 [
  "island-sunset",
  "Obsidian Island",
  "黑曜火山岛"
 ],
 [
  "amazon-vista",
  "Amazon Rainforest",
  "亚马逊雨林"
 ],
 [
  "field-sakura",
  "Sakura Lake",
  "樱花镜湖"
 ],
 [
  "field-coral",
  "Coral Bay",
  "碧海珊瑚湾"
 ],
 [
  "field-bayou",
  "Misty Bayou",
  "幽雾沼泽"
 ],
 [
  "field-oasis",
  "Golden Oasis",
  "黄金绿洲"
 ],
 [
  "field-fjord",
  "Aurora Fjord",
  "极光峡湾"
 ],
 [
  "field-como",
  "Lake Como",
  "科莫湖"
 ],
 [
  "field-sydney",
  "Sydney Harbour",
  "悉尼港"
 ],
 [
  "field-cape",
  "Table Bay",
  "桌湾"
 ]
]
const file=item=>'media/'+item[0]+'.webp?v=13'
const saved=k=>{try{return localStorage.getItem('no1-'+k)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem('no1-'+k,v)}catch{}}
let zh=(saved('lang')||navigator.language).startsWith('zh')
const nameOf=item=>item[zh?2:1]
let scene=0, ground=0, group, slide=0
const texts=all('[data-zh]')
texts.forEach(el=>el.dataset.en=el.textContent)
$('#year').textContent=new Date().getFullYear()
function translate(){
 document.documentElement.lang=zh?'zh-Hans':'en'
 document.title=zh?'NO.1 STUDIO — 独立游戏工作室':'NO.1 STUDIO — Independent Game Studio'
 texts.forEach(el=>el.textContent=el.dataset[zh?'zh':'en'])
 $('#language span').textContent=zh?'EN':'中文'
 for(const [items,selector] of [[grounds,'.spots'],[works,'.artGrid']]){
  const grid=$(selector)
  grid.replaceChildren()
  items.forEach((item,i)=>{
   const btn=document.createElement('button')
   btn.className='tile'
   btn.innerHTML='<div><img loading="lazy" alt="" src="'+file(item)+'"></div><span><small>'+String(i+1).padStart(2,'0')+'</small>'+nameOf(item)+(items===works?'<svg><use href="#expand"/></svg>':'')+'</span>'
   btn.onclick=()=>items===works?show(items,i):selectGround(i)
   grid.append(btn)
  })
 }
 selectGround(ground)
}
function selectGround(i){
 ground=i
 $('#groundNumber').textContent=String(i+1).padStart(2,'0')+' / '+grounds.length
 const grid=$('.spots'),btn=grid.children[i]
 grid.scrollTo({left:btn.offsetLeft-(grid.clientWidth-btn.offsetWidth)/2,behavior:document.body.classList.contains('still')?'instant':'smooth'})
 cover.src=file(grounds[i])
 cover.alt='REAL FISHING · '+nameOf(grounds[i])
 $('#place').textContent=nameOf(grounds[i])
 all('.spots button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
translate()
$('#language').onclick=()=>{zh=!zh;save('lang',zh?'zh':'en');translate()}
function nav(open){
 $('header').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>nav(!$('header').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.tools'))nav(false)})
const sections=all('main>section'),links=all('nav a')
function scrollState(){
 $('header').classList.toggle('solid',scrollY>36)
 let index=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.42)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)index=sections.length-1
 links.forEach((el,i)=>el.classList.toggle('current',i===index))
}
addEventListener('scroll',scrollState,{passive:true});scrollState()
function changeScene(dx){
 scene=(scene+dx+works.length)%works.length
 all('.landscape img').forEach((img,i)=>img.classList.toggle('front',scene===i))
 $('#num').textContent='0'+(scene+1)
 $('.track i').style.width=(scene+1)*100/works.length+'%'
 paint()
}
function bindControls(el,fn){
 el.querySelector('.prev').onclick=()=>fn(-1)
 el.querySelector('.next').onclick=()=>fn(1)
 let start
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 el.addEventListener('touchend',e=>{
  if(!start||e.target.closest('button,a,video,.spots'))return
  const end=e.changedTouches[0],dx=start.clientX-end.clientX
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.6)fn(Math.sign(dx))
  start=null
 },{passive:true})
}
bindControls(hero,changeScene)
bindControls($('#games'),dx=>selectGround((ground+dx+grounds.length)%grounds.length))
bindControls(modal,dx=>{if(group)show(group,(slide+dx+group.length)%group.length)})
function show(items,i){
 group=items;slide=i
 const pic=$('.viewer img')
 video.hidden=!!items;pic.hidden=!items;$('.modalFoot').hidden=!items
 $('.modalHead strong').textContent=items?nameOf(items[i]):'REAL FISHING'
 if(items){
  pic.src=file(items[i]);pic.alt=nameOf(items[i])
  $('.modalFoot small').textContent=String(i+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0')
 }else{
  video.src='media/reel.mp4?v=13'
  video.play().catch(()=>{})
 }
 if(!modal.open)modal.showModal()
}
$('.enlarge').onclick=()=>show(grounds,ground)
all('.watch').forEach(b=>b.onclick=()=>show(null,0))
$('.exit').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')nav(false)
 if(e.altKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const dx=e.key==='ArrowLeft'?-1:1
 if(modal.open){if(group)show(group,(slide+dx+group.length)%group.length)}
 else if(hero.getBoundingClientRect().bottom>innerHeight/2)changeScene(dx)
 else if($('.feature').getBoundingClientRect().bottom>0)selectGround((ground+dx+grounds.length)%grounds.length)
})
const canvas=$('canvas'),ctx=canvas.getContext('2d')
let paused=saved('still')===null?matchMedia('(prefers-reduced-motion: reduce)').matches:saved('still')==='1'
let w,h,dust=[],raf,last=0,visible=true
function size(){
 w=hero.clientWidth;h=hero.clientHeight
 const d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 dust=Array.from({length:Math.min(115,w/13)},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.5,t:Math.random()*12}))
 scrollState();paint()
}
function paint(){
 ctx.clearRect(0,0,w,h)
 if(paused)return
 ctx.fillStyle=['#ff9041','#b5ecff','#ffb7b0'][scene]
 for(const p of dust){
  ctx.globalAlpha=.28+.24*Math.sin(p.t)
  ctx.beginPath();ctx.ellipse(p.x,p.y,p.r*(scene===2?2:1),p.r*.7,-.6+p.t*.12,0,Math.PI*2);ctx.fill()
 }
}
function loop(time){
 if(!visible||paused||document.hidden)return
 const dt=Math.min(time-last,60)/1000
 if(dt>.025){
  last=time
  for(const p of dust){
   p.t+=dt;p.x=(w+p.x+(6+Math.sin(p.t)*10)*dt*p.r)%w
   p.y=(h+p.y+(scene===0?-1:1)*dt*p.r*12)%h
  }
  paint()
 }
 raf=requestAnimationFrame(loop)
}
function motion(){
 document.body.classList.toggle('still',paused)
 $('#motion').setAttribute('aria-pressed',paused)
 $('#motion').setAttribute('aria-label',paused?'Resume motion / 恢复动态效果':'Pause motion / 暂停动态效果')
 $('#motion').innerHTML=paused?'<svg><use href="#play"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>'
 cancelAnimationFrame(raf);paint();raf=requestAnimationFrame(loop)
}
$('#motion').onclick=()=>{paused=!paused;save('still',paused?'1':'0');motion()}
hero.addEventListener('pointermove',e=>{
 if(paused||e.pointerType!=='mouse')return
 art.style.setProperty('--mx',(.5-e.clientX/w)*18+'px')
 art.style.setProperty('--my',(.5-e.clientY/h)*11+'px')
})
addEventListener('resize',size)
document.addEventListener('visibilitychange',motion)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(hero)
size();motion()
