// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "الريان العقارية",
  "about": "الريان العقارية، بيع وشراء شقق ومحلات في وسط سوهاج.",
  "phone": "01001083924",
  "whatsapp": "201001083924",
  "address": "وسط سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "شقق ومحلات وسط سوهاج",
      "tagline": "بيع وشراء",
      "facts": [
        "شقق ومحلات في وسط سوهاج"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "الريان",
  "sub": "بيع وشراء — وسط سوهاج",
  "chips": [
    "شقق",
    "محلات",
    "وسط سوهاج"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#2A1F3D",
    "n2": "#1A1327",
    "gd": "#C084FC",
    "bg": "#f4f4f5",
    "t": "#100c17",
    "h": "#463c56",
    "g2": "#C084FC",
    "lt": "#f2f2f3"
  },
  "sections": [],
  "slug": "alrayan",
  "img": {},
  "css": ".nav{background:#fff;box-shadow:none;border-bottom:3px solid var(--n)}.nav .logo{font-size:1.2rem;letter-spacing:.04em}.nav a{border:1.5px solid var(--n);padding:2px 12px;font-size:.78rem}body{background:var(--lt)}.pick,.contact{border-radius:22px}.pt{border:1px solid #0001}.hero{background:var(--n)!important;text-align:start;padding:70px 22px 56px;border-bottom:12px solid var(--gd)}.hero .wm{font-size:3.7rem;line-height:1}.hero p{max-width:30ch}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}body{background:var(--n2);color:#eee}.nav{background:var(--n2)}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#bbb}.pick,.pt,.opt{background:#ffffff14;color:#eee}.opt small{color:#ccc}.pick h2,h2.s{color:#fff}.contact{background:#ffffff14}.pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}main{display:flex;flex-direction:column}.pick{order:-3;margin-top:22px}.bar{background:#fff;box-shadow:none;border-top:3px solid var(--gd)}.bar .c{background:var(--n);color:#fff}#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}",
  "theme": 2
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في شقق ومحلات وسط سوهاج بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات شقق ومحلات وسط سوهاج عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
