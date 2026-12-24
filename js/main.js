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
    offerTitle: "Trois services qui travaillent ensemble.",
    offerText: "La publicité vous fait découvrir, la vidéo retient l’attention, et le site permet d’acheter ou de vous contacter. Prenez un seul service, ou les trois.",
    socialText: "Vos publicités sur Facebook et Instagram, montrées aux personnes qui peuvent devenir vos clients.",
    social1: "Création des visuels et des textes",
    social2: "Ciblage par ville, âge et centres d’intérêt",
    social3: "Suivi des résultats et ajustements",
    videoText: "Vous filmez, même au téléphone. Nous en faisons des vidéos claires, qui donnent envie de regarder.",
    video1: "Reels, stories et vidéos publicitaires",
    video2: "Sous-titres, musique et rythme",
    video3: "Un format adapté à chaque réseau",
    webText: "Un site simple et rapide, qui présente votre activité et donne envie de vous contacter.",
    web1: "Sites vitrines, boutiques et pages de vente",
    web2: "Pensé d’abord pour le téléphone",
    web3: "Contact par appel, WhatsApp ou formulaire",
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
    offerTitle: "ثلاث خدمات تعمل معًا.",
    offerText: "الإعلان يعرّف الناس بك، والفيديو يشدّ انتباههم، والموقع يتيح لهم الشراء أو التواصل معك. اختر خدمة واحدة أو الخدمات الثلاث.",
    socialText: "إعلاناتك على فيسبوك وإنستغرام، تظهر للأشخاص الذين يمكن أن يصبحوا زبائنك.",
    social1: "تصميم الصور وكتابة النصوص",
    social2: "استهداف حسب المدينة والعمر والاهتمامات",
    social3: "متابعة النتائج وتحسين الإعلانات",
    videoText: "أنت تصوّر، ولو بهاتفك، ونحن نحوّل لقطاتك إلى فيديوهات واضحة تشدّ المشاهد.",
    video1: "ريلز وستوري وفيديوهات إعلانية",
    video2: "ترجمة مكتوبة وموسيقى وإيقاع مناسب",
    video3: "مقاس مناسب لكل منصة",
    webText: "موقع بسيط وسريع يعرّف بنشاطك ويشجّع الزوار على التواصل معك.",
    web1: "مواقع تعريفية ومتاجر وصفحات بيع",
    web2: "مصمّم للهاتف أولًا",
    web3: "تواصل عبر الاتصال أو واتساب أو استمارة",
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
    offerTitle: "Three services that work together.",
    offerText: "Ads get you discovered, video holds attention, and your website lets people buy or contact you. Take one service, or all three.",
    socialText: "Your ads on Facebook and Instagram, shown to the people who could become your customers.",
    social1: "Images and text created for you",
    social2: "Targeting by city, age and interests",
    social3: "Results tracked and ads adjusted",
    videoText: "You film, even on your phone. We turn it into clear videos people want to watch.",
    video1: "Reels, stories and video ads",
    video2: "Subtitles, music and pacing",
    video3: "The right format for each network",
    webText: "A simple, fast website that presents your business and makes people want to contact you.",
    web1: "Business sites, shops and sales pages",
    web2: "Designed for phones first",
    web3: "Contact by call, WhatsApp or form",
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

// Services: scrolling turns the orbit and brings each planet to the top in turn.
// Each service gets --d, its distance from the top (0 = in front, 1 = next, -1 = previous).
const flight = document.querySelector(".flight");
const stage = document.querySelector(".stage");
const services = [...document.querySelectorAll(".service")];
const roomy = matchMedia("(min-height: 520px)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const flightLength = () => flight.offsetHeight - stage.offsetHeight;

function turnOrbit() {
  if (!roomy.matches) return;
  const last = services.length - 1;
  const scrolled = Math.min(1, Math.max(0, -flight.getBoundingClientRect().top / flightLength())) * last;
  // Each planet rests in front for a while, then the orbit eases to the next one
  const step = Math.min(last - 1, Math.floor(scrolled));
  const t = Math.min(1, Math.max(0, (scrolled - step - 0.25) / 0.5));
  const position = step + (calm.matches ? Math.round(t) : t * t * (3 - 2 * t));
  services.forEach((service, i) => {
    const count = services.length;
    const d = ((i - position + count * 1.5) % count) - count / 2;
    service.style.setProperty("--d", d.toFixed(4));
    service.style.setProperty("--n", Math.abs(d).toFixed(4));
    service.classList.toggle("front", Math.abs(d) < 0.5);
  });
}
function setUpOrbit() {
  flight.classList.toggle("live", roomy.matches);
  for (const service of services) service.querySelector(".globe").disabled = !roomy.matches;
  turnOrbit();
}
services.forEach((service, i) => service.querySelector(".globe").addEventListener("click", () => {
  const top = flight.getBoundingClientRect().top + scrollY;
  scrollTo({ top: top + flightLength() * i / (services.length - 1) });
}));
addEventListener("scroll", turnOrbit, { passive: true });
addEventListener("resize", turnOrbit);
roomy.addEventListener("change", setUpOrbit);
setUpOrbit();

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
