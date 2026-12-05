// Three sample designs, each at laptop and phone width, from the prototype
// (the theme's own CSS and components). The offer page is a new SAMPLE screen
// composed here from the theme's existing parts; it is not in the theme yet.
const { chromium } = require('playwright');
const OUT = process.argv[2];
// Always off: the prototype's own chrome and notes. The hero waits for a
// photograph; in a sample a bowl stands in for it, as on every card.
// The View cart bar is off too: it belongs to a cart with items in it, and over
// a first screen it covers the very thing the sample is showing.
const CHROME = '.proto,.banner,.fx-brief,.fd-viewcart{display:none!important}'
  + '.fd-hero-image.fx-hero-art{background:none!important;padding:0!important;display:flex;justify-content:center}'
  + '.fd-hero-image.fx-hero-art .fx-bowl{width:min(62%,22rem);aspect-ratio:1}';
// Off for the LONG captures only: the bars that stay fixed to the screen would
// land mid-page in a full-length image. The phone SCREENS keep them, as a
// person holding the phone sees them.
const BARS = '.fd-tabbar,.fd-sticky-atc{display:none!important}';
const heroArt = () => { const h = document.querySelector('#s-home .fd-hero-image'); if (h) { h.classList.add('fx-hero-art'); h.innerHTML = '<div class="fx-bowl" style="--h:#8E3B22"></div>'; } };

const OFFER_CSS = `
.fd-offer-hero{position:relative;background:var(--wp--preset--color--flame-wash);padding:var(--wp--preset--spacing--80) var(--wp--preset--spacing--60) var(--wp--preset--spacing--70)}
.fd-offer-hero__bunting{position:absolute;inset:0 0 auto 0;width:100%;height:var(--wp--preset--spacing--60);display:block}
.fd-offer-hero__in{max-width:var(--wp--style--global--wide-size);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:var(--wp--preset--spacing--70);align-items:center;margin-inline:auto}
.fd-offer-eyebrow{font-family:var(--wp--preset--font-family--ui);font-size:var(--wp--preset--font-size--sm);font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--wp--preset--color--flame-deep);margin:0 0 var(--wp--preset--spacing--30)}
.fd-offer-hero h1{margin:0 0 var(--wp--preset--spacing--40)}
.fd-offer-hero__lead{font-size:var(--wp--preset--font-size--md);color:var(--wp--preset--color--char);margin:0 0 var(--wp--preset--spacing--50);max-width:34rem}
.fd-offer-ticket{background:var(--wp--preset--color--surface);border:1px dashed var(--wp--preset--color--line-strong);border-radius:var(--wp--custom--radius--card);padding:var(--wp--preset--spacing--50);text-align:center}
.fd-offer-ticket__amount{font-family:var(--wp--preset--font-family--display);font-size:var(--wp--preset--font-size--4-xl);font-weight:700;line-height:1;color:var(--wp--preset--color--flame-ink);margin:0}
.fd-offer-ticket__on{font-size:var(--wp--preset--font-size--base);color:var(--wp--preset--color--char);margin:var(--wp--preset--spacing--20) 0 var(--wp--preset--spacing--40)}
.fd-offer-code{display:flex;align-items:stretch;justify-content:center;gap:var(--wp--preset--spacing--20);margin:0 0 var(--wp--preset--spacing--30)}
.fd-offer-code__value{display:flex;align-items:center;padding:0 var(--wp--preset--spacing--40);min-height:var(--wp--custom--tap-target);border:1px solid var(--wp--preset--color--line-strong);border-radius:var(--wp--custom--radius--control);background:var(--wp--preset--color--paper);font-family:var(--wp--preset--font-family--ui);font-size:var(--wp--preset--font-size--md);font-weight:700;letter-spacing:.12em;color:var(--wp--preset--color--char)}
.fd-offer-code__copy{min-height:var(--wp--custom--tap-target);padding:0 var(--wp--preset--spacing--40);border:1px solid var(--wp--preset--color--flame-ink);border-radius:var(--wp--custom--radius--control);background:var(--wp--preset--color--surface);color:var(--wp--preset--color--flame-ink);font:inherit;font-weight:600}
.fd-offer-ticket__small{font-size:var(--wp--preset--font-size--base);color:var(--wp--preset--color--mute);margin:0}
.fd-offer-section{padding-top:var(--wp--preset--spacing--70)}
@media (min-width:782px){.fd-offer-how .wp-block-columns{align-items:stretch}}
.fd-offer-how{padding-top:var(--wp--preset--spacing--70)}
.fd-offer-terms{background:var(--wp--preset--color--kraft-pale);border-radius:var(--wp--custom--radius--card);padding:var(--wp--preset--spacing--60) var(--wp--preset--spacing--50)}
.fd-offer-terms h2{margin:0 0 var(--wp--preset--spacing--40)}
.fd-offer-terms dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:var(--wp--preset--spacing--30) var(--wp--preset--spacing--50);margin:0}
.fd-offer-terms dt{font-weight:600;color:var(--wp--preset--color--char)}
.fd-offer-terms dd{margin:0;color:var(--wp--preset--color--char)}
.fd-offer-close{text-align:center;padding:var(--wp--preset--spacing--80) 0}
.fd-offer-close h2{margin:0 0 var(--wp--preset--spacing--30)}
.fd-offer-close p{color:var(--wp--preset--color--mute);margin:0 0 var(--wp--preset--spacing--50)}
.fd-offer-close .wp-block-buttons{justify-content:center}
@media (max-width:781px){
  .fd-offer-hero{padding:var(--wp--preset--spacing--70) var(--wp--preset--spacing--40) var(--wp--preset--spacing--60)}
  .fd-offer-hero__in{grid-template-columns:minmax(0,1fr);gap:var(--wp--preset--spacing--40)}
  /* On a phone the offer itself comes straight after the headline, inside the first screen. */
  .fd-offer-hero__in>div:first-child{display:contents}
  .fd-offer-hero__in .fd-offer-eyebrow,.fd-offer-hero__in h1,.fd-offer-hero__in .fd-offer-hero__lead{margin:0}
  .fd-offer-eyebrow{order:1}.fd-offer-hero__in h1{order:2}.fd-offer-ticket{order:3}.fd-offer-hero__lead{order:4}.fd-offer-hero__in .wp-block-buttons{order:5}
  .fd-offer-section,.fd-offer-how{padding-top:var(--wp--preset--spacing--60)}
  .fd-offer-terms dl{grid-template-columns:minmax(0,1fr);gap:var(--wp--preset--spacing--10)}
  .fd-offer-terms dd{margin-bottom:var(--wp--preset--spacing--30)}
}`;

function buildOffer() {
  const home = document.getElementById('s-home'), main = home.querySelector('main');
  const kids = [...main.children];
  const trust = kids.find(k => k.querySelector('.fd-trust'));
  const steps = kids.find(k => k.tagName === 'SECTION');
  const rows = main.querySelector('.fd-rows');
  const best = rows.querySelector('.fd-row');
  const boxes = best.cloneNode(true);

  // Hero: the offer said once, plainly, with its code.
  const hero = document.createElement('div');
  hero.className = 'fd-offer-hero alignfull';
  hero.innerHTML = `
<svg class="fd-offer-hero__bunting" aria-hidden="true" preserveAspectRatio="none"><defs><pattern id="fd-bunting" width="84" height="32" patternUnits="userSpaceOnUse">
<path d="M0 0h28L14 26z" style="fill:var(--wp--preset--color--flame)"/><path d="M28 0h28L42 26z" style="fill:var(--wp--preset--color--leaf)"/><path d="M56 0h28L70 26z" style="fill:var(--wp--preset--color--kraft)"/></pattern></defs><rect width="100%" height="32" fill="url(#fd-bunting)"/></svg>
<div class="fd-offer-hero__in alignwide">
 <div>
  <p class="fd-offer-eyebrow">New Year offer</p>
  <h1 class="wp-block-heading has-4-xl-font-size">Naya saal, wahi ghar ka khana.</h1>
  <p class="fd-offer-hero__lead">Stock the shelf for the year’s first busy weeks. 10% off every order over ₹999 — meals, chutneys and chai, mixed any way you like.</p>
  <div class="wp-block-buttons">
   <div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/shop/">Shop the offer</a></div>
   <div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/build-a-box/">Build a box</a></div>
  </div>
 </div>
 <div class="fd-offer-ticket">
  <p class="fd-offer-ticket__amount">10% off</p>
  <p class="fd-offer-ticket__on">on orders over ₹999</p>
  <div class="fd-offer-code"><span class="fd-offer-code__value"><span class="fd-sr">Code </span>NAYASAAL</span><button type="button" class="fd-offer-code__copy">Copy code</button></div>
  <p class="fd-offer-ticket__small">Valid 26 December to 15 January. One use per customer.</p>
 </div>
</div>`;

  // Three steps: the home page's own step cards, with the offer's words.
  const how = steps.cloneNode(true);
  how.removeAttribute('id'); how.classList.add('fd-offer-how');
  how.querySelector('h2').textContent = 'How the offer works';
  const words = [['Fill your cart', 'Any meals, chutneys or teas. ₹999 or more.'], ['Enter NAYASAAL', 'In the cart, under Available offers. One tap applies it.'], ['10% comes off the bill', 'You see the saving before you pay. Delivery is free over ₹599.']];
  const cards = [...how.querySelectorAll('.wp-block-column')];
  cards.forEach((c, i) => { const ps = c.querySelectorAll('p,h3'); if (words[i] && ps.length >= 3) { ps[1].textContent = words[i][0]; ps[2].textContent = words[i][1]; } });
  [...how.querySelectorAll('p')].filter(p => !p.closest('.wp-block-column')).forEach(p => p.remove());

  // Shelves: the theme's own product cards.
  best.querySelector('.fd-row__title').textContent = 'Start with the bestsellers';
  boxes.querySelector('.fd-row__title').textContent = 'Boxes, ready to send';
  const boxAll = boxes.querySelector('.fd-row__all a'); if (boxAll) boxAll.firstChild.textContent = 'See all';
  const ul = boxes.querySelector('ul'); ul.innerHTML = '';
  [...document.querySelectorAll('#s-combos li.wp-block-post')].slice(0, 4).forEach(li => ul.appendChild(li.cloneNode(true)));
  const shelf = document.createElement('div'); shelf.className = 'wp-block-group alignwide fd-rows fd-offer-section';
  shelf.append(best.cloneNode(true), boxes);

  const terms = document.createElement('div');
  terms.className = 'fd-offer-section alignwide';
  terms.innerHTML = `<div class="fd-offer-terms"><h2 class="wp-block-heading has-xl-font-size">The offer, plainly</h2><dl>
<dt>Code</dt><dd>NAYASAAL, entered in the cart.</dd>
<dt>What you get</dt><dd>10% off the items in your order.</dd>
<dt>Minimum order</dt><dd>₹999, before delivery.</dd>
<dt>Dates</dt><dd>26 December 2026 to 15 January 2027.</dd>
<dt>Limits</dt><dd>Once per customer. Not combined with another code.</dd>
<dt>Prices</dt><dd>Every price on this site already includes GST.</dd></dl></div>`;

  const close = document.createElement('div');
  close.className = 'fd-offer-close alignwide';
  close.innerHTML = `<h2 class="wp-block-heading has-2-xl-font-size">Ready when you are.</h2><p>The code is waiting in your cart under Available offers.</p><div class="wp-block-buttons"><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/shop/">Shop the offer</a></div></div>`;

  const trustWrap = document.createElement('div'); trustWrap.className = 'fd-offer-section alignwide'; trustWrap.appendChild(trust.cloneNode(true));
  main.replaceChildren(hero, how, shelf, terms, trustWrap, close);
  main.style.paddingTop = '0';
}

(async () => {
  const b = await chromium.launch();
  const sizes = [['desktop', 1280, 900, 1.5], ['phone', 390, 844, 2]];
  for (const [name, w, h, dsf] of sizes) {
    const pg = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const errs = []; pg.on('pageerror', e => errs.push(e.message));
    const open = async () => { await pg.goto('file://' + require('path').resolve(__dirname, '../../preview/storefront.html')); await pg.evaluate(() => localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500); await pg.addStyleTag({ content: CHROME }); };
    // Phone only: three real screens (390×844), top of the page and two swipes
    // down, bars and all — the proportions of an actual phone.
    const screens = async file => {
      if (name !== 'phone') return;
      for (let i = 0; i < 3; i++) { await pg.evaluate(y => window.scrollTo(0, y), i * 700); await pg.waitForTimeout(350); await pg.screenshot({ path: `${OUT}/${file}-screen${i + 1}.jpg`, type: 'jpeg', quality: 86 }); }
    };
    const snap = async file => { await screens(file); await pg.addStyleTag({ content: BARS }); await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(300); const el = await pg.evaluateHandle(() => [...document.querySelectorAll('[id^=s-]')].find(e => !e.hidden && e.offsetHeight)); await el.asElement().screenshot({ path: `${OUT}/${file}-${name}.jpg`, type: 'jpeg', quality: 84 }); console.log(file, name, await pg.evaluate(() => document.documentElement.scrollHeight), 'sideways', await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)); };
    await open(); await pg.evaluate(() => window.fxShow('home')); await pg.evaluate(heroArt); await snap('1-home');
    await open(); await pg.evaluate(() => window.fxShow('p-dal-makhni')); await snap('2-product');
    await open(); await pg.evaluate(() => window.fxShow('home'));
    await pg.addStyleTag({ content: OFFER_CSS }); await pg.evaluate(buildOffer); await snap('3-offer');
    console.log(name, 'errors', errs.length ? errs : 'none');
    await pg.close();
  }
  await b.close();
})();
