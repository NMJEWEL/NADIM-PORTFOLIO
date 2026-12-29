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
    nav_refs: "References", print_full: "Print / Save Full Resume",
    back_home: "← Back to Main Portfolio",
    creds_title: "Verified Degrees & Official Credentials",
    gallery_title: "Professional Gallery"
  },
  zh: {
    nav_about: "关于我", nav_careers: "双行业简历", nav_exp: "工作经验",
    nav_creds: "学历与证书", nav_gallery: "图库", nav_contact: "联系方式",
    nav_home: "首页", nav_profile: "个人简介", nav_edu: "教育背景", nav_skills: "专业技能",
    nav_refs: "推荐人", print_full: "打印 / 保存完整简历",
    back_home: "← 返回主作品集",
    creds_title: "认证学历与荣誉资质",
    gallery_title: "职业图库"
  },
  fr: {
    nav_about: "À propos", nav_careers: "CV", nav_exp: "Expérience",
    nav_creds: "Diplômes", nav_gallery: "Galerie", nav_contact: "Contact",
    nav_home: "Accueil", nav_profile: "Profil", nav_edu: "Formation", nav_skills: "Compétences",
    nav_refs: "Références", print_full: "Imprimer / Enregistrer le CV",
    back_home: "← Retour au portfolio",
    creds_title: "Diplômes Vérifiés & Attestations",
    gallery_title: "Galerie Professionnelle"
  },
  it: {
    nav_about: "Chi sono", nav_careers: "CV", nav_exp: "Esperienza",
    nav_creds: "Certificati", nav_gallery: "Galleria", nav_contact: "Contatti",
    nav_home: "Home", nav_profile: "Profilo", nav_edu: "Istruzione", nav_skills: "Competenze",
    nav_refs: "Referenze", print_full: "Stampa / Salva CV Completo",
    back_home: "← Torna al Portfolio",
    creds_title: "Diplomi Verificati e Credenziali",
    gallery_title: "Galleria Professionale"
  },
  es: {
    nav_about: "Sobre mí", nav_careers: "CV", nav_exp: "Experiencia",
    nav_creds: "Credenciales", nav_gallery: "Galería", nav_contact: "Contacto",
    nav_home: "Inicio", nav_profile: "Perfil", nav_edu: "Educación", nav_skills: "Habilidades",
    nav_refs: "Referencias", print_full: "Imprimir / Guardar CV Completo",
    back_home: "← Volver al Portafolio",
    creds_title: "Títulos Verificados y Certificados",
    gallery_title: "Galería Profesional"
  },
  de: {
    nav_about: "Über mich", nav_careers: "Lebensläufe", nav_exp: "Erfahrung",
    nav_creds: "Zeugnisse", nav_gallery: "Galerie", nav_contact: "Kontakt",
    nav_home: "Start", nav_profile: "Profil", nav_edu: "Ausbildung", nav_skills: "Fähigkeiten",
    nav_refs: "Referenzen", print_full: "Vollständigen Lebenslauf drucken",
    back_home: "← Zurück zum Portfolio",
    creds_title: "Beglaubigte Abschlüsse & Zertifikate",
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

// Inject interactive particle background on every page automatically
function initParticleBackground() {
  if (document.getElementById("bg-canvas")) return;
  const canvas = document.createElement("canvas");
  canvas.id = "bg-canvas";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let w, h;
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resize);
  resize();

  const count = Math.min(80, Math.floor((w * h) / 14500));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 1.6 + 1
  }));

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.18 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

// Clean A4 Resume Print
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
    .filter(sec => !sec.classList.contains("no-print"))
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
    font-size: 9.8pt;
    line-height: 1.45;
  }
  .doc-header {
    display: grid;
    grid-template-columns: 88px 1fr auto;
    gap: 14px;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 2px solid #0f172a;
    margin-bottom: 10px;
  }
  .doc-photo {
    width: 88px;
    height: 110px;
    object-fit: cover;
    object-position: 50% 15%;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
  }
  .doc-eyebrow { font-size: 7.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #0369a1; }
  h1 { margin: 2px 0; font-size: 16.5pt; }
  .doc-role { font-size: 9.5pt; font-weight: 600; color: #334155; }
  .doc-meta { text-align: right; font-size: 8.4pt; color: #334155; line-height: 1.48; white-space: nowrap; }
  .doc-sec { padding: 7px 0; border-bottom: 1px solid #e2e8f0; break-inside: avoid; page-break-inside: avoid; }
  .doc-sec:last-child { border-bottom: none; }
  h2 { margin: 0 0 5px; font-size: 11pt; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; border-left: 3px solid #0284c7; padding-left: 8px; }
  h3 { margin: 6px 0 2px; font-size: 10pt; color: #0f172a; }
  .date { margin: 0 0 3px; font-size: 8.4pt; font-weight: 700; color: #047857; }
  p { margin: 0 0 4px; color: #1e293b; }
  ul { margin: 3px 0 5px; padding-left: 18px; }
  li { margin: 2px 0; color: #1e293b; }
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
  initParticleBackground();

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

  // Override Print button to use clean A4 sheet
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
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Auto-ensure Lightbox exists and bind to gallery figures
  let lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lightbox-close" aria-label="Close">&times;</button><img id="lightboxImg" src="" alt=""><div class="lightbox-caption" id="lightboxCap"></div>`;
    document.body.appendChild(lb);
  }
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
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
});
