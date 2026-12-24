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
    videoText: "Quelques images prises au téléphone deviennent une vidéo courte, sous-titrée, faite pour être regardée jusqu’au bout.",
    demoSponsored: "Sponsorisé",
    demoWrite: "Écrire",
    offerTitle: "Votre activité, trois services.",
    offerText: "Voici ce que verraient vos clients.",
    socialText: "Votre publicité apparaît chez les personnes qui peuvent devenir vos clients. Un bouton leur permet de vous écrire.",
    webText: "Tout ce que vos clients cherchent au même endroit, avec un bouton pour commander, réserver ou vous écrire.",
    examples: "Choisissez un exemple",
    restaurant: "Restaurant",
    shop: "Boutique",
    estate: "Immobilier",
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
    videoText: "لقطات مصوّرة بالهاتف تصبح فيديو قصيرًا مع نص مكتوب، يُشاهَد حتى النهاية.",
    demoSponsored: "إعلان مموّل",
    demoWrite: "راسلنا",
    offerTitle: "نشاطك، ثلاث خدمات.",
    offerText: "هذا ما سيراه زبائنك.",
    socialText: "يظهر إعلانك لمن يمكن أن يصبحوا زبائنك، مع زر لمراسلتك.",
    webText: "كل ما يبحث عنه زبائنك في مكان واحد، مع زر للطلب أو الحجز أو مراسلتك.",
    examples: "اختر مثالًا",
    restaurant: "مطعم",
    shop: "متجر",
    estate: "عقارات",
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
    videoText: "A few phone clips become a short video with subtitles, made to be watched to the end.",
    demoSponsored: "Sponsored",
    demoWrite: "Message",
    offerTitle: "Your business, three services.",
    offerText: "Here’s what your customers would see.",
    socialText: "Your ad appears for the people who could become your customers. One button lets them write to you.",
    webText: "Everything your customers look for in one place, with a button to order, book or write to you.",
    examples: "Choose an example",
    restaurant: "Restaurant",
    shop: "Shop",
    estate: "Real estate",
  },
};

// The example businesses shown on the phone in the services section
const EXAMPLES = {
  restaurant: {
    fr: { name: "Votre restaurant", ad: "Ce soir, la pizza sort du four.", offer: "Réservez une table", subtitle: "Cuite au feu de bois.", title: "La pizza du quartier.", text: "Sur place ou à emporter, tous les soirs.", order: "Commander", fact1: "Menu", fact2: "Horaires", fact3: "Adresse" },
    ar: { name: "مطعمك", ad: "الليلة، البيتزا ساخنة من الفرن.", offer: "احجز طاولتك", subtitle: "مخبوزة على الحطب.", title: "بيتزا الحي.", text: "في المكان أو للأخذ معك، كل مساء.", order: "اطلب الآن", fact1: "القائمة", fact2: "المواعيد", fact3: "العنوان" },
    en: { name: "Your restaurant", ad: "Tonight, pizza fresh from the oven.", offer: "Book a table", subtitle: "Baked in a wood oven.", title: "Your local pizza place.", text: "Eat in or take away, every evening.", order: "Order", fact1: "Menu", fact2: "Hours", fact3: "Address" },
  },
  shop: {
    fr: { name: "Votre boutique", ad: "La nouvelle collection est arrivée.", offer: "Découvrez les sacs", subtitle: "Le sac de la saison.", title: "Des sacs faits pour durer.", text: "Livraison à domicile.", order: "Acheter", fact1: "Collection", fact2: "Livraison", fact3: "Contact" },
    ar: { name: "متجرك", ad: "وصلت المجموعة الجديدة.", offer: "اكتشف الحقائب", subtitle: "حقيبة الموسم.", title: "حقائب صُنعت لتدوم.", text: "توصيل إلى المنزل.", order: "اشترِ الآن", fact1: "المجموعة", fact2: "التوصيل", fact3: "اتصل بنا" },
    en: { name: "Your shop", ad: "The new collection is here.", offer: "Discover the bags", subtitle: "The bag of the season.", title: "Bags made to last.", text: "Home delivery.", order: "Buy", fact1: "Collection", fact2: "Delivery", fact3: "Contact" },
  },
  estate: {
    fr: { name: "Votre agence", ad: "Un appartement lumineux, au cœur de la ville.", offer: "Planifiez une visite", subtitle: "La visite commence ici.", title: "Trouvez votre prochain logement.", text: "Appartements à vendre et à louer.", order: "Réserver une visite", fact1: "À vendre", fact2: "À louer", fact3: "Contact" },
    ar: { name: "وكالتك", ad: "شقة مضيئة في قلب المدينة.", offer: "حدّد موعد زيارة", subtitle: "الزيارة تبدأ من هنا.", title: "ابحث عن بيتك القادم.", text: "شقق للبيع والإيجار.", order: "احجز زيارة", fact1: "للبيع", fact2: "للإيجار", fact3: "اتصل بنا" },
    en: { name: "Your agency", ad: "A bright apartment in the heart of the city.", offer: "Schedule a visit", subtitle: "The tour starts here.", title: "Find your next home.", text: "Apartments for sale and to rent.", order: "Book a visit", fact1: "For sale", fact2: "To rent", fact3: "Contact" },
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
  fillExample();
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

// Services: visitors choose a service and an example business; the phone shows both
const phone = document.querySelector(".phone");
const picks = [...document.querySelectorAll(".pick")];
const examples = [...document.querySelectorAll(".example")];
let demo = 0;

function showService(i) {
  phone.dataset.screen = i;
  picks.forEach((pick, k) => pick.setAttribute("aria-pressed", i === k));
}
function fillExample() {
  const text = EXAMPLES[phone.dataset.business][document.documentElement.lang];
  for (const el of phone.querySelectorAll("[data-demo]")) el.textContent = text[el.dataset.demo];
}
function showExample(name) {
  phone.dataset.business = name;
  for (const use of phone.querySelectorAll(".ava-use")) use.setAttribute("href", "#" + name);
  for (const b of examples) b.setAttribute("aria-pressed", b.dataset.example === name);
  fillExample();
}
function stopDemo() { clearInterval(demo); demo = -1; }
picks.forEach((pick, i) => pick.addEventListener("click", () => { stopDemo(); showService(i); }));
for (const b of examples) b.addEventListener("click", () => { stopDemo(); showExample(b.dataset.example); });

// Shows the three services once, moves to the next business, then waits for the visitor
new IntersectionObserver(([entry], watcher) => {
  if (!entry.isIntersecting || matchMedia("(prefers-reduced-motion: reduce)").matches || demo) return;
  watcher.disconnect();
  let step = 0;
  demo = setInterval(() => {
    step++;
    if (step === 3) { stopDemo(); showExample("shop"); }
    showService(step % 3);
  }, 3800);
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
