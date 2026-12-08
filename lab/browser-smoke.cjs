const assert = require('node:assert/strict');
const http = require('node:http');
const { chromium } = require('playwright');
(async () => {
  const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end('<title>SKYNET tooling check</title><button onclick="this.textContent=\'Passed\'">Run</button>');
  });
  let browser;
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    browser = await chromium.launch({executablePath: '/usr/bin/chromium', headless: true});
    const context = await browser.newContext({serviceWorkers: 'block'});
    const origin = `http://127.0.0.1:${server.address().port}`;
    await context.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
    const page = await context.newPage();
    const response = await page.goto(origin);
    assert.equal(response.status(), 200);
    assert.equal(await page.title(), 'SKYNET tooling check');
    await page.getByRole('button', {name: 'Run', exact: true}).click();
    assert.equal(await page.getByRole('button').textContent(), 'Passed');
    console.log('PASS: Playwright Chromium local HTTP navigation and JavaScript interaction. SKYNET application tests remain blocked by missing source.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
