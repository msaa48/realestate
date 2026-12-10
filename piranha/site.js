// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "Piranha Real Estate",
  "about": "Piranha Real Estate، شركة تسويق عقاري بتعرض وحدات ومحلات في سوهاج الجديدة.",
  "phone": "01029832953",
  "whatsapp": "201029832953",
  "address": "سوهاج الجديدة",
  "preparedBy": null,
  "projects": [
    {
      "name": "وحدات ومحلات سوهاج الجديدة",
      "tagline": "وحدات ومحلات للبيع",
      "facts": [
        "وحدات ومحلات في سوهاج الجديدة",
        "تسويق عقاري"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "Piranha",
  "sub": "تسويق عقاري — سوهاج الجديدة",
  "chips": [
    "تسويق عقاري",
    "محلات",
    "سوهاج الجديدة"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#2B2B33",
    "n2": "#1A1A20",
    "gd": "#E0453C",
    "bg": "#f4f4f5",
    "t": "#101013",
    "h": "#47474e",
    "g2": "#E0453C",
    "lt": "#f2f2f3"
  },
  "sections": [],
  "slug": "piranha",
  "img": {},
  "css": "@import url(https://fonts.googleapis.com/css2?family=Almarai:wght@400;800&display=swap);.hero{margin:12px;border-radius:28px;padding:40px 18px 36px}body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}main{display:flex;flex-direction:column}.vid{order:9}.pick{order:8}.contact{order:10}body{line-height:1.5}.hero{padding-top:28px;padding-bottom:30px}.hero .wm{font-size:3rem}h2.s{font-size:1.05rem;margin:16px 0 8px}.pc{padding:12px}.pc h3{font-size:1.2rem}#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}",
  "theme": 14
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في وحدات ومحلات سوهاج الجديدة بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات وحدات ومحلات سوهاج الجديدة عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
