// 20 تصميم بتركيب 4 محاور: الهيدر × الهيرو × الكروت × الخط/الشكل. بيتحمّل من لوحة ⚙ بس (مش من صفحات الزوار).
// THEMES.css(i) بيرجّع CSS كامل بيتحط في UI.css للشركة، فالشركة المنشورة مبتتغيرش لو عدّلنا هنا بعدين.
(function () {
  const NAV = [
    "",
    ".nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}",
    ".nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}",
    ".nav{margin:10px 12px 0;border-radius:40px;top:8px;padding:8px 20px;box-shadow:0 8px 22px #0003}",
    ".nav{background:#fff;box-shadow:none;border-bottom:3px solid var(--n)}.nav .logo{font-size:1.2rem;letter-spacing:.04em}.nav a{border:1.5px solid var(--n);padding:2px 12px;font-size:.78rem}"
  ];
  const HERO = [
    "",
    ".hero{text-align:start;padding:56px 22px 44px;border-inline-start:12px solid var(--gd)}.hero .chips{justify-content:flex-start}.hero .wm{font-size:3.3rem}.hero .lg{margin-inline:0}",
    ".hero .wm{background:none;-webkit-background-clip:border-box;color:transparent;-webkit-text-stroke:2px var(--gd);font-size:4.8rem}",
    ".hero{margin:12px;border-radius:28px;padding:40px 18px 36px}",
    ".hero{clip-path:polygon(0 0,100% 0,100% 90%,0 100%);padding-bottom:84px!important}"
  ];
  const SHAPE = [
    "",
    "body{font-family:Amiri,serif;font-size:1.05rem}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:0}h2.s{border:0;border-bottom:1px solid var(--gd);padding:0 0 6px;text-align:center}",
    "body{font-family:Tajawal,Cairo,sans-serif}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:24px}.btn{padding:11px 24px}.chips span{background:#ffffff22}",
    "body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}",
    "body{background:var(--n2);color:#eee}.nav{background:var(--n2)}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#bbb}.pick,.pt,.opt{background:#ffffff14;color:#eee}.opt small{color:#ccc}.pick h2,h2.s{color:#fff}.contact{background:#ffffff14}",
    "h2,h3,.logo,.wm,.tg{font-family:Lalezar,Cairo,cursive;font-weight:400;letter-spacing:.02em}.pc h3{font-size:1.7rem}"
  ];
  const FONT = [0, "Amiri:wght@400;700", "Tajawal:wght@400;700;800", "Almarai:wght@400;800", 0, "Lalezar"];
  const CARD = [
    "",
    "#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}",
    ".pc{display:grid;grid-template-columns:120px 1fr;gap:0 12px;padding:12px;align-items:start}.pc>*{grid-column:2}.pc img{grid-column:1;grid-row:1/9;width:120px;height:100%;min-height:120px;margin:0;aspect-ratio:auto;border-radius:10px}",
    ".pc{background:transparent;color:inherit;border:2px solid currentColor;border-radius:0;box-shadow:6px 6px 0 currentColor}.pc h3{color:inherit}.pc .tb span{color:inherit;border-color:currentColor}.pc img{border-radius:0}.pc summary{background:var(--gd);color:var(--n2)}",
    ".pc{position:relative;overflow:hidden;min-height:270px;display:flex;flex-direction:column;justify-content:flex-end;padding:0}.pc:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 15%,#000b);z-index:1}.pc img{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto}.pc>*:not(img){position:relative;z-index:2;margin-inline:16px}.pc>*:last-child{margin-bottom:16px}",
    ".pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}"
  ];
  const BAR = [
    "",
    ".bar{background:none;box-shadow:none;justify-content:center;gap:10px}.bar a,.bar button{flex:none;border-radius:30px;padding:10px 20px;box-shadow:0 4px 14px #0005}",
    ".bar{background:#fff;box-shadow:none;border-top:3px solid var(--gd)}.bar .c{background:var(--n);color:#fff}",
    ".bar{flex-direction:column;inset:auto 10px 14px auto;width:auto;background:none;box-shadow:none}.bar a,.bar button{flex:none;border-radius:50%;width:58px;height:58px;padding:0;display:flex;align-items:center;justify-content:center;font-size:.72rem;box-shadow:0 4px 14px #0006}"
  ];
  const MAIN = [
    "",
    "main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}",
    ".pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}",
    "h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}"
  ];
  window.THEMES = {
    count: 20,
    css(i) {
      const c = i % 6, s = (c * 5 + 1) % 6, n = i % 5, h = (2 * i + Math.floor(i / 5)) % 5, b = (i + Math.floor(i / 4)) % 4, m = (3 * i + Math.floor(i / 5)) % 4;
      return (FONT[s] ? "@import url(https://fonts.googleapis.com/css2?family=" + FONT[s] + "&display=swap);" : "") + NAV[n] + HERO[h] + SHAPE[s] + MAIN[m] + BAR[b] + CARD[c];
    }
  };
})();
