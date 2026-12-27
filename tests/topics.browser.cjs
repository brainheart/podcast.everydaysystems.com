// Run with Playwright against the repository's local static server.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:8766';
(async () => {
  const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/');
    const results = async () => (await page.locator('.episode-number').allTextContents()).map(Number);
    const search = page.locator('#episode-search');
    await page.locator('#topic').selectOption('lust');
    assert.deepEqual(await results(),[94,63,50]);
    for (const topic of ['self-talk','setbacks+%26+recovery']) {
      await page.goto(base + '/?topic=' + topic);
      assert.equal(await page.locator('#topic option:checked').textContent(),'Motivation (12 systems)');
      assert.equal((await results()).length,20);
    }
    await page.goto(base + '/?topic=habit+tracking');
    assert.equal(await page.locator('#topic').inputValue(),'habit management');
    assert.equal(await page.locator('#topic option:checked').textContent(),'Habit management (9 systems)');
    assert.equal((await results()).length,21);
    await page.locator('#topic').selectOption('technology');
    assert.equal(await page.locator('#topic option:checked').textContent(),'Technology (8 systems)');
    assert.deepEqual(await results(),[108,94,93,89,76,75,66,30,7]);
    assert.equal(await page.locator('#topic option[value="moderation"]').count(),0);
    for (const topic of ['alcohol','smoking','psychoactive+substances']) {
      await page.goto(base + '/?topic=' + topic);
      assert.equal(await page.locator('#topic option:checked').textContent(),'Psychoactive substances (2 systems)');
      assert.deepEqual(await results(),[101,87,67,62,50,8]);
    }
    await page.locator('#topic').selectOption('finance');
    assert.deepEqual(await results(),[107]);
    await page.locator('#topic').selectOption('interpersonal relationships');
    assert.deepEqual(await results(),[76,71]);
    await page.locator('#clear-filters').click();
    await search.fill('Tidiness');
    assert.deepEqual(await results(),[98,74,47]);
    await search.fill('Marie Kondo');
    assert.ok((await results()).includes(47));
    await search.fill('KonMari');
    assert.deepEqual(await results(),[47]);
    await page.locator('#clear-filters').click();
    await page.locator('#topic').selectOption('tidiness');
    assert.match(page.url(),/topic=tidiness/);
    await page.reload();
    assert.deepEqual(await results(),[98,74,47]);
    await page.locator('#system-picker').click();
    await page.locator('#system-find').fill('tidiness');
    assert.equal(await page.locator('.system-option:visible').count(),2);
    await page.locator('[data-system-id="tidiness-for-demihumans"]').click();
    assert.deepEqual(await results(),[74]);
    await page.keyboard.press('Escape');
    await page.locator('#clear-filters').click();
    assert.equal(await page.locator('#topic').inputValue(),'');
    await page.setViewportSize({width:390,height:844});
    await page.locator('#topic').selectOption('tidiness');
    assert.deepEqual(await results(),[98,74,47]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors,[]);
    console.log('Podcast topic search, picker, deep link, clearing, and mobile checks passed.');
  } finally { await browser.close(); }
})().catch(error=>{ console.error(error); process.exitCode=1; });
