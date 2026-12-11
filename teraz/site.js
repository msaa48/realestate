// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "طراز للاستثمار العقاري",
  "about": "طراز للاستثمار العقاري، بتعرض وحدات للبيع في سوهاج الجديدة (عمارات جاهزة للاستلام وكومبوند سكني)، والمساعد بيرد على أسئلة العميل عن الوحدات المعروضة.",
  "phone": "01000026829",
  "whatsapp": "201000026829",
  "address": "سوهاج الجديدة — ميدان البنوك، شارع الجمهورية أعلى بنك ناصر",
  "preparedBy": null,
  "projects": [
    {
      "name": "عمارات المستثمر",
      "tagline": "وحدات جاهزة للاستلام الفوري في قلب سوهاج الجديدة",
      "facts": [
        "وحدات جاهزة للاستلام الفوري",
        "موقع في قلب سوهاج الجديدة",
        "تشطيبات كاملة"
      ]
    },
    {
      "name": "كومبوند لاڤيلا",
      "tagline": "كمبوند سكني بمساحات خضراء وخدمات متكاملة",
      "facts": [
        "مقدم يبدأ من 198,000 جنيه",
        "تقسيط حتى 4 سنوات",
        "سعر الوحدة يبدأ من 1,785,000 جنيه"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "طراز",
  "sub": "وحدات معروضة للبيع — سوهاج الجديدة",
  "chips": [
    "عمارات المستثمر",
    "كومبوند لاڤيلا",
    "استلام فوري"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#16305A",
    "n2": "#0D1F3C",
    "gd": "#C9A24B",
    "bg": "#f3f5f7",
    "t": "#081222",
    "h": "#344b6f",
    "g2": "#C9A24B",
    "lt": "#f1f3f5"
  },
  "sections": [],
  "slug": "teraz",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "عمارات المستثمر": "img/p1.webp",
    "كومبوند لاڤيلا": "img/p2.webp"
  },
  "css": "@import url(https://fonts.googleapis.com/css2?family=Almarai:wght@400;800&display=swap);.nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}body{background:var(--lt)}.pick,.contact{border-radius:22px}.pt{border:1px solid #0001}.hero{margin:12px;border-radius:28px;padding:40px 18px 36px}body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}main{display:flex;flex-direction:column}.vid{order:9}.pick{order:8}.contact{order:10}.bar{flex-direction:column;inset:auto 10px 14px auto;width:auto;background:none;box-shadow:none}.bar a,.bar button{flex:none;border-radius:50%;width:58px;height:58px;padding:0;display:flex;align-items:center;justify-content:center;font-size:.72rem;box-shadow:0 4px 14px #0006}.pc{display:grid;grid-template-columns:120px 1fr;gap:0 12px;padding:12px;align-items:start}.pc>*{grid-column:2}.pc img{grid-column:1;grid-row:1/9;width:120px;height:100%;min-height:120px;margin:0;aspect-ratio:auto;border-radius:10px}",
  "theme": 15
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في عمارات المستثمر بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات عمارات المستثمر عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
