const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

async function test() {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 930 }, reducedMotion: 'reduce', offline: true });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    p.setDefaultTimeout(5000);
    await p.goto(pathToFileURL('index.html').href);
    const read = id => p.locator('#' + id).innerText();
    const choose = (id, value) => p.locator('#' + id + ' button[data-v="' + value + '"]').click();

    assert.match(await read('ratio'), /^45/);
    await choose('model', 'msa');
    assert.match(await read('ratio'), /^18/);
    await choose('layout', 'cluster');
    assert.match(await read('ratio'), /^48/);
    await p.locator('#shuffle').click();
    await choose('model', 'full');
    assert.match(await read('ratio'), /^48/);

    assert.equal(await read('cb'), '16.21 GiB');
    await choose('layers', 'one');
    assert.match(await read('saving'), /75%/);
    await choose('prec', '2');
    await p.locator('#length').press('Home');
    assert.match(await read('cb'), /512/);
    await p.locator('#logit').press('End');
    assert.match(await read('mix'), /0\.992 K3/);
    await p.locator('#resetPool').click();

    await p.locator('#latency').press('End');
    assert.match(await read('reading'), /4 单位/);
    await choose('look', 'no');
    assert.match(await read('reading'), /9 单位/);
    await p.selectOption('#target', '1');
    assert.match(await read('from'), /无可用/);
    await choose('routing', 'expert');
    assert.equal(await p.locator('#matrix .hit').count(), 16);
    await p.locator('#vision').press('Home');
    assert.match(await read('vresult'), /384/);

    for (const width of [1440, 1024, 390, 350]) {
      await p.setViewportSize({ width, height: 844 });
      await p.reload();
      await p.evaluate(() => document.fonts.ready);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      const overflow = await p.evaluate(() =>
        [...document.querySelectorAll('article,.seg,.barrow,.equation,.process,#matrix,aside,section,.figure')]
          .filter(el => el.scrollWidth > el.clientWidth + 2)
          .map(el => el.className)
      );
      assert.deepEqual(overflow, [], 'Horizontal overflow at ' + width);
    }
    assert.deepEqual(errors, []);
    console.log('Passed offline interactions and layout at 1440, 1024, 390 and 350 px.');
  } finally {
    await browser.close();
  }
}

test().catch(error => { console.error(error); process.exitCode = 1; });
