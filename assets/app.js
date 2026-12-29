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
    creds_desc: "Click any certificate to inspect full-size. Bangladeshi Marine Diploma includes Education Board & Chinese Embassy attestation.",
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
    creds_desc: "点击证书查看大图。孟加拉国轮机工程文凭已附教育委员会与中国大使馆双认证。",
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
    creds_desc: "Cliquez sur un certificat pour l'agrandir. Diplôme maritime attesté par l'Education Board et l'Ambassade de Chine.",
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
    creds_desc: "Clicca su qualsiasi certificato per ingrandirlo. Diploma nautico attestato dall'Education Board e dall'Ambasciata Cinese.",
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
    creds_desc: "Haz clic en cualquier certificado para verlo completo. Diploma marítimo con atestación de la Junta Educativa y la Embajada China.",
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
    creds_desc: "Klicken Sie auf ein Zertifikat für die Vollansicht. Marine-Diplom mit Bestätigung des Education Board & der chinesischen Botschaft.",
    gallery_title: "Professionelle Galerie"
  }
};

// Smart HR Executive Summary (Key Points Only — No Story Paragraphs)
const HR_SUMMARIES = {
  about: {
    title: "Executive Profile & Core Value",
    bullets: [
      "Dual-qualified: Diploma in Marine Engineering (Bangladesh) + B.Eng. Mechanical Design, Manufacturing & Automation (China)",
      "Experience across marine vessel operations (60+ fleet), commercial vehicle diagnostics, Chinese manufacturing & B2B trade",
      "Languages: English, Chinese, Bangla, Hindi, Urdu (cross-border factory & client coordination)",
      "Available immediately for full-time roles in China or international markets"
    ]
  },
  experience: {
    title: "Key Experience Highlights",
    bullets: [
      "MT Mercantile 14 (Meghna Group, IMO 8669735): Trainee Engineer, 2,116 DWT / 842 GT oil tanker (~4 months)",
      "Fishing Vessel: Junior Marine Engineer, onboard operations (~4 months)",
      "Dockyard Operations: Junior Marine Engineer supporting 60+ vessels incl. 2,500T tankers/carriers & 3,500T new builds (~1.2 yrs)",
      "Akij Motors (Bangladesh): Executive Service Engineer / CNG Service Manager — diagnostics & spare parts",
      "Chinese Manufacturing & Trade: Foreign Trade Manager — BOM/CAD alignment, factory audits, QC & overseas B2B sales"
    ]
  },
  credentials: {
    title: "Verified Degrees & Official Attestations",
    bullets: [
      "B.Eng. Mechanical Design, Manufacturing & Automation — Liaoning Technical University, China (Government-verified)",
      "Diploma in Engineering (Marine Technology) — Bangladesh, 4-year program (Education Board & Chinese Embassy attested)",
      "Additional technical, welding, safety & honorary credentials available upon request"
    ]
  },
  summary: {
    title: "Marine & Boatbuilding — Executive Summary",
    bullets: [
      "Dual-qualified Marine & Mechanical Engineer targeting aluminum boats, commercial workboats & yacht manufacturing",
      "Focus areas: 5083/5086 marine-grade aluminum vessels, technical sales, production coordination, QC & after-sales",
      "Hands-on vessel exposure: oil products tanker (MT Mercantile 14), fishing vessel, 60+ vessel dockyard fleet",
      "Fluent across 5 languages incl. Chinese for seamless shipyard-to-client communication",
      "Career goal: 5–10-year commitment | Availability: Immediate (China & international)"
    ]
  },
  skills: {
    title: "Core Technical & Industry Competencies",
    bullets: [
      "Marine vessel operations, dockyard maintenance & propulsion fundamentals",
      "Mechanical design, welding exposure, BOM/CAD alignment & technical documentation",
      "5083/5086 aluminum boatbuilding application focus (transferable manufacturing skills)",
      "Quality inspection, factory audit support & regulatory compliance",
      "International B2B technical sales, overseas customer development & after-sales support"
    ]
  },
  education: {
    title: "Verified Education",
    bullets: [
      "B.Eng. Mechanical Design, Manufacturing & Automation — Liaoning Technical University, China (Attested)",
      "Diploma in Engineering (Marine Technology) — Bangladesh, 4 years (Education Board & Chinese Embassy attested)"
    ]
  },
  objective: {
    title: "Career Objective & Availability",
    bullets: [
      "Target: 5–10-year career with an established international boatbuilding or marine manufacturing company",
      "Roles: Overseas Technical Sales, Business Development, Production Coordination, QC, or After-Sales Support",
      "Availability: Immediately available for full-time opportunities in China or international markets"
    ]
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

function getHrSummaryForPage(sectionId) {
  const isEvPage = window.location.pathname.toUpperCase().includes("/EV/");
  if (isEvPage) {
    if (sectionId === "summary") {
      return {
        title: "Automotive & EV — Executive Summary",
        bullets: [
          "Mechanical Engineer (B.Eng., Liaoning Technical University) + Marine Engineering Diploma",
          "Experience in Chinese EV/manufacturing environments, BOM/CAD alignment, factory audits & B2B trade",
          "Commercial vehicle diagnostics & troubleshooting background (Akij Motors)",
          "5-language communication incl. Chinese for OEM, supplier & overseas client alignment"
        ]
      };
    }
    if (sectionId === "skills") {
      return {
        title: "EV & Manufacturing Competencies",
        bullets: [
          "EV & commercial vehicle engineering fundamentals, diagnostics & technical troubleshooting",
          "BOM/CAD coordination, production alignment, technical documentation & compliance",
          "Quality assurance, factory audit support & international B2B sales/market development"
        ]
      };
    }
  }
  return HR_SUMMARIES[sectionId] || null;
}

function printSection(sectionId, fallbackTitle) {
  const summary = getHrSummaryForPage(sectionId);
  const bullets = summary ? summary.bullets : [];
  const heading = summary ? summary.title : (fallbackTitle || "Executive Summary");

  const win = window.open("", "_blank", "width=900,height=750");
  if (!win) return;

  const contentHtml = summary
    ? `<ul class="hr-list">${bullets.map(b => `<li>${b}</li>`).join("")}</ul>`
    : (document.getElementById(sectionId)?.innerHTML || "");

  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>MD Nadim Mahmud Jewel — ${heading}</title>
      <style>
        @page { size: A4; margin: 14mm; }
        * { box-sizing: border-box; }
        body {
          font-family: "Segoe UI", Arial, sans-serif;
          color: #0f172a;
          margin: 0;
          padding: 0;
          line-height: 1.5;
          font-size: 12.5px;
        }
        .sheet { border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
        .top {
          background: #0f172a;
          color: #ffffff;
          padding: 20px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .top h1 { margin: 0; font-size: 20px; letter-spacing: 0.4px; }
        .top .sub { font-size: 12px; color: #38bdf8; margin-top: 4px; font-weight: 600; }
        .top .contact { text-align: right; font-size: 11px; color: #cbd5e1; line-height: 1.55; }
        .stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          text-align: center;
          padding: 10px 16px;
        }
        .stat b { display: block; font-size: 14px; color: #0284c7; }
        .stat span { font-size: 10px; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; }
        .body { padding: 20px 24px; }
        h2 {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #0f172a;
          border-left: 4px solid #0284c7;
          padding-left: 10px;
          margin: 0 0 12px;
        }
        .hr-list { margin: 0; padding-left: 18px; }
        .hr-list li { margin-bottom: 8px; color: #1e293b; }
        .foot {
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
          padding: 10px 24px;
          font-size: 10.5px;
          color: #64748b;
          display: flex;
          justify-content: space-between;
        }
        button, .no-print { display: none !important; }
      </style>
    </head>
    <body>
      <div class="sheet">
        <div class="top">
          <div>
            <h1>MD NADIM MAHMUD JEWEL</h1>
            <div class="sub">Marine &amp; Mechanical Engineer · Technical Trade &amp; Manufacturing</div>
          </div>
          <div class="contact">
            Email: ${CONTACT_INFO.email}<br>
            WhatsApp / Phone: ${CONTACT_INFO.phone}<br>
            WeChat: ${CONTACT_INFO.wechat}
          </div>
        </div>
        <div class="stats">
          <div class="stat"><b>2 Degrees</b><span>Marine + Mech. Eng.</span></div>
          <div class="stat"><b>4.26 / 4.5</b><span>Practice GPA (China)</span></div>
          <div class="stat"><b>5 Languages</b><span>EN · ZH · BN · HI · UR</span></div>
          <div class="stat"><b>10 Years</b><span>2016–2026 Verified</span></div>
        </div>
        <div class="body">
          <h2>${heading}</h2>
          ${contentHtml}
        </div>
        <div class="foot">
          <span>Full Portfolio: https://nmjewel.github.io/NADIM-PORTFOLIO/</span>
          <span>6 Degrees &amp; 6 Employer Letters Available for Verification</span>
        </div>
      </div>
    </body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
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

  // Lightbox for gallery & certificates
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  if (lb && lbImg) {
    document.querySelectorAll(".gallery figure").forEach(fig => {
      fig.addEventListener("click", () => {
        const img = fig.querySelector("img");
        const cap = fig.querySelector("figcaption");
        lbImg.src = img.src;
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
