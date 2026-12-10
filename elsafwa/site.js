// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "الصفوة للمشروعات السكنية والتجارية",
  "about": "الصفوة للمشروعات السكنية والتجارية، مشروعات سكنية وتجارية في سوهاج.",
  "phone": "01023877880",
  "whatsapp": "201023877880",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "مشروعات سكنية بسوهاج",
      "tagline": "سكني وتجاري",
      "facts": [
        "مشروعات سكنية وتجارية في سوهاج"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "الصفوة",
  "sub": "مشروعات سكنية وتجارية — سوهاج",
  "chips": [
    "سكني",
    "تجاري"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#1E3A34",
    "n2": "#122521",
    "gd": "#48B39A",
    "bg": "#f4f5f5",
    "t": "#0b1614",
    "h": "#3b544e",
    "g2": "#48B39A",
    "lt": "#f2f3f3"
  },
  "sections": [],
  "slug": "elsafwa",
  "img": {
    "hero": "img/hero.webp",
    "مشروعات سكنية بسوهاج": "img/p1.webp"
  },
  "css": "@import url(https://fonts.googleapis.com/css2?family=Almarai:wght@400;800&display=swap);body{background-color:var(--bg);background-image:radial-gradient(#00000026 1px,transparent 1.5px);background-size:16px 16px}.hero{clip-path:polygon(0 0,100% 0,100% 90%,0 100%);padding-bottom:84px!important}body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}.pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}",
  "theme": 7
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في مشروعات سكنية بسوهاج بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات مشروعات سكنية بسوهاج عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
