// === UPDATE YOUR REAL CONTACT DETAILS ONCE HERE ===
const CONTACT_INFO = {
  email: "nadimmahmudnmj@outlook.com",
  phone: "+86 188 4180 0421",
  wechat: "nmjewel",
  linkedin: "https://www.linkedin.com/"
};

const TRANSLATIONS = {
  en: {
    nav_about: "About", nav_careers: "Resumes", nav_exp: "Experience",
    nav_creds: "Credentials", nav_gallery: "Gallery", nav_contact: "Contact",
    nav_home: "Home", nav_profile: "Profile", nav_edu: "Education", nav_skills: "Skills",
    print_full: "Print / Save Full Resume", print_section: "Print Section (HR)",
    back_home: "← Back to Main Portfolio",
    hero_eyebrow: "Marine & Mechanical Engineering | International Business",
    hero_sub: "Engineering Across Mobility, Marine & Manufacturing",
    hero_desc: "Dual-qualified Marine and Mechanical Engineering professional combining vessel operations, mechanical manufacturing, EV industry exposure, and international B2B trade.",
    btn_explore: "Explore My Resumes", btn_contact: "Contact Me",
    careers_title: "Two Specialized Professional Resumes",
    ev_btn: "View EV Resume →", marine_btn: "View Marine Resume →",
    creds_title: "Verified Degrees & Official Credentials",
    creds_desc: "Click any certificate to inspect full-size. Bangladeshi Marine Diploma includes Education Board, Foreign Ministry & Chinese Embassy attestation, plus certified Chinese translation.",
    gallery_title: "Professional Gallery"
  },
  zh: {
    nav_about: "关于我", nav_careers: "双行业简历", nav_exp: "工作经验",
    nav_creds: "学历与证书", nav_gallery: "图库", nav_contact: "联系方式",
    nav_home: "首页", nav_profile: "个人简介", nav_edu: "教育背景", nav_skills: "专业技能",
    print_full: "打印 / 保存完整简历", print_section: "打印此板块 (HR)",
    back_home: "← 返回主作品集",
    hero_eyebrow: "轮机与机械工程 | 国际贸易",
    hero_sub: "横跨新能源电动车、船舶制造与国际业务",
    hero_desc: "拥有轮机与机械工程双重背景，具备船舶运维、中国制造业协同、电动车研发对接与跨国B2B贸易经验。",
    btn_explore: "查看专业简历", btn_contact: "联系我",
    careers_title: "两份专项职业简历",
    ev_btn: "查看电动车简历 →", marine_btn: "查看船舶简历 →",
    creds_title: "认证学历与荣誉资质",
    creds_desc: "点击证书查看大图。孟加拉国轮机工程文凭已附教育委员会、外交部与中国大使馆认证及中文翻译件。",
    gallery_title: "职业图库"
  },
  fr: {
    nav_about: "À propos", nav_careers: "CV", nav_exp: "Expérience",
    nav_creds: "Diplômes", nav_gallery: "Galerie", nav_contact: "Contact",
    nav_home: "Accueil", nav_profile: "Profil", nav_edu: "Formation", nav_skills: "Compétences",
    print_full: "Imprimer / Enregistrer le CV", print_section: "Imprimer cette section (RH)",
    back_home: "← Retour au portfolio",
    hero_eyebrow: "Génie Maritime & Mécanique | Commerce International",
    hero_sub: "Ingénierie en Mobilité, Marine & Fabrication",
    hero_desc: "Ingénieur doublement qualifié (Marine & Mécanique) alliant opérations navales, fabrication industrielle, véhicules électriques et commerce B2B international.",
    btn_explore: "Voir mes CV", btn_contact: "Me contacter",
    careers_title: "Deux CV Professionnels Spécialisés",
    ev_btn: "Voir CV Auto / VE →", marine_btn: "Voir CV Marine →",
    creds_title: "Diplômes Vérifiés & Attestations",
    creds_desc: "Cliquez sur un certificat pour l'agrandir. Diplôme maritime attesté par l'Education Board, le Ministère des Affaires étrangères et l'Ambassade de Chine.",
    gallery_title: "Galerie Professionnelle"
  },
  it: {
    nav_about: "Chi sono", nav_careers: "CV", nav_exp: "Esperienza",
    nav_creds: "Certificati", nav_gallery: "Galleria", nav_contact: "Contatti",
    nav_home: "Home", nav_profile: "Profilo", nav_edu: "Istruzione", nav_skills: "Competenze",
    print_full: "Stampa / Salva CV Completo", print_section: "Stampa Sezione (HR)",
    back_home: "← Torna al Portfolio",
    hero_eyebrow: "Ingegneria Navale & Meccanica | Commercio Internazionale",
    hero_sub: "Ingegneria per Mobilità, Nautica e Produzione",
    hero_desc: "Ingegnere con doppia qualifica navale e meccanica, esperto in operazioni marittime, produzione industriale, veicoli elettrici e commercio B2B internazionale.",
    btn_explore: "Esplora i miei CV", btn_contact: "Contattami",
    careers_title: "Due CV Professionali Specializzati",
    ev_btn: "Vedi CV Auto / EV →", marine_btn: "Vedi CV Nautica →",
    creds_title: "Diplomi Verificati e Credenziali",
    creds_desc: "Clicca su qualsiasi certificato per ingrandirlo. Diploma nautico attestato dall'Education Board, dal Ministero degli Esteri e dall'Ambasciata Cinese.",
    gallery_title: "Galleria Professionale"
  },
  es: {
    nav_about: "Sobre mí", nav_careers: "CV", nav_exp: "Experiencia",
    nav_creds: "Credenciales", nav_gallery: "Galería", nav_contact: "Contacto",
    nav_home: "Inicio", nav_profile: "Perfil", nav_edu: "Educación", nav_skills: "Habilidades",
    print_full: "Imprimir / Guardar CV Completo", print_section: "Imprimir Sección (RRHH)",
    back_home: "← Volver al Portafolio",
    hero_eyebrow: "Ingeniería Naval y Mecánica | Comercio Internacional",
    hero_sub: "Ingeniería en Movilidad, Marina y Manufactura",
    hero_desc: "Profesional con doble titulación en Ingeniería Naval y Mecánica, combinando operaciones de buques, manufactura industrial, vehículos eléctricos y comercio B2B.",
    btn_explore: "Ver mis CV", btn_contact: "Contactar",
    careers_title: "Dos Currículums Especializados",
    ev_btn: "Ver CV Auto / EV →", marine_btn: "Ver CV Marina →",
    creds_title: "Títulos Verificados y Certificados",
    creds_desc: "Haz clic en cualquier certificado para verlo completo. Diploma marítimo con atestación de la Junta Educativa, Cancillería y la Embajada China.",
    gallery_title: "Galería Profesional"
  },
  de: {
    nav_about: "Über mich", nav_careers: "Lebensläufe", nav_exp: "Erfahrung",
    nav_creds: "Zeugnisse", nav_gallery: "Galerie", nav_contact: "Kontakt",
    nav_home: "Start", nav_profile: "Profil", nav_edu: "Ausbildung", nav_skills: "Fähigkeiten",
    print_full: "Vollständigen Lebenslauf drucken", print_section: "Abschnitt drucken (HR)",
    back_home: "← Zurück zum Portfolio",
    hero_eyebrow: "Schiffs- & Maschinenbau | Internationaler Handel",
    hero_sub: "Ingenieurwesen für Mobilität, Marine & Fertigung",
    hero_desc: "Doppelt qualifizierter Schiffs- und Maschinenbauingenieur mit Erfahrung in Schiffsbetrieb, industrieller Fertigung, E-Mobilität und internationalem B2B-Handel.",
    btn_explore: "Lebensläufe ansehen", btn_contact: "Kontakt",
    careers_title: "Zwei spezialisierte Lebensläufe",
    ev_btn: "EV-Lebenslauf →", marine_btn: "Marine-Lebenslauf →",
    creds_title: "Beglaubigte Abschlüsse & Zertifikate",
    creds_desc: "Klicken Sie auf ein Zertifikat für die Vollansicht. Marine-Diplom mit Bestätigung des Education Board, Außenministerium & chinesischer Botschaft.",
    gallery_title: "Professionelle Galerie"
  }
};

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

// Clean A4 Resume Print (replaces raw browser dark-mode print dump)
function printCleanResume() {
  const isMarine = window.location.pathname.toLowerCase().includes("/marine/");
  const photoSrc = isMarine ? "../Md_NADIM_MAHMUD.png" : "../Nadim_Mahmud.png";
  const roleLabel = isMarine
    ? "Marine & Mechanical Engineer | Boatbuilding | International Technical Sales"
    : "Mechanical Engineer | EV Manufacturing | International Technical Trade";
  const eyebrowLabel = isMarine
    ? "Professional Resume · Marine & Boatbuilding"
    : "Professional Resume · Automotive & Green Energy";

  const sections = Array.from(document.querySelectorAll("main .resume-section"))
    .map(sec => {
      const clone = sec.cloneNode(true);
      clone.querySelectorAll(".no-print, button").forEach(n => n.remove());
      return `<section class="doc-sec">${clone.innerHTML}</section>`;
    })
    .join("");

  const win = window.open("", "_blank", "width=920,height=820");
  if (!win) {
    window.print();
    return;
  }

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>MD Nadim Mahmud Jewel — Resume</title>
<style>
  @page { size: A4 portrait; margin: 11mm 12mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Segoe UI", Inter, Arial, sans-serif;
    color: #0f172a;
    background: #fff;
    font-size: 10pt;
    line-height: 1.45;
  }
  .doc-header {
    display: grid;
    grid-template-columns: 92px 1fr auto;
    gap: 16px;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 2px solid #0f172a;
    margin-bottom: 12px;
  }
  .doc-photo {
    width: 92px;
    height: 114px;
    object-fit: cover;
    object-position: 50% 15%;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
  }
  .doc-eyebrow {
    font-size: 8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #0369a1;
  }
  h1 { margin: 2px 0; font-size: 17pt; letter-spacing: 0.3px; }
  .doc-role { font-size: 9.8pt; font-weight: 600; color: #334155; }
  .doc-meta {
    text-align: right;
    font-size: 8.6pt;
    color: #334155;
    line-height: 1.5;
    white-space: nowrap;
  }
  .doc-sec {
    padding: 8px 0;
    border-bottom: 1px solid #e2e8f0;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .doc-sec:last-child { border-bottom: none; }
  .section-head { margin-bottom: 4px; }
  h2 {
    margin: 0 0 6px;
    font-size: 11.5pt;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: #0f172a;
    border-left: 3px solid #0284c7;
    padding-left: 8px;
  }
  h3 { margin: 7px 0 2px; font-size: 10.2pt; color: #0f172a; }
  .date { margin: 0 0 3px; font-size: 8.5pt; font-weight: 700; color: #047857; }
  p { margin: 0 0 5px; color: #1e293b; }
  ul { margin: 3px 0 6px; padding-left: 18px; }
  li { margin: 2.5px 0; color: #1e293b; }
  a { color: #0369a1; text-decoration: none; }
</style>
</head>
<body>
  <header class="doc-header">
    <img class="doc-photo" src="${photoSrc}" alt="MD Nadim Mahmud Jewel">
    <div>
      <div class="doc-eyebrow">${eyebrowLabel}</div>
      <h1>MD NADIM MAHMUD JEWEL</h1>
      <div class="doc-role">${roleLabel}</div>
    </div>
    <div class="doc-meta">
      <div><strong>Email:</strong> ${CONTACT_INFO.email}</div>
      <div><strong>Phone/WA:</strong> ${CONTACT_INFO.phone}</div>
      <div><strong>WeChat:</strong> ${CONTACT_INFO.wechat}</div>
      <div><strong>Portfolio:</strong> nmjewel.github.io/NADIM-PORTFOLIO</div>
    </div>
  </header>
  ${sections}
  <script>
    const img = document.querySelector(".doc-photo");
    const go = () => setTimeout(() => { window.print(); }, 200);
    if (img.complete) go(); else { img.onload = go; img.onerror = go; }
  <\/script>
</body>
</html>`);
  win.document.close();
}

document.addEventListener("DOMContentLoaded", () => {
  // Inject contact details
  document.querySelectorAll("[data-contact='email']").forEach(el => {
    el.textContent = CONTACT_INFO.email;
    if (el.tagName === "A") el.href = "mailto:" + CONTACT_INFO.email;
  });
  document.querySelectorAll("[data-contact='phone']").forEach(el => {
    el.textContent = CONTACT_INFO.phone;
  });
  document.querySelectorAll("[data-contact='wechat']").forEach(el => {
    el.textContent = CONTACT_INFO.wechat;
  });
  document.querySelectorAll("[data-contact='linkedin']").forEach(el => {
    if (el.tagName === "A") el.href = CONTACT_INFO.linkedin;
    else el.textContent = CONTACT_INFO.linkedin;
  });

  // Override Print / Save Full Resume button to use clean A4 sheet
  document.querySelectorAll("button[onclick*='window.print']").forEach(btn => {
    btn.removeAttribute("onclick");
    btn.addEventListener("click", e => {
      e.preventDefault();
      printCleanResume();
    });
  });

  // Language switcher init
  const savedLang = localStorage.getItem("portfolio_lang") || "en";
  const select = document.getElementById("langSelect");
  if (select) {
    select.value = savedLang;
    select.addEventListener("change", e => applyLanguage(e.target.value));
  }
  applyLanguage(savedLang);

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Lightbox for gallery & certificates (keeps rotation synced)
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  if (lb && lbImg) {
    document.querySelectorAll(".gallery figure").forEach(fig => {
      fig.addEventListener("click", () => {
        const img = fig.querySelector("img");
        const cap = fig.querySelector("figcaption");
        lbImg.src = img.src;
        lbImg.style.setProperty("--img-rot", img.style.getPropertyValue("--img-rot") || "0deg");
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", e => {
      if (e.target === lb || e.target.classList.contains("lightbox-close")) {
        lb.classList.remove("open");
      }
    });
  }
});
