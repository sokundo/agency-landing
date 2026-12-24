// Working page that compares designs for the services section.
const LANGS = ["fr", "ar", "en"];
const TEXT = {
  ads: ["Social Media Ads", "إعلانات السوشيال ميديا", "Social Media Ads"],
  video: ["Montage vidéo", "مونتاج الفيديو", "Video editing"],
  web: ["Sites web", "مواقع الويب", "Websites"],
  contact: ["Nous contacter", "اتصل بنا", "Contact us"],

  // The example business
  cafe: ["Votre café", "مقهاك", "Your café"],
  sponsored: ["Sponsorisé", "إعلان مموّل", "Sponsored"],
  adLine: ["Votre pause café, à deux pas de chez vous.", "استراحة قهوتك، على بُعد خطوتين منك.", "Your coffee break, just around the corner."],
  adOffer: ["Réservez une table", "احجز طاولتك", "Book a table"],
  write: ["Écrire", "راسلنا", "Message"],
  sub: ["Moulu ce matin.", "طُحن هذا الصباح.", "Ground this morning."],
  sub2: ["Servi tout de suite.", "يُقدَّم في الحال.", "Served right away."],
  siteTitle: ["Le café du quartier.", "مقهى الحي.", "Your local café."],
  siteText: ["Sur place ou à emporter, tous les jours.", "في المكان أو للأخذ معك، كل يوم.", "Eat in or take away, every day."],
  order: ["Commander", "اطلب الآن", "Order"],
  menu: ["Menu", "القائمة", "Menu"],
  hours: ["Horaires", "المواعيد", "Hours"],
  findUs: ["Adresse", "العنوان", "Address"],

  // 1. Panels
  t1a: ["Trois services qui travaillent ensemble.", "ثلاث خدمات تعمل معًا.", "Three services that work together."],
  t1b: ["Prenez-en un seul, ou les trois.", "اختر واحدة منها، أو الثلاث.", "Take just one, or all three."],
  adsText: ["Des publicités Facebook et Instagram, montrées aux personnes qui peuvent devenir vos clients.", "إعلانات على فيسبوك وإنستغرام، تظهر لمن يمكن أن يصبحوا زبائنك.", "Facebook and Instagram ads, shown to the people who could become your customers."],
  videoText: ["Vous filmez au téléphone, nous en faisons une vidéo qu’on regarde.", "أنت تصوّر بهاتفك، ونحن نصنع فيديو يشدّ المشاهد.", "You film on your phone, we make it a video people watch."],
  webText: ["Un site simple et rapide, pensé d’abord pour le téléphone, où l’on peut vous contacter ou commander.", "موقع بسيط وسريع، مصمّم للهاتف أولًا، للتواصل معك أو الطلب منك.", "A simple, fast site, designed for phones first, where people can contact you or order."],
  newAd: ["Nouvelle publicité", "إعلان جديد", "New ad"],
  goal: ["Objectif", "الهدف", "Goal"],
  gMsg: ["Messages", "رسائل", "Messages"],
  gVisit: ["Visites", "زيارات", "Visits"],
  gBuy: ["Achats", "مبيعات", "Purchases"],
  city: ["Ville", "المدينة", "City"],
  alger: ["Alger", "الجزائر", "Algiers"],
  oran: ["Oran", "وهران", "Oran"],
  constantine: ["Constantine", "قسنطينة", "Constantine"],
  age: ["Âge", "العمر", "Age"],
  likes: ["Intérêts", "الاهتمامات", "Interests"],
  lCoffee: ["Café", "القهوة", "Coffee"],
  lOut: ["Sorties", "الخرجات", "Going out"],
  lFood: ["Cuisine", "الطبخ", "Cooking"],
  where: ["Diffusion", "النشر", "Shown on"],

  // 2. Path
  t2a: ["Du premier regard au premier message.", "من النظرة الأولى إلى الرسالة الأولى.", "From first glance to first message."],
  t2b: ["Chaque service prépare le suivant.", "كل خدمة تمهّد للتي تليها.", "Each service leads to the next."],
  crowd: ["Le public", "الجمهور", "The public"],
  crowdText: ["Des gens qui ne vous connaissent pas encore.", "أشخاص لا يعرفونك بعد.", "People who don’t know you yet."],
  ads2: ["La publicité touche ceux qui peuvent devenir vos clients, par ville, âge et intérêts.", "الإعلان يصل إلى من يمكن أن يصبحوا زبائنك، حسب المدينة والعمر والاهتمامات.", "Ads reach the people who could become customers, by city, age and interests."],
  video2: ["La vidéo les arrête et leur montre ce que vous faites.", "الفيديو يوقفهم ويريهم ما تقدّمه.", "Video makes them stop and shows them what you do."],
  web2: ["Le site répond à leurs questions. Ils vous écrivent ou commandent.", "الموقع يجيب عن أسئلتهم، فيراسلونك أو يطلبون.", "The website answers their questions. They write to you or order."],

  // 3. Colors
  t3a: ["Choisissez votre point de départ.", "اختر نقطة انطلاقك.", "Choose your starting point."],
  t3b: ["Le reste peut suivre plus tard.", "والباقي يمكن أن يأتي لاحقًا.", "The rest can follow later."],
  say1: ["Vos publicités, devant les personnes qui peuvent devenir vos clients.", "إعلاناتك أمام من يمكن أن يصبحوا زبائنك.", "Your ads, in front of the people who could become your customers."],
  say2: ["Vous filmez au téléphone. Nous en faisons une vidéo qu’on regarde.", "أنت تصوّر بهاتفك. ونحن نصنع فيديو يشدّ المشاهد.", "You film on your phone. We make it a video people watch."],
  say3: ["Un site rapide, qui donne envie de vous écrire.", "موقع سريع يشجّع على مراسلتك.", "A fast website that makes people want to write to you."],
  say4: ["Un seul service, ou les trois.", "خدمة واحدة، أو الثلاث.", "One service, or all three."],
  tags1: ["Visuels, textes, ciblage et suivi", "صور ونصوص واستهداف ومتابعة", "Images, text, targeting and tracking"],
  tags2: ["Reels, stories et vidéos publicitaires", "ريلز وستوري وفيديوهات إعلانية", "Reels, stories and video ads"],
  tags3: ["Sites vitrines, boutiques et pages de vente", "مواقع تعريفية ومتاجر وصفحات بيع", "Business sites, shops and sales pages"],

  // 4. Phone
  t4a: ["Un café, trois services.", "مقهى واحد، ثلاث خدمات.", "One café, three services."],
  t4b: ["Voici ce que verraient ses clients.", "هذا ما سيراه زبائنه.", "Here’s what its customers would see."],
  see1: ["Une publicité apparaît chez les gens du quartier qui aiment le café. Un bouton leur permet de vous écrire.", "إعلان يظهر لسكان الحي الذين يحبون القهوة، مع زر لمراسلتك.", "An ad appears for people nearby who like coffee. One button lets them write to you."],
  see2: ["Quelques images prises au téléphone deviennent une vidéo courte, sous-titrée, faite pour être regardée jusqu’au bout.", "لقطات مصوّرة بالهاتف تصبح فيديو قصيرًا مع نص مكتوب، يُشاهَد حتى النهاية.", "A few phone clips become a short video with subtitles, made to be watched to the end."],
  see3: ["Le menu, les horaires et l’adresse au même endroit. Commander prend quelques secondes.", "القائمة والمواعيد والعنوان في مكان واحد. والطلب في ثوانٍ.", "The menu, hours and address in one place. Ordering takes a few seconds."],
};

function setLanguage(lang) {
  const i = LANGS.indexOf(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = TEXT[el.dataset.t][i];
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
  measure();
}

const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- 2. Path ---------- */
const flow = document.querySelector(".flow");
const canvas = flow.querySelector("canvas");
const ctx = canvas.getContext("2d");
const TINTS = [[255, 255, 255], [75, 144, 255], [255, 115, 80], [53, 197, 152]];
const SPREAD = [0.94, 0.56, 0.27, 0.07]; // width of the stream before each service
let W = 0, H = 0, length = 0, cross = 0, gates = [], vertical = false, mirrored = false;

// People who leave do so after the 1st, 2nd or 3rd service; the others arrive (4)
const people = Array.from({ length: 760 }, () => {
  const r = Math.random();
  return {
    at: Math.random(), speed: 0.7 + Math.random() * 0.6, lane: Math.random() * 2 - 1,
    size: 1.1 + Math.random() * 1.1, wave: Math.random() * 6.28,
    leaves: r < 0.4 ? 1 : r < 0.6 ? 2 : r < 0.72 ? 3 : 4,
  };
});

function measure() {
  const box = canvas.getBoundingClientRect();
  if (!box.width) return;
  const dpr = Math.min(2, devicePixelRatio || 1);
  W = box.width; H = box.height;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  vertical = getComputedStyle(canvas).getPropertyValue("--vertical").trim() === "1";
  mirrored = !vertical && document.documentElement.dir === "rtl";
  length = vertical ? H : W;
  cross = vertical ? W : H;
  gates = [...flow.querySelectorAll(".col")].slice(1).map((col) => {
    const c = col.getBoundingClientRect();
    return vertical ? c.top - box.top : mirrored ? box.right - c.right : c.left - box.left;
  });
  drawFlow(0);
}

const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

function drawFlow(dt) {
  ctx.clearRect(0, 0, W, H);
  const end = length - 34;
  const reach = 0.11 * length; // distance over which the stream narrows or a person fades
  // Phones have less room, so fewer people
  for (const p of vertical ? people.slice(0, 420) : people) {
    p.at += dt * p.speed * 0.055;
    if (p.at > 1) { p.at -= 1; p.lane = Math.random() * 2 - 1; }
    const x = p.at * end;
    let spread = SPREAD[0], tint = TINTS[0], alpha = 0.5 * smooth(x / (0.08 * length));
    for (let g = 0; g < 3; g++) {
      if (x < gates[g]) break;
      const t = (x - gates[g]) / reach;
      if (p.leaves === g + 1) { alpha *= 1 - smooth(t); tint = TINTS[0]; spread *= 1 + 0.1 * smooth(t); break; }
      spread += (SPREAD[g + 1] - spread) * smooth(t);
      tint = TINTS[g + 1];
      alpha = 0.95;
    }
    const lane = p.lane + Math.sin(p.wave + p.at * 14) * 0.05;
    const y = cross / 2 + lane * spread * (cross / 2);
    const main = mirrored ? W - x : x;
    const px = vertical ? y : main, py = vertical ? x : y;
    ctx.fillStyle = `rgba(${tint},${alpha})`;
    ctx.beginPath();
    ctx.arc(px, py, p.size, 0, 6.2832);
    ctx.fill();
  }
}

let last = 0, running = false;
function tick(now) {
  if (!running) return;
  drawFlow(Math.min(0.05, (now - last) / 1000));
  last = now;
  requestAnimationFrame(tick);
}
new IntersectionObserver(([e]) => {
  const go = e.isIntersecting && !calm.matches;
  if (go && !running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
  if (!go) running = false;
}).observe(canvas);
new ResizeObserver(measure).observe(flow);

/* ---------- 4. Phone ---------- */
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
  if (!e.isIntersecting || calm.matches || demo) return;
  watcher.disconnect();
  let step = 0;
  demo = setInterval(() => { show(++step % 3); if (step === 3) stopDemo(); }, 3800);
}, { threshold: 0.6 }).observe(phone);

for (const b of document.querySelectorAll("[data-lang]")) b.addEventListener("click", () => setLanguage(b.dataset.lang));
// Marks the version on screen in the comparison bar
const watcher = new IntersectionObserver((entries) => {
  for (const e of entries) document.querySelector(`.bar a[href="#${e.target.id}"]`).classList.toggle("here", e.isIntersecting);
}, { rootMargin: "-50% 0px -50% 0px" });
for (const v of document.querySelectorAll(".version")) watcher.observe(v);
document.querySelector(".go").addEventListener("click", (e) => e.preventDefault());
const asked = new URLSearchParams(location.search).get("lang");
setLanguage(LANGS.includes(asked) ? asked : "fr");
