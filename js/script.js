"use strict";
/* Al-Cham — EN (default) / DE / AR switcher for main UI text.
   Long German body copy remains the DE source text. */
const I18N = {
  en: { navAbout:"About us", navServices:"Services", navContact:"Contact us",
    heroText:"Translation office in Bremen. Al-Cham offers reliable, qualified interpreting and translation services for Arabic and German. Our work stands for quality, punctuality and speed, and personal data is always treated confidentially. We offer 24-hour service, including weekends, for private and business clients. We look forward to earning your trust.",
    contactBtn:"Contact us", moreInfo:"More info ↓", service24:"We offer 24-hour service, including weekends.",
    li1:"We work throughout Germany", li3:"Consecutive interpreting", li4:"Simultaneous interpreting",
    sub:"Core services", howH:"We provide these services professionally, with many years of experience.",
    s1h:"TRANSLATION", s2h:"INTERPRETING", s3h:"SERVICES", s4h:"FREE QUOTE",
    welcome:"Welcome!", ctaSub:"Translation office in Bremen", nameLabel:"Name", namePh:"Your name",
    emailLabel:"Email address", hearLabel:"Where did you hear about us?", choose:"Please choose one option:", send:"Send",
    contactUs:"Contact us", aboutAl:"About Al-Cham",
    formOk:"Thank you! This is a demo form — nothing was sent or stored. Please contact us by phone or email.",
    formErr:"Please enter your name, a valid email address and choose an option.",
    title:"Al-Cham Translation Office — Bremen" },
  de: { navAbout:"Über uns", navServices:"Dienstleistungen", navContact:"Jetzt Kontakt",
    heroText:"Übersetzungsbüro in Bremen. Das Al-Cham bietet Ihnen einen zuverlässigen und qualifizierten Dolmetscher- und Übersetzungsservice für Arabisch und Deutsch an. Unsere Arbeitsweise zeichnet sich durch Qualität, Pünktlichkeit und Schnelligkeit aus. Personenbezogene Daten behandeln wir selbstverständlich vertraulich. Wir bieten 24-Stunden-Service, auch an Wochenenden, für Privatkunden und Firmenkunden. Wir freuen uns, wenn Sie uns Ihr Vertrauen schenken.",
    contactBtn:"Kontaktieren", moreInfo:"Mehr Infos ↓", service24:"Wir bieten 24-Stunden-Service, auch an Wochenenden.",
    li1:"Wir sind in ganz Deutschland tätig", li3:"Konsekutivdolmetschen", li4:"Simultandolmetschen",
    sub:"Grundlegende Dienstleistungen", howH:"Wir erbringen diese Dienstleistungen professionell und mit jahrelanger Erfahrung.",
    s1h:"ÜBERSETZEN", s2h:"DOLMETSCHEN", s3h:"DIENSTLEISTUNGEN", s4h:"KOSTENVORANSCHLAG",
    welcome:"Herzlich willkommen!", ctaSub:"Übersetzungsbüro in Bremen", nameLabel:"Name", namePh:"Ihr Name",
    emailLabel:"E-Mail-Adresse", hearLabel:"Woher kennen Sie uns?", choose:"Bitte wählen Sie eine Option:", send:"Senden",
    contactUs:"Kontakt", aboutAl:"Über Al-Cham",
    formOk:"Vielen Dank! Dies ist ein Demo-Formular — es wurde nichts gesendet oder gespeichert. Bitte kontaktieren Sie uns telefonisch oder per E-Mail.",
    formErr:"Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse ein und wählen Sie eine Option.",
    title:"Al-Cham-Übersetzungsbüro — Bremen" },
  ar: { navAbout:"من نحن", navServices:"الخدمات", navContact:"تواصل معنا",
    heroText:"مكتب ترجمة في بريمن. يقدّم مكتب الشام خدمات ترجمة تحريرية وفورية موثوقة ومؤهلة بين العربية والألمانية. يتميّز عملنا بالجودة والدقة والسرعة، ونعامل البيانات الشخصية بسرية تامة. نقدّم خدمة على مدار 24 ساعة، بما في ذلك عطلات نهاية الأسبوع، للأفراد والشركات. يسعدنا أن نكسب ثقتكم.",
    contactBtn:"تواصل معنا", moreInfo:"مزيد من المعلومات ↓", service24:"نقدّم خدمة على مدار 24 ساعة، بما في ذلك عطلات نهاية الأسبوع.",
    li1:"نعمل في جميع أنحاء ألمانيا", li3:"الترجمة التتبعية", li4:"الترجمة الفورية",
    sub:"الخدمات الأساسية", howH:"نقدّم هذه الخدمات باحترافية وخبرة سنوات طويلة.",
    s1h:"الترجمة التحريرية", s2h:"الترجمة الفورية", s3h:"الخدمات", s4h:"عرض سعر مجاني",
    welcome:"أهلاً وسهلاً بكم!", ctaSub:"مكتب ترجمة في بريمن", nameLabel:"الاسم", namePh:"اسمك",
    emailLabel:"البريد الإلكتروني", hearLabel:"كيف عرفت عنا؟", choose:"يرجى اختيار خيار واحد:", send:"إرسال",
    contactUs:"تواصل معنا", aboutAl:"عن مكتب الشام",
    formOk:"شكراً لك! هذا نموذج تجريبي — لم يُرسل أو يُحفظ أي شيء. يرجى التواصل معنا هاتفياً أو بالبريد الإلكتروني.",
    formErr:"يرجى إدخال الاسم وبريد إلكتروني صحيح واختيار خيار واحد.",
    title:"مكتب الشام للترجمة — بريمن" },
};
let currentLang = "en";
function setLang(lang) {
  if (!I18N[lang]) lang = "en";
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (dict[k]) el.placeholder = dict[k];
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const on = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on);
  });
  try { localStorage.setItem("alcham-lang", lang); } catch (e) {}
}
document.querySelectorAll("[data-lang]").forEach((btn) =>
  btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang"))));
const urlLang = new URLSearchParams(location.search).get("lang");
let savedLang = null;
try { savedLang = localStorage.getItem("alcham-lang"); } catch (e) {}
setLang(urlLang || savedLang || "en");

const yearEl = document.querySelector(".year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");
if (btnNavEl && headerEl) {
  btnNavEl.setAttribute("aria-label", "Menu");
  btnNavEl.addEventListener("click", () => headerEl.classList.toggle("nav-open"));
}
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href === "#") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else {
      const t = document.querySelector(href);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
    }
    if (link.classList.contains("main-nav-link") && headerEl) headerEl.classList.remove("nav-open");
  });
});
const heroEl = document.querySelector(".section-hero");
if (heroEl && "IntersectionObserver" in window) {
  new IntersectionObserver(
    (en) => document.body.classList.toggle("sticky", !en[0].isIntersecting),
    { root: null, threshold: 0, rootMargin: "-80px" }
  ).observe(heroEl);
}
/* Contact form: demo only, no backend — validate and say so honestly. */
const form = document.querySelector(".cta-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = form.querySelector(".form-status");
    const name = form.querySelector("#full-name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const source = form.querySelector("#select-where").value;
    const dict = I18N[currentLang];
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !source) {
      status.textContent = dict.formErr;
      status.classList.add("error");
      return;
    }
    status.textContent = dict.formOk;
    status.classList.remove("error");
    form.reset();
  });
}
