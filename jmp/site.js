// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "J.M.P للتسويق العقاري",
  "about": "J.M.P للتسويق العقاري، بتعرض شقق وميني كمبوند في سوهاج.",
  "phone": "01227138873",
  "whatsapp": "201227138873",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "روضة النخيل",
      "tagline": "شقق وميني كمبوند",
      "facts": [
        "شقق وميني كمبوند"
      ]
    }
  ],
  "phone2": "01556110776",
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "J.M.P",
  "sub": "تسويق عقاري — سوهاج",
  "chips": [
    "شقق",
    "ميني كمبوند",
    "روضة النخيل"
  ],
  "calls": [
    {
      "label": "اتصل بالخط التاني",
      "phone": "phone2"
    }
  ],
  "badges": false,
  "vars": {
    "n": "#22303F",
    "n2": "#151F2A",
    "gd": "#6FA8DC",
    "bg": "#f4f5f5",
    "t": "#0d1218",
    "h": "#3f4b58",
    "g2": "#6FA8DC",
    "lt": "#f2f3f3"
  },
  "sections": [],
  "slug": "jmp",
  "img": {},
  "css": ".nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}body{background-color:var(--bg);background-image:linear-gradient(#0000000f 1px,transparent 1px),linear-gradient(90deg,#0000000f 1px,transparent 1px);background-size:22px 22px}.hero{background:var(--bg)!important;color:var(--t);border-bottom:4px solid var(--gd);padding:52px 20px 46px}.hero .wm{background:none;color:var(--n);-webkit-text-fill-color:var(--n);font-size:4.4rem}.hero .wm,.hero .lg,.hero p,.hero .chips span{filter:none;text-shadow:none}.hero .chips span{border-color:var(--n);color:var(--n)}.hero .btn.o{color:var(--n);border-color:var(--n)}body{background:var(--n2);color:#eee}.nav{background:var(--n2)}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#bbb}.pick,.pt,.opt{background:#ffffff14;color:#eee}.opt small{color:#ccc}.pick h2,h2.s{color:#fff}.contact{background:#ffffff14}h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}main{display:flex;flex-direction:column}.pick{order:-3;margin-top:22px}.bar{background:none;box-shadow:none;justify-content:center;gap:10px}.bar a,.bar button{flex:none;border-radius:30px;padding:10px 20px;box-shadow:0 4px 14px #0005}.pc{position:relative;overflow:hidden;min-height:270px;display:flex;flex-direction:column;justify-content:flex-end;padding:0}.pc:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 15%,#000b);z-index:1}.pc img{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto}.pc>*:not(img){position:relative;z-index:2;margin-inline:16px}.pc>*:last-child{margin-bottom:16px}",
  "theme": 10
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في روضة النخيل بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات روضة النخيل عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
