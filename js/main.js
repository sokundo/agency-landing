// Where the contact buttons lead: a WhatsApp, Instagram, Facebook or form link.
// Example: "https://wa.me/213XXXXXXXXX"
const CONTACT_URL = "";

const TEXT = {
  fr: {
    title: "takeoff | Agence de marketing digital",
    navServices: "Services",
    navMethod: "Méthode",
    navContact: "Contact",
    menu: "Menu",
    contact: "Nous contacter",
    video: "Montage vidéo",
    social: "Social Media Ads",
    web: "Sites web",
    headline: "Mettez votre entreprise en\u00a0orbite.",
    description: "Publicité sur les réseaux sociaux, montage\u00a0vidéo et création de sites\u00a0web.",
    langs: "Langue",
    offerTitle: "Un café, trois services.",
    offerText: "Voici ce que verraient ses clients.",
    socialText: "Une publicité apparaît chez les gens du quartier qui aiment le café. Un bouton leur permet de vous écrire.",
    videoText: "Quelques images prises au téléphone deviennent une vidéo courte, sous-titrée, faite pour être regardée jusqu’au bout.",
    webText: "Le menu, les horaires et l’adresse au même endroit. Commander prend quelques secondes.",
    demoName: "Votre café",
    demoSponsored: "Sponsorisé",
    demoAd: "Votre pause café, à deux pas de chez vous.",
    demoOffer: "Réservez une table",
    demoWrite: "Écrire",
    demoSubtitle: "Moulu ce matin.",
    demoTitle: "Le café du quartier.",
    demoText: "Sur place ou à emporter, tous les jours.",
    demoOrder: "Commander",
    demoMenu: "Menu",
    demoHours: "Horaires",
    demoAddress: "Adresse",
  },
  ar: {
    title: "takeoff | وكالة تسويق رقمي",
    navServices: "خدماتنا",
    navMethod: "طريقة عملنا",
    navContact: "تواصل معنا",
    menu: "القائمة",
    contact: "اتصل بنا",
    video: "مونتاج الفيديو",
    social: "إعلانات السوشيال ميديا",
    web: "مواقع الويب",
    headline: "انطلق بمشروعك إلى المدار.",
    description: "إعلانات على شبكات التواصل الاجتماعي، مونتاج الفيديو وإنشاء مواقع الويب.",
    langs: "اللغة",
    offerTitle: "مقهى واحد، ثلاث خدمات.",
    offerText: "هذا ما سيراه زبائنه.",
    socialText: "إعلان يظهر لسكان الحي الذين يحبون القهوة، مع زر لمراسلتك.",
    videoText: "لقطات مصوّرة بالهاتف تصبح فيديو قصيرًا مع نص مكتوب، يُشاهَد حتى النهاية.",
    webText: "القائمة والمواعيد والعنوان في مكان واحد. والطلب في ثوانٍ.",
    demoName: "مقهاك",
    demoSponsored: "إعلان مموّل",
    demoAd: "استراحة قهوتك، على بُعد خطوتين منك.",
    demoOffer: "احجز طاولتك",
    demoWrite: "راسلنا",
    demoSubtitle: "طُحن هذا الصباح.",
    demoTitle: "مقهى الحي.",
    demoText: "في المكان أو للأخذ معك، كل يوم.",
    demoOrder: "اطلب الآن",
    demoMenu: "القائمة",
    demoHours: "المواعيد",
    demoAddress: "العنوان",
  },
  en: {
    title: "takeoff | Digital marketing agency",
    navServices: "Services",
    navMethod: "Method",
    navContact: "Contact",
    menu: "Menu",
    contact: "Contact us",
    video: "Video editing",
    social: "Social Media Ads",
    web: "Websites",
    headline: "Put your business in\u00a0orbit.",
    description: "Social media ads, video\u00a0editing and website\u00a0creation.",
    langs: "Language",
    offerTitle: "One café, three services.",
    offerText: "Here’s what its customers would see.",
    socialText: "An ad appears for people nearby who like coffee. One button lets them write to you.",
    videoText: "A few phone clips become a short video with subtitles, made to be watched to the end.",
    webText: "The menu, hours and address in one place. Ordering takes a few seconds.",
    demoName: "Your café",
    demoSponsored: "Sponsored",
    demoAd: "Your coffee break, just around the corner.",
    demoOffer: "Book a table",
    demoWrite: "Message",
    demoSubtitle: "Ground this morning.",
    demoTitle: "Your local café.",
    demoText: "Eat in or take away, every day.",
    demoOrder: "Order",
    demoMenu: "Menu",
    demoHours: "Hours",
    demoAddress: "Address",
  },
};

// Storage can be blocked by the browser; the page must still work without it.
const saved = {
  get() { try { return localStorage.getItem("lang"); } catch { return null; } },
  set(value) { try { localStorage.setItem("lang", value); } catch {} },
};

function setLanguage(lang) {
  const text = TEXT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = text.title;
  document.querySelector(".langs").setAttribute("aria-label", text.langs);
  for (const el of document.querySelectorAll(".links, .menu")) el.setAttribute("aria-label", text.menu);
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = text[el.dataset.i18n];
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
}

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    saved.set(button.dataset.lang);
  });
}

// Phone menu
const links = document.querySelector(".links");
const menu = document.querySelector(".menu");
function openMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  document.querySelector("main").inert = open;
  document.documentElement.style.overflow = open ? "hidden" : "";
}
menu.addEventListener("click", () => openMenu(!links.classList.contains("open")));
links.addEventListener("click", (event) => { if (event.target.closest("a")) openMenu(false); });
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) { openMenu(false); menu.focus(); }
});
// The window became wide enough for the normal links
matchMedia("(max-aspect-ratio: 4/5), (max-width: 760px)").addEventListener("change", () => openMenu(false));

// Services: choosing a service changes the screen of the phone
const phone = document.querySelector(".phone");
const picks = [...document.querySelectorAll(".pick")];
let demo = 0;
function show(i) {
  phone.dataset.screen = i;
  picks.forEach((p, j) => p.setAttribute("aria-pressed", i === j));
}
function stopDemo() { clearInterval(demo); demo = -1; }
picks.forEach((p, i) => p.addEventListener("click", () => { stopDemo(); show(i); }));
// Shows the three screens once, then waits for the visitor
new IntersectionObserver(([e], watcher) => {
  if (!e.isIntersecting || matchMedia("(prefers-reduced-motion: reduce)").matches || demo) return;
  watcher.disconnect();
  let step = 0;
  demo = setInterval(() => { show(++step % 3); if (step === 3) stopDemo(); }, 3800);
}, { threshold: 0.6 }).observe(phone);

const params = new URLSearchParams(location.search);
const firstLanguage = [params.get("lang"), saved.get()].find((l) => l && Object.hasOwn(TEXT, l));
setLanguage(firstLanguage || "fr");

for (const link of document.querySelectorAll("[data-contact]")) {
  if (CONTACT_URL) link.href = CONTACT_URL;
  else link.addEventListener("click", (event) => event.preventDefault());
}

if (params.has("tune")) addTuningPanel();

function addTuningPanel() {
  const root = document.documentElement.style;
  const controls = [
    { name: "Orbit brightness", min: 0, max: 1, step: 0.05, value: 0.55, apply: (v) => root.setProperty("--orbit-light", v) },
    { name: "Orbit thickness", min: 0.5, max: 2.5, step: 0.25, value: 1, apply: (v) => root.setProperty("--orbit-width", v + "px") },
    { name: "Logo glow", min: 0, max: 3, step: 0.1, value: 0.6, apply: (v) => root.setProperty("--glow", v) },
    { name: "Edge light", min: 0, max: 2, step: 0.1, value: 0.7, apply: (v) => root.setProperty("--edge", v) },
    { name: "Planet shading", min: 0, max: 1.6, step: 0.05, value: 0.65, apply: (v) => root.setProperty("--shade", v) },
    { name: "Speed", min: 0, max: 4, step: 0.1, value: 1, apply: setSpeed },
  ];

  const panel = document.createElement("div");
  panel.className = "tune";
  for (const c of controls) {
    const label = document.createElement("label");
    const output = document.createElement("output");
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min: c.min, max: c.max, step: c.step, value: c.value });
    output.textContent = c.value;
    input.addEventListener("input", () => {
      output.textContent = input.value;
      c.apply(Number(input.value));
    });
    label.append(c.name, output, input);
    panel.append(label);
  }

  const replay = document.createElement("button");
  replay.type = "button";
  replay.textContent = "Replay opening";
  replay.addEventListener("click", () => {
    for (const a of document.getAnimations()) {
      if (!/^turn/.test(a.animationName)) { a.cancel(); a.play(); }
    }
  });
  panel.append(replay);
  document.body.append(panel);
}

function setSpeed(rate) {
  for (const a of document.getAnimations()) {
    if (/^turn/.test(a.animationName)) a.playbackRate = rate;
  }
}
