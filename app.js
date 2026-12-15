const STORAGE_KEY = "samatwam-site-v1";

const defaults = {
  brand: "Samatwam",
  tagline: "Yog Ek Jeevan Jine Ki Kala Hai",
  heroTitle: "Transform your life\nthrough yoga.",
  heroHindi: "योग से स्वस्थ शरीर, शांत मन और संतुलित जीवन की ओर।",
  intro: "Discover a welcoming practice that supports strength, stillness and balance — one breath at a time.",
  philosophy: "Yoga is not only physical exercise. It is a holistic practice that nurtures physical health, mental clarity, emotional steadiness and self-awareness. At Samatwam, every class makes room for your own pace and your own journey.",
  aboutHeading: "More than movement.\nA way of being.",
  classesHeading: "Classes for your\nwhole self.",
  agesHeading: "A class that\nmeets you here.",
  modesHeading: "Make space for yoga\nwherever you are.",
  scheduleHeading: "Weekly\nschedule.",
  pricingHeading: "Simple ways to\nbegin.",
  founderHeading: "Learn with\nRK Chhawari.",
  galleryHeading: "Moments of\nstillness.",
  contactHeading: "Take a breath.\nLet’s begin.",
  founderRole: "Founder & Yoga Instructor · Samatwam Yoga Classes",
  founderBio: "RK welcomes students to explore yoga as a lifelong practice — grounded in traditional wisdom and shaped around the needs of each person. Add a personal biography, teaching experience and approach here.",
  credentials: "Yoga education, qualifications and achievements can be added in the site editor.",
  phone: "+91 83980 83110",
  whatsapp: "918398083110",
  whatsappMessage: "Namaste! I visited the Samatwam Yoga Classes website. I would like to know more about your yoga classes, timings, fees and registration process. Please guide me.",
  email: "",
  location: "",
  mapUrl: "",
  instagram: "",
  logo: "",
  instructorPhoto: "",
  gallery: [],
  programs: [
    {name:"Breathing & Pranayama",summary:"Build awareness of breath, from simple observation to traditional pranayama.",details:"Practices: basic breath awareness and diaphragmatic breathing for learning relaxed, comfortable breathing; yogic breathing for coordinating the breath; Anulom Vilom and Nadi Shodhana as gentle alternate-nostril practices for focus; Bhramari humming breath for a calming focus; and relaxation with breath awareness. Suitable for beginners and most adults when practised gently. Benefits may include improved breath awareness, focus and relaxation. Avoid breath retention or forceful breathing unless guided by a qualified instructor; consult a clinician if you have a respiratory or cardiovascular condition."},
    {name:"General Yoga",summary:"A balanced class with accessible movement, breathwork and deep rest.",details:"Practices may include Sukshma Vyayama (gentle loosening movements), Pawanmuktasana series, beginner and intermediate asanas, Surya Namaskar, pranayama, relaxation and Yoga Nidra. Suitable for beginners through experienced students, with modifications offered. Supports mobility, strength, balance and relaxation. Let the instructor know about injuries, pregnancy, pain or other health considerations."},
    {name:"Meditation & Mindfulness",summary:"Simple, guided ways to practise attention and stillness.",details:"Explore basic seated meditation, breath awareness, mantra meditation, mindfulness, concentration practices and guided relaxation. Suitable for anyone curious about meditation; posture and duration can be adapted. May support attention, self-awareness and a calmer response to everyday stress. Participants can change posture or pause at any time."},
    {name:"Flexibility & Mobility",summary:"Beginner-friendly movement for joints, spine, hips, shoulders and legs.",details:"Includes gentle joint mobility, spine and hip movement, shoulder mobility, leg flexibility, stretching and posture awareness. Suitable for beginners and people returning to movement. The aim is comfortable range of motion and body awareness, not forcing a stretch. Work within a pain-free range and tell the instructor about injuries or mobility limits."},
    {name:"Yoga for Weight Management",summary:"A sustainable yoga-based approach to movement and everyday habits.",details:"May combine appropriately paced yoga-based physical activity, Surya Namaskar, adaptable asana sequences, pranayama, relaxation and general lifestyle guidance. Suitable practice depends on individual health and fitness. The focus is consistent movement and wellbeing, not promises of weight loss. Seek medical guidance before starting if you have health concerns; this programme is not a substitute for medical or nutrition care."},
    {name:"Yoga Therapy & Special Programmes",summary:"Gentle, individualised sessions for specific needs and life circumstances.",details:"Options may include yoga for a sedentary lifestyle, gentle yoga for older adults, stress management, relaxation programmes and individual sessions. Practice is planned only after discussing individual needs and limitations. Therapeutic programmes require individual assessment and are not a replacement for medical treatment. Please continue prescribed care and consult your healthcare professional."}
  ],
  ages: [
    {range:"Kids Yoga",age:"5–12 years",focus:"Playful movement, balance, simple breathing and short relaxation activities.",duration:"30–40 minutes",precautions:"Keep activities age-appropriate and supervised; adapt for attention, coordination and individual needs."},
    {range:"Teenagers Yoga",age:"13–17 years",focus:"Foundational asanas, mobility, breath awareness, posture and relaxation.",duration:"40–50 minutes",precautions:"Use non-competitive, age-appropriate guidance; discuss injuries or discomfort with the instructor."},
    {range:"Young Adults",age:"18–30 years",focus:"A balanced mix of asana, mobility, pranayama and meditation.",duration:"45–60 minutes",precautions:"Choose intensity for your experience and current health; avoid pushing through pain."},
    {range:"Adults",age:"31–45 years",focus:"Strength, flexibility, posture, breathing and practical stress relief.",duration:"45–60 minutes",precautions:"Share relevant health concerns or a sedentary lifestyle so movements can be adapted."},
    {range:"Middle Age",age:"46–59 years",focus:"Joint mobility, balance, comfortable strength, breathwork and relaxation.",duration:"40–60 minutes",precautions:"Practise within a comfortable range; discuss persistent pain, injuries or health conditions before class."},
    {range:"Senior Citizens",age:"60+ years",focus:"Gentle mobility, supported balance, breathing and relaxation.",duration:"30–45 minutes",precautions:"An individual assessment is recommended. Use support as needed; check with a healthcare professional before starting if appropriate."}
  ],
  schedule: [],
  pricing: [
    {name:"Free trial",details:"Try a class and ask questions before choosing a programme.",price:"Ask us to arrange a trial"},
    {name:"Group membership",details:"Ask about monthly or weekly group-class options.",price:"Enquire for current fees"},
    {name:"Personal sessions",details:"Individual guidance, online or in person where available.",price:"Enquire for current fees"},
    {name:"Online classes",details:"Group or individual live video sessions.",price:"Enquire for current fees"},
    {name:"Special programmes",details:"Ask about workshops and tailored programmes.",price:"Enquire for current fees"}
  ],
  testimonials: [],
  language: "en"
};

const translations = {
  en: {about:"About",classes:"Classes",ages:"Age groups",online:"Online & offline",schedule:"Schedule",pricing:"Pricing",gallery:"Gallery",contact:"Contact",join:"Join a class",explore:"Explore classes",trial:"Book a free trial",heroWords:["Transform your life","through yoga."],philosophy:"The Samatwam approach",learn:"Learn with",practice:"Classes for your",whole:"whole self.",start:"Start where you are.",welcome:"All levels are welcome.",enquire:"Send enquiry",contactTitle:"Take a breath.",contactSecond:"Let’s begin.",book:"Book a class or free trial"},
  hi: {about:"परिचय",classes:"कक्षाएँ",ages:"आयु वर्ग",online:"ऑनलाइन और ऑफलाइन",schedule:"समय-सारणी",pricing:"शुल्क",gallery:"गैलरी",contact:"संपर्क",join:"कक्षा में जुड़ें",explore:"कक्षाएँ देखें",trial:"निःशुल्क ट्रायल बुक करें",heroWords:["योग से जीवन","को रूपांतरित करें।"],philosophy:"समत्व का दृष्टिकोण",learn:"सीखें",practice:"आपके लिए योग",whole:"समग्र अभ्यास।",start:"जहाँ हैं, वहीं से शुरू करें।",welcome:"सभी स्तरों के लिए स्वागत है।",enquire:"पूछताछ भेजें",contactTitle:"एक श्वास लें।",contactSecond:"आइए शुरू करें।",book:"कक्षा या निःशुल्क ट्रायल बुक करें"}
};

let data = loadData();
let activeTestimonial = 0;
const byId = id => document.getElementById(id);

// Resolve CMS image paths relative to this GitHub Pages project site.
function resolveSiteImage(src) {
  const path = String(src || "");
  return path.startsWith("/images/") ? `./${path.slice(1)}` : path;
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaults);
    return {...structuredClone(defaults), ...JSON.parse(saved)};
  } catch (error) {
    console.error("Could not load saved site content:", error);
    return structuredClone(defaults);
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save site content:", error);
    window.alert("Changes could not be saved in this browser. The browser may be out of storage space; try removing large images.");
    return false;
  }
}

function renderText() {
  document.querySelectorAll("[data-text]").forEach(node => {
    const key = node.dataset.text;
    if (!Object.hasOwn(data, key)) return;
    if (key.endsWith("Heading") || key === "heroTitle") {
      const lines = String(data[key]).split("\n");
      node.replaceChildren();
      lines.forEach((line, index) => {
        if (index) node.append(document.createElement("br"));
        const content = document.createTextNode(line);
        if (lines.length > 1 && index === lines.length - 1) {
          const emphasis = document.createElement("em");
          emphasis.append(content);
          node.append(emphasis);
        } else node.append(content);
      });
    } else node.textContent = data[key];
  });
  document.title = `${data.brand} Yoga Classes | A balanced life through yoga`;
  byId("year").textContent = new Date().getFullYear();
  byId("contact-phone-display").textContent = data.phone || "Add your number in the site editor";
  byId("contact-email-display").textContent = data.email || "Add your email in the site editor";
  byId("contact-location-display").textContent = data.location || "Add your location in the site editor";
  byId("contact-email-display").replaceChildren(data.email ? Object.assign(document.createElement("a"), {href:`mailto:${data.email}`, textContent:data.email}) : document.createTextNode("Add your email in the site editor"));
  const phoneLink = normalizePhone(data.whatsapp || data.phone);
  const whatsUrl = whatsappUrl();
  byId("whatsapp-link").href = whatsUrl;
  byId("floating-whatsapp").href = whatsUrl;
  byId("whatsapp-link").target = phoneLink ? "_blank" : "";
  byId("whatsapp-link").rel = phoneLink ? "noopener noreferrer" : "";
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = link.dataset.whatsapp === "default"
      ? whatsUrl
      : whatsappUrl(data.whatsappMessage, link.dataset.whatsapp);
    link.target = phoneLink ? "_blank" : "";
    link.rel = phoneLink ? "noopener noreferrer" : "";
  });
  if (data.mapUrl && data.location) {
    const location = byId("contact-location-display");
    const link = document.createElement("a");
    link.href = data.mapUrl; link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = data.location;
    location.replaceChildren(link);
  }
  const socialLinks = byId("social-links");
  socialLinks.replaceChildren();
  if (data.instagram) {
    const instagram = document.createElement("a");
    instagram.href = data.instagram; instagram.target = "_blank"; instagram.rel = "noopener noreferrer";
    instagram.textContent = "Instagram ↗";
    socialLinks.append(instagram);
  }
  const mapHolder = byId("map-holder");
  mapHolder.replaceChildren();
  if (data.mapUrl && /^https:\/\/www\.google\.com\/maps\/embed\?/.test(data.mapUrl)) {
    const map = document.createElement("iframe");
    map.src = data.mapUrl; map.title = "Samatwam Yoga Classes location map"; map.loading = "lazy"; map.referrerPolicy = "no-referrer-when-downgrade";
    mapHolder.append(map);
  }
  if (data.logo) {
    byId("brand-mark").replaceChildren(Object.assign(document.createElement("img"), {src:resolveSiteImage(data.logo), alt:"Samatwam Yoga Classes logo"}));
    byId("brand-mark").classList.add("brand-image");
  } else {
    byId("brand-mark").classList.remove("brand-image");
    byId("brand-mark").textContent = "स";
  }
  if (data.instructorPhoto) {
    const hero = byId("hero-image-placeholder");
    hero.replaceChildren(Object.assign(document.createElement("img"), {src:resolveSiteImage(data.instructorPhoto), alt:"RK Chhawari, founder and yoga instructor"}));
    hero.classList.add("has-photo");
    const founder = byId("founder-image");
    founder.replaceChildren(Object.assign(document.createElement("img"), {src:resolveSiteImage(data.instructorPhoto), alt:"RK Chhawari, founder and yoga instructor"}));
  } else {
    byId("hero-image-placeholder").classList.remove("has-photo");
    const founder = byId("founder-image");
    founder.replaceChildren();
    const placeholder = document.createElement("div"); placeholder.className = "founder-placeholder";
    const initials = document.createElement("span"); initials.textContent = "RK";
    const note = document.createElement("small"); note.textContent = "Instructor photo can be added in the site editor";
    placeholder.append(initials, note); founder.append(placeholder);
  }
  applyLanguage();
}

function normalizePhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

function whatsappUrl(message = data.whatsappMessage, topic = "") {
  const phone = normalizePhone(data.whatsapp || data.phone);
  if (!phone) return "#contact";
  const text = topic ? `${message}\n\nI am interested in: ${topic}.` : message;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function renderPrograms() {
  byId("class-grid").replaceChildren();
  data.programs.forEach((program, index) => {
    const article = document.createElement("article");
    article.className = "class-card";
    article.innerHTML = `<span class="card-num">${String(index + 1).padStart(2, "0")} / SAMATWAM</span><span class="card-symbol" aria-hidden="true">${["◌","✳","◎","⌁","↗","❋"][index % 6]}</span>`;
    const title = document.createElement("h3"); title.textContent = program.name;
    const summary = document.createElement("p"); summary.textContent = program.summary;
    const details = document.createElement("details");
    const summaryText = document.createElement("summary"); summaryText.textContent = "Practices, suitability & notes";
    const detailText = document.createElement("p"); detailText.textContent = program.details;
    details.append(summaryText, detailText);
    const enquiry = document.createElement("a");
    enquiry.className = "text-link class-whatsapp";
    enquiry.href = whatsappUrl(data.whatsappMessage, program.name);
    enquiry.target = "_blank"; enquiry.rel = "noopener noreferrer";
    enquiry.textContent = "Ask about this programme on WhatsApp →";
    article.append(title, summary, details, enquiry);
    byId("class-grid").append(article);
  });
  const select = byId("booking-class");
  select.replaceChildren(new Option("Choose a class", ""));
  data.programs.forEach(program => select.add(new Option(program.name, program.name)));
}

function renderAges() {
  const select = byId("age-select");
  const current = select.value;
  select.replaceChildren();
  data.ages.forEach((group, index) => select.add(new Option(`${group.range} (${group.age})`, String(index))));
  if (data.ages.length) select.value = String(Math.min(Number(current) || 0, data.ages.length - 1));
  renderAgeDetail();
}

function renderAgeDetail() {
  const group = data.ages[Number(byId("age-select").value)];
  const detail = byId("age-detail");
  detail.replaceChildren();
  if (!group) {
    detail.textContent = "Age-group programmes will be announced soon.";
    return;
  }
  const title = document.createElement("h3"); title.textContent = `${group.range} · ${group.age}`;
  const focus = document.createElement("p"); focus.textContent = group.focus;
  const duration = document.createElement("p"); duration.className = "age-duration"; duration.textContent = `Typical session: ${group.duration}`;
  const precaution = document.createElement("p"); precaution.textContent = `Please note: ${group.precautions}`;
  const join = document.createElement("a");
  join.className = "text-link"; join.href = whatsappUrl(data.whatsappMessage, `${group.range} (${group.age})`);
  join.target = "_blank"; join.rel = "noopener noreferrer"; join.textContent = "Ask about this age group on WhatsApp →";
  detail.append(title, focus, duration, precaution, join);
}

function renderSchedule() {
  const tbody = byId("schedule-body");
  tbody.replaceChildren();
  byId("empty-schedule").style.display = data.schedule.length ? "none" : "block";
  data.schedule.forEach(row => {
    const tr = document.createElement("tr");
    [row.name, row.age, `${row.when}${row.duration ? ` · ${row.duration}` : ""}`, `${row.mode}${row.seats ? ` · ${row.seats} seats` : ""}`].forEach(value => {
      const td = document.createElement("td"); td.textContent = value; tr.append(td);
    });
    const action = document.createElement("td");
    const link = document.createElement("a"); link.className = "book-row"; link.href = whatsappUrl(data.whatsappMessage, row.name); link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "Join this class on WhatsApp →";
    action.append(link); tr.append(action); tbody.append(tr);
  });
}

function renderPricing() {
  const grid = byId("pricing-grid"); grid.replaceChildren();
  data.pricing.forEach(plan => {
    const card = document.createElement("article"); card.className = "price-card";
    const title = document.createElement("h3"); title.textContent = plan.name;
    const desc = document.createElement("p"); desc.textContent = plan.details;
    const cost = document.createElement("strong"); cost.textContent = plan.price;
    const link = document.createElement("a"); link.className = "text-link"; link.href = whatsappUrl(data.whatsappMessage, plan.name); link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "Ask about this option on WhatsApp →";
    card.append(title, desc, cost, link); grid.append(card);
  });
}

function renderTestimonials() {
  const quote = byId("testimonial-quote"), author = byId("testimonial-author");
  if (!data.testimonials.length) {
    quote.textContent = "Student reviews will appear here when you add them in the site editor.";
    author.textContent = "Samatwam Yoga Classes";
    byId("quote-count").textContent = "—";
    return;
  }
  activeTestimonial = (activeTestimonial + data.testimonials.length) % data.testimonials.length;
  quote.textContent = data.testimonials[activeTestimonial].quote;
  author.textContent = data.testimonials[activeTestimonial].name;
  byId("quote-count").textContent = `${activeTestimonial + 1} / ${data.testimonials.length}`;
}

function renderGallery() {
  const grid = byId("gallery-grid"); grid.replaceChildren();
  if (!data.gallery.length) {
    ["Your classes","Workshops","Learning resources"].forEach((label, index) => {
      const item = document.createElement("div"); item.className = "gallery-item";
      const placeholder = document.createElement("div"); placeholder.className = `gallery-placeholder gallery-${index}`;
      const text = document.createElement("span"); text.textContent = label;
      placeholder.append(text); item.append(placeholder); grid.append(item);
    });
    return;
  }
  data.gallery.forEach((src, index) => {
    const item = document.createElement("div"); item.className = "gallery-item";
    const image = document.createElement("img"); image.src = resolveSiteImage(src); image.alt = `Samatwam Yoga class or learning moment ${index + 1}`; image.loading = "lazy";
    item.append(image); grid.append(item);
  });
}

function render() {
  renderText(); renderPrograms(); renderAges(); renderSchedule(); renderPricing(); renderTestimonials(); renderGallery();
}

function setEditorFields() {
  document.querySelectorAll("[data-field]").forEach(field => {
    const key = field.dataset.field;
    if (key === "programsText") field.value = data.programs.map(item => `${item.name}|${item.summary}|${item.details}`).join("\n");
    else if (key === "agesText") field.value = data.ages.map(item => `${item.range} (${item.age})|${item.focus}|${item.duration}|${item.precautions}`).join("\n");
    else if (key === "scheduleText") field.value = data.schedule.map(item => `${item.name}|${item.age}|${item.when}|${item.duration}|${item.mode}|${item.seats}`).join("\n");
    else if (key === "pricingText") field.value = data.pricing.map(item => `${item.name}|${item.details}|${item.price}`).join("\n");
    else if (key === "testimonialsText") field.value = data.testimonials.map(item => `${item.quote}|${item.name}`).join("\n");
      else field.value = data[key] || "";
  });
  renderUploadPreviews();
}

function parseLines(value, columns) {
  return value.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
    const parts = line.split("|").map(part => part.trim());
    if (parts.length !== columns) throw new Error(`Each line must contain ${columns - 1} pipe (|) separators: ${line}`);
    return parts;
  });
}

function collectEditorFields() {
  const updated = {...data};
  document.querySelectorAll("[data-field]").forEach(field => {
    const key = field.dataset.field;
    const value = field.value.trim();
    if (key === "programsText") updated.programs = parseLines(value, 3).map(([name, summary, details]) => ({name, summary, details}));
    else if (key === "agesText") updated.ages = parseLines(value, 4).map(([label, focus, duration, precautions]) => {
      const match = label.match(/^(.*?)\s*\((.*?)\)$/);
      return {range:match ? match[1] : label, age:match ? match[2] : "", focus, duration, precautions};
    });
    else if (key === "scheduleText") updated.schedule = parseLines(value, 6).map(([name, age, when, duration, mode, seats]) => ({name, age, when, duration, mode, seats}));
    else if (key === "pricingText") updated.pricing = parseLines(value, 3).map(([name, details, price]) => ({name, details, price}));
    else if (key === "testimonialsText") updated.testimonials = parseLines(value, 2).map(([quote, name]) => ({quote, name}));
    else updated[key] = value;
  });
  return updated;
}

function renderUploadPreviews() {
  const holder = byId("upload-previews"); holder.replaceChildren();
  data.gallery.forEach((src, index) => {
    const wrapper = document.createElement("div"); wrapper.className = "upload-preview";
    const image = document.createElement("img"); image.src = src; image.alt = `Gallery upload ${index + 1}`;
    const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "×"; remove.setAttribute("aria-label", `Remove gallery image ${index + 1}`);
    remove.addEventListener("click", () => { data.gallery.splice(index, 1); persist(); render(); renderUploadPreviews(); });
    wrapper.append(image, remove); holder.append(wrapper);
  });
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) { reject(new Error("Please choose an image file.")); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("The selected file is not a readable image."));
      image.onload = () => {
        const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", .78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function applyLanguage() {
  const words = translations[data.language] || translations.en;
  const ids = ["about","classes","ages","online","schedule","pricing","gallery","contact"];
  ids.forEach(id => {
    const anchor = document.querySelector(`.main-nav a[href="#${id}"]`);
    if (anchor) anchor.textContent = words[id];
  });
  document.querySelector(".header-actions .button").innerHTML = `${words.join} <span aria-hidden="true">↗</span>`;
  document.querySelector(".hero-actions .button").innerHTML = `${words.explore} <span aria-hidden="true">↗</span>`;
  document.querySelector(".hero-actions .text-link").innerHTML = `${words.trial} <span aria-hidden="true">→</span>`;
  byId("language-toggle").textContent = data.language === "en" ? "हिंदी" : "English";
}

byId("age-select").addEventListener("change", renderAgeDetail);
byId("quote-prev").addEventListener("click", () => { activeTestimonial--; renderTestimonials(); });
byId("quote-next").addEventListener("click", () => { activeTestimonial++; renderTestimonials(); });
byId("language-toggle").addEventListener("click", () => { data.language = data.language === "en" ? "hi" : "en"; persist(); applyLanguage(); });
byId("menu-toggle").addEventListener("click", () => {
  const open = byId("main-nav").classList.toggle("open");
  byId("menu-toggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  byId("main-nav").classList.remove("open"); byId("menu-toggle").setAttribute("aria-expanded", "false");
}));

byId("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const phone = normalizePhone(data.whatsapp || data.phone);
  const status = byId("form-status");
  if (!phone) {
    status.textContent = "Please add your WhatsApp number in the site editor before accepting enquiries.";
    return;
  }
  const preferredClass = form.get("class") || "To be discussed";
  const message = [
    data.whatsappMessage,
    `Preferred class: ${preferredClass}`,
    `Name: ${form.get("name")}`, `Age: ${form.get("age")}`, `Mobile: ${form.get("mobile")}`,
    `Email: ${form.get("email") || "Not provided"}`,
    `Format: ${form.get("format")}`, `Preferred time: ${form.get("time") || "Flexible"}`,
    `Health / mobility notes: ${form.get("health") || "Not provided"}`
  ].join("\n");
  status.textContent = "Your enquiry is ready. WhatsApp will open so you can send it directly.";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

byId("admin-open").addEventListener("click", () => { setEditorFields(); byId("editor-dialog").showModal(); });
byId("editor-close").addEventListener("click", () => byId("editor-dialog").close());
document.querySelectorAll(".editor-tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".editor-tab").forEach(item => item.classList.toggle("active", item === tab));
  document.querySelectorAll(".editor-panel").forEach(panel => panel.classList.toggle("active", panel.dataset.panel === tab.dataset.tab));
}));
byId("editor-form").addEventListener("submit", event => {
  event.preventDefault();
  try {
    const updated = collectEditorFields();
    if (persistWith(updated)) {
      data = updated; render(); byId("editor-dialog").close();
    }
  } catch (error) {
    window.alert(error.message);
  }
});

function persistWith(updated) {
  const previous = data;
  data = updated;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; }
  catch (error) {
    data = previous;
    console.error("Could not save site content:", error);
    window.alert("Changes could not be saved in this browser. Remove large images or export your site data before trying again.");
    return false;
  }
}

async function handleImageUpload(input, target) {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  try {
    if (target === "gallery") {
      const images = await Promise.all(files.map(compressImage));
      data.gallery.push(...images);
    } else {
      data[target] = await compressImage(files[0]);
    }
    if (persist()) render();
    setEditorFields();
  } catch (error) {
    window.alert(error.message);
  } finally { input.value = ""; }
}
byId("logo-upload").addEventListener("change", event => handleImageUpload(event.target, "logo"));
byId("hero-upload").addEventListener("change", event => handleImageUpload(event.target, "instructorPhoto"));
byId("gallery-upload").addEventListener("change", event => handleImageUpload(event.target, "gallery"));

byId("export-data").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = "samatwam-site-content.json"; link.click();
  URL.revokeObjectURL(link.href);
});
byId("import-data").addEventListener("change", async event => {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const imported = {...structuredClone(defaults), ...parsed};
    if (!Array.isArray(imported.programs) || !Array.isArray(imported.ages) || !Array.isArray(imported.schedule) || !Array.isArray(imported.pricing) || !Array.isArray(imported.gallery) || !Array.isArray(imported.testimonials)) throw new Error("The selected file does not have a valid Samatwam content structure.");
    if (persistWith(imported)) { data = imported; render(); setEditorFields(); }
  } catch (error) { window.alert(`Could not import site data: ${error.message}`); }
  finally { event.target.value = ""; }
});
byId("reset-site").addEventListener("click", () => {
  if (!window.confirm("Reset this browser’s website content and remove uploaded images? Export a backup first if you need it.")) return;
  data = structuredClone(defaults);
  if (persist()) { render(); setEditorFields(); }
});

render();
fetch('./samatwam-site-content.json')
  .then((res) => (res.ok ? res.json() : null))
  .then((json) => {
    if (!json) return;
    data = { ...structuredClone(defaults), ...json };
    persist();
    render();
  })
  .catch(() => {});
