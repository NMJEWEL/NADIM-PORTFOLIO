// Fill in your details; empty fields stay hidden.
const CONTACT={email:'',whatsapp:'',wechat:''};
const I18N={
 "en": {
  "mar": "Marine & boatbuilding",
  "ev": "EV & automotive",
  "home": "Home",
  "pdf": "Print / save PDF",
  "h_hub": "Engineering across water and road",
  "p_hub": "Marine technology and electric mobility, from workshop and dockyard to factory visits and international trade.",
  "h_mar": "Marine technology and aluminium boatbuilding",
  "p_mar": "Dockyard and sea experience, including MT Mercantile 14 (IMO 8669735) and fishing vessel work, with a focus on 5083/5086 marine aluminium. Backed by a Bangladesh Marine Technology diploma.",
  "p_ev": "Electric mobility work covering LFP micro-mobility, BOM and CAD, factory audits and B2B trade, with a B.Eng. from Liaoning Technical University.",
  "exp": "Experience",
  "cred": "Credentials",
  "gal": "Field work",
  "ref": "References",
  "con": "Contact",
  "k1": "Degrees",
  "k2": "Spoken languages",
  "k3": "Years active",
  "top": "Back to top"
 },
 "zh": {
  "mar": "船舶与造船",
  "ev": "电动车与汽车",
  "home": "首页",
  "pdf": "打印 / 保存 PDF",
  "h_hub": "跨越水上与陆路的工程实践",
  "p_hub": "涵盖船舶技术与电动出行：从车间、船坞到工厂考察与国际贸易。",
  "h_mar": "船舶技术与铝合金造船",
  "p_mar": "具备船坞与海上经验，包括 MT Mercantile 14（IMO 8669735）及渔船工作，专注 5083/5086 船用铝合金。持有孟加拉国船舶技术文凭。",
  "p_ev": "电动出行工作涵盖磷酸铁锂微出行、物料清单与 CAD、工厂审核及 B2B 贸易；持有辽宁工程技术大学工学学士学位。",
  "exp": "经历",
  "cred": "学历与证书",
  "gal": "实地工作",
  "ref": "推荐人",
  "con": "联系方式",
  "k1": "学历",
  "k2": "掌握语言",
  "k3": "活跃年份",
  "top": "返回顶部"
 },
 "es": {
  "mar": "Náutica y construcción naval",
  "ev": "Vehículos eléctricos y automoción",
  "home": "Inicio",
  "pdf": "Imprimir / guardar PDF",
  "h_hub": "Ingeniería en el agua y en la carretera",
  "p_hub": "Tecnología naval y movilidad eléctrica: del taller y el astillero a las fábricas y el comercio internacional.",
  "h_mar": "Tecnología naval y construcción en aluminio",
  "p_mar": "Experiencia en astillero y en el mar, incluido el MT Mercantile 14 (IMO 8669735) y buques pesqueros, con foco en aluminio naval 5083/5086. Diploma de Tecnología Marina de Bangladés.",
  "p_ev": "Trabajo en movilidad eléctrica: micromovilidad LFP, BOM y CAD, auditorías de fábrica y comercio B2B. Ingeniería (B.Eng.) por la Liaoning Technical University.",
  "exp": "Experiencia",
  "cred": "Credenciales",
  "gal": "Trabajo de campo",
  "ref": "Referencias",
  "con": "Contacto",
  "k1": "Títulos",
  "k2": "Idiomas",
  "k3": "Años de actividad",
  "top": "Volver arriba"
 },
 "de": {
  "mar": "Marine & Bootsbau",
  "ev": "E-Mobilität & Automobil",
  "home": "Start",
  "pdf": "Drucken / PDF speichern",
  "h_hub": "Ingenieurarbeit zu Wasser und auf der Straße",
  "p_hub": "Schiffstechnik und Elektromobilität: von Werkstatt und Werft bis Fabrikbesuch und internationalem Handel.",
  "h_mar": "Schiffstechnik und Aluminiumbootsbau",
  "p_mar": "Werft- und Seeerfahrung, darunter MT Mercantile 14 (IMO 8669735) und Fischereifahrzeuge, Schwerpunkt Marinealuminium 5083/5086. Diplom in Schiffstechnik aus Bangladesch.",
  "p_ev": "Elektromobilität: LFP-Kleinfahrzeuge, Stücklisten und CAD, Werksaudits und B2B-Handel. B.Eng. der Liaoning Technical University.",
  "exp": "Erfahrung",
  "cred": "Nachweise",
  "gal": "Praxiseinsätze",
  "ref": "Referenzen",
  "con": "Kontakt",
  "k1": "Abschlüsse",
  "k2": "Sprachen",
  "k3": "Aktive Jahre",
  "top": "Nach oben"
 },
 "it": {
  "mar": "Nautica e cantieristica",
  "ev": "Veicoli elettrici e automotive",
  "home": "Home",
  "pdf": "Stampa / salva PDF",
  "h_hub": "Ingegneria per acqua e strada",
  "p_hub": "Tecnologia navale e mobilità elettrica: da officina e cantiere alle fabbriche e al commercio internazionale.",
  "h_mar": "Tecnologia navale e barche in alluminio",
  "p_mar": "Esperienza in cantiere e in mare, tra cui MT Mercantile 14 (IMO 8669735) e pescherecci, con attenzione all’alluminio navale 5083/5086. Diploma in tecnologia marina del Bangladesh.",
  "p_ev": "Mobilità elettrica: micromobilità LFP, distinta base e CAD, audit di fabbrica e commercio B2B. B.Eng. della Liaoning Technical University.",
  "exp": "Esperienza",
  "cred": "Credenziali",
  "gal": "Attività sul campo",
  "ref": "Referenze",
  "con": "Contatti",
  "k1": "Titoli",
  "k2": "Lingue",
  "k3": "Anni di attività",
  "top": "Torna su"
 },
 "fr": {
  "mar": "Marine et construction navale",
  "ev": "Véhicules électriques et automobile",
  "home": "Accueil",
  "pdf": "Imprimer / PDF",
  "h_hub": "L’ingénierie sur l’eau et sur la route",
  "p_hub": "Technologie marine et mobilité électrique : de l’atelier et du chantier naval aux usines et au commerce international.",
  "h_mar": "Technologie marine et bateaux en aluminium",
  "p_mar": "Expérience en chantier naval et en mer, dont le MT Mercantile 14 (IMO 8669735) et des navires de pêche, axée sur l’aluminium marin 5083/5086. Diplôme de technologie marine du Bangladesh.",
  "p_ev": "Mobilité électrique : micromobilité LFP, nomenclatures et CAD, audits d’usine et commerce B2B. B.Eng. de la Liaoning Technical University.",
  "exp": "Expérience",
  "cred": "Diplômes",
  "gal": "Terrain",
  "ref": "Références",
  "con": "Contact",
  "k1": "Diplômes",
  "k2": "Langues",
  "k3": "Années d’activité",
  "top": "Haut de page"
 }
};
const $=s=>document.querySelector(s),sel=$('#langSelect');
function setLang(l){if(!I18N[l])l='en';document.documentElement.lang=l;sel.value=l;
document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=I18N[l][e.dataset.i18n]);
try{localStorage.setItem('lang',l)}catch(e){}}
sel.onchange=()=>setLang(sel.value);
let saved='en';try{saved=localStorage.getItem('lang')||'en'}catch(e){}setLang(saved);
const c=CONTACT,out=$('#contact');
[[c.email,'Email','mailto:'+c.email],[c.whatsapp,'WhatsApp','https://wa.me/'+c.whatsapp.replace(/\D/g,'')],[c.wechat,'WeChat']].forEach(([v,n,u])=>{if(!v)return;const a=document.createElement(u?'a':'span');if(u)a.href=u;a.textContent=n+': '+v;out.append(a,document.createElement('br'))});
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const box=$('#box');
document.querySelectorAll('figure img').forEach(i=>{i.tabIndex=0;i.onclick=()=>{box.firstChild.src=i.src;box.firstChild.alt=i.alt;box.hidden=false};i.onkeydown=e=>{if(e.key==='Enter')i.click()}});
box.onclick=()=>box.hidden=true;addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true});
const cv=$('#bg-canvas'),x=cv.getContext('2d');
function draw(){const w=cv.width=innerWidth,h=cv.height=innerHeight,p=Array.from({length:60},()=>[Math.random()*w,Math.random()*h]);x.strokeStyle=x.fillStyle='rgba(56,189,248,.18)';
p.forEach((a,i)=>{x.fillRect(a[0],a[1],2,2);p.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<140){x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}})})}
addEventListener('resize',draw);draw();
