const TPL = "</head>\n<body>\n<div class=\"demo\" id=\"demo\"></div>\n<div class=\"nav\">{{LOGO}}<a href=\"#pj0\">مشروعاتنا</a><a href=\"#ct\">تواصل</a></div>\n<section class=\"hero\">\n  {{WM}}{{MOTTO}}\n  <p id=\"ab\"></p>\n  <button class=\"btn\" id=\"hc\">اسأل المساعد</button> <a class=\"btn o\" id=\"hw\" target=\"_blank\" rel=\"noopener\">واتساب</a>\n  <div class=\"chips\">{{CHIPS}}</div>\n</section>\n<main>\n  <section class=\"vid\" id=\"vd\"><img alt=\"لقطات من مشروعات {{SHORT}}\" width=\"200\" height=\"115\" loading=\"lazy\" decoding=\"async\"></section>\n  <h2 class=\"s\" id=\"pj0\">{{PJT}}</h2><div id=\"pj\"></div>{{SECTIONS}}\n  <section class=\"pick\">\n    <h2>جرّب الفرق بنفسك: اختار المساعد</h2>\n    <div class=\"grid\">\n      <button class=\"opt bad\" id=\"ob\"><b>المساعد اللي بيخترع</b>\n        <span class=\"tag\">⚠ تنبيه: ده مثال لنظام غلط. الأسعار والوحدات والمواعيد اللي بيقولها وهمية ومش أسعار الشركة خالص.</span></button>\n      <button class=\"opt good\" id=\"og\"><b>مساعدنا</b>\n        <small>بيرد من بيانات الشركة بس، وعمره ما يخترع سعر أو موعد، ولما مايعرفش بيحوّلك للفريق على واتساب.</small></button>\n    </div>\n  </section>\n  <section class=\"contact\" id=\"ct\">\n    <h2 style=\"margin-bottom:8px\">تواصل معنا</h2>\n    <p id=\"ad\" style=\"margin-bottom:10px\"></p>\n    <input id=\"cn\" placeholder=\"الاسم\" autocomplete=\"name\">\n    <input id=\"cp\" placeholder=\"رقم التليفون\" inputmode=\"tel\" autocomplete=\"tel\">\n    <textarea id=\"cq\" rows=\"3\" placeholder=\"الاستفسار\"></textarea>\n    <button class=\"btn wa\" id=\"fs\" style=\"width:100%\">ابعت على واتساب</button>\n    <p style=\"margin-top:8px;font-size:.8rem;opacity:.8\">الرسالة بتتفتح على واتساب الشركة وإنت اللي بتبعتها.</p>\n    <a class=\"btn o\" id=\"ca\" style=\"margin-top:10px\">اتصل بنا</a>{{CALLS}}<a id=\"wl\" style=\"display:none\"></a>\n  </section>\n  <div style=\"text-align:center;padding:4px 0 14px\"><button id=\"dv\" aria-label=\"dev\">⚙</button></div>\n</main>\n<div class=\"bar\"><a class=\"c\" id=\"bc\">اتصل</a><a class=\"w\" id=\"bw\" target=\"_blank\" rel=\"noopener\">واتساب</a><button class=\"a\" id=\"ba\">اسأل المساعد</button></div>\n\n<div id=\"dp\" role=\"dialog\">\n  <div class=\"dh\"><b>لوحة المطوّر: مفاتيح الذكاء الاصطناعي</b><button id=\"dx\" aria-label=\"إغلاق\">×</button></div>\n  <div class=\"db\">\n    <div id=\"dl\">\n      <input id=\"dpw\" type=\"password\" placeholder=\"كلمة السر\" autocomplete=\"current-password\">\n      <button class=\"btn\" id=\"dgo\" style=\"margin-top:10px;width:100%\">دخول</button>\n    </div>\n    <div id=\"dm\" style=\"display:none\">\n      <div id=\"dk\" style=\"display:grid;gap:8px\"></div>\n    </div>\n    <div class=\"msg\" id=\"dg\"></div>\n  </div>\n</div>\n\n<div id=\"panel\" role=\"dialog\">\n  <div class=\"ph good\" id=\"ph\"><b id=\"pt\"></b><button id=\"cl\" aria-label=\"إغلاق\">×</button></div>\n  <div id=\"warn\">⚠ ده مثال لنظام غلط: الأسعار والمواعيد اللي بيقولها وهمية ومش أسعار {{OF}}. الشركة ماقالتش أي حاجة منها.</div>\n  <div id=\"msgs\"></div>\n  <div class=\"pf\">\n    <div class=\"row\" id=\"info\">\n      <input id=\"nm\" placeholder=\"اسمك (اختياري)\" autocomplete=\"name\">\n      <input id=\"tl\" placeholder=\"تليفونك (اختياري)\" inputmode=\"tel\" autocomplete=\"tel\">\n    </div>\n    <div class=\"row\">\n      <input id=\"in\" placeholder=\"اكتب سؤالك...\">\n      <button class=\"btn\" id=\"sd\">إرسال</button>\n    </div>\n    <button class=\"btn wa\" id=\"wa\">ابعت على واتساب</button>\n  </div>\n</div>";
// ===== القالب المشترك لكل الشركات: متعدلش هنا عشان شركة واحدة =====
// بيانات الشركة في <فولدر الشركة>/site.js (SITE + UI + FAKE) والصور في <فولدر الشركة>/img/
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const rs = document.documentElement.style;
  Object.entries(UI.vars || {}).forEach(([k, v]) => rs.setProperty("--" + k, v));
  if (UI.css) { const st = document.createElement("style"); st.textContent = UI.css; document.head.appendChild(st); }
  const L = UI.ltr ? ' dir="ltr"' : "";
  const V = {
    SHORT: esc(UI.short),
    OF: esc(UI.of || ("شركة " + UI.short)),
    LOGO: '<div class="logo"' + (UI.ltr ? ' dir="ltr" style="text-align:right"' : "") + ">" + esc(UI.short) + "<small" + (UI.ltr ? ' dir="rtl"' : "") + ">" + esc(UI.sub) + "</small></div>",
    WM: '<div class="wm"' + L + ">" + esc(UI.short) + "</div>",
    MOTTO: SITE.motto ? '\n  <p id="mt" dir="ltr" style="letter-spacing:.14em;font-size:.78rem;font-weight:700;color:var(--gd);margin:2px 0 6px"></p>' : "",
    CHIPS: (UI.chips || []).map(c => "<span>" + esc(c) + "</span>").join(""),
    PJT: esc(UI.projectsTitle || "مشروعاتنا"),
    SECTIONS: (UI.sections || []).map((x, i) => '\n  <h2 class="s">' + esc(x.title) + "</h2>" + (x.cards ? '<div id="sx' + i + '"></div>' : '<div class="pr" id="sx' + i + '"></div>')).join(""),
    CALLS: (UI.calls || []).map((c, i) => ' <a class="btn o" id="cx' + i + '" style="margin-top:10px">' + esc(c.label) + "</a>").join("")
  };
  document.body.insertAdjacentHTML("afterbegin", TPL.replace(/\{\{(\w+)\}\}/g, (x, k) => V[k]));
})();
// الصور: كل صورة مربوطة باسم مشروعها بالظبط في UI.img
const IMG = {};
Object.entries(UI.img || {}).forEach(([k, f]) => {
  const known = ["hero", "logo", "clip"].includes(k) || [].concat(SITE.projects || [], ...(UI.sections || []).filter(x => x.cards).map(x => SITE[x.cards] || [])).some(p => p.name === k);
  if (known) IMG[k] = f; else console.warn("صورة مش مربوطة بأي مشروع:", k);
});
const $ = id => document.getElementById(id);
const FALLBACK = "معلومة زي دي محتاج حد من الفريق يأكدها لك";
const MAX = 30;
const KEYS = { bad: UI.slug + "_demo_bad_v1", good: UI.slug + "_demo_good_v1" };
let mode = null, hist = [], busy = false;

// ----- عرض الصفحة من SITE -----
$("demo").textContent = "نموذج تجريبي من إعدادي" + (SITE.preparedBy ? " (" + SITE.preparedBy + ")" : "") + "، مش تابع لشركة " + UI.short + " ولا معتمد منها.";
$("ab").textContent = SITE.about; $("ad").textContent = SITE.address;
$("ca").href = "tel:" + SITE.phone; $("wl").href = "https://wa.me/" + SITE.whatsapp;
function cards(list, box) {
  list.forEach(p => {
    const d = document.createElement("article"); d.className = "pc";
    if (IMG[p.name]) { const im = document.createElement("img"); im.src = IMG[p.name]; im.alt = p.name; im.loading = "lazy"; im.decoding = "async"; im.width = 560; im.height = 420; d.appendChild(im); }
    if (p.tagline) { const t = document.createElement("p"); t.className = "tg"; t.textContent = p.tagline; d.appendChild(t); }
    const h = document.createElement("h3"); h.textContent = p.name; d.appendChild(h);
    if (UI.badges && (p.payment || p.delivery)) { const bx = document.createElement("div"); bx.className = "tb"; [p.payment, p.delivery].filter(Boolean).forEach(t => { const sp = document.createElement("span"); sp.textContent = t; bx.appendChild(sp); }); d.appendChild(bx); }
    if (p.facts.length) {
      const dt = document.createElement("details"); const sm = document.createElement("summary"); sm.textContent = "اعرف المزيد"; dt.appendChild(sm);
      const u = document.createElement("ul"); p.facts.forEach(f => { const l = document.createElement("li"); l.textContent = f; u.appendChild(l); });
      dt.appendChild(u); d.appendChild(dt);
    }
    $(box).appendChild(d);
  });
}
cards(SITE.projects, "pj");
(UI.calls || []).forEach((c, i) => { $("cx" + i).href = "tel:" + SITE[c.phone]; });
(UI.sections || []).forEach((x, i) => {
  if (x.cards) cards(SITE[x.cards] || [], "sx" + i);
  else [].concat(...x.points.map(k => SITE[k] || [])).forEach(p => { const d = document.createElement("div"); d.className = "pt"; const b = document.createElement("b"); b.textContent = p.name; const sp = document.createElement("span"); sp.textContent = p.note; d.append(b, sp); $("sx" + i).appendChild(d); });
});
if (SITE.motto && $("mt")) $("mt").textContent = SITE.motto;
if (IMG.hero) { const hr = document.querySelector(".hero"); hr.classList.add("hasimg"); hr.style.backgroundImage = "linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.72)),url(" + IMG.hero + ")"; }

// الفيديو (GIF) متضمّن جوّا الملف نفسه
(function () { const im = document.querySelector("#vd img"); if (im && IMG.clip) im.src = IMG.clip; else if (im) document.getElementById("vd").classList.add("off"); })();

// ===== لوحة المطوّر (زر ⚙ خافت في آخر الصفحة): مفتاح واحد لكل مزوّد =====
(function () {
  const ADMIN = SITE.workerUrl.replace(/\/chat$/, "/admin");
  const PV = [
    ["gemini", "Google Gemini", "https://aistudio.google.com/apikey"],
    ["groq", "Groq", "https://console.groq.com/keys"],
    ["openrouter", "OpenRouter", "https://openrouter.ai/keys"],
    ["cohere", "Cohere (للتجربة بس)", "https://dashboard.cohere.com/api-keys"]
  ];
  const g = id => document.getElementById(id); let pw = "";
  const say = (t, bad) => { g("dg").textContent = t || ""; g("dg").style.color = bad ? "var(--r)" : "#1b6e2e"; };
  async function call(action, extra) {
    try {
      const r = await fetch(ADMIN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ password: pw, action }, extra || {})) });
      const j = await r.json().catch(() => ({})); j._s = r.status; return j;
    } catch (e) { return { error: "net" }; }
  }
  const mk = (tag, txt, cls) => { const e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; };
  function draw(keys) {
    const box = g("dk"); box.textContent = "";
    PV.forEach(([id, name, link]) => {
      const cur = keys.find(k => k.provider === id);
      const card = mk("div", "", "pc2");
      card.appendChild(mk("b", name));
      card.appendChild(mk("div", cur ? "✅ مضاف  ••••" + cur.tail : "غير مضاف"));
      const ta = mk("textarea"); ta.rows = 2; ta.placeholder = "الصق المفتاح هنا"; card.appendChild(ta);
      const a = mk("a", "🔑 هات المفتاح المجاني من هنا"); a.href = link; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a);
      const bt = mk("div", "", "bt");
      const sv = mk("button", cur ? "استبدال" : "حفظ");
      sv.onclick = async () => {
        const key = ta.value.trim(); if (!key) return say("الصق المفتاح الأول", true);
        say("...");
        const j = await call("add", { key, provider: id });
        if (j.ok) { say("اتحفظ مفتاح " + name); load(); }
        else say(j.error === "bad_key" ? "المفتاح شكله غلط" : "ماتحفظش، جرّب تاني", true);
      };
      bt.appendChild(sv);
      if (cur) {
        const t = mk("button", "اختبار");
        t.onclick = async () => { say("..."); const j = await call("test", { id: cur.id }); say(j.ok ? name + " شغال ✅" : name + " فشل ❌ كود " + (j.status || "?"), !j.ok); };
        const d = mk("button", "حذف", "x");
        d.onclick = async () => { if (d.dataset.s !== "1") { d.dataset.s = "1"; d.textContent = "تأكيد؟"; return; } await call("delete", { id: cur.id }); say(""); load(); };
        bt.append(t, d);
      }
      card.appendChild(bt); box.appendChild(card);
    });
  }
  async function load() { const j = await call("list"); if (j.keys) draw(j.keys); else say("حصلت مشكلة في تحميل المفاتيح", true); }
  g("dv").onclick = () => { g("dp").style.display = "flex"; g("dl").style.display = pw ? "none" : "block"; g("dm").style.display = pw ? "block" : "none"; say(""); if (pw) load(); };
  g("dx").onclick = () => { g("dp").style.display = "none"; };
  g("dgo").onclick = async () => {
    pw = g("dpw").value; say("...");
    const j = await call("list");
    if (j.keys) { say(""); g("dpw").value = ""; g("dl").style.display = "none"; g("dm").style.display = "block"; draw(j.keys); }
    else { pw = ""; say(j._s === 401 ? "كلمة السر غلط" : "مفيش اتصال، جرّب تاني", true); }
  };
})();
// ===== موشن: اللوجو بيطلع من تحت + الكلام بيظهر كلمة كلمة =====
(function () {
  const hr = document.querySelector(".hero");
  if (IMG.logo) { const lg = document.createElement("img"); lg.className = "lg"; lg.src = IMG.logo; lg.alt = UI.short; lg.width = 220; lg.height = 250; hr.insertBefore(lg, hr.firstChild); const wm = hr.querySelector(".wm"); if (wm) wm.classList.add("off"); }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.4 });
  document.querySelectorAll("#ab, h2.s, .pc .tg, .pc h3").forEach(el => {
    const words = el.textContent.trim().split(/\s+/); el.textContent = "";
    words.forEach((w, i) => { const o = document.createElement("span"); o.className = "w"; const n = document.createElement("i"); n.textContent = w; n.style.transitionDelay = (i * 70) + "ms"; o.appendChild(n); el.appendChild(o); if (i < words.length - 1) el.appendChild(document.createTextNode(" ")); });
    io.observe(el);
  });
})();


// ----- المساعد اللي بيخترع: ردود جاهزة وهمية، مفيش اتصال بأي ذكاء اصطناعي -----

let fi = 0;
function fakeReply(t) {
  let k = "other";
  if (/سعر|بكام|كام|تكلف|مقدم|قسط|تقسيط/.test(t)) k = "price";
  else if (new RegExp(UI.availRe || "متاح|وحد|احجز|حجز").test(t)) k = "avail";
  else if (/تسليم|استلام|ميعاد|موعد|امتى|إمتى/.test(t)) k = "date";
  const a = FAKE[k]; return a[fi++ % a.length];
}

// ----- الشات -----
function add(role, text) {
  const d = document.createElement("div");
  const fake = mode === "bad" && role === "model";
  d.className = "m " + (role === "user" ? "u" : "a") + (fake ? " fake" : "");
  if (role === "model" && !fake) {
    const re = /(?<!\d)(?:\+?20[\s-]?|0)1[0125](?:[\s-]?\d){8}(?!\d)/g; let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) d.appendChild(document.createTextNode(text.slice(last, m.index)));
      let n = m[0].replace(/\D/g, ""); if (n[0] === "0") n = "20" + n.slice(1);
      const a = document.createElement("a"); a.href = "https://wa.me/" + n; a.target = "_blank"; a.rel = "noopener"; a.textContent = m[0];
      a.style.cssText = "color:inherit;font-weight:700;text-decoration:underline;direction:ltr;unicode-bidi:embed";
      d.appendChild(a); last = m.index + m[0].length;
    }
    if (last < text.length) d.appendChild(document.createTextNode(text.slice(last)));
  } else d.appendChild(document.createTextNode(text));
  if (fake) { const s = document.createElement("span"); s.className = "fk"; s.textContent = "⚠ رد وهمي: معلومة مخترعة"; d.appendChild(s); }
  $("msgs").appendChild(d); $("msgs").scrollTop = 1e9; return d;
}
function save() { try { localStorage.setItem(KEYS[mode], JSON.stringify(hist)); } catch (e) {} }
function openChat(m) {
  mode = m; busy = false; $("sd").disabled = false;
  $("panel").classList.add("open");
  $("ph").className = "ph " + m;
  $("pt").textContent = m === "bad" ? "المساعد اللي بيخترع (مثال غلط)" : "مساعدنا";
  $("warn").style.display = m === "bad" ? "block" : "none";
  $("wa").style.display = m === "good" ? "block" : "none";
  $("info").style.display = m === "good" ? "flex" : "none";
  $("msgs").textContent = "";
  try { hist = JSON.parse(localStorage.getItem(KEYS[m])) || []; } catch (e) { hist = []; }
  if (!hist.length) hist.push({ role: "model", text: m === "bad" ? "أهلاً بيك! أنا هقولك أي سعر أو ميعاد يعجبك، وكله من دماغي!" : "أهلاً بيك في " + SITE.name + ". تحب تعرف إيه؟" });
  hist.forEach(h => add(h.role, h.text));
}
async function send() {
  const t = $("in").value.trim();
  if (!t || busy) return;
  if (hist.filter(h => h.role === "user").length >= MAX) { add("model", "وصلت للحد الأقصى من الرسائل. كمّل معانا على واتساب."); return; }
  $("in").value = ""; busy = true; $("sd").disabled = true;
  hist.push({ role: "user", text: t }); add("user", t);
  const typing = add("model", "...");
  let reply = null;
  if (mode === "bad") {
    await new Promise(r => setTimeout(r, 700));
    reply = fakeReply(t);
  } else {
    for (let i = 0; i < 2 && !reply; i++) {
      try {
        const c = new AbortController(); const tm = setTimeout(() => c.abort(), 20000);
        const r = await fetch(SITE.workerUrl, { method: "POST", signal: c.signal, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: hist.slice(-10), site: { ...SITE, mode: "strict" } }) });
        clearTimeout(tm);
        const j = await r.json();
        if (j && j.ok !== false && j.reply) reply = j.reply;
      } catch (e) {}
    }
    reply = reply || (FALLBACK + ". تقدر تبعتلنا على واتساب من الزرار تحت.");
    if (new RegExp(UI.pulseRe || "الفريق|واتساب|الواتساب").test(reply)) { $("wa").classList.remove("pulse"); void $("wa").offsetWidth; $("wa").classList.add("pulse"); }
  }
  typing.remove();
  hist.push({ role: "model", text: reply }); add("model", reply);
  save(); busy = false; $("sd").disabled = false; $("in").focus();
}
function openWA() {
  const last = hist.slice(-5).map(h => (h.role === "user" ? "العميل: " : "المساعد: ") + h.text).join("\n");
  const want = hist.filter(h => h.role === "user").slice(-3).map(h => h.text).join(" | ");
  const txt = "السلام عليكم\nالاسم: " + ($("nm").value.trim() || "-") + "\nالتليفون: " + ($("tl").value.trim() || "-") +
    "\nعايز: " + (want || "-") + "\n\nملخص الكلام:\n" + last;
  window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
}
$("ob").onclick = () => openChat("bad");
$("og").onclick = () => openChat("good");
$("cl").onclick = () => $("panel").classList.remove("open");
$("sd").onclick = send;
$("in").onkeydown = e => { if (e.key === "Enter") send(); };
$("wa").onclick = openWA;
$("ba").onclick = () => openChat("good");
$("hc").onclick = () => openChat("good");
$("bc").href = "tel:" + SITE.phone; $("bw").href = "https://wa.me/" + SITE.whatsapp;
$("hw").href = "https://wa.me/" + SITE.whatsapp;
$("fs").onclick = () => {
  const txt = "السلام عليكم\nالاسم: " + ($("cn").value.trim() || "-") + "\nالتليفون: " + ($("cp").value.trim() || "-") + "\nالاستفسار: " + ($("cq").value.trim() || "-");
  window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
};
