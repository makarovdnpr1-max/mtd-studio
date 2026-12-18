(()=>{const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],formats={"first":["Выбрать вместе со студией","Хочу записаться на первое занятие в МТД Студио и разобрать технику. Сколько длится занятие, какая цена и когда есть места?"],"hall":["Находка · в зале","Хочу записаться на пробную тренировку в Находке за 1 000 ₽. Когда есть места?"],"home":["Находка · онлайн","Я из Находки. Хочу записаться на онлайн-занятие. Подскажите, сколько оно стоит, когда можно начать и что подготовить."],"remote":["Онлайн · выбрать время","Хочу записаться на онлайн-занятие. Какие часы по Владивостоку свободны и сколько стоит тренировка?"],"online":["Владивосток · онлайн","Я из Владивостока. Хочу записаться онлайн. Подскажите стоимость, длительность и ближайшее время по Владивостоку."],"vlad":["Владивосток · очная встреча","Хочу договориться об очной встрече во Владивостоке. Подскажите, пожалуйста, ближайшие даты, место, длительность и стоимость."],"priceHall":["Цена и расписание в зале","Сколько стоит первое занятие в зале в Находке? Подскажите, пожалуйста, адрес, продолжительность и ближайшие свободные часы."],"priceOnline":["Владивосток · цены и время","Я во Владивостоке. Подскажите стоимость и время онлайн-тренировки и условия очной встречи."],"price":["Цена и расписание","Сколько стоит первое занятие и когда есть свободное время? Пришлите, пожалуйста, расписание и варианты занятий."],"ask":["Вопрос о занятиях","Есть вопрос о занятиях в МТД Студио. Помогите, пожалуйста, выбрать формат."],"device":["Тренажёр kGoal","Подскажите, пожалуйста, точную модель kGoal, итоговую стоимость, условия заказа и доставки. Можно получить ссылку на инструкцию?"]},fees=[["trial","Пробная тренировка",1000,"Хочу записаться на пробную тренировку в Находке за 1 000 ₽."],["single","Разовая тренировка",2000,"Хочу записаться на разовую тренировку в Находке за 2 000 ₽."],["personal","Индивидуальная",4500,"Хочу записаться на индивидуальную тренировку в Находке за 4 500 ₽."],["pack4","4 тренировки",6000,"Интересует абонемент в Находке на 4 тренировки за 6 000 ₽. Подскажите срок действия и условия.",4],["pack8","8 тренировок",10000,"Интересует абонемент в Находке на 8 тренировок за 10 000 ₽. Подскажите срок действия и условия.",8],["pack10","10 тренировок",12000,"Интересует абонемент в Находке на 10 тренировок за 12 000 ₽. Подскажите срок действия и условия.",10]],venues=[{"name":"Нахимовская, 14А","address":"Находка, ул. Нахимовская, 14А","note":"3-й этаж, кабинет 309","when":"Вторник · Четверг · Воскресенье"},{"name":"Гагарина, 10","address":"Находка, ул. Гагарина, 10","note":"","when":"Расписание по запросу"}],slides=[["surf","Фитнес для","тазового дна","Не уверены, что работают нужные мышцы? Сертифицированный тренер покажет, как их напрягать и расслаблять.","Тренер МТД Студио на фоне бирюзовой волны"],["practice","Чувствуйте","движение","Напрягаются живот и ягодицы? Сертифицированный тренер покажет упражнение медленно и поможет найти удобное положение.","Мяч и коврик в студии"],["online","Занятия","из дома","Тренируйтесь онлайн или в зале в Находке. Во Владивостоке возможна очная встреча по договорённости.","Коврик и ноутбук у окна с видом на море"]];
const plans=all('[data-plan]'),applyPlan=one('.rates .btn')
let selectedPlan='trial'
const dayGroup=one('#days')
function choosePlan(key){
 const entry=fees.find(v=>v[0]===key)
 selectedPlan=key
 plans.forEach(p=>p.setAttribute('aria-pressed',p.dataset.plan===key))
 if(!applyPlan)return
 applyPlan.firstChild.textContent=({trial:'Записаться на пробную',single:'Записаться на разовую',personal:'Записаться индивидуально'})[key]||('Выбрать абонемент на '+entry[4])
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
 title.textContent=hall?(plan[4]?'Абонемент на '+plan[4]:plan[1]):({ask:'Вопрос студии',vlad:'Запросить встречу во Владивостоке',device:'Узнать о kGoal',price:'Цена и расписание',priceHall:'Цена и время в зале',priceOnline:'Владивосток · цены и время'})[type]||'Запись на занятие';
 one('label[for=topic]').textContent=training?'Город и формат':'Тема сообщения';
 draft.textContent='Здравствуйте! '+formats[type][1]+(training&&time?(type==='vlad'?' Мне удобнее встретиться ':' Мне удобнее заниматься ')+time+'.':'');
 if(hall)draft.textContent='Здравствуйте! '+plan[3]+(room?' Мне удобно на '+(venue.value==='0'?'Нахимовской, 14А':'Гагарина, 10')+'.':' Подойдёт любой из двух залов.')+(day?' Подойдёт '+day+'.':'')+' Подскажите, когда есть места и сколько длится занятие.'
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
 venue.value='0';one('[name=day]').checked=true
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
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
book.addEventListener('click',e=>{if(e.target===book&&(!e.clientX||!e.clientY))return
if(e.target===book){const b=book.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)book.close()}})
all('[data-extra]').forEach(x=>x.onclick=e=>{let sheet=one('#extra-'+x.dataset.extra);if(!sheet?.showModal)return;e.preventDefault();sheet.showModal();sheet.scrollTop=0})
let last=0
addEventListener('scroll',()=>{let sy=scrollY;header.classList.toggle('solid',sy>55);if(Math.abs(sy-last)>6){header.classList.toggle('up',sy>last&&sy>130);last=sy}},{passive:true})

})();