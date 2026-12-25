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
    demoName: "Votre boutique",
    demoAd: "La nouvelle collection est arrivée.",
    demoOffer: "Découvrez les sacs",
    demoSubtitle: "Le sac de la saison.",
    demoTitle: "Des sacs faits pour durer.",
    demoText: "Livraison à domicile.",
    demoOrder: "Acheter",
    demoFact1: "Collection",
    demoFact2: "Livraison",
    demoFact3: "Contact",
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
    demoName: "متجرك",
    demoAd: "وصلت المجموعة الجديدة.",
    demoOffer: "اكتشف الحقائب",
    demoSubtitle: "حقيبة الموسم.",
    demoTitle: "حقائب صُنعت لتدوم.",
    demoText: "توصيل إلى المنزل.",
    demoOrder: "اشترِ الآن",
    demoFact1: "المجموعة",
    demoFact2: "التوصيل",
    demoFact3: "اتصل بنا",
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
    demoName: "Your shop",
    demoAd: "The new collection is here.",
    demoOffer: "Discover the bags",
    demoSubtitle: "The bag of the season.",
    demoTitle: "Bags made to last.",
    demoText: "Home delivery.",
    demoOrder: "Buy",
    demoFact1: "Collection",
    demoFact2: "Delivery",
    demoFact3: "Contact",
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

// Services: scrolling moves the phone from one service to the next
const offer = document.querySelector(".offer");
const steps = document.querySelector(".steps");
const stage = document.querySelector(".stage");
const phone = document.querySelector(".phone");
const picks = [...document.querySelectorAll(".pick")];

// Touch screens have no scroll distance between the services: the phone stays in place and
// each swipe changes the service. Elsewhere, scrolling moves through them.
const touch = matchMedia("(hover: none) and (pointer: coarse)");

function showService(step, done) {
  offer.style.setProperty("--done", done.toFixed(3));
  if (phone.dataset.screen === String(step)) return;
  phone.dataset.screen = step;
  picks.forEach((pick, i) => (i === step ? pick.setAttribute("aria-current", "true") : pick.removeAttribute("aria-current")));
}

function followScroll() {
  const passed = -steps.getBoundingClientRect().top;
  if (touch.matches) {
    // Well above the phone, start again from the first service
    const away = passed < -innerHeight / 2;
    if (away) document.documentElement.classList.remove("leaving");
    const step = away ? 0 : Number(phone.dataset.screen);
    showService(step, (step + 1) / picks.length);
    return;
  }
  const position = Math.min(Math.max(passed / (steps.offsetHeight - stage.offsetHeight), 0), 1) * picks.length;
  const step = Math.min(Math.floor(position), picks.length - 1);
  showService(step, position - step);
}

// Makes the phone as large as the screen allows
function fitPhone() {
  const style = getComputedStyle(stage);
  const below = style.display === "flex" ? picks[0].parentElement.offsetHeight + parseFloat(style.rowGap) : 0;
  const room = stage.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - below;
  offer.style.setProperty("--size", Math.min(room / 690, 1.15).toFixed(3));
  followScroll();
  drawRoute();
}
// One swipe moves exactly one service, however short or strong it is. Before the first and
// after the last, the page scrolls as usual.
let swipe = null;
const toPhone = () => scrollTo({ top: scrollY + steps.getBoundingClientRect().top });

steps.addEventListener("touchstart", (event) => {
  const offset = Math.abs(steps.getBoundingClientRect().top);
  const inPlace = offset < 80;
  if (offset < 3) document.documentElement.classList.remove("leaving");
  const zoomed = window.visualViewport && visualViewport.scale > 1.01;
  const [finger] = event.touches;
  swipe = touch.matches && inPlace && !zoomed && event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY, state: "waiting" } : null;
}, { passive: true });

steps.addEventListener("touchmove", (event) => {
  if (!swipe || swipe.state === "page") return;
  const up = swipe.y - event.touches[0].clientY;
  const across = Math.abs(swipe.x - event.touches[0].clientX);
  if (swipe.state === "waiting") {
    if (!up && !across) return;
    const from = Number(phone.dataset.screen);
    if (event.touches.length > 1 || across > Math.abs(up) || !picks[from + Math.sign(up)] || !event.cancelable) {
      swipe.state = "page";
      // Leaving the phone upwards: let go of it, so that a short swipe is not pulled back
      if (up < 0 && !from) document.documentElement.classList.add("leaving");
      return;
    }
    swipe.state = "ours";
    swipe.way = Math.sign(up);
    swipe.next = from + swipe.way;
  }
  if (event.cancelable) event.preventDefault();
  if (swipe.state === "ours" && swipe.way * up > 20) {
    swipe.state = "done";
    showService(swipe.next, (swipe.next + 1) / picks.length);
    if (Math.abs(steps.getBoundingClientRect().top) > 2) toPhone();
  }
}, { passive: false });

// Clicking a service shows it
picks.forEach((pick, i) => pick.addEventListener("click", () => {
  if (touch.matches) {
    showService(i, (i + 1) / picks.length);
    toPhone();
    return;
  }
  const length = steps.offsetHeight - stage.offsetHeight;
  scrollTo({ top: scrollY + steps.getBoundingClientRect().top + ((i + 0.4) / picks.length) * length });
}));

// The rocket: it circles the logo while the page is at the top. Scrolling brings it down
// its route, tail first, until it stands on the phone. Scrolling up launches it again.
const main = document.querySelector("main");
const ship = document.querySelector(".ship");
const routeFrame = document.querySelector(".route");
const [routePath, tracePath] = routeFrame.querySelectorAll("path");
const trace = document.querySelector(".trace");
const smallOrbit = document.querySelector(".orbit-inner");
const stillScene = matchMedia("(prefers-reduced-motion: reduce)");
const EXIT = 270; // the route leaves the orbit at 9 o'clock, where the rocket points straight up
const TURN = 20000; // milliseconds for one turn around the logo
const ORBIT_PART = 0.14; // share of the way down spent returning to the exit
let route = null;
let angle = 165;
let lastFrame = 0; // 0 while the rocket is away from its orbit
let calm = 0;

// The space a text takes on the page, without the empty room beside it
function textBox(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  return element.matches(".button") ? element.getBoundingClientRect() : range.getBoundingClientRect();
}

// Points along a curve given by its two ends and two handles
function curve([a, b, c, d]) {
  return Array.from({ length: 81 }, (_, i) => {
    const t = i / 80, u = 1 - t;
    const at = (k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    return { x: at(0), y: at(1) };
  });
}

// From the orbit, down the left of the texts, to the middle of the phone
function drawRoute() {
  const page = main.getBoundingClientRect();
  const system = document.querySelector(".system").getBoundingClientRect();
  const deck = phone.getBoundingClientRect().top - stage.getBoundingClientRect().top;
  offer.style.setProperty("--deck", deck + "px");

  const landedSize = ship.clientWidth;
  const radius = smallOrbit.offsetWidth / 2;
  const orbitSize = radius * 0.42;
  const x = system.left - page.left;
  const y = system.top - page.top;
  const top = steps.getBoundingClientRect().top - page.top;
  const start = x - radius;

  // The texts to go around: the hero's, and on phones the title of the services
  const title = document.querySelector(".offer h2");
  const texts = [...document.querySelectorAll(".copy > *")].filter((el) => el.offsetHeight);
  if (getComputedStyle(title).position === "static") texts.push(title);
  const boxes = texts.map(textBox).map((b) => ({ left: b.left - page.left, top: b.top - page.top, bottom: b.bottom - page.top }));
  const from = Math.min(...boxes.map((b) => b.top));
  const to = Math.max(...boxes.map((b) => b.bottom));
  const free = Math.min(...boxes.map((b) => b.left));

  // The rocket is 3/4 as wide as it is tall. Beside the texts it is as large as the free space allows.
  const sideSize = Math.max(orbitSize, Math.min(landedSize * 0.7, (free - 24) / 0.75));
  const side = Math.max(free - sideSize * 1.5, sideSize * 0.375 + 3);

  // Every bend starts and ends upright, so the parts join smoothly
  const bend = (from - y) * 0.55;
  const bend2 = (top - to) * 0.55;
  const upper = [[start, y], [start, y + bend], [side, from - bend], [side, from]];
  const lower = [[side, to], [side, to + bend2], [x, top - bend2], [x, top]];
  const points = [...curve(upper), ...curve(lower)];
  const draw = ([a, b, c, d]) => `${a}C${b} ${c} ${d}`;
  const line = `M${draw(upper)}L${draw(lower)}`;
  routePath.setAttribute("d", line);
  tracePath.setAttribute("d", line + `V${top + deck}`);
  routeFrame.style.height = top + deck + "px";

  route = { x, y, radius, from, to, top, points, start: page.top + scrollY, end: top + deck - (18 / 64) * landedSize, small: orbitSize / landedSize, middle: sideSize / landedSize };
  moveShip();
}

const ease = (t) => (t = Math.min(Math.max(t, 0), 1)) * t * (3 - 2 * t);

function moveShip() {
  if (!route) return;
  const { x, y, radius, points, from, to, top, end, small, middle } = route;
  const distance = route.start + top;
  // Browsers round scroll positions, so the last pixel counts as landed
  const progress = scrollY >= distance - 1 ? 1 : Math.max(scrollY / distance, 0);
  document.body.classList.toggle("has-landed", progress === 1);

  let left, down, turn, scale = small;
  if (progress <= ORBIT_PART) {
    // Back along the orbit to the exit
    const part = progress / ORBIT_PART;
    const now = EXIT + ((angle - EXIT + 720) % 360) * (1 - part);
    const a = (now * Math.PI) / 180;
    left = x + radius * Math.sin(a);
    down = y - radius * Math.cos(a);
    turn = now + 90;
    smallOrbit.style.rotate = now + "deg";
  } else {
    smallOrbit.style.rotate = EXIT + "deg";
    down = y + ((progress - ORBIT_PART) / (1 - ORBIT_PART)) * (end - y);
    left = x;
    turn = 0;
    if (down < top) {
      const i = Math.max(points.findIndex((p) => p.y > down), 1);
      const a = points[i - 1], b = points[i];
      left = a.x + ((down - a.y) / (b.y - a.y)) * (b.x - a.x);
      turn = (Math.atan2(a.x - b.x, b.y - a.y) * 180) / Math.PI;
    }
    // Grows on its way to the phone
    scale = down < to ? small + (middle - small) * ease((down - y) / (from - y)) : middle + (1 - middle) * ease((down - to) / (end - to));
  }
  // The line is lit from the rocket down, once the rocket leaves its orbit
  trace.style.opacity = ease(progress / ORBIT_PART);
  const lit = progress <= ORBIT_PART ? y : down;
  trace.style.transform = `translateY(${lit}px)`;
  trace.firstElementChild.style.transform = `translateY(${-lit}px)`;
  ship.style.transform = `translate(${left}px, ${down}px) rotate(${turn}deg) scale(${scale})`;
}

function circle(time) {
  if (scrollY > 0) { lastFrame = 0; return; }
  angle = (angle + (Math.min(time - lastFrame, 100) / TURN) * 360) % 360;
  lastFrame = time;
  moveShip();
  requestAnimationFrame(circle);
}
function startCircling() {
  if (lastFrame || scrollY > 0 || stillScene.matches) return;
  lastFrame = performance.now();
  requestAnimationFrame(circle);
}
startCircling();

addEventListener("scroll", () => {
  requestAnimationFrame(() => { followScroll(); moveShip(); });
  startCircling();
  ship.classList.add("flying");
  clearTimeout(calm);
  calm = setTimeout(() => ship.classList.remove("flying"), 180);
}, { passive: true });

// Runs at the start, and when the window, the language or the font changes the space
const space = new ResizeObserver(fitPhone);
for (const el of [stage, picks[0].parentElement, main, ...document.querySelectorAll(".copy > *, .offer h2 span")]) space.observe(el);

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
