/* ============================================================
   رقم الواتساب ورسالة الاستفسار: القيم اللي تحت دي هي الافتراضية،
   وأي تعديل في تاب «إعدادات» جوه شيت جوجل بيغلبها.
   الرقم بالصيغة الدولية، من غير علامة + ومن غير مسافات.
   ============================================================ */
let WHATSAPP_NUMBER = "201146845530";

// الرسالة اللي بتتكتب لوحدها أول ما الزبون يفتح الواتساب (لو السلة فاضية)
let WHATSAPP_MESSAGE = "أهلاً gogo Designs، بستفسر عن تجهيز لمناسبة.";

/* ============================================================
   سطور إضافية بتظهر في قسم "قبل ما تطلب" (اختياري).
   زي مدة التجهيز أو التوصيل أو طرق الدفع: اكتبها بصياغتك،
   وكل سطر بين علامتين تنصيص وبينهم فاصلة. لو سيبتها فاضية مفيش حاجة هتظهر.
   مثال:  ["مدة التجهيز: (اكتب المدة هنا).", "التوصيل: (اكتب المناطق هنا)."]
   ============================================================ */
const EXTRA_NOTES = [];

/* ============================================================
   البيانات الافتراضية للمنتجات (نسخة الطوارئ).
   الأصل بقى في شيت جوجل، واللي هنا بيتعرض بس لو الشيت مش راضي يفتح.
   الجريد بيتبني من المصفوفة دي بالظبط زي شيت جوجل.
   name     : الاسم اللي يظهر على الكارت وفي رسالة الواتساب (نفس الحقل)
   category : الفئة
   note     : السطر الصغير تحت الاسم
   price    : رقم بالجنيه، أو null يعني "السعر عند الطلب"
   from     : true يعني السعر "يبدأ من"
   img      : مسار الصورة، أو null يعني مربع الصورة الفاضي
   pos      : (اختياري) مكان القص في المربع، مثال "50% 100%" يعني الصورة تتثبّت من تحت
   ============================================================ */
const DEFAULT_PRODUCTS = [
  { id: "mirror-round", name: "مراية بإطار لؤلؤ", category: "مرايات", note: "", price: null, from: false, img: "assets/photos/mirror-round.jpg" },
  { id: "mirror-cloud", name: "مراية مموّجة", category: "مرايات", note: "", price: null, from: false, img: "assets/photos/mirror-cloud.jpg" },
  { id: "hand-mirror", name: "مراية فراشة", category: "مرايات", note: "", price: null, from: false, img: "assets/photos/hand-mirror.jpg" },
  { id: "tray-ringbox", name: "صينية خاتم", category: "صواني وعلب", note: "", price: null, from: false, img: "assets/photos/tray-ringbox.jpg" },
  { id: "acrylic-box", name: "علبة بعقدة ووردة", category: "صواني وعلب", note: "", price: null, from: false, img: "assets/photos/acrylic-box.jpg" },
  { id: "tray", name: "صينية بعلبة سداسية", category: "صواني وعلب", note: "", price: null, from: false, img: "assets/photos/tray.jpg" },
  { id: "quran-cover", name: "كتاب مخمل بنفسجي", category: "براويز وكتب ودعوات", note: "", price: null, from: false, img: "assets/photos/quran-cover.jpg" },
  { id: "invitation", name: "برواز كتب كتاب", category: "براويز وكتب ودعوات", note: "", price: null, from: false, img: "assets/photos/invitation.jpg" },
  { id: "acrylic-book", name: "كتاب أكريليك", category: "براويز وكتب ودعوات", note: "", price: null, from: false, img: "assets/photos/acrylic-book.jpg" },
  { id: "wedding-frame", name: "إطار زفاف", category: "براويز وكتب ودعوات", note: "", price: null, from: false, img: "assets/photos/wedding-frame.jpg" },
  { id: "roses-frame", name: "إطار ورد", category: "بوكيهات وورد", note: "", price: null, from: false, img: "assets/photos/roses-frame.jpg" },
  { id: "bouquet", name: "بوكيه توليب", category: "بوكيهات وورد", note: "", price: null, from: false, img: "assets/photos/bouquet.jpg" },
  { id: "bouquet-1210", name: "زهرة ساتان", category: "بوكيهات وورد", note: "", price: null, from: false, img: "assets/photos/bouquet-1210.jpg" },
  { id: "grad-cap", name: "قبعة تخرج", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/grad-cap.jpg" },
  { id: "balloons", name: "بالونات بيبي", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, pos: "50% 85%", img: "assets/photos/balloons.jpg" },
  { id: "feather-fan", name: "مروحة ريش بفراشة", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, pos: "70% 50%", img: "assets/photos/feather-fan.jpg" },
  { id: "door-hanging", name: "تعليقة دائرية", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/door-hanging.jpg" },
  { id: "feather-fan-v2", name: "مروحة ريش", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/feather-fan-v2.jpg" },
  { id: "satin-cloth", name: "قماش ساتان مطبوع", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/satin-cloth.jpg" },
  { id: "baby-set", name: "طقم بيبي", category: "طقم بيبي", note: "", price: null, from: false, img: "assets/photos/baby-set.jpg" }, 
  { id: "cake-topper", name: "توبر كيك أكريليك", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/cake-topper.jpg" },
  { id: "crystal-bouquet", name: "بوكيه كريستال", category: "بوكيهات وورد", note: "", price: null, from: false, img: "assets/photos/crystal-bouquet.jpg" },
  { id: "name-stand", name: "ستاند اسم أكريليك", category: "ديكور وتعليقات ومراوح", note: "", price: null, from: false, img: "assets/photos/name-stand.jpg" },
  { id: "red-bouquet", name: "بوكيه ورد أحمر", category: "بوكيهات وورد", note: "", price: null, from: false, img: "assets/photos/red-bouquet.jpg" },
  { id: "sunflower-frame", name: "برواز عباد شمس", category: "براويز وكتب ودعوات", note: "", price: null, from: false, img: "assets/photos/sunflower-frame.jpg" }
];

const CART_KEY = "gogo-cart-v1";
const NOTE_KEY = "gogo-note-v1";
const NOTE_MAX = 400;
const ALL = "الكل";

let PRODUCTS = DEFAULT_PRODUCTS.slice();
let BY_ID = {};
let CATEGORIES = [];

function rebuildIndex() {
  BY_ID = {};
  PRODUCTS.forEach(function (product) { BY_ID[product.id] = product; });
  CATEGORIES = [];
  PRODUCTS.forEach(function (product) {
    if (product.category && CATEGORIES.indexOf(product.category) === -1) CATEGORIES.push(product.category);
  });
}

rebuildIndex();

/* ---------- أدوات ---------- */

function arabicDigits(value) {
  return String(value).replace(/[0-9]/g, function (digit) {
    return "٠١٢٣٤٥٦٧٨٩"[Number(digit)];
  });
}

function formatMoney(value) {
  return arabicDigits(Math.round(value).toLocaleString("en-US")) + " ج.م";
}

function priceText(product) {
  if (typeof product.price !== "number") return "السعر عند الطلب";
  return (product.from ? "يبدأ من " : "") + formatMoney(product.price);
}

function countText(count) {
  if (count === 1) return "قطعة واحدة";
  if (count === 2) return "قطعتين";
  if (count <= 10) return arabicDigits(count) + " قطع";
  return arabicDigits(count) + " قطعة";
}

/* بحث عربي: نشيل التشكيل ونوحّد الألف والياء والتاء المربوطة */
function normalize(text) {
  return String(text || "")
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

/* ---------- السلة ---------- */

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const data = raw ? JSON.parse(raw) : {};
    const cart = {};
    Object.keys(data || {}).forEach(function (id) {
      const qty = parseInt(data[id], 10);
      if (BY_ID[id] && qty > 0) cart[id] = qty;
    });
    return cart;
  } catch (error) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(CART));
  } catch (error) {
    /* التخزين مش متاح — السلة هتفضل شغالة في الصفحة الحالية بس */
  }
}

function loadNote() {
  try {
    return String(localStorage.getItem(NOTE_KEY) || "").slice(0, NOTE_MAX);
  } catch (error) {
    return "";
  }
}

function saveNote() {
  try {
    if (ORDER_NOTE) localStorage.setItem(NOTE_KEY, ORDER_NOTE);
    else localStorage.removeItem(NOTE_KEY);
  } catch (error) {
    /* نفس الكلام: الملاحظة هتفضل في الصفحة الحالية بس */
  }
}

let CART = loadCart();
let ORDER_NOTE = loadNote();

function cartCount(cart) {
  return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
}

function cartMoney(cart) {
  const ids = Object.keys(cart);
  const priced = ids.filter(function (id) { return typeof BY_ID[id].price === "number"; });
  const total = priced.reduce(function (sum, id) { return sum + BY_ID[id].price * cart[id]; }, 0);
  return {
    ids: ids,
    pricedCount: priced.length,
    hasUnpriced: ids.length > priced.length,
    hasFrom: priced.some(function (id) { return BY_ID[id].from; }),
    total: total
  };
}

function totalText(cart) {
  const info = cartMoney(cart);
  if (!info.ids.length) return "";
  if (!info.pricedCount) return "الإجمالي: السعر عند الطلب";
  let text = "الإجمالي: " + (info.hasFrom ? "يبدأ من " : "") + formatMoney(info.total);
  if (info.hasUnpriced) text += " (+ قطع بسعر يُحدَّد عند الطلب)";
  return text;
}

/* ---------- رسالة واتساب ---------- */

function buildOrderMessage(cart, note) {
  const ids = Object.keys(cart);
  if (!ids.length) return WHATSAPP_MESSAGE;

  const lines = ids.map(function (id) {
    const product = BY_ID[id];
    const qty = cart[id];
    let linePrice;
    if (typeof product.price !== "number") {
      linePrice = "السعر عند الطلب";
    } else {
      linePrice = (product.from ? "يبدأ من " : "") + formatMoney(product.price * qty);
    }
    return "• " + product.name + " × " + arabicDigits(qty) + " — " + linePrice;
  });

  let text = "أهلاً gogo Designs، عندي طلب:\n" + lines.join("\n") + "\n" + totalText(cart);
  const extra = String(note || "").trim();
  if (extra) text += "\n\nالاسم / التاريخ / الألوان:\n" + extra;
  return text;
}

function waUrl(message) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
}

function openWhatsApp(event) {
  if (event) event.preventDefault();
  window.open(waUrl(buildOrderMessage(CART, ORDER_NOTE)), "_blank", "noopener");
}

/* ---------- رسم المنتجات ---------- */

function placeholderBox() {
  const box = el("div", "ph");
  box.appendChild(el("span", null, "[صورة المنتج]"));
  box.appendChild(el("small", null, "١:١"));
  return box;
}

function productImage(product) {
  if (!product.img) return placeholderBox();
  const img = document.createElement("img");
  img.src = product.img;
  img.alt = product.name;
  img.loading = "lazy";
  img.width = 600;
  img.height = 600;
  if (product.pos) img.style.objectPosition = product.pos;
  img.addEventListener("error", function () {
    /* لو صورة درايف مش راضية تفتح، بنجرب اللينك التاني قبل ما نحط المربع الفاضي */
    if (product.img2 && !img.dataset.retried) {
      img.dataset.retried = "1";
      img.src = product.img2;
      return;
    }
    img.replaceWith(placeholderBox());
  });
  return img;
}

function productCard(product) {
  const card = el("article", "card");

  const media = el("button", "card-media");
  media.type = "button";
  media.setAttribute("data-open", product.id);
  media.setAttribute("aria-label", "تفاصيل " + product.name);
  media.appendChild(productImage(product));
  card.appendChild(media);

  const name = el("button", "card-name", product.name);
  name.type = "button";
  name.setAttribute("data-open", product.id);
  card.appendChild(name);

  const meta = el("div", "card-meta");
  meta.appendChild(el("span", "card-price", priceText(product)));
  const details = el("button", "card-details", "التفاصيل");
  details.type = "button";
  details.setAttribute("data-open", product.id);
  meta.appendChild(details);
  card.appendChild(meta);

  const add = el("button", "card-add", "أضف للسلة");
  add.type = "button";
  add.setAttribute("data-add", product.id);
  card.appendChild(add);

  return card;
}

/* ---------- فلترة وبحث ---------- */

let activeCategory = ALL;
let query = "";

function matches(product) {
  if (activeCategory !== ALL && product.category !== activeCategory) return false;
  if (!query) return true;
  const haystack = normalize([product.name, product.category, product.note].join(" "));
  return query.split(" ").every(function (word) { return haystack.indexOf(word) !== -1; });
}

function renderChips() {
  const box = document.getElementById("chips");
  if (!box) return;
  box.innerHTML = "";
  [ALL].concat(CATEGORIES).forEach(function (category) {
    const chip = el("button", "chip", category);
    chip.type = "button";
    chip.setAttribute("aria-pressed", category === activeCategory ? "true" : "false");
    chip.addEventListener("click", function () {
      activeCategory = category;
      renderChips();
      renderProducts();
    });
    box.appendChild(chip);
  });
}

function renderProducts() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const list = PRODUCTS.filter(matches);
  list.forEach(function (product) { grid.appendChild(productCard(product)); });

  const empty = document.getElementById("empty");
  if (empty) empty.hidden = list.length > 0;

  const results = document.getElementById("results");
  if (results) {
    results.textContent = list.length === PRODUCTS.length
      ? "كل القطع — " + arabicDigits(PRODUCTS.length) + " قطعة"
      : arabicDigits(list.length) + " من " + arabicDigits(PRODUCTS.length) + " قطعة";
  }

  const reset = document.getElementById("results-reset");
  if (reset) reset.hidden = !(query || activeCategory !== ALL);

  syncAddButtons();
}

function syncAddButtons() {
  document.querySelectorAll("[data-add]").forEach(function (button) {
    const id = button.getAttribute("data-add");
    const inCart = !!CART[id];
    button.classList.toggle("is-in", inCart);
    button.textContent = inCart ? "في السلة · زوّد" : "أضف للسلة";
  });
}

function renderExtraNotes() {
  const list = document.querySelector(".notes");
  if (!list) return;
  EXTRA_NOTES.forEach(function (text) {
    const line = String(text || "").trim();
    if (!line) return;
    list.appendChild(el("li", null, line));
  });
}

/* ---------- النوافذ (تفاصيل القطعة والسلة) ---------- */

let lastFocus = null;
let openSheetId = null;

function setBackgroundInert(on) {
  [".site-header", "main", ".site-footer", ".cart-bar"].forEach(function (selector) {
    const node = document.querySelector(selector);
    if (!node) return;
    if (on) node.setAttribute("inert", "");
    else node.removeAttribute("inert");
  });
}

function openSheet(id) {
  const sheet = document.getElementById(id);
  if (!sheet) return;
  lastFocus = document.activeElement;
  sheet.hidden = false;
  openSheetId = id;
  document.body.classList.add("sheet-open");
  setBackgroundInert(true);
  const focusTarget = sheet.querySelector(".sheet-close");
  if (focusTarget) focusTarget.focus();
}

function closeSheet() {
  if (!openSheetId) return;
  const sheet = document.getElementById(openSheetId);
  if (sheet) sheet.hidden = true;
  openSheetId = null;
  document.body.classList.remove("sheet-open");
  setBackgroundInert(false);
  if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === "function") {
    lastFocus.focus();
  }
  lastFocus = null;
}

let openProductId = null;

function openProduct(id) {
  const product = BY_ID[id];
  if (!product) return;
  openProductId = id;

  const cat = document.getElementById("pd-cat");
  if (cat) cat.textContent = product.category || "gogo Designs";

  const media = document.getElementById("pd-media");
  if (media) {
    media.innerHTML = "";
    const img = document.createElement("img");
    if (product.img) {
      img.src = product.img;
      img.alt = product.name;
      if (product.pos) img.style.objectPosition = product.pos;
      img.addEventListener("error", function () {
        if (product.img2 && !img.dataset.retried) {
          img.dataset.retried = "1";
          img.src = product.img2;
          return;
        }
        img.replaceWith(placeholderBox());
      });
    }
    if (product.img) media.appendChild(img);
    else media.appendChild(placeholderBox());
  }

  const title = document.getElementById("pd-title");
  if (title) title.textContent = product.name;

  const price = document.getElementById("pd-price");
  if (price) price.textContent = priceText(product);

  const add = document.getElementById("pd-add");
  if (add) add.textContent = CART[id] ? "في السلة · زوّد" : "أضف للسلة";

  const ask = document.getElementById("pd-ask");
  if (ask) ask.href = waUrl("أهلاً gogo Designs، بستفسر عن: " + product.name + ".");

  openSheet("product-sheet");
}

/* ---------- رسم السلة ---------- */

function renderCart() {
  const count = cartCount(CART);
  const info = cartMoney(CART);

  syncAddButtons();

  const badge = document.getElementById("cart-badge");
  if (badge) {
    badge.textContent = arabicDigits(count);
    badge.hidden = count === 0;
  }
  const badgeText = document.getElementById("cart-badge-text");
  if (badgeText) badgeText.textContent = count ? "السلة: " + countText(count) : "السلة فاضية";

  const bar = document.getElementById("cart-bar");
  if (bar) bar.hidden = count === 0;
  document.body.classList.toggle("has-cart", count > 0);

  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = countText(count);

  const totalEl = document.getElementById("cart-total");
  if (totalEl) totalEl.textContent = totalText(CART);

  const noteEl = document.getElementById("cart-note");
  if (noteEl) {
    noteEl.hidden = !(info.pricedCount && info.hasUnpriced);
    noteEl.textContent = "+ قطع بسعر يُحدَّد عند الطلب";
  }

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    link.href = waUrl(buildOrderMessage(CART, ORDER_NOTE));
  });

  const sheet = document.getElementById("cart-sheet");
  if (sheet && !sheet.hidden) renderSheet(CART);
}

function renderSheet(cart) {
  const list = document.getElementById("cart-lines");
  if (!list) return;
  list.innerHTML = "";

  const ids = Object.keys(cart);
  const empty = document.getElementById("cart-empty");
  if (empty) empty.hidden = ids.length > 0;

  ids.forEach(function (id) {
    const product = BY_ID[id];
    const qty = cart[id];

    const line = el("li", "cart-line");

    if (product.img) {
      const thumb = document.createElement("img");
      thumb.className = "cart-line-thumb";
      thumb.src = product.img;
      thumb.alt = "";
      thumb.width = 54;
      thumb.height = 54;
      line.appendChild(thumb);
    } else {
      line.appendChild(el("div", "cart-line-thumb"));
    }

    const info = el("div");
    info.appendChild(el("p", "cart-line-name", product.name));
    info.appendChild(el("p", "cart-line-price", typeof product.price === "number"
      ? (product.from ? "يبدأ من " : "") + formatMoney(product.price * qty)
      : "السعر عند الطلب"));
    line.appendChild(info);

    const qtyBox = el("div", "cart-qty");
    const dec = el("button", null, "-");
    dec.type = "button";
    dec.setAttribute("data-dec", id);
    dec.setAttribute("aria-label", "قلّل " + product.name);
    const qtyText = el("span", null, arabicDigits(qty));
    const inc = el("button", null, "+");
    inc.type = "button";
    inc.setAttribute("data-inc", id);
    inc.setAttribute("aria-label", "زوّد " + product.name);
    qtyBox.appendChild(dec);
    qtyBox.appendChild(qtyText);
    qtyBox.appendChild(inc);
    line.appendChild(qtyBox);

    const remove = el("button", "cart-remove", "امسح");
    remove.type = "button";
    remove.setAttribute("data-remove", id);
    remove.setAttribute("aria-label", "امسح " + product.name);
    line.appendChild(remove);

    list.appendChild(line);
  });

  const totalEl = document.getElementById("cart-sheet-total");
  if (totalEl) totalEl.textContent = totalText(cart);
}

/* بعد كل ضغطة جوه السلة الأزرار بتتعمل من جديد، فبنرجّع التركيز لنفس الزرار */
function focusAfterChange(selector) {
  const sheet = document.getElementById("cart-sheet");
  if (!sheet || sheet.hidden) return;
  const target = document.querySelector("#cart-lines " + selector)
    || document.querySelector("#cart-lines .cart-qty button")
    || document.getElementById("cart-close");
  if (target) target.focus();
}

function syncNoteField() {
  const field = document.getElementById("order-note");
  if (field && field.value !== ORDER_NOTE) field.value = ORDER_NOTE;
}

/* ---------- التعديل على السلة ---------- */

function afterCartChange() {
  if (!Object.keys(CART).length && ORDER_NOTE) {
    ORDER_NOTE = "";
    saveNote();
    syncNoteField();
  }
  saveCart();
  renderCart();
}

function addItem(id, quiet) {
  if (!BY_ID[id]) return;
  CART[id] = (CART[id] || 0) + 1;
  saveCart();
  renderCart();
  if (!quiet) toast("تمت الإضافة للسلة: " + BY_ID[id].name);
}

function changeItem(id, delta) {
  if (!BY_ID[id]) return;
  const next = (CART[id] || 0) + delta;
  if (next > 0) CART[id] = next;
  else delete CART[id];
  afterCartChange();
  focusAfterChange(delta > 0 ? '[data-inc="' + id + '"]' : '[data-dec="' + id + '"]');
}

function removeItem(id) {
  delete CART[id];
  afterCartChange();
  focusAfterChange(".cart-remove");
}

/* ---------- توست ---------- */

let toastTimer = null;

function toast(message) {
  const box = document.getElementById("toast");
  if (!box) return;
  box.textContent = message;
  box.classList.add("is-on");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { box.classList.remove("is-on"); }, 2200);
}

/* ---------- نسخ الطلب ---------- */

function copyOrder() {
  const text = buildOrderMessage(CART, ORDER_NOTE);
  const done = function () { toast("تم نسخ الطلب"); };
  const fallback = function () {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); }
    catch (error) { toast("مش قادر أنسخ، اختار النص بإيدك"); }
    document.body.removeChild(area);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else {
    fallback();
  }
}

/* ============================================================
   🟢 الأسعار والصور من شيت جوجل
   المنتجات بتتقرا من شيت جوجل، فتعديل السعر أو الصورة مش محتاج
   كود ولا نشر جديد. لو الشيت اتقفل أو النت وقع، الموقع بيكمّل
   بالبيانات اللي تحت (DEFAULT_PRODUCTS) زي ما هي، ومش بيقف.
   ============================================================ */
const SHEET_ID = "1nkWpUuV98juMsDx-2mQpKyYlJFSxdwh-BTsOo0Yh6v0";
const SHEET_PRODUCTS_GID = "1182279925";
const SHEET_SETTINGS_GID = "834503755";
const SHEET_TIMEOUT_MS = 6000;

function sheetText(value) {
  return value == null ? "" : String(value).trim();
}

/* أرقام عربية أو إنجليزية — بنحوّلها كلها لأرقام إنجليزية */
function sheetDigits(text) {
  return String(text == null ? "" : text).replace(/[٠-٩]/g, function (digit) {
    return String("٠١٢٣٤٥٦٧٨٩".indexOf(digit));
  });
}

/* السعر: رقم، أو فاضي يعني "السعر عند الطلب" */
function sheetPrice(value) {
  if (typeof value === "number") return value > 0 ? value : null;
  const match = sheetDigits(value).replace(/[,\s]/g, "").match(/\d+(?:\.\d+)?/);
  if (!match) return null;
  const number = parseFloat(match[0]);
  return number > 0 ? number : null;
}

function sheetYes(value) {
  return /^(نعم|ايوه|أيوه|yes|true|1|✓)$/i.test(sheetText(value));
}

/* بنطلّع كود الصورة من لينك درايف؛ لو اللينك مش درايف بنرجّع فاضي */
function sheetDriveId(value) {
  const raw = sheetText(value);
  if (!raw) return "";
  const match = raw.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^#]*?\bid=)([A-Za-z0-9_-]{20,})/)
    || raw.match(/docs\.google\.com\/[^\s]*[?&]id=([A-Za-z0-9_-]{20,})/);
  return match ? match[1] : "";
}

/* لينك درايف العادي بنحوّله للينك صورة تفتح في المتصفح */
function sheetImage(value) {
  const raw = sheetText(value);
  if (!raw) return "";
  const id = sheetDriveId(raw);
  if (!id) return raw;
  return "https://drive.google.com/thumbnail?id=" + id + "&sz=w1200";
}

function sheetSlug(text) {
  return "p-" + normalize(text).replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
}

/* الشيت بيرجع جدول (gviz) — بنحوّله لصفوف بأسماء الأعمدة */
function sheetRows(payload) {
  if (!payload || payload.status !== "ok" || !payload.table) return null;
  const table = payload.table;
  const labels = (table.cols || []).map(function (col) { return sheetText(col && col.label); });
  return (table.rows || []).map(function (row) {
    const cells = row.c || [];
    const out = {};
    labels.forEach(function (label, index) {
      if (!label) return;
      const cell = cells[index];
      if (!cell) { out[label] = ""; return; }
      out[label] = cell.v == null ? (cell.f == null ? "" : cell.f) : cell.v;
    });
    return out;
  });
}

/* بنقرا الشيت بسكريبت (JSONP) مش fetch، عشان مفيش مشكلة CORS */
let sheetRequestSeq = 0;

function loadSheetTab(gid, onDone) {
  const callback = "__gogoSheet" + (++sheetRequestSeq);
  const script = document.createElement("script");
  let settled = false;
  const timer = setTimeout(function () { finish(null); }, SHEET_TIMEOUT_MS);

  function finish(rows) {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    try { delete window[callback]; } catch (error) { window[callback] = undefined; }
    if (script.parentNode) script.parentNode.removeChild(script);
    onDone(rows);
  }

  window[callback] = function (payload) { finish(sheetRows(payload)); };
  script.onerror = function () { finish(null); };
  script.src = "https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/gviz/tq"
    + "?gid=" + gid
    + "&tqx=out:json;responseHandler:" + callback
    + "&headers=1&_=" + Date.now();
  document.head.appendChild(script);
}

function productFromSheet(row) {
  const name = sheetText(row["الاسم"]);
  if (!name) return null;
  if (sheetYes(row["مخفي"])) return null;
  return {
    id: sheetText(row["الكود"]) || sheetSlug(name),
    name: name,
    category: sheetText(row["القسم"]) || "منتجات",
    note: sheetText(row["ملاحظة"]),
    price: sheetPrice(row["السعر"]),
    from: sheetYes(row["يبدأ من"]),
    img: sheetImage(row["الصورة"]),
    img2: sheetDriveId(row["الصورة"])
      ? "https://lh3.googleusercontent.com/d/" + sheetDriveId(row["الصورة"]) + "=w1200"
      : "",
    pos: sheetText(row["ضبط الصورة"]) || undefined
  };
}

/* لو الشيت رجع منتجات سليمة، بنستبدل بيها ونرسم من جديد */
function useSheetProducts(rows) {
  const list = (rows || []).map(productFromSheet).filter(Boolean);
  if (!list.length) return false;

  const seen = {};
  list.forEach(function (product) {
    if (seen[product.id]) product.id = product.id + "-" + (++seen[product.id]);
    else seen[product.id] = 1;
  });

  PRODUCTS = list;
  rebuildIndex();
  if (CATEGORIES.indexOf(activeCategory) === -1) activeCategory = ALL;
  Object.keys(CART).forEach(function (id) { if (!BY_ID[id]) delete CART[id]; });
  saveCart();
  renderChips();
  renderProducts();
  renderCart();
  return true;
}

function useSheetSettings(rows) {
  (rows || []).forEach(function (row) {
    const key = sheetText(row["الإعداد"]);
    const value = sheetText(row["القيمة"]);
    if (!key) return;
    if (key === "رقم واتساب الطلبات") {
      const digits = sheetDigits(value).replace(/\D/g, "");
      if (digits.length >= 8) WHATSAPP_NUMBER = digits;
    } else if (key === "رسالة الاستفسار الافتراضية" && value) {
      WHATSAPP_MESSAGE = value;
    }
  });
}

function loadSheet() {
  loadSheetTab(SHEET_SETTINGS_GID, function (rows) {
    if (!rows) return;
    useSheetSettings(rows);
    renderCart();
  });
  loadSheetTab(SHEET_PRODUCTS_GID, function (rows) {
    if (!rows) return;
    useSheetProducts(rows);
  });
}

/* ---------- التشغيل ---------- */

(function () {
  renderChips();
  renderProducts();
  renderExtraNotes();

  const grid = document.getElementById("work-grid");
  if (grid) {
    grid.addEventListener("click", function (event) {
      const open = event.target.closest("[data-open]");
      const add = event.target.closest("[data-add]");
      if (open) openProduct(open.getAttribute("data-open"));
      else if (add) addItem(add.getAttribute("data-add"));
    });
  }

  const search = document.getElementById("search-input");
  const clear = document.getElementById("search-clear");
  if (search) {
    search.addEventListener("input", function () {
      query = normalize(search.value);
      if (clear) clear.hidden = !search.value;
      renderProducts();
    });
  }
  if (clear && search) {
    clear.addEventListener("click", function () {
      search.value = "";
      query = "";
      clear.hidden = true;
      renderProducts();
      search.focus();
    });
  }

  const reset = document.getElementById("results-reset");
  if (reset) {
    reset.addEventListener("click", function () {
      activeCategory = ALL;
      query = "";
      if (search) search.value = "";
      if (clear) clear.hidden = true;
      renderChips();
      renderProducts();
    });
  }

  document.querySelectorAll(".js-open-cart").forEach(function (button) {
    button.addEventListener("click", function () {
      renderSheet(CART);
      openSheet("cart-sheet");
    });
  });

  const cartSheet = document.getElementById("cart-sheet");
  if (cartSheet) {
    cartSheet.addEventListener("click", function (event) {
      const inc = event.target.closest("[data-inc]");
      const dec = event.target.closest("[data-dec]");
      const remove = event.target.closest("[data-remove]");
      if (inc) changeItem(inc.getAttribute("data-inc"), 1);
      else if (dec) changeItem(dec.getAttribute("data-dec"), -1);
      else if (remove) removeItem(remove.getAttribute("data-remove"));
      else if (event.target === cartSheet) closeSheet();
    });
  }

  const productSheet = document.getElementById("product-sheet");
  if (productSheet) {
    productSheet.addEventListener("click", function (event) {
      if (event.target === productSheet) closeSheet();
    });
  }

  document.querySelectorAll(".sheet-close").forEach(function (button) {
    button.addEventListener("click", closeSheet);
  });

  const pdAdd = document.getElementById("pd-add");
  if (pdAdd) {
    pdAdd.addEventListener("click", function () {
      if (!openProductId) return;
      addItem(openProductId);
      pdAdd.textContent = "في السلة · زوّد";
    });
  }

  const pdAsk = document.getElementById("pd-ask");
  if (pdAsk) {
    pdAsk.addEventListener("click", function (event) {
      if (openProductId && BY_ID[openProductId]) {
        event.preventDefault();
        window.open(waUrl("أهلاً gogo Designs، بستفسر عن: " + BY_ID[openProductId].name + "."), "_blank", "noopener");
      }
    });
  }

  const copy = document.getElementById("copy-order");
  if (copy) copy.addEventListener("click", copyOrder);

  const noteField = document.getElementById("order-note");
  if (noteField) {
    noteField.value = ORDER_NOTE;
    noteField.addEventListener("input", function () {
      ORDER_NOTE = noteField.value.slice(0, NOTE_MAX);
      saveNote();
    });
  }

  /* لو الزبون فاتح الموقع في تابين، السلة تفضل متزامنة */
  window.addEventListener("storage", function (event) {
    if (event.key !== null && event.key !== CART_KEY && event.key !== NOTE_KEY) return;
    CART = loadCart();
    ORDER_NOTE = loadNote();
    syncNoteField();
    renderCart();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeSheet();
  });

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    link.addEventListener("click", openWhatsApp);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderCart();

  /* أول رسم بيحصل بالبيانات الافتراضية فورًا، وبعدين بنحاول نقرا
     الشيت؛ لو رجع بيانات سليمة بنرسم تاني بيها. لو فشل، الصفحة
     بتفضل زي ما هي ومفيش حاجة بتقف. */
  loadSheet();
})();
