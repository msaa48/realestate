// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "أمان للاستثمار العقاري",
  "about": "أمان للاستثمار العقاري، بيع وإيجار وإدارة أملاك في سوهاج.",
  "phone": "01000991894",
  "whatsapp": "201000991894",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "وحدات للبيع والإيجار",
      "tagline": "بيع وإيجار وإدارة أملاك",
      "facts": [
        "بيع وإيجار وحدات",
        "إدارة أملاك"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "أمان",
  "sub": "بيع وإيجار وإدارة أملاك — سوهاج",
  "chips": [
    "بيع وإيجار",
    "إدارة أملاك"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#1F3B2F",
    "n2": "#132A20",
    "gd": "#7FB069",
    "bg": "#f4f5f5",
    "t": "#0c1612",
    "h": "#3c544a",
    "g2": "#7FB069",
    "lt": "#f2f3f3"
  },
  "sections": [],
  "slug": "aman",
  "img": {},
  "css": "@import url(https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap);.nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}body{background-color:var(--bg);background-image:radial-gradient(#00000026 1px,transparent 1.5px);background-size:16px 16px}body{font-family:Tajawal,Cairo,sans-serif}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:24px}.btn{padding:11px 24px}.chips span{background:#ffffff22}.pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}main{display:flex;flex-direction:column}.contact{order:-3;margin:22px 0 0}.bar{background:none;box-shadow:none;justify-content:center;gap:10px}.bar a,.bar button{flex:none;border-radius:30px;padding:10px 20px;box-shadow:0 4px 14px #0005}.pc{background:transparent;color:inherit;border:2px solid currentColor;border-radius:0;box-shadow:6px 6px 0 currentColor}.pc h3{color:inherit}.pc .tb span{color:inherit;border-color:currentColor}.pc img{border-radius:0}.pc summary{background:var(--gd);color:var(--n2)}",
  "theme": 3
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في وحدات للبيع والإيجار بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات وحدات للبيع والإيجار عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
