// One board per design: the laptop page whole, the phone page beside it
// (cut where the laptop page ends — the full phone page is its own file).
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(`${OUT}/${f}.jpg`).toString('base64');
const DESIGNS = [
  ['1-home', '1 · Home page', 'What a returning customer sees: delivery check, Buy again, the three ranges, four shelves.'],
  ['2-product', '2 · Product page', 'Dal Makhni: price with pack and unit price, how to make it, the full label, add to cart that stays in reach.'],
  ['3-offer', '3 · Festive offer page', 'SAMPLE. The code, discount and dates are placeholders. Built from the same header, cards and colours.'],
];
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  for (const [f, title, note] of DESIGNS) {
    await pg.setContent(`<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#EFE9DF;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#2B2A27}
.wrap{padding:48px 56px 56px}
h1{font-size:34px;margin:0 0 8px;font-weight:700}
p{font-size:19px;margin:0 0 32px;color:#5E574E;max-width:1100px}
.row{display:flex;gap:48px;align-items:flex-start}
.d{width:1080px;border-radius:10px;overflow:hidden;box-shadow:0 18px 40px rgba(60,40,10,.16);background:#fff}
.d img{width:100%;display:block}
.m{width:360px;border-radius:36px;overflow:hidden;border:10px solid #1D1C1A;background:#1D1C1A;box-shadow:0 18px 40px rgba(60,40,10,.2)}
.m div{overflow:hidden;border-radius:26px}
.m img{width:100%;display:block}
.cap{font-size:15px;color:#7A736A;margin:10px 0 0;text-align:center}
</style><div class="wrap"><h1>Foodify · ${title}</h1><p>${note}</p><div class="row">
<div><div class="d"><img id="d" src="${img(f + '-desktop')}"></div><div class="cap">Laptop · 1280 wide</div></div>
<div><div class="m"><div id="mw"><img id="m" src="${img(f + '-phone')}"></div></div><div class="cap" id="mc">Phone · 390 wide</div></div>
</div></div>`);
    await pg.waitForTimeout(600);
    await pg.evaluate(() => { const d = document.getElementById('d').getBoundingClientRect().height, m = document.getElementById('m').getBoundingClientRect().height;
      if (m > d - 20) { document.getElementById('mw').style.height = (d - 20) + 'px'; document.getElementById('mc').textContent = 'Phone · 390 wide · top of the page (full page in the phone file)'; } });
    await pg.screenshot({ path: `${OUT}/board-${f}.jpg`, fullPage: true, type: 'jpeg', quality: 86 });
  }
  await b.close();
})();
