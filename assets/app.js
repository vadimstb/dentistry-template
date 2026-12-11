/* TopDent prototype — shared data, icons, header/footer, booking, AI chat */
{
const P = {
  tooth:'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7 .5 3 1 6.5 2.8 6.5 1.7 0 1.6-4.5 3.2-4.5s1.5 4.5 3.2 4.5c1.8 0 2.3-3.5 2.8-6.5.5-2.5 2-4 2-7C19 5 17.5 3 15 3c-1.5 0-2.3.8-3 .8S8.5 3 7 3z',
  implant:'M7 3h10l-1.2 5H8.2zM12 8v13M9 11h6M9.5 14h5M10 17h4',
  braces:'M3 12h18M5.5 9.5h3v5h-3zM10.5 9.5h3v5h-3zM15.5 9.5h3v5h-3z',
  sparkle:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
  child:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0',
  gum:'M3 9c3-3 15-3 18 0v2c-3 2-15 2-18 0zM7 12v5a2 2 0 0 0 4 0v-4M13 13v4a2 2 0 0 0 4 0v-5',
  moon:'M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z',
  scalpel:'M14 4l6 6-9 9H5v-6zM11 7l6 6',
  micro:'M6 21h12M8 21v-3h8M10 4l4 2-3 6-4-2zM12 10a5 5 0 0 1 4 8',
  crown:'M4 8l4 3 4-6 4 6 4-3-1.5 10h-13zM6 21h12',
  clean:'M4 20l7-7M9 11l4 4M14 4l6 6-5 5-6-6zM16 6l2 2',
  cal:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
  chat:'M4 5h16v11H9l-5 4z',
  phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
  shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  card:'M3 6h18v12H3zM3 10h18M7 15h4',
  star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  check:'M5 12l5 5L20 7',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  chart:'M4 20V10M10 20V4M16 20v-7M3 20h18',
  inbox:'M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5',
  file:'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',
  sliders:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4',
  play:'M8 5v14l11-7z',
  send:'M4 12l16-8-6 16-2.5-6.5z',
  arrow:'M5 12h14M13 6l6 6-6 6',
  x:'M6 6l12 12M18 6L6 18',
  edit:'M4 20h4L19 9l-4-4L4 16z',
  globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  wallet:'M3 7h18v12H3zM16 13h2M3 7l3-3h12',
  lock:'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  refresh:'M20 11a8 8 0 1 0-2 6M20 5v6h-6',
  list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  home:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  menu:'M4 7h16M4 12h16M4 17h16',
  users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7',
  download:'M12 4v11M7 10l5 5 5-5M5 20h14',
  plus:'M12 5v14M5 12h14',
  out:'M14 4h6v16h-6M10 12H3M7 8l-4 4 4 4',
  mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3'
};
const I = (n, cls='') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]||''}"/></svg>`;
const hydrate = (root=document) => root.querySelectorAll('[data-i]').forEach(el => { el.insertAdjacentHTML('afterbegin', I(el.dataset.i, el.dataset.ic||'')); el.removeAttribute('data-i'); });

const LOGO = `<a class="logo" href="index.html" aria-label="TopDent"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#E81902"/><path d="M14 9.5c-3.4 0-5.5 2.6-5.5 6 0 4 2 6 2.7 9.4.7 4 1.3 6.6 3.4 6.6 2.1 0 2.2-5.3 5.4-5.3s3.3 5.3 5.4 5.3c2.1 0 2.7-2.6 3.4-6.6.7-3.4 2.7-5.4 2.7-9.4 0-3.4-2.1-6-5.5-6-2.2 0-3.6 1.2-6 1.2s-3.8-1.2-6-1.2z" fill="#fff"/></svg><div><div class="w"><span>Top</span>Dent</div><small>стоматологічний центр</small></div></a>`;

const DOCTORS = [
  {id:'chernysh', n:'Черниш Андрій Володимирович', s:'Андрій Черниш', role:'Хірург-імплантолог, к.м.н.', exp:15, cert:'200+', sv:['implant','surgery','prosth','consult'], c:'#E81902'},
  {id:'holub', n:'Голуб Ліана Валеріївна', s:'Ліана Голуб', role:'Ортопед, ортодонт', exp:10, cert:'40+', sv:['ortho','prosth','veneers','consult'], c:'#424056'},
  {id:'plaksienko', n:'Плаксієнко Марина Георгіївна', s:'Марина Плаксієнко', role:'Дитячий стоматолог', exp:13, cert:'45+', sv:['kids','consult'], c:'#D9643A'},
  {id:'hnatovskyi', n:'Гнатовський Тарас Анатолійович', s:'Тарас Гнатовський', role:'Стоматолог-терапевт', exp:7, cert:'20+', sv:['therapy','endo','consult'], c:'#5B4E8C'},
  {id:'datsenko', n:'Даценко Ольга Олегівна', s:'Ольга Даценко', role:'Лікар-гігієніст', exp:6, cert:'15+', sv:['hygiene'], c:'#2E8C7A'},
  {id:'danylenko', n:'Даниленко Вадим Вікторович', s:'Вадим Даниленко', role:'Терапевт, ортопед', exp:8, cert:'20+', sv:['therapy','prosth','consult'], c:'#3A3650'},
  {id:'krasokha', n:'Красьоха Назарій Вікторович', s:'Назарій Красьоха', role:'Терапевт, пародонтолог', exp:6, cert:'15+', sv:['therapy','perio','consult'], c:'#B8402A'},
  {id:'skvortsova', n:'Скворцова Ганна Сергіївна', s:'Ганна Скворцова', role:'Терапевт, ендодонтія під мікроскопом', exp:5, cert:'25+', sv:['therapy','endo','consult'], c:'#7A5BA6'},
  {id:'bertsun', n:'Берцун Костянтин Тихонович', s:'Костянтин Берцун', role:'Анестезіолог, к.м.н.', exp:30, cert:'—', sv:['sleep'], c:'#2A2738'}
];
const SERVICES = [
  {id:'consult', t:'Консультація', d:'Огляд, діагностика, план лікування', from:700, ic:'file'},
  {id:'therapy', t:'Лікування зубів', d:'Карієс, пломби, естетична реставрація', from:1500, ic:'tooth'},
  {id:'endo', t:'Ендодонтія під мікроскопом', d:'Лікування каналів, пульпіт, періодонтит', from:2300, ic:'micro'},
  {id:'implant', t:'Імплантація MIS · Straumann', d:'Імпланти Ізраїль і Швейцарія, синус-ліфтинг', from:16900, ic:'implant', url:'service.html'},
  {id:'prosth', t:'Протезування і коронки', d:'Цирконій, кераміка, бюгельні протези', from:4600, ic:'crown'},
  {id:'veneers', t:'Вініри та відбілювання', d:'Керамічні та no-prep вініри, система Beyond', from:3600, ic:'sparkle'},
  {id:'ortho', t:'Ортодонтія', d:'Брекети, елайнери, пластинки для дітей', from:5000, ic:'braces'},
  {id:'hygiene', t:'Професійна гігієна', d:'AirFlow, протокол GBT, Prophylaxis', from:2000, ic:'clean'},
  {id:'surgery', t:'Хірургія', d:'Видалення, у т.ч. ретинованих зубів', from:1400, ic:'scalpel'},
  {id:'perio', t:'Пародонтологія', d:'Лікування ясен і кровоточивості', from:700, ic:'gum'},
  {id:'kids', t:'Дитяча стоматологія', d:'Адаптація, закис азоту, ігрова зона', from:700, ic:'child'},
  {id:'sleep', t:'Лікування уві сні', d:'Седація з анестезіологом, за 2 години', from:7000, ic:'moon'}
];
const svc = id => SERVICES.find(s=>s.id===id) || SERVICES[0];
const doc = id => DOCTORS.find(d=>d.id===id);
const initials = d => d.s.split(' ').map(w=>w[0]).join('');
const ava = (d, cls='') => `<span class="ava ${cls}" style="background:${d.c}">${initials(d)}</span>`;
const money = n => n.toLocaleString('uk-UA').replace(/ /g,' ') + ' грн';

/* dates and slots */
const DW = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
const DWL = ['неділя','понеділок','вівторок','середа','четвер','пʼятниця','субота'];
const MON = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
const today = () => { const t=new Date(); t.setHours(0,0,0,0); return t; };
const addDays = (d,n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtDate = d => `${d.getDate()} ${MON[d.getMonth()]}`;
const fmtDay = d => `${DWL[d.getDay()]}, ${fmtDate(d)}`;
function rnd(seed){ let s = seed % 2147483647; if (s<=0) s+=2147483646; return () => (s = s*16807 % 2147483647) / 2147483647; }
function slotsFor(docIdx, date){
  const wd = date.getDay(); if (wd===0) return [];
  const works = (docIdx + date.getDate()) % 5 !== 0; if (!works) return [];
  const end = wd===6 ? 17.5 : 20; const r = rnd(date.getFullYear()*1000 + date.getMonth()*50 + date.getDate()*7 + docIdx*131);
  const out=[]; const now=new Date(); const isToday = date.toDateString()===now.toDateString();
  for (let h=9; h<=end; h+=0.5){
    const t = `${String(Math.floor(h)).padStart(2,'0')}:${h%1?'30':'00'}`;
    if (isToday && h <= now.getHours()+now.getMinutes()/60+0.5) continue;
    out.push({t, free: r() > 0.62});
  }
  return out;
}
const nextFree = (docIdx) => { for (let i=0;i<14;i++){ const d=addDays(today(),i); const f=slotsFor(docIdx,d).find(s=>s.free); if (f) return {d, t:f.t}; } return null; };
const nextLabel = (docIdx) => { const n=nextFree(docIdx); if(!n) return 'Лист очікування'; const diff=Math.round((n.d-today())/864e5); return (diff===0?'сьогодні':diff===1?'завтра':fmtDate(n.d))+' о '+n.t; };

/* toast */
function toast(msg){ let t=document.querySelector('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t);} t.innerHTML=I('check')+'<span></span>'; t.querySelector('span').textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2800); }

/* i18n for public pages */
const DICT = {
  ru:{nav_services:'Услуги',nav_doctors:'Врачи',nav_prices:'Цены',nav_calc:'Калькулятор',nav_reviews:'Отзывы',nav_blog:'Блог',nav_contacts:'Контакты',cabinet:'Кабинет',book:'Записаться',
      h1:'Стоматология TopDent в Виннице',sub:'Имплантация, ортодонтия, эстетика и лечение во сне. Выберите врача и свободное время онлайн — администратор подтвердит запись в Viber или SMS.',
      ai_t:'AI-ассистент подберёт врача',ai_ph:'Опишите, что беспокоит…',board_t:'Свободное время',services_t:'Услуги и цены',doctors_t:'Наши врачи',calc_t:'Калькулятор стоимости',reviews_t:'Отзывы пациентов',prices_t:'Цены',blog_t:'Блог',contacts_t:'Контакты',journey_t:'Мы напомним о визите',video_t:'Клиника изнутри'},
  en:{nav_services:'Services',nav_doctors:'Doctors',nav_prices:'Prices',nav_calc:'Calculator',nav_reviews:'Reviews',nav_blog:'Blog',nav_contacts:'Contacts',cabinet:'My account',book:'Book a visit',
      h1:'TopDent dental clinic in Vinnytsia',sub:'Implants, orthodontics, aesthetics and treatment under sedation. Pick a doctor and a free slot online — our administrator will confirm by Viber or SMS.',
      ai_t:'AI assistant will match you with a doctor',ai_ph:'Describe what bothers you…',board_t:'Free time slots',services_t:'Services and prices',doctors_t:'Our doctors',calc_t:'Cost calculator',reviews_t:'Patient reviews',prices_t:'Prices',blog_t:'Blog',contacts_t:'Contacts',journey_t:'We’ll remind you about the visit',video_t:'Inside the clinic'}
};
function setLang(l){
  document.querySelectorAll('[data-t]').forEach(el=>{ if(!el.dataset.uk) el.dataset.uk = el.getAttribute('placeholder')!==null ? el.placeholder : el.textContent; const v = l==='uk' ? el.dataset.uk : (DICT[l]||{})[el.dataset.t]; if (v==null) return; if (el.getAttribute('placeholder')!==null) el.placeholder=v; else el.textContent=v; });
  document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on', b.dataset.l===l));
  document.documentElement.lang = l==='uk'?'uk':l;
  window.TD_LANG = l;
}

/* header / footer */
function renderChrome(){
  const h = document.getElementById('site-header');
  if (h) h.outerHTML = `
  <div class="topbar"><div class="wrap">
    <div class="it addr">${I('pin')}м. Вінниця, вул. С. Бандери, 9</div>
    <div class="sp"></div>
    <a class="it nowrap" href="tel:0674903856">${I('phone')}(067) 490-38-56</a>
    <div class="langs"><button data-l="uk" class="on">UA</button><button data-l="ru">RU</button><button data-l="en">EN</button></div>
  </div></div>
  <header class="header"><div class="wrap">
    ${LOGO}
    <nav class="nav">
      <a href="index.html#services" data-t="nav_services">Послуги</a><a href="index.html#doctors" data-t="nav_doctors">Лікарі</a><a href="index.html#prices" data-t="nav_prices">Ціни</a><a href="index.html#reviews" data-t="nav_reviews">Відгуки</a><a href="index.html#contacts" data-t="nav_contacts">Контакти</a>
    </nav>
    <div class="h-actions"><a class="btn btn-line btn-sm" href="cabinet.html">${I('user')}<span data-t="cabinet">Кабінет</span></a><button class="btn btn-red btn-sm" data-book><span data-t="book">Записатися</span></button></div>
  </div></header>`;
  const f = document.getElementById('site-footer');
  if (f) f.outerHTML = `
  <footer class="footer"><div class="wrap">
    <div class="f-grid">
      <div>${LOGO}<p style="margin-top:16px;max-width:36ch">«TopDent» — для людей та про людей. Стоматологічний центр у Вінниці.</p>
</div>
      <div><h4>Пацієнтам</h4><ul><li><a href="index.html#services">Послуги</a></li><li><a href="index.html#prices">Ціни</a></li><li><a href="index.html#calc">Калькулятор і розстрочка</a></li><li><a href="cabinet.html">Особистий кабінет</a></li><li><a href="cabinet.html#anketa">Анкета перед візитом</a></li></ul></div>
      <div><h4>Клініка</h4><ul><li><a href="index.html#doctors">Лікарі</a></li><li><a href="index.html#video">Відео</a></li><li><a href="index.html#reviews">Відгуки</a></li><li><a href="index.html#blog">Блог</a></li><li><a href="#">Політика конфіденційності</a></li></ul></div>
      <div><h4>Контакти</h4><ul><li>вул. С. Бандери, 9, Вінниця</li><li><a href="tel:0674903856">(067) 490-38-56</a></li><li><a href="tel:0631537279">(063) 153-72-79</a></li><li>Пн–Пт 9:00–20:30<br>Сб 9:00–18:00, Нд вихідний</li></ul></div>
    </div>
    <div class="f-bot"><span>© 2026 TopDent. Всі права захищені</span><span>Оплата: LiqPay · WayForPay · monobank</span></div>
  </div></footer>`;
  document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
}

/* booking modal */
const B = {step:0, svc:null, doc:null, date:null, time:null, remind:'Viber', prepay:false, pay:'monobank'};
function bookingShell(){
  if (document.getElementById('bk')) return;
  document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="bk" role="dialog" aria-modal="true" aria-labelledby="bk-t"><div class="dialog">
    <div class="dlg-h"><div><h3 id="bk-t">Онлайн-запис</h3><p class="muted small" style="margin-top:4px">Реальний розклад клініки · запис підтверджує адміністратор</p></div><button class="x" aria-label="Закрити" data-close>${I('x')}</button></div>
    <div class="prog"><i></i><i></i><i></i><i></i></div>
    <div class="prog-l"><span>Послуга</span><span>Лікар</span><span>Дата і час</span><span>Контакти</span></div>
    <div class="dlg-b"></div>
    <div class="dlg-f"><div class="sum"></div><div style="display:flex;gap:8px"><button class="btn btn-line btn-sm" data-back>Назад</button><button class="btn btn-red btn-sm" data-next>Далі</button></div></div>
  </div></div>`);
  const m = document.getElementById('bk');
  m.addEventListener('click', e=>{
    if (e.target===m || e.target.closest('[data-close]')) return closeBooking();
    const o = e.target.closest('[data-v]');
    if (o){ const k=o.dataset.k, v=o.dataset.v; B[k]= k==='date'? new Date(+v) : v; if(k==='date') B.time=null; if(k==='svc') B.doc=null; if(k==='prepay') B.prepay = v==='1'; drawBooking(); return; }
    if (e.target.closest('[data-next]')) return nextStep();
    if (e.target.closest('[data-back]')) { B.step=Math.max(0,B.step-1); drawBooking(); return; }
    if (e.target.closest('[data-wait]')) { toast('Додано в лист очікування — напишемо у Viber, щойно звільниться час'); closeBooking(); }
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeBooking(); });
}
function openBooking(pre={}){
  bookingShell();
  ['bk-name','bk-phone','bk-note'].forEach(id => { const e=document.getElementById(id); if (e) e.remove(); });
  Object.assign(B,{step:0,svc:null,doc:null,date:null,time:null,prepay:false,'bk-note':''}, pre);
  if (B.svc && B.step===0) B.step = 1;
  if (B.doc && B.step<2) { B.step=2; if(!B.svc) B.svc = doc(B.doc).sv[0]; }
  if (B.date && B.time) B.step = 3;
  drawBooking();
  document.getElementById('bk').classList.add('open');
}
function closeBooking(){ const m=document.getElementById('bk'); if(m) m.classList.remove('open'); }
function nextStep(){
  const need = [B.svc, B.doc, B.date && B.time, true][B.step];
  if (!need) return toast(['Оберіть послугу','Оберіть лікаря','Оберіть дату і час'][B.step]);
  if (B.step===3){
    const nm=document.getElementById('bk-name'), ph=document.getElementById('bk-phone'), ag=document.getElementById('bk-agree');
    if (!nm.value.trim() || ph.value.replace(/\D/g,'').length<10) return toast('Вкажіть імʼя та телефон');
    if (!ag.checked) return toast('Потрібна згода на обробку персональних даних');
    B.name = nm.value.trim();
    try { localStorage.setItem('td_booking', JSON.stringify({svc:B.svc,doc:B.doc,date:+B.date,time:B.time,name:B.name,remind:B.remind,status:'pending'})); } catch(_){}
  }
  B.step++; drawBooking();
}
function drawBooking(){
  const m=document.getElementById('bk'), b=m.querySelector('.dlg-b');
  const keep = id => { const e=document.getElementById(id); return e ? e.value : null; };
  ['bk-name','bk-phone','bk-note'].forEach(id => { const v=keep(id); if (v!==null) B[id]=v; });
  const ea = s => String(s||'').replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  m.querySelectorAll('.prog i').forEach((x,i)=>x.classList.toggle('on', i<=B.step));
  m.querySelector('.prog').style.display = m.querySelector('.prog-l').style.display = B.step>3?'none':'';
  m.querySelector('.dlg-f').style.display = B.step>3?'none':'';
  m.querySelector('[data-back]').style.visibility = B.step?'visible':'hidden';
  m.querySelector('[data-next]').textContent = B.step===3 ? 'Надіслати заявку' : 'Далі';
  const d = B.doc && B.doc!=='any' ? doc(B.doc) : null;
  m.querySelector('.sum').innerHTML = [B.svc&&`<b>${svc(B.svc).t}</b>`, d&&d.s, B.doc==='any'&&'будь-який лікар', B.date&&fmtDate(B.date), B.time].filter(Boolean).join(' · ') || 'Крок 1 з 4';
  if (B.step===0){
    b.innerHTML = `<div class="pick">${SERVICES.map(s=>`<button class="opt ${B.svc===s.id?'on':''}" data-k="svc" data-v="${s.id}"><span class="ava" style="background:var(--red-t);color:var(--red)">${I(s.ic)}</span><span><b>${s.t}</b><span>від ${money(s.from)}</span></span></button>`).join('')}</div>`;
  } else if (B.step===1){
    const list = DOCTORS.filter(x=>x.sv.includes(B.svc));
    b.innerHTML = `<div class="pick">${list.map(x=>`<button class="opt ${B.doc===x.id?'on':''}" data-k="doc" data-v="${x.id}">${ava(x)}<span><b>${x.s}</b><span>${x.role}</span><span style="display:block;color:var(--green);font-weight:600">Найближче: ${nextLabel(DOCTORS.indexOf(x))}</span></span></button>`).join('')}
      <button class="opt ${B.doc==='any'?'on':''}" data-k="doc" data-v="any"><span class="ava" style="background:var(--soft);color:var(--ink)">${I('users')}</span><span><b>Будь-який лікар</b><span>Найближчий вільний час</span></span></button></div>`;
  } else if (B.step===2){
    const di = B.doc==='any' ? -1 : DOCTORS.findIndex(x=>x.id===B.doc);
    const sl = dt => di<0 ? mergeSlots(dt) : slotsFor(di, dt);
    const t0=today(); const start=addDays(t0, -((t0.getDay()+6)%7));
    let cells = ['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(x=>`<div class="dw">${x}</div>`).join('');
    for(let i=0;i<21;i++){ const dt=addDays(start,i); const past=dt<t0; const free=!past && sl(dt).some(s=>s.free); cells += `<button ${past||!free?'disabled':''} class="${B.date&&dt.getTime()===B.date.getTime()?'on':''}" data-k="date" data-v="${dt.getTime()}">${dt.getDate()}${free?'<i class="dt"></i>':''}</button>`; }
    const slots = B.date ? sl(B.date) : [];
    b.innerHTML = `<div class="cal">${cells}</div>
      ${B.date ? `<h4 style="margin-top:22px;font-size:17px">${fmtDay(B.date)}</h4><div class="slot-grid">${slots.map(s=>`<button class="slot ${s.free?'':'taken'} ${B.time===s.t?'on':''}" data-k="time" data-v="${s.t}">${s.t}</button>`).join('')}</div>` : '<p class="muted" style="margin-top:18px">Оберіть день — зелена крапка означає, що є вільний час.</p>'}
      <p class="small" style="margin-top:18px">Немає зручного часу? <button data-wait style="color:var(--red);font-weight:600">Станьте в лист очікування</button> — запропонуємо, щойно хтось перенесе візит.</p>`;
  } else if (B.step===3){
    b.innerHTML = `<div class="form">
      <label class="inp">Імʼя та прізвище<input id="bk-name" autocomplete="name" placeholder="Олена Коваленко" value="${ea(B['bk-name'])}"></label>
      <label class="inp">Телефон<input id="bk-phone" type="tel" autocomplete="tel" placeholder="+380 67 000 00 00" value="${ea(B['bk-phone'])}"></label>
      <label class="inp full">Коментар для лікаря<textarea id="bk-note" rows="2" placeholder="Напр.: болить нижній зуб зліва, реагує на холодне">${ea(B['bk-note'])}</textarea></label>
      <div class="inp full">Куди надіслати підтвердження і нагадування<div class="seg">${['Viber','SMS','Telegram'].map(x=>`<button class="chip ${B.remind===x?'on':''}" data-k="remind" data-v="${x}">${x}</button>`).join('')}</div></div>
      <div class="inp full">Оплата візиту<div class="seg"><button class="chip ${!B.prepay?'on':''}" data-k="prepay" data-v="0">Оплачу в клініці</button><button class="chip ${B.prepay?'on':''}" data-k="prepay" data-v="1">Передоплата 300 грн після підтвердження</button></div>
        ${B.prepay?`<p class="small muted" style="margin-top:8px">Посилання на оплату (monobank, LiqPay, WayForPay) прийде разом із підтвердженням запису.</p>`:''}</div>
      <label class="ck full" style="font-weight:400;font-size:14px"><input type="checkbox" id="bk-agree" checked> Погоджуюсь на обробку персональних даних відповідно до Політики конфіденційності</label>
    </div>`;
  } else {
    const dn = d ? d.s : 'Будь-який вільний лікар';
    b.innerHTML = `<div class="ok-screen"><div class="ok-ic" style="background:var(--amber-t);color:var(--amber)">${I('clock')}</div><h3 style="font-size:26px">Заявку прийнято</h3>
      <p class="muted" style="max-width:48ch">Цей час закріплено за вами на 30 хвилин. Адміністратор підтвердить запис протягом 15 хвилин у робочий час — повідомлення прийде у ${B.remind}${B.prepay?' разом із посиланням на передоплату':''}.</p>
      <div class="ok-card"><div><span>Послуга</span><br><b>${svc(B.svc).t}</b></div><div><span>Лікар</span><br><b>${dn}</b></div><div><span>Дата</span><br><b>${fmtDay(B.date)}</b></div><div><span>Час</span><br><b>${B.time}</b></div></div>
      <p class="small muted" style="max-width:48ch">Заявки, надіслані ввечері чи в неділю, підтверджуємо на початку наступного робочого дня (Пн–Пт з 9:00, Сб з 9:00).</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn btn-red" href="cabinet.html">${I('user')}Перейти в кабінет</a><button class="btn btn-line" data-close>Закрити</button></div></div>`;
  }
}
function mergeSlots(dt){ const all={}; DOCTORS.forEach((_,i)=>slotsFor(i,dt).forEach(s=>{ all[s.t] = all[s.t] || s.free; })); return Object.keys(all).sort().map(t=>({t,free:all[t]})); }

/* AI chat */
const KB = [
  {re:/набряк|набрякл|опух|отек|отёк|флюс|температур|кров не зупин|кровь не останав|травм|вибив|выбил|сильний біль|сильная боль|нестерпн|swelling|swollen|fever|bleeding|severe pain/i, urgent:true,
   uk:'Набряк, температура, сильний біль чи кровотеча можуть потребувати невідкладної допомоги. Будь ласка, не чекайте онлайн-запису — зателефонуйте нам зараз, адміністратор знайде найближчий час. Якщо клініка зачинена і стан погіршується — телефонуйте 103.',
   ru:'Отёк, температура, сильная боль или кровотечение могут требовать срочной помощи. Пожалуйста, не ждите онлайн-записи — позвоните нам сейчас, администратор найдёт ближайшее время. Если клиника закрыта и состояние ухудшается — звоните 103.',
   en:'Swelling, fever, severe pain or bleeding may need urgent care. Please don’t wait for an online booking — call us now and the administrator will find the earliest slot. If the clinic is closed and it gets worse, call 103.'},
  {re:/болить|біль|болит|боль|ниє|ноет|чутлив|пульпіт|пульпит|карієс|кариес|дірк|дырк|pain|hurt|ache/i, doc:'skvortsova', svc:'endo',
   uk:'Розумію, це неприємно. Я не ставлю діагнозів — причину визначить лікар після огляду і знімка. З такою скаргою зазвичай звертаються до стоматолога-терапевта, тож раджу не відкладати. Консультація — 700 грн, вартість лікування лікар назве після огляду. Якщо є набряк, температура або біль дуже сильний — краще одразу зателефонуйте: (067) 490-38-56.',
   ru:'Понимаю, это неприятно. Я не ставлю диагнозов — причину определит врач после осмотра и снимка. С такой жалобой обычно обращаются к стоматологу-терапевту, поэтому лучше не откладывать. Консультация — 700 грн, стоимость лечения врач назовёт после осмотра. Если есть отёк, температура или боль очень сильная — лучше сразу позвоните: (067) 490-38-56.',
   en:'Sorry to hear that. I can’t diagnose — the doctor will find the cause after an exam and an X-ray. People with this complaint usually see a general dentist, so it’s best not to wait. A consultation is 700 UAH; the doctor will quote treatment after the exam. If there is swelling, fever or very strong pain, please call right away: +380 67 490 38 56.'},
  {re:/імплант|имплант|implant|нема зуба|немає зуба|нет зуба|втрат|потер/i, doc:'chernysh', svc:'implant',
   uk:'Імплантацію в TopDent проводить хірург-імплантолог к.м.н. Андрій Черниш. Працюємо з імплантами MIS (Ізраїль) від 16 900 грн і Straumann (Швейцарія). Точну вартість з коронкою можна порахувати в калькуляторі — там же варіанти розстрочки.',
   ru:'Имплантацию в TopDent проводит хирург-имплантолог к.м.н. Андрей Черныш. Работаем с имплантами MIS (Израиль) от 16 900 грн и Straumann (Швейцария). Точную стоимость с коронкой можно посчитать в калькуляторе — там же варианты рассрочки.',
   en:'Implants at TopDent are placed by implant surgeon Dr. Andrii Chernysh, PhD. We use MIS (Israel) from 16,900 UAH and Straumann (Switzerland). Use the calculator for the full price with a crown and instalment options.', calc:true},
  {re:/брекет|брекеты|елайнер|элайнер|прикус|криві|кривые|ортодонт|braces|aligner/i, doc:'holub', svc:'ortho',
   uk:'Прикусом займається ортодонт Ліана Голуб. Орієнтовні ціни на одну щелепу: металеві брекети — 14 500 грн, керамічні — 18 000, сапфірові — 24 000; елайнери — від 30 000 грн. Перший крок — консультація з діагностикою.',
   ru:'Прикусом занимается ортодонт Лиана Голуб. Ориентировочные цены на одну челюсть: металлические брекеты — 14 500 грн, керамические — 18 000, сапфировые — 24 000; элайнеры — от 30 000 грн. Первый шаг — консультация с диагностикой.',
   en:'Orthodontist Dr. Liana Holub handles bite correction. Per jaw: metal braces 14,500 UAH, ceramic 18,000, sapphire 24,000; aligners from 30,000 UAH. Step one is a consultation with diagnostics.', calc:true},
  {re:/дит|дочк|син |сину|ребен|ребён|дочь|сын|child|kid/i, doc:'plaksienko', svc:'kids',
   uk:'Для дітей у нас працює Марина Плаксієнко — 13 років досвіду в дитячій стоматології. Перший візит проходить як знайомство, є ігрова зона, а для тривожних малюків — седація закисом азоту.'},
  {re:/чистк|гігієн|гигиен|наліт|налет|камін|камен|airflow|clean/i, doc:'datsenko', svc:'hygiene',
   uk:'Професійну гігієну проводить Ольга Даценко за швейцарським протоколом GBT. Комплексна гігієна — 2 500 грн, AirFlow — 2 000 грн. Рекомендуємо раз на 6 місяців — ми нагадаємо самі.'},
  {re:/відбіл|отбел|вінір|винир|білі|белые|естет|veneer|whiten/i, doc:'holub', svc:'veneers',
   uk:'Відбілювання системою Beyond — 4 600 грн, офісне хімічне — 3 600 грн. Керамічний вінір — 10 500 грн за зуб, є варіант no-prep без обточування. Порахувати комплект вінірів можна в калькуляторі.', calc:true},
  {re:/боюс|боюсь|страх|наркоз|уві сні|во сне|седац|afraid|sleep/i, doc:'bertsun', svc:'sleep',
   uk:'Якщо страшно — можна лікуватися уві сні. Седацію проводить анестезіолог к.м.н. Костянтин Берцун, понад 30 років досвіду. Вартість — від 7 000 грн за 2 години, за цей час встигаємо пролікувати кілька зубів.'},
  {re:/підготов|подготов|перед |їсти|есть|можна|можно|prepare/i,
   uk:'Перед візитом: поснідайте за 1–2 години, почистіть зуби, візьміть попередні знімки, якщо є. Перед імплантацією чи видаленням — не вживайте алкоголь добу і попередьте лікаря про ліки, що розріджують кров. Анкету здоровʼя можна заповнити вдома в особистому кабінеті.'},
  {re:/адрес|де ви|где вы|графік|график|працюєте|работаете|годин|часы|where|hours/i,
   uk:'Ми на вул. С. Бандери, 9, Вінниця. Працюємо Пн–Пт 9:00–20:30, Сб 9:00–18:00, неділя — вихідний. Телефон: (067) 490-38-56.',
   ru:'Мы на ул. С. Бандеры, 9, Винница. Работаем Пн–Пт 9:00–20:30, Сб 9:00–18:00, воскресенье — выходной. Телефон: (067) 490-38-56.',
   en:'We are at 9 S. Bandery St, Vinnytsia. Open Mon–Fri 9:00–20:30, Sat 9:00–18:00, closed Sunday. Phone: +380 67 490 38 56.'},
  {re:/ціна|ціни|скільки|вартість|прайс|сколько|цена|стоимость|price|cost/i,
   uk:'Основні ціни: консультація — 700 грн, лікування карієсу — від 1 500, пульпіту — від 2 300, коронка з цирконію — 8 400, імплантація — від 16 900, гігієна — 2 500 грн. Підкажіть, що саме цікавить — назву точніше і лікаря.',
   ru:'Основные цены: консультация — 700 грн, лечение кариеса — от 1 500, пульпита — от 2 300, коронка из циркония — 8 400, имплантация — от 16 900, гигиена — 2 500 грн. Подскажите, что именно интересует — назову точнее и подберу врача.',
   en:'Key prices: consultation 700 UAH, caries treatment from 1,500, pulpitis from 2,300, zirconia crown 8,400, implant from 16,900, hygiene 2,500 UAH. Tell me what you need and I’ll be more precise.'}
];
const FALLBACK = {uk:'Дякую! Щоб підказати точніше, опишіть, що турбує: біль, естетика, відсутній зуб, прикус чи профілактика? Або одразу запишіться на консультацію — 700 грн, лікар складе план лікування.',
  ru:'Спасибо! Чтобы подсказать точнее, опишите, что беспокоит: боль, эстетика, отсутствующий зуб, прикус или профилактика? Или сразу запишитесь на консультацию — 700 грн.',
  en:'Thanks! To help precisely, tell me what bothers you: pain, aesthetics, a missing tooth, bite or a check-up? Or book a consultation right away, 700 UAH.'};
const detect = t => {
  if (/[a-z]/i.test(t) && !/[а-яіїєґ]/i.test(t)) return 'en';
  if (/[іїєґʼ']/i.test(t)) return 'uk';
  return /[ыэъё]|(^|[^а-я])(что|болит|сколько|нужно|хочу|стоит|цена)([^а-я]|$)/i.test(t) ? 'ru' : 'uk';
};
const BOOK_L = {uk:'Записатися', ru:'Записаться', en:'Book'};

function chatShell(){
  document.body.insertAdjacentHTML('beforeend', `<button class="fab" data-chat aria-label="Питання? Напишіть нам">${I('chat')}<span class="fab-tip">Питання? Напишіть нам</span></button>
  <section class="chat" id="chat" aria-label="Чат з клінікою"><div class="chat-h"><span class="ai-dot">${I('chat')}</span><div><b>Чат TopDent</b><span>відповідаємо одразу</span></div><button class="x" aria-label="Закрити" data-chat-x>${I('x')}</button></div>
  <div class="chat-b"></div>
  <div class="chat-q">${['Болить зуб','Скільки коштує імплант?','Хочу брекети'].map(q=>`<button class="chip" data-q="${q}">${q}</button>`).join('')}</div>
  <form class="chat-f"><input aria-label="Повідомлення" placeholder="Напишіть повідомлення…" autocomplete="off"><button aria-label="Надіслати">${I('send')}</button></form></section>`);
  const c=document.getElementById('chat');
  addMsg('bot', 'Вітаю! Підкажу, до якого лікаря звернутися і скільки це коштує, або допоможу записатися. Діагнозів я не ставлю — це зробить лікар на огляді. Можна писати українською, російською чи англійською.');
  document.addEventListener('click', e=>{
    if (e.target.closest('[data-chat]')) openChat();
    if (e.target.closest('[data-chat-x]')) c.classList.remove('open');
    const q=e.target.closest('[data-q]'); if(q) ask(q.dataset.q);
    const bs=e.target.closest('[data-bslot]'); if(bs){ const [di,ts,t]=bs.dataset.bslot.split('|'); openBooking({doc:di, svc:bs.dataset.svc, date:new Date(+ts), time:t}); }
    const bd=e.target.closest('[data-book]'); if(bd){ openBooking({svc:bd.dataset.svc||null, doc:bd.dataset.doc||null}); }
    if (e.target.closest('[data-tocalc]')) { c.classList.remove('open'); const k=document.getElementById('calc'); if(k) k.scrollIntoView(); else location.href='index.html#calc'; }
  });
  c.querySelector('form').addEventListener('submit', e=>{ e.preventDefault(); const i=c.querySelector('input'); if(i.value.trim()) ask(i.value.trim()); i.value=''; });
}
function addMsg(who, html){ const b=document.querySelector('#chat .chat-b'); const m=document.createElement('div'); m.className='m '+who; if(who==='user') m.textContent=html; else m.innerHTML=html; b.appendChild(m); b.scrollTop=b.scrollHeight; return m; }
function openChat(text){ document.getElementById('chat').classList.add('open'); if (text) ask(text); }
function ask(text){
  addMsg('user', text);
  const b=document.querySelector('#chat .chat-b'); const ty=document.createElement('div'); ty.className='m bot typing'; ty.innerHTML='<i></i><i></i><i></i>'; b.appendChild(ty); b.scrollTop=b.scrollHeight;
  setTimeout(()=>{ ty.remove(); reply(text); }, 900);
}
function reply(text){
  const lang = detect(text); const k = KB.find(x=>x.re.test(text));
  const esc = s => s.replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let h = esc(k ? (k[lang]||k.uk) : FALLBACK[lang]);
  if (k && k.urgent){
    h += `<div class="acts"><button onclick="location.href='tel:0674903856'"><span>${{uk:'Подзвонити',ru:'Позвонить',en:'Call'}[lang]}: (067) 490-38-56</span>${I('phone')}</button></div>`;
  } else if (k && k.doc){
    const di=DOCTORS.findIndex(x=>x.id===k.doc), d=DOCTORS[di];
    h += `<div class="dc">${ava(d)}<div><b>${d.s}</b><span>${d.role} · ${d.exp} років досвіду</span></div></div>`;
    const acts=[]; for(let i=0;i<10 && acts.length<3;i++){ const dt=addDays(today(),i); slotsFor(di,dt).filter(s=>s.free).slice(0,3-acts.length).forEach(s=>acts.push({dt,t:s.t})); }
    h += `<div class="acts">${acts.map(a=>`<button data-bslot="${d.id}|${a.dt.getTime()}|${a.t}" data-svc="${k.svc}"><span>${BOOK_L[lang]}: ${fmtDate(a.dt)}, ${a.t}</span>${I('arrow')}</button>`).join('')}${k.calc?`<button data-tocalc><span>Порахувати в калькуляторі</span>${I('arrow')}</button>`:''}</div>`;
  } else if (!k){
    h += `<div class="acts"><button data-book data-svc="consult"><span>${BOOK_L[lang]} — консультація 700 грн</span>${I('arrow')}</button></div>`;
  }
  addMsg('bot', h);
}

window.TD = {I, hydrate, LOGO, DOCTORS, SERVICES, svc, doc, ava, money, today, addDays, fmtDate, fmtDay, DW, MON, slotsFor, nextLabel, openBooking, openChat, toast, setLang, rnd, initials};

document.addEventListener('DOMContentLoaded', ()=>{
  renderChrome();
  if (!document.body.dataset.nochat) chatShell(); else document.addEventListener('click', e=>{ const bd=e.target.closest('[data-book]'); if(bd) openBooking({svc:bd.dataset.svc||null}); });
  hydrate();
  document.dispatchEvent(new Event('td:ready'));
});
}
