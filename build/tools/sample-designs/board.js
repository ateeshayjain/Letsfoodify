// One board per design: the laptop page whole, and beside it three PHONE
// SCREENS at a real phone's proportions (390×844): the top of the page and two
// swipes down, with the bars a person sees. (An earlier board cut the long
// phone page to the laptop page's height — a phone four screens tall.)
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(`${OUT}/${f}.jpg`).toString('base64');
const DESIGNS = [
  ['1-home', '1 · Home page', 'What a returning customer sees: delivery check, Buy again, the three ranges, four shelves.'],
  ['2-product', '2 · Product page', 'Dal Makhni: price with pack and unit price, how to make it, the full label, Add to cart always in reach.'],
  ['3-offer', '3 · Festive offer page', 'SAMPLE. The code, discount and dates are placeholders. Built from the same header, cards and colours.'],
];
const SWIPES = ['Phone · top of the page', 'Phone · one swipe down', 'Phone · two swipes down'];
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1560, height: 1000 }, deviceScaleFactor: 1 });
  for (const [f, title, note] of DESIGNS) {
    await pg.setContent(`<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#EFE9DF;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#2B2A27}
.wrap{padding:48px 56px 56px}
h1{font-size:34px;margin:0 0 8px;font-weight:700}
p{font-size:19px;margin:0 0 32px;color:#5E574E;max-width:1100px}
.row{display:flex;gap:56px;align-items:flex-start}
.d{width:1040px;border-radius:10px;overflow:hidden;box-shadow:0 18px 40px rgba(60,40,10,.16);background:#fff}
.d img{width:100%;display:block}
.phones{display:flex;flex-direction:column;gap:28px}
.m{width:330px;aspect-ratio:390/844;box-sizing:content-box;border-radius:44px;border:11px solid #1D1C1A;background:#1D1C1A;overflow:hidden;box-shadow:0 18px 40px rgba(60,40,10,.2)}
.m img{width:100%;height:100%;display:block;border-radius:33px;object-fit:cover}
.cap{font-size:15px;color:#7A736A;margin:10px 0 0;text-align:center}
</style><div class="wrap"><h1>Foodify · ${title}</h1><p>${note}</p><div class="row">
<div><div class="d"><img src="${img(f + '-desktop')}"></div><div class="cap">Laptop · 1280 wide · the whole page</div></div>
<div class="phones">${SWIPES.map((c, i) => `<div><div class="m"><img src="${img(f + '-screen' + (i + 1))}"></div><div class="cap">${c}</div></div>`).join('')}</div>
</div></div>`);
    await pg.waitForTimeout(700);
    await pg.screenshot({ path: `${OUT}/board-${f}.jpg`, fullPage: true, type: 'jpeg', quality: 86 });
  }
  await b.close();
})();
