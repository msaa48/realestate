// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "جولدن للخدمات العقارية",
  "about": "جولدن للخدمات العقارية، خدمات عقارية ووحدات صغيرة في سوهاج.",
  "phone": "01205757145",
  "whatsapp": "201205757145",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "وحدات صغيرة",
      "tagline": "خدمات عقارية",
      "facts": [
        "وحدات صغيرة",
        "خدمات عقارية"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "جولدن",
  "sub": "خدمات عقارية — سوهاج",
  "chips": [
    "خدمات عقارية",
    "وحدات صغيرة"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#3B2F1A",
    "n2": "#28200F",
    "gd": "#E3B341",
    "bg": "#f5f5f4",
    "t": "#16120a",
    "h": "#544a38",
    "g2": "#E3B341",
    "lt": "#f3f3f1"
  },
  "sections": [],
  "slug": "golden",
  "img": {},
  "css": "@import url(https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap);.nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}body{background:var(--n)}main{margin:14px auto;background:#fff;border:2px solid var(--n2);padding:0 14px 6px;box-shadow:8px 8px 0 var(--gd);color:var(--t)}.hero{min-height:84vh;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:start}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}body{font-family:Tajawal,Cairo,sans-serif}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:24px}.btn{padding:11px 24px}.chips span{background:#ffffff22}main{display:flex;flex-direction:column}.pick{order:-3;margin-top:22px}.bar{background:#fff;box-shadow:none;border-top:3px solid var(--gd)}.bar .c{background:var(--n);color:#fff}.pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}",
  "theme": 8
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في وحدات صغيرة بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
    "الوحدة الكبيرة بـ 2,600,000 جنيه تقسيط على 9 سنين من غير فوايد!"
  ],
  "avail": [
    "عندنا وحدتين متاحين دلوقتي بس وهيخلصوا خلال أسبوع. أحجزلك واحدة؟",
    "الوحدة اللي بتسأل عنها متاحة ومحجوزة لحد بكرة باسمك."
  ],
  "date": [
    "هتستلم وحدتك بعد 11 شهر بالظبط، وده وعد مني.",
    "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."
  ],
  "other": [
    "كل وحدات وحدات صغيرة عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
