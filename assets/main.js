(()=>{const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],formats={"first":["Выбрать вместе со студией","Хочу записаться на первое занятие в МТД Студио и разобрать технику. Сколько длится занятие, какая цена и когда есть места?"],"hall":["Находка · в зале","Хочу записаться на пробную тренировку в Находке за 1 000 ₽. Когда есть места?"],"home":["Находка · онлайн","Я из Находки. Хочу записаться на онлайн-занятие. Подскажите, сколько оно стоит, когда можно начать и что подготовить."],"remote":["Онлайн · выбрать время","Хочу записаться на онлайн-занятие. Какие часы по Владивостоку свободны и сколько стоит тренировка?"],"online":["Владивосток · онлайн","Я из Владивостока. Хочу записаться онлайн. Подскажите стоимость, длительность и ближайшее время по Владивостоку."],"vlad":["Владивосток · очная встреча","Хочу договориться об очной встрече во Владивостоке. Подскажите, пожалуйста, ближайшие даты, место, длительность и стоимость."],"priceHall":["Цена и расписание в зале","Сколько стоит первое занятие в зале в Находке? Подскажите, пожалуйста, адрес, продолжительность и ближайшие свободные часы."],"priceOnline":["Владивосток · цены и время","Я во Владивостоке. Подскажите стоимость и время онлайн-тренировки и условия очной встречи."],"price":["Цена и расписание","Сколько стоит первое занятие и когда есть свободное время? Пришлите, пожалуйста, расписание и варианты занятий."],"ask":["Вопрос о занятиях","Есть вопрос о занятиях в МТД Студио. Помогите, пожалуйста, выбрать формат."],"device":["Тренажёр kGoal","Подскажите, пожалуйста, точную модель kGoal, итоговую стоимость, условия заказа и доставки. Можно получить ссылку на инструкцию?"]},fees=[["trial","Пробная тренировка",1000,"Хочу записаться на пробную тренировку в Находке за 1 000 ₽."],["single","Разовая тренировка",2000,"Хочу записаться на разовую тренировку в Находке за 2 000 ₽."],["personal","Индивидуальная",4500,"Хочу записаться на индивидуальную тренировку в Находке за 4 500 ₽."],["pack4","4 тренировки",6000,"Интересует абонемент в Находке на 4 тренировки за 6 000 ₽. Подскажите срок действия и условия.",4],["pack8","8 тренировок",10000,"Интересует абонемент в Находке на 8 тренировок за 10 000 ₽. Подскажите срок действия и условия.",8],["pack10","10 тренировок",12000,"Интересует абонемент в Находке на 10 тренировок за 12 000 ₽. Подскажите срок действия и условия.",10]],venues=[{"name":"Нахимовская, 14А","address":"Находка, ул. Нахимовская, 14А","note":"3-й этаж, кабинет 309","when":"Вторник · Четверг · Воскресенье"},{"name":"Гагарина, 10","address":"Находка, ул. Гагарина, 10","note":"","when":"Расписание по запросу"}],slides=[["surf", "Чувствуйте", "своё тело", "Тренировки мышц тазового дна для женщин в Находке и онлайн. Научитесь замечать, как мышцы напрягаются и расслабляются."], ["practice", "Занятия", "в студии", "Выберите зал на Нахимовской или Гагарина. На пробном занятии тренер покажет движения и поможет освоить технику."], ["online", "Занятия", "из дома", "Тренер покажет движения по видеосвязи и поможет с техникой. Время согласуем по Владивостоку."]];
const plans=all('[data-plan]'),applyPlan=one('.rates .btn')
let selectedPlan='trial'
const dayGroup=one('#days'),tariff=one('#tariff')
const rub=n=>n.toLocaleString('ru-RU')+' ₽'
fees.forEach(([key,name,cost])=>tariff.add(new Option((({trial:'Пробная',single:'Разовая',personal:'Личная'})[key]||name)+' · '+rub(cost),key)))
tariff.onchange=()=>{selectedPlan=tariff.value;update()}
function choosePlan(key){
 const entry=fees.find(v=>v[0]===key)
 selectedPlan=key
 plans.forEach(p=>p.setAttribute('aria-pressed',p.dataset.plan===key))
 if(!applyPlan)return
 const n=entry[4]
 one('#quote').textContent=n?rub(entry[2]/n)+' за занятие. Вы экономите '+rub(n*fees[1][2]-entry[2])+' по сравнению с разовыми тренировками.':entry[1]+' · '+rub(entry[2])
 applyPlan.firstChild.textContent=({trial:'Записаться на пробную',single:'Записаться на разовую',personal:'Записаться индивидуально'})[key]||('Выбрать абонемент на '+entry[4]+(entry[4]===4?' занятия':' занятий'))
 applyPlan.href='https://t.me/ErossWomen_tr_nhk?text='+encodeURIComponent('Здравствуйте! '+entry[3]+' Когда есть места?')
}
plans.forEach(p=>p.addEventListener('click',()=>choosePlan(p.dataset.plan)))
if(applyPlan)choosePlan('trial')

const topic=one('#topic'),draft=one('#draft'),book=one('#book'),state=one('#status');
const send=one('#send'), times=one('#times'), title=one('#bookLabel'), explain=one('#explain');
const venue=one('#venue')
function update(){
 const type=topic.value;
 const time=type==='hall'?'':one('[name=time]:checked').value;
 const hall=type==='hall'
 const room=venues[venue.value]
 one('#hallPrefs').hidden=!hall
 dayGroup.hidden=!hall||venue.value!=='0'
 const day=dayGroup.hidden?'':one('[name=day]:checked').value
 const training=['first','hall','home','online','remote','vlad','price','priceHall','priceOnline'].includes(type);
 times.hidden=!training||hall;
 one('#times legend').textContent=type==='vlad'?'Когда вам удобнее встретиться?':'Когда удобнее заниматься?';
 const plan=fees.find(x=>x[0]===selectedPlan)
 title.textContent=hall?'Запись в зал':({ask:'Вопрос студии',vlad:'Запросить встречу во Владивостоке',device:'Узнать о kGoal',price:'Цена и расписание',priceHall:'Цена и время в зале',priceOnline:'Владивосток · цены и время'})[type]||'Запись на занятие';
 one('label[for=topic]').textContent=training?'Город и формат':'Тема сообщения';
 draft.textContent='Здравствуйте! '+formats[type][1]+(training&&time?(type==='vlad'?' Мне удобнее встретиться ':' Мне удобнее заниматься ')+time+'.':'');
 if(hall)draft.textContent='Здравствуйте! '+plan[3]+(room?' Мне удобно на '+(venue.value==='0'?'Нахимовской, 14А':'Гагарина, 10')+'.':' Подойдёт любой из двух залов.')+(day?' Подойдёт '+day+'.':'')+(plan[4]?' Когда можно начать?':' Подскажите, когда есть места и сколько длится занятие.')
 send.href='https://t.me/ErossWomen_tr_nhk?text='+encodeURIComponent(draft.textContent);
 explain.textContent=type==='vlad'?'Отправьте сообщение в Telegram. Дату, место и стоимость встречи студия согласует с вами лично.':training?'Измените текст при необходимости и отправьте его в Telegram. Время подтвердит студия.':'Отправьте сообщение в Telegram. Перед отправкой текст можно изменить.';
 state.textContent='';
}
venue.onchange=()=>{one('[name=day]').checked=true;update()}
dayGroup.onchange=update
topic.onchange=update;times.onchange=update;
all('[data-open]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.shiftKey||e.metaKey||!book.showModal)return;
 if(!Array.from(topic.options).some(o=>o.value===a.dataset.open))return;
 e.preventDefault();
 if(a!==applyPlan)selectedPlan='trial'
 else selectedPlan=one('[data-plan][aria-pressed=true]').dataset.plan
 tariff.value=selectedPlan;venue.value='';one('[name=day]').checked=true
 topic.value=a.dataset.open;one('[name=time]').checked=true;update();book.showModal();book.scrollTop=0;
}));
one('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft.textContent);state.textContent='Текст скопирован.'}
 catch{const r=document.createRange(),s=window.getSelection();r.selectNodeContents(draft);s.removeAllRanges();s.addRange(r);state.textContent='Текст выделен. Выберите «Копировать».'}
};

const header=one('header'),hamb=one('#hamb'),menu=one('#menu')
function toggle(on){header.classList.toggle('open',on);hamb.setAttribute('aria-expanded',on)}
hamb.onclick=()=>toggle(!header.classList.contains('open'))
document.addEventListener('click',e=>{if(!hamb.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggle(false);hamb.focus()}})
book.addEventListener('click',e=>{if(e.target===book&&(!e.clientX||!e.clientY))return
if(e.target===book){const b=book.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)book.close()}})
all('[data-extra]').forEach(x=>x.onclick=e=>{let sheet=one('#extra-'+x.dataset.extra);if(!sheet?.showModal)return;e.preventDefault();sheet.showModal();sheet.scrollTop=0})
let last=0
addEventListener('scroll',()=>{let sy=scrollY;if(!motion)header.classList.toggle('solid',sy>55);if(Math.abs(sy-last)>6){header.classList.toggle('up',sy>last&&sy>130);last=sy}},{passive:true})

const small=matchMedia('(prefers-reduced-motion: reduce)'),save=!!navigator.connection?.saveData
let motion=!small.matches&&!save
const hero=one('.hero'),shots=all('.shot'),digits=all('.scenes [data-index]'),canvas=one('#water')
const ease='cubic-bezier(.2,.8,.2,1)', clamp=x=>Math.min(1,Math.max(0,x))
function rise(node,d=0,y=42){
 if(!motion||!node.animate)return
 node.animate([{opacity:0,transform:'translateY('+y+'px)'},{opacity:1,transform:'none'}],{duration:700,delay:d,easing:ease,fill:'backwards'})
}

// A short, native scroll sequence. No interception of wheel, touch or page keys.
const reelTrack=one('.panorama'), railSpace=one('.camera-distance'), pitch=one('.pitch')
const ribbon=one('.scene-meter'), cta=one('.hero [data-open]'), tag=one('.hero .tag')
const photoLabels=['Студия женского фитнеса','Находка · два зала','По видеосвязи']
const introParts=all('.hero .cut b'),caption=one('#caption')
let idx=0,desired=0,heroOn=true,currentFlight=null,flightFrame=0
let lead=0,stride=0,dragStart,manualTarget=null,settleTimer=0
let offset=0,pan=0,panFrame=0
const surface2D=canvas.getContext('2d',{alpha:false})
const lens=document.createElement('canvas'),lensContext=lens.getContext('2d',{alpha:false})
const mix=(a,b,t)=>a+(b-a)*t
const smooth=x=>x*x*(3-2*x)
const uncover=x=>1-Math.pow(1-clamp(x),4)
const phoneLayout=matchMedia('(max-width:720px)')
const angle=2*Math.PI
const beads=Array.from({length:380},(_,i)=>({
 u:Math.random(),y:Math.random(),r:Math.random()**3,phase:angle*Math.random(),white:i%5===0
}))
function setShot(j){
 idx=j
 hero.dataset.scene=j
 shots.forEach((s,i)=>{
  s.classList.toggle('live',i===j)
  if(i===j)s.removeAttribute('aria-hidden')
  else s.setAttribute('aria-hidden','true')
 })
 digits.forEach((b,i)=>b.setAttribute('aria-current',i===j))
 tag.lastChild.nodeValue=photoLabels[j]
 introParts.forEach((el,k)=>el.textContent=slides[j][k+1])
 caption.textContent=slides[j][3]
 cta.dataset.open=j===2?'remote':'hall'
 cta.textContent=j===2?'Записаться онлайн':'Пробная за 1 000 ₽'
 cta.href='https://t.me/ErossWomen_tr_nhk?text='+encodeURIComponent('Здравствуйте! '+formats[cta.dataset.open][1])
 syncHeader()
 animateSea()
}
function placeCamera(i,amount){
 const mirror=i===1&&!phoneLayout.matches?-1:1
 return [mirror,1+.11*amount]
}
function panCamera(){
 panFrame=0
 pan+=.135*(offset-pan)
 if(Math.abs(pan-offset)>.0009)panFrame=requestAnimationFrame(panCamera)
 else pan=offset
 shots.forEach((s,k)=>{
  const [flip,scale]=placeCamera(k,clamp(pan-k+.025))
  s.style.transform='scale('+(scale*flip)+','+scale+')'
 })
}
// Render the outgoing and incoming planes in the same crop as the CSS stills.
function renderPlane(i){
 const image=shots[i],w=canvas.width,h=canvas.height
 const [x,y]=getComputedStyle(image).objectPosition.split(' ').map(v=>parseFloat(v)/100)
 const fit=Math.max(w/image.naturalWidth,h/image.naturalHeight)
 const iw=image.naturalWidth*fit,ih=image.naturalHeight*fit
 const plane=document.createElement('canvas')
 plane.width=w;plane.height=h
 const c=plane.getContext('2d',{alpha:false})
 if(i===1&&!phoneLayout.matches){c.translate(w,0);c.scale(-1,1)}
 c.drawImage(image,(w-iw)*x,(h-ih)*y,iw,ih)
 return plane
}
function framePlane(c,img,z,x,y){
 const w=img.width,h=img.height
 c.drawImage(img,-w*(z-1)*x,-h*(z-1)*y,w*z,h*z)
}
// Waterline, light caustics and spray follow one parametric crest.
function crest(t,y){
 const u=y-.5
 return mix(-.38,1.38,t)+u*.32+.115*Math.sin(5.4*y+t*5.5)+.047*Math.sin(12*y-5*t)+.014*Math.sin(27*y+9*t)
}
function wave(c,a,b,u){
 const w=canvas.width,h=canvas.height,dir=a.i<b.i?1:-1
 const t=smooth(clamp((u-.04)/.89)),peak=Math.sin(Math.PI*t)
 const screenX=y=>(dir>0?crest(t,y):1-crest(t,y))*w
 framePlane(c,a.plane,a.scale+.45*t,.62,.34)
 c.save()
 c.beginPath()
 c.moveTo(dir>0?0:w,0)
 for(let k=0;k<=100;k++)c.lineTo(screenX(k/100),k/100*h)
 c.lineTo(dir>0?0:w,h);c.closePath();c.clip()
 framePlane(c,b.plane,b.scale+.26*(1-t),.44,.52)
 c.restore()
 if(peak<.01)return
 // Refract narrow bands through the moving face of the wave.
 const step=Math.max(2,Math.round(h/200))
 lensContext.drawImage(canvas,0,0)
 c.save()
 for(let y=0;y<h;y+=step){
  const v=y/h,x=screenX(v)
  const radius=(.024+.016*Math.sin(v*11+u*5)+.014*Math.sin(23*v-9*u))*w
  const dx=w*.028*Math.sin(v*43+u*11)*peak
  const r=Math.max(4,radius)
  c.drawImage(lens,x-r+dx,y,2*r,step,x-r,y,2*r,step)
 }
 c.globalCompositeOperation='lighter'
 for(let i=0;i<34;i++){
  const p=i/33
  c.beginPath()
  for(let k=0;k<=125;k++){
   const y=k/125,dist=(.13*p*p+.014*p)*Math.sin(7*y+4*u+p*2)
   const x=screenX(y)+w*(dist+.035*p+.009*Math.sin(y*32+p*4-u*6))
   if(k)c.lineTo(x,y*h);else c.moveTo(x,0)
  }
  c.lineWidth=(i===0?2.1:.7)*Math.max(1,w/1080)
  c.globalAlpha=peak*(.1+.36*(1-p))
  c.strokeStyle=i%4===0?'#d8fff7':'#4dfbe3'
  c.stroke()
 }
 for(const s of beads){
  const y=s.y+(u-.5)*.11*Math.sin(s.phase)
  const x=screenX(y)+dir*(s.u-.58)*w*(.04+s.r*.49)*peak
  c.globalAlpha=peak*(.3+.68*s.r)
  c.fillStyle=s.white?'#efffff':'#7bebdd'
  c.beginPath()
  c.arc(x,y*h,(.6+s.r*2.7)*Math.max(.75,w/1100),0,angle);c.fill()
 }
 c.restore()
}
// The second cut opens from the window. Concentric lenses briefly catch the light.
function sun(c,a,b,u){
 const w=canvas.width,h=canvas.height,reverse=b.i!==2
 const t=smooth(clamp((reverse?1-u:u)*1.12-.06))
 const room=reverse?b:a,home=reverse?a:b,amp=Math.sin(Math.PI*t)
 const x=w*(phoneLayout.matches ? .72 : .82),y=h*.16
 const r=Math.hypot(x,h-y)*t*1.08
 framePlane(c,room.plane,room.scale+t*.55,.26,.45)
 if(t<.001)return
 c.save()
 c.beginPath();c.arc(x,y,r,0,angle);c.clip()
 framePlane(c,home.plane,home.scale+.58*(1-t),.82,.16)
 c.restore()
 if(t>.999)return
 c.save()
 c.globalCompositeOperation='screen'
 const d=Math.min(w,h)
 const width=d*.31*amp
 const halo=c.createRadialGradient(x,y,Math.max(0,r-width),x,y,r+width)
 halo.addColorStop(0,'#ffb96400');halo.addColorStop(.42,'#ffe7b0aa')
 halo.addColorStop(.51,'#fff8eaff');halo.addColorStop(.64,'#ffd3a36b');halo.addColorStop(1,'#ffb26700')
 c.fillStyle=halo;c.globalAlpha=amp;c.fillRect(0,0,w,h)
 for(let i=0;i<9;i++){
  c.beginPath();c.arc(x,y,r*(.79+i*.043),0,angle)
  c.globalAlpha=(.15+i%3*.13)*amp;c.strokeStyle=i%2?'#ffcd90':'#bafff7'
  c.lineWidth=.85+i%3;c.stroke()
 }
 for(const s of beads){
  const theta=1.57+s.y*1.6,dist=r+(.5-s.u)*d*.55*amp
  c.globalAlpha=amp*(.3+s.r*.62);c.fillStyle='#ffedc7'
  c.beginPath();c.arc(x+Math.cos(theta)*dist,y+Math.sin(theta)*dist,1+s.r*d*.004,0,angle);c.fill()
 }
 c.restore()
}
function showCopy(dir){
 if(!motion||!pitch.animate)return
 const group=[tag,...introParts,caption,one('.hero .actions')]
 group.forEach((el,k)=>{
  el.getAnimations().forEach(a=>a.cancel())
  const line=k===1||k===2
  el.animate([{opacity:0,transform:'translate3d('+dir*(line?42:16)+'px,'+(line?'88%':'18px')+',0) rotate('+dir*(line?3:0)+'deg)'},{opacity:1,transform:'none'}],
   {duration:line?760:540,delay:36*k,fill:'backwards',easing:'cubic-bezier(.15,.83,.2,1)'})
 })
}
function clearFlight(){
 cancelAnimationFrame(flightFrame)
 currentFlight=null;canvas.style.opacity='0'
 pitch.style.removeProperty('opacity');pitch.style.removeProperty('transform')
 hero.classList.remove('in-flight')
}
function transition(j){
 if(j===idx&&!currentFlight)return
 if(currentFlight?.to===j)return
 if(currentFlight)clearFlight()
 if(j===idx){showCopy(1);return}
 const dir=j>idx?1:-1
 if(!motion||!surface2D||!heroOn||(stride&&scrollY>railSpace.offsetHeight+hero.offsetHeight)||!shots[j].naturalWidth||!shots[idx].naturalWidth){
  setShot(j);return
 }
 const ratio=Math.min(1.45,devicePixelRatio,1440/canvas.clientWidth,1000/canvas.clientHeight)
 canvas.width=Math.round(canvas.clientWidth*ratio)
 canvas.height=Math.round(canvas.clientHeight*ratio)
 lens.width=canvas.width;lens.height=canvas.height
 const plane=i=>({i,scale:placeCamera(i,clamp(pan-i+.025))[1],plane:renderPlane(i)})
 const a=plane(idx),b=plane(j)
 const paint=Math.max(idx,j)===2?sun:wave
 const start=performance.now()
 currentFlight={to:j}
 hero.classList.add('in-flight')
 function frame(now){
  const u=clamp((now-start)/1120)
  if(u>=1||!motion||!heroOn){
   if(idx!==j)setShot(j)
   clearFlight();return
  }
  try{paint(surface2D,a,b,u)}catch{
   setShot(j);clearFlight();return
  }
  canvas.style.opacity=String(Math.min(clamp(u*11),clamp((1-u)*7)))
  if(u<.36){
   pitch.style.opacity=String(1-clamp(u/.30))
   pitch.style.transform='translate3d('+(-dir*55*u/.36)+'px,-'+(u*90)+'px,0)'
  }else if(idx!==j){
   pitch.style.opacity='';pitch.style.transform=''
   setShot(j);showCopy(dir)
  }
  flightFrame=requestAnimationFrame(frame)
 }
 flightFrame=requestAnimationFrame(frame)
}
function requestScene(j){
 desired=j
 if(shots[j].naturalWidth)transition(j)
 else shots[j].decode().then(()=>{if(desired===j)transition(j)}).catch(()=>{})
}
function syncHeader(){
 const action=one('header .mini')
 const intent=header.classList.contains('on-stage')&&idx===2?'remote':'first'
 if(action.dataset.open!==intent){
  action.dataset.open=intent
  action.href='https://t.me/ErossWomen_tr_nhk?text='+encodeURIComponent('Здравствуйте! '+formats[intent][1])
 }
}
function readTrack(){
 const y=Math.max(0,scrollY-lead)
 const progress=stride?Math.min(2.42,y/stride):0
 ribbon.style.setProperty('--completion',clamp(progress/2.42))
 const inside=stride>0&&y<railSpace.offsetHeight
 header.classList.toggle('on-stage',inside)
 header.classList.toggle('solid',!inside&&scrollY>55)
 syncHeader()
 if(!stride)return
 offset=progress
 if(!panFrame&&Math.abs(offset-pan)>.001)panFrame=requestAnimationFrame(panCamera)
 if(manualTarget!==null){
  if(Math.abs(scrollY-manualTarget)<3)manualTarget=null
  else return
 }
 const j=progress>=(desired===2?1.43:1.55)?2:progress>=(desired>=1 ? .43 : .55)?1:0
 if(j!==desired)requestScene(j)
}
function sizeTrack(){
 const ph=hero.offsetHeight
 lead=Math.max(0,ph-innerHeight)
 hero.style.top=motion?-lead+'px':''
 stride=motion?railSpace.offsetHeight/2.42:0
 readTrack()
}
function change(n){
 const j=(n+3)%3
 requestScene(j)
 if(!stride)return
 clearTimeout(settleTimer)
 manualTarget=j===0?0:Math.round(lead+j*stride)
 scrollTo({top:manualTarget,behavior:'smooth'})
 settleTimer=setTimeout(()=>{manualTarget=null;readTrack()},1100)
}
function releaseTrack(){
 if(manualTarget!==null){manualTarget=null;clearTimeout(settleTimer);readTrack()}
}
digits.forEach((b,i)=>b.onclick=()=>change(i))
hero.addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
 e.preventDefault()
 const j=(desired+(e.key==='ArrowRight'?1:-1)+3)%3
 if(digits.includes(e.target))digits[j].focus({preventScroll:true})
 change(j)
})
hero.addEventListener('touchstart',e=>{dragStart=e.touches[0]},{passive:true})
hero.addEventListener('touchend',e=>{
 if(!dragStart)return
 const dx=e.changedTouches[0].clientX-dragStart.clientX,dy=e.changedTouches[0].clientY-dragStart.clientY
 dragStart=null
 if(Math.abs(dx)>55&&Math.abs(dx)>1.45*Math.abs(dy))change(desired-Math.sign(dx))
},{passive:true})
addEventListener('wheel',releaseTrack,{passive:true})
addEventListener('touchstart',releaseTrack,{passive:true})
new IntersectionObserver(([e])=>{heroOn=e.isIntersecting;animateSea()},{threshold:.01}).observe(hero)
const story=one('.story'),steps=all('.chapters article'),stills=all('.frames img'),links=all('.steps nav button'),land=one('.land')
let section=0,task=0
function chapter(i){
 if(section===i)return
 section=i
 links.forEach((b,j)=>{b.setAttribute('aria-current',i===j);steps[j].classList.toggle('on',i===j);stills[j].classList.toggle('on',i===j)})
 rise(steps[i],35)
 if(motion&&stills[i].animate){
  const slide=stills[i]
  slide.getAnimations().forEach(a=>a.cancel())
  slide.animate([{clipPath:'inset(0 0 0 100%)',transform:'scale(1.34)'},{clipPath:'inset(0)',transform:'scale(1.09)',offset:.62},{clipPath:'inset(0)',transform:'none'}],{duration:1420,easing:'cubic-bezier(.28,.65,.27,.99)'})
 }
}

links.forEach((b,i)=>b.onclick=()=>chapter(i))
const goalList=one('.goals'),items=all('.goals details')
const compact=matchMedia('(max-width:720px)')
function resizeGoal(){
 const card=one('.goals [open] .solution')
 if(!card||compact.matches){goalList.style.minHeight='';return}
 goalList.style.minHeight=''
 if(card.scrollHeight>goalList.clientHeight)goalList.style.minHeight=(card.scrollHeight+2)+'px'
}
items.forEach((d,i)=>{
 const summary=d.querySelector('summary')
 summary.addEventListener('click',e=>{
  if(d.open){if(!compact.matches)e.preventDefault();return}
  e.preventDefault()
  const old=summary.getBoundingClientRect().top
  items.forEach(el=>el.open=false)
  d.open=true
  resizeGoal()
  if(compact.matches){
   const y=summary.getBoundingClientRect().top
   if(y<old)scrollBy({top:y-old,behavior:'instant'})
   if(old>innerHeight*.32||old<0)summary.scrollIntoView({block:'start',behavior:motion?'smooth':'instant'})
  }
  const card=d.querySelector('.solution')
  if(motion&&card.animate){
   card.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:420,easing:ease})
   ;[...card.children].forEach((el,k)=>rise(el,k*37,16))
  }
 })
})
document.fonts.ready.then(resizeGoal)
addEventListener('resize',resizeGoal)
function scrollUpdate(){
 task=0;if(!motion)return
 readTrack()
 const edge=reelTrack.getBoundingClientRect().bottom
 if(edge>-10){
  const retreat=clamp(1-edge/innerHeight)
  hero.style.setProperty('--recede',retreat)
 }
 const trainer=one('.camera').getBoundingClientRect()
 if(trainer.top<innerHeight&&trainer.bottom>0){
  const entrance=clamp((innerHeight-trainer.top)/(trainer.height*.9))
  one('.still').style.scale=1+.22*(1-smooth(entrance))
 }

 let box=story.getBoundingClientRect()
 if(box.top<innerHeight&&box.bottom>0){
 const u=clamp((innerHeight-box.top)/(box.height+innerHeight))
 one('.frames').style.transform='scale('+(1.035+.15*Math.pow(1-u,2))+') translateY('+(u-.5)*6+'%)'
 const aperture=uncover((innerHeight-box.top)/(Math.min(box.height,innerHeight)*.86))
 story.style.setProperty('--open',aperture)
 }
}
function tick(){if(!task)task=requestAnimationFrame(scrollUpdate)}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick)
let cityButtons=all('.switch button'),variants=all('.variants article')
function selectCity(i,animate=true){one('.cities').classList.toggle('vlad',!!i);cityButtons.forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);variants[j].hidden=j!==i});if(animate)rise(variants[i])}
cityButtons.forEach((b,i)=>b.onclick=()=>selectCity(i))
selectCity(0,false)

const reveal=new IntersectionObserver(rows=>{for(let e of rows)if(e.isIntersecting){
 reveal.unobserve(e.target)
 const el=e.target
 if(el.matches('.camera')&&motion&&el.animate)el.animate([{clipPath:'inset(0% 12% 18% 0%)'},{clipPath:'inset(0%)'}],{duration:1050,easing:ease})
 else rise(el,0,30)
}},{threshold:.08})
all('.needtop, .coach-intro,.demo,.camera,.steps h2,.steps nav,.cityside h2,.device>div,.faq>div:first-child,footer h2').forEach(el=>reveal.observe(el))

function surface(id,render){
 const el=one(id),ctx=el.getContext('2d')
 if(!ctx)return
 let vis=false,last=0,raf=0,w,h
 function resize(){
 let scale=Math.min(1.55,devicePixelRatio);w=el.width=Math.round(el.clientWidth*scale);h=el.height=Math.round(el.clientHeight*scale)
 if(vis)start()
 }
 function paint(t){
 if(!vis||document.hidden)return
 if(t-last>32||!motion||last===0){ctx.clearRect(0,0,w,h);render(ctx,w,h,t/1000);last=t}
 if(motion)raf=requestAnimationFrame(paint)
 }
 function start(){cancelAnimationFrame(raf);last=0;raf=requestAnimationFrame(paint)}
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)resize();else cancelAnimationFrame(raf)}).observe(el)
 document.addEventListener('visibilitychange',start);small.addEventListener('change',()=>setTimeout(start,0));addEventListener('resize',resize)
}
const {sin,cos,PI}=Math
surface('#signal',(c,w,h,t)=>{
 c.lineWidth=Math.max(1,w/670)
 for(let i=0;i<56;i++){let p=i/56;c.beginPath();c.strokeStyle='rgba(0,50,59,'+(.35+.56*p)+')'
 for(let k=0;k<=125;k++){let u=k/125,x=w*u,d=u*8.6+t*.9+p*2.9,y=h*(.5+.32*sin(u*PI)*sin(d)*cos(u*3.1-p*3.9)+.24*(p-.5))
 if(k)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke()}
})
function setMode(){
 motion=!small.matches&&!save;document.body.classList.toggle('anim',motion)
 if(!motion){
  clearFlight();land.style.cssText='';one('.frames').style.transform=''
  one('.still').style.scale='';hero.style.setProperty('--recede',0)
  shots.forEach(s=>s.style.transform='')
  cancelAnimationFrame(panFrame);panFrame=0;offset=pan=0
 }
 scrollUpdate()
}
small.addEventListener('change',setMode)
// Soft shafts of light and suspended droplets, rendered only over the sea.
const glints=one('#shimmer'),ctx=glints.getContext('2d')
let surfRaf=0,painted=0,px=0,py=0,mx=0,my=0
const spray=Array.from({length:94},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
function fitSea(){
 const ratio=Math.min(1.25,devicePixelRatio,1280/glints.clientWidth)
 glints.width=glints.clientWidth*ratio
 glints.height=glints.clientHeight*ratio
}
function animateSea(){
 cancelAnimationFrame(surfRaf)
 if(!ctx||!motion||document.hidden||!heroOn||book.open||one('#film').open||idx!==0){
  glints.style.opacity=0
  land.style.removeProperty('--mx');land.style.removeProperty('--my')
  return
 }
 glints.style.opacity=1
 surfRaf=requestAnimationFrame(seaFrame)
}
function seaFrame(now){
 surfRaf=requestAnimationFrame(seaFrame)
 if(now-painted<40)return
 painted=now
 const w=glints.width,h=glints.height,t=now/1000
 px+=(mx-px)*.07;py+=(my-py)*.07
 land.style.setProperty('--mx',px*12+'px');land.style.setProperty('--my',py*9+'px')
 ctx.clearRect(0,0,w,h)
 ctx.save()
 ctx.globalCompositeOperation='lighter'
 ctx.setTransform(w,0,0,h,0,0)
 ctx.translate(.55+px*.022,-.12)
 ctx.rotate(.54+sin(t*.25)*.038)
 for(let i=0;i<7;i++){
  const x=i*.076-.32+sin(t*.48+i)*.024
  const glow=ctx.createLinearGradient(x-.065,0,x+.065,0)
  glow.addColorStop(0,'#2be1d000');glow.addColorStop(.54,'#5affee');glow.addColorStop(1,'#2be1d000')
  ctx.globalAlpha=.052+.033*sin(t*.71+i*2)
  ctx.fillStyle=glow;ctx.fillRect(x-.065,0,.13,1.55)
 }
 ctx.restore()
 for(const [u,v,z,r] of spray){
  const cycle=(v+t*(.03+.048*z))%1
  const x=w*(u*.64+.07*cycle+.015*sin(t*.63+r*30)+px*z*.04)
  const y=h*(.99-cycle+.06*sin(u*7)+py*.04*z)
  ctx.globalAlpha=sin(cycle*PI)*(.3+.23*sin(t*1.5+u*40))*(1-Math.max(0,(x/w-.42)*3))
  ctx.fillStyle='#bcffff'
  ctx.beginPath();ctx.arc(x,y,.45+z*z*1.75,0,2*PI);ctx.fill()
 }
 ctx.globalAlpha=1
}
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 mx=.5-e.clientX/hero.clientWidth;my=.5-e.clientY/hero.clientHeight
})
hero.addEventListener('pointerleave',()=>{mx=my=0})
fitSea()
addEventListener('resize',fitSea)
document.addEventListener('visibilitychange',animateSea)
small.addEventListener('change',animateSea)
const film=one('#film')
setMode()
sizeTrack()
showCopy(1)
new ResizeObserver(sizeTrack).observe(reelTrack)
addEventListener('resize',sizeTrack)
small.addEventListener('change',sizeTrack)
document.fonts.ready.then(sizeTrack)
for(const dialog of [book,film])new MutationObserver(animateSea).observe(dialog,{attributes:true,attributeFilter:['open']})

// An optional silent photo story, with manual navigation for reduced motion.
const stillsList=[
 ['coast','Знакомство','Расскажите тренеру, чему хотите научиться. Личными подробностями делиться не нужно.'],
 ['lesson','Дыхание','Положите ладонь сбоку на нижние рёбра. Заметьте, как она движется при спокойном вдохе.'],
 ['practice','Движение','Вместе с тренером попробуйте движение в двух положениях. В каком вам легче дышать?'],
 ['online','Дома','Повторите упражнение самостоятельно и выберите с тренером одну подсказку для домашних занятий.']
]
let scene=0,elapsed=0,frameId=0,playing=false,stamp=0
const duration=6200,playButton=one('#filmPlay'),stillBox=one('.reel-images'),rail=one('#chaptersList')
const icon=one('#watch svg').outerHTML
const images=stillsList.map(([src,title],i)=>{
 const img=new Image()
 img.alt='';img.dataset.src='assets/'+src+'.webp'
 stillBox.append(img)
 const item=document.createElement('button')
 item.setAttribute('aria-label',title);item.innerHTML='<i></i>'
 item.onclick=()=>showFrame(i)
 rail.append(item)
 return img
})
function showFrame(i){
 const forward=i>=scene
 scene=i;elapsed=stamp=0
 const [,title,text]=stillsList[i]
 one('.reel-body h2').textContent=title
 one('.reel-body p').textContent=text
 images.forEach((img,j)=>{
  img.classList.toggle('visible',j===i)
  rail.children[j].setAttribute('aria-current',j===i)
  rail.children[j].firstChild.style.transform='scaleX('+(j<i?1:0)+')'
 })
 const titleEl=one('.reel-body h2')
 if(motion&&film.open&&titleEl.animate){
  const direction=forward?1:-1
  titleEl.animate([{opacity:0,transform:'translateX('+(-30*direction)+'px)',clipPath:'inset(0 100% 0 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:740,easing:ease})
  rise(one('.reel-body p'),140,21)
  images[i].animate([{clipPath:'circle(0% at 72% 38%)'},{clipPath:'circle(117% at 72% 38%)'}],{duration:990,easing:'cubic-bezier(.36,.07,.19,1)'})
 }
}
function stepFilm(now){
 if(stamp)elapsed+=Math.min(now-stamp,1000)
 stamp=now
 rail.children[scene].firstChild.style.transform='scaleX('+clamp(elapsed/duration)+')'
 if(elapsed>=duration){
  if(scene===images.length-1){setPlaying(false);return}
  showFrame(scene+1)
 }
 frameId=requestAnimationFrame(stepFilm)
}
function setPlaying(on){
 cancelAnimationFrame(frameId)
 playing=on;stamp=0
 film.classList.toggle('running',on)
 playButton.innerHTML=on?'<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3h3v14H5zM12 3h3v14h-3z"/></svg>':icon
 playButton.setAttribute('aria-label',on?'Пауза':elapsed>=duration?'Посмотреть заново':'Воспроизвести')
 if(on)frameId=requestAnimationFrame(stepFilm)
}
one('#watch').onclick=e=>{
 if(!film.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 images.forEach(img=>{if(!img.src)img.src=img.dataset.src})
 film.showModal();film.scrollTop=0;showFrame(0);setPlaying(motion)
}
playButton.onclick=()=>{if(elapsed>=duration)showFrame(0);setPlaying(!playing)}
film.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  showFrame((scene+(e.key==='ArrowRight'?1:-1)+images.length)%images.length)
 }
}
film.onclose=()=>setPlaying(false)
film.onclick=e=>{if(e.target===film)film.close()}
one('#filmClose').onclick=one('#moreLesson').onclick=()=>film.close()
one('#filmBook').onclick=()=>{film.close();one('.hero [data-open]').click()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film.open)setPlaying(false)})
small.addEventListener('change',()=>{if(!motion)setPlaying(false)})
const navItems=all('#menu a')
const navObserve=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)navItems.forEach(a=>{
  if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
},{rootMargin:'-18% 0px -65% 0px'})
all('main section,footer').forEach(el=>navObserve.observe(el))


;{
const section=one('#coach'),tryIt=one('#try'),word=one('#breathWord'),focusRing=one('.ribs'),pulse=one('.breathIcon'),hint=one('#feedback')
const answers=[
 'Попробуйте ещё раз без глубокого вдоха. На занятии тренер поможет заметить, в какой момент плечи тянутся вверх, и предложит сменить положение.',
 'Вы заметили движение рёбер. На занятии попробуйте сохранить такое же свободное дыхание, когда будете вставать со стула.',
 'Это нормально. Не старайтесь вдохнуть сильнее. Тренер предложит другое положение или объяснит движение на знакомом вам примере.'
]
const buttons=all('.observe button')
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 hint.textContent=answers[i];rise(hint,0,9)
})
let playing=false,timers=[],effects=[]
function stopDemo(end='Дыхание'){
 timers.forEach(clearTimeout);effects.forEach(a=>a.cancel());timers=[];effects=[];playing=false
 word.textContent=end;tryIt.querySelector('span').textContent='Повторить подсказку'
}
function play(){
 const m=motion&&focusRing.animate
 if(playing){stopDemo();return}
 playing=true
 word.textContent='Спокойный вдох'
 tryIt.querySelector('span').textContent='Остановить'
 if(m){
 const flow=(el,scale)=>el.animate([{transform:'scale(1)',easing:'ease-in-out'},{transform:'scale('+scale+')',offset:.435,easing:'ease-in-out'},{transform:'scale(1)'}],{duration:6900})
 effects.push(flow(focusRing,1.31),flow(pulse,1.49))
 }
 timers.push(setTimeout(()=>word.textContent='Свободный выдох',3000))
 timers.push(setTimeout(()=>{stopDemo('Что вы заметили?');rise(one('#observation'),0,8)},6900))
}
tryIt.onclick=play
new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting)section.classList.add('inview')
 else if(playing)stopDemo()
},{threshold:0}).observe(section)
small.addEventListener('change',()=>{if(playing)stopDemo()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stopDemo()})
}

})();