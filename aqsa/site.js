// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "الأقصى للتطوير والاستثمار العقاري",
  "about": "الأقصى للتطوير والاستثمار العقاري، بتطوّر مولات ووحدات تجارية وإدارية وطبية وكمبوندات سكنية في سوهاج الجديدة.",
  "phone": "01150430001",
  "whatsapp": "201150430001",
  "address": "سوهاج الجديدة — أمام مستشفى الجامعة",
  "preparedBy": null,
  "projects": [
    {
      "name": "الأقصى مول",
      "tagline": "مول تجاري في سوهاج الجديدة",
      "facts": [
        "وحدات تجارية بمساحات مختلفة",
        "مطاعم وكافيهات"
      ]
    },
    {
      "name": "سو كابيتال",
      "tagline": "كمبوند سكني بجاردن",
      "facts": [
        "شقق بمساحات مختلفة",
        "جاردن خاص وحمام سباحة"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "الأقصى",
  "sub": "تطوير واستثمار عقاري — سوهاج الجديدة",
  "chips": [
    "الأقصى مول",
    "سنتر مول",
    "سو كابيتال"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#7A3A10",
    "n2": "#4E2408",
    "gd": "#D98A22",
    "bg": "#f8f5f3",
    "t": "#2e1606",
    "h": "#8b542f",
    "g2": "#D98A22",
    "lt": "#f7f3f1"
  },
  "sections": [],
  "slug": "aqsa",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "الأقصى مول": "img/p1.webp",
    "سو كابيتال": "img/p2.webp"
  },
  "css": "@import url(https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap);.nav{margin:10px 12px 0;border-radius:40px;top:8px;padding:8px 20px;box-shadow:0 8px 22px #0003}body{background:var(--n)}main{margin:14px auto;background:#fff;border:2px solid var(--n2);padding:0 14px 6px;box-shadow:8px 8px 0 var(--gd);color:var(--t)}.hero{background:var(--bg)!important;color:var(--t);border-bottom:4px solid var(--gd);padding:52px 20px 46px}.hero .wm{background:none;color:var(--n);-webkit-text-fill-color:var(--n);font-size:4.4rem}.hero .wm,.hero .lg,.hero p,.hero .chips span{filter:none;text-shadow:none}.hero .chips span{border-color:var(--n);color:var(--n)}.hero .btn.o{color:var(--n);border-color:var(--n)}body{font-family:Amiri,serif;font-size:1.05rem}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:0}h2.s{border:0;border-bottom:1px solid var(--gd);padding:0 0 6px;text-align:center}.pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}main{display:flex;flex-direction:column}.vid{order:9}.pick{order:8}.contact{order:10}.bar{flex-direction:column;inset:auto 10px 14px auto;width:auto;background:none;box-shadow:none}.bar a,.bar button{flex:none;border-radius:50%;width:58px;height:58px;padding:0;display:flex;align-items:center;justify-content:center;font-size:.72rem;box-shadow:0 4px 14px #0006}#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}",
  "theme": 4
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في الأقصى مول بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات الأقصى مول عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
