// Runs tools/align-audit.js over every screen of the prototype at phone and
// laptop width. In the gate (run-all-tests.sh): a misaligned row fails the build.
//   node tools/align-sweep.js
const { chromium } = require('/tmp/node_modules/playwright-core');
const path = require('path');
const alignAudit = require('./align-audit.js');
const FILE = 'file://' + path.resolve(__dirname, '../preview/storefront.html');
(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  let total = 0, looked = 0;
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(FILE); await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(400);
    const picks = await page.evaluate(() => [...document.querySelectorAll('#proto-jump option')].map(o => o.value).filter(Boolean));
    for (const pick of [...picks, 'p-aloo-ka-mazaa', 'cat-flavors']) {
      if (pick.includes(':') || pick === 'signin') await page.evaluate(v => { const p = document.getElementById('proto-jump'); p.value = v; p.dispatchEvent(new Event('change')); }, pick);
      else await page.evaluate(id => window.fxShow(id), pick);
      await page.waitForTimeout(200);
      const found = await page.evaluate(`(${alignAudit.toString()})([...document.querySelectorAll('[id^=s-]')].find(e => !e.hidden && e.offsetHeight))`);
      looked++; total += found.length;
      if (found.length) console.log(`  \x1b[31mFAIL\x1b[0m ${pick} @${width}\n         ` + found.join('\n         '));
    }
    await page.close();
  }
  await browser.close();
  console.log(total ? `\n${total} misaligned on ${looked} screen renders` : `alignment: ${looked} screen renders clean`);
  process.exit(total ? 1 : 0);
})().catch(e => { console.log('  \x1b[31mFAIL\x1b[0m the alignment sweep crashed: ' + e.message.split('\n')[0]); process.exit(2); });
