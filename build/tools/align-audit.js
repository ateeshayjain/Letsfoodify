// The alignment rules, as one function that runs IN the page (prototype or real
// WordPress) and returns what breaks them. Written after the client's side
// looked at the first sample designs and found, in minutes, what months of
// behaviour tests never looked for (5 Dec 2026): a quantity box 12px above its
// Add to cart button, cards in one row at three heights, a 48px control beside
// a 44px one, a headline on a different left edge from everything under it.
//
//   root  the element to look inside (a prototype screen, or document.body)
//
// A. Controls that share a row share a top and a height.
// B. Cards that share a row are one height.
// C. On product cards, the add control is one height whatever state it is in.
// D. Section headings share one left edge (unless inside a tinted or bordered band).
module.exports = function alignAudit(root) {
  const out = [], seen = new Set();
  const say = (key, text) => { if (!seen.has(key)) { seen.add(key); out.push(text); } };
  const R = e => e.getBoundingClientRect();
  const name = e => e.tagName.toLowerCase() + (e.className ? '.' + e.className.toString().trim().split(/\s+/).slice(0, 2).join('.') : '')
    + (e.placeholder ? '[' + e.placeholder + ']' : '') + (/^(BUTTON|A)$/.test(e.tagName) ? ' "' + e.textContent.trim().slice(0, 16) + '"' : '');
  const isCtl = e => e.matches('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]), select, button, a.wp-element-button, a.wp-block-button__link, a.button, textarea')
    && e.offsetParent && R(e).height > 20;
  const isCard = e => { const c = getComputedStyle(e), r = R(e); return e.offsetParent && parseFloat(c.borderTopWidth) > 0 && parseFloat(c.borderTopLeftRadius) > 4 && r.height > 60 && r.width > 90; };

  for (const box of root.querySelectorAll('*')) {
    if (!/flex|grid/.test(getComputedStyle(box).display)) continue;
    // A
    const ctls = [...box.children].map(c => isCtl(c) ? c : (() => { const inner = [...c.querySelectorAll('*')].filter(isCtl); return inner.length === 1 ? inner[0] : null; })()).filter(Boolean);
    for (let i = 0; i < ctls.length; i++) for (let j = i + 1; j < ctls.length; j++) {
      const a = R(ctls[i]), b = R(ctls[j]);
      if (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) < Math.min(a.height, b.height) * 0.5) continue;   // different rows
      if (Math.abs(a.top - b.top) > 1 || Math.abs(a.height - b.height) > 1)
        say('A' + name(ctls[i]) + name(ctls[j]), `row: ${name(ctls[i])} (top ${Math.round(a.top + scrollY)}, h ${Math.round(a.height)}) vs ${name(ctls[j])} (top ${Math.round(b.top + scrollY)}, h ${Math.round(b.height)})`);
    }
    // B
    const cards = [...box.children].map(c => isCard(c) ? c : (c.children.length === 1 && isCard(c.children[0]) ? c.children[0] : null)).filter(Boolean);
    const rows = {};
    cards.forEach(c => { const r = R(c); (rows[Math.round(r.top / 8)] = rows[Math.round(r.top / 8)] || []).push(Math.round(r.height)); });
    for (const k in rows) if (rows[k].length > 1 && Math.max(...rows[k]) - Math.min(...rows[k]) > 1)
      say('B' + box.className + rows[k].join(), `cards in one row at ${rows[k].join(' / ')}px in .${(box.className || '').toString().trim().split(/\s+/).slice(0, 2).join('.')}`);
  }
  // C
  for (const list of root.querySelectorAll('ul.fd-products, .fd-again ul, .fx-again ul')) {
    const hs = [...list.querySelectorAll(':scope > li')].map(li => [...li.querySelectorAll('.fd-cartctl__stepper, a.wp-block-button__link, a.add_to_cart_button, button.fd-cartctl__add')].find(e => e.offsetParent && R(e).height > 24)).filter(Boolean).map(e => Math.round(R(e).height));
    if (hs.length > 1 && Math.max(...hs) - Math.min(...hs) > 1) say('C' + list.className + Math.max(...hs) + Math.min(...hs), `card controls at ${[...new Set(hs)].join(' and ')}px in .${list.className.toString().trim().split(/\s+/).slice(0, 2).join('.')}`);
  }
  // D
  const main = root.querySelector('main') || root;
  const banded = e => { for (let p = e.parentElement; p && p !== main; p = p.parentElement) { const c = getComputedStyle(p); if (p.classList.contains('alignfull')) continue; if ((c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== getComputedStyle(main).backgroundColor && c.backgroundColor !== getComputedStyle(document.body).backgroundColor) || parseFloat(c.borderLeftWidth) > 0 || parseFloat(c.paddingLeft) > 0 && p.matches('aside, .fd-pdp__buy, .wp-block-column')) return true; } return false; };
  const heads = [...main.querySelectorAll('h1, h2')].filter(h => h.offsetParent && getComputedStyle(h).textAlign !== 'center' && !banded(h) && !h.closest('.fd-tab__title, .wp-block-column:not(:first-child), aside, .fd-pdp__buy, .summary, .cart-collaterals, .fd-profile, details, .woocommerce-MyAccount-content, [role=dialog]'));
  if (heads.length > 1) {
    const lefts = heads.map(h => Math.round(R(h).left)), base = Math.min(...lefts);
    heads.forEach((h, i) => { if (lefts[i] - base > 1) say('D' + h.textContent.trim(), `heading "${h.textContent.trim().slice(0, 28)}" starts at ${lefts[i]}px; the others at ${base}px`); });
  }
  return out;
};
