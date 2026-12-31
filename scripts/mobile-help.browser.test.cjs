'use strict';
// Run against the official generated files in the unprivileged PR build job.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const { version } = require('../app.config.json');

async function main() {
  const results = path.resolve(__dirname, '..', 'test-results', 'mobile-help');
  fs.mkdirSync(results, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const file of ['dist/index.html', 'dist/index.self-extract.html', 'pass-the-phone-vote.html']) {
      for (const language of ['ja', 'en']) {
        for (const [width, height] of [[1360, 900], [821, 568], [820, 568], [681, 568], [680, 568], [360, 640], [320, 568], [393, 252]]) {
          const context = await browser.newContext({ viewport: { width, height }, locale: language, reducedMotion: 'reduce' });
          const page = await context.newPage();
          const errors = [], requests = [];
          page.on('pageerror', error => errors.push(error.message));
          page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
          page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
          const label = `${file} ${language} ${width}x${height}`;
          try {
            await page.goto(pathToFileURL(path.resolve(__dirname, '..', file)).href);
            await page.locator('#helpButton').waitFor();
            if (await page.locator('html').getAttribute('lang') !== language) await page.locator('#languageButton').click();
            assert.equal(await page.locator('[data-i18n="localBadge"]').innerText(), language === 'en' ? 'Fully local processing' : '完全ローカル処理', label);
            assert.ok(await page.locator('.local-badge').evaluate(el => {
              const box = el.getBoundingClientRect();
              const range = document.createRange();
              range.selectNodeContents(el.querySelector('[data-i18n="localBadge"]'));
              return box.left >= 0 && box.right <= innerWidth && el.scrollWidth <= el.clientWidth + 1
                && [...range.getClientRects()].every(rect => rect.left >= box.left - 1 && rect.right <= box.right + 1 && rect.top >= box.top - 1 && rect.bottom <= box.bottom + 1);
            }), label + ': badge text fits');
            assert.equal(await page.locator('main .build-details').count(), 0, label);
            assert.equal(await page.locator('footer').isVisible(), width > 820, label);
            assert.equal(await page.locator('.local-badge').isVisible(), width > 820, label + ': local processing badge visibility');
            assert.equal(await page.locator('.app-header #versionBadge, .app-header .version-badge').count(), 0, label);
            assert.equal(await page.locator('#footerVersion').textContent(), 'v' + version, label);
            assert.equal(await page.locator('.footer-link').getAttribute('href'), 'https://github.com/ttomohisa/htmlapps-pass-the-phone-vote', label);
            assert.match(await page.locator('footer').textContent(), /MIT License/);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + ': page width');

            await page.locator('#helpButton').click();
            const body = page.locator('#helpDialog .dialog-body');
            assert.ok(await body.evaluate(el => el.lastElementChild.classList.contains('build-details')), label);
            assert.equal(await page.locator('.build-details').count(), 1, label);
            assert.ok(await page.locator('.build-details').isVisible(), label);
            const summary = page.locator('.build-details > summary');
            assert.equal(await summary.innerText(), language === 'ja' ? 'アプリ情報' : 'About this app', label);
            await summary.focus();
            await page.keyboard.press('Enter');
            assert.equal(await page.locator('.build-details').getAttribute('open'), '', label);
            assert.equal(await page.locator('#buildVersion').innerText(), version, label);
            assert.match(await page.locator('#builtAt').innerText(), /^\d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC$/, label);
            const finalItem = page.locator('#helpDialog button[data-bk-copy]');
            await body.evaluate(el => { el.scrollTop = el.scrollHeight; });
            const finalBox = await finalItem.boundingBox(), bodyBox = await body.boundingBox();
            assert.ok(finalBox && bodyBox && finalBox.y >= bodyBox.y - 1 && finalBox.y + finalBox.height <= bodyBox.y + bodyBox.height + 1, label + ': final Help item reachable');
            const license = page.locator('.license-details > summary');
            await license.scrollIntoViewIfNeeded();
            const licenseBox = await license.boundingBox();
            assert.ok(licenseBox && licenseBox.y >= bodyBox.y - 1 && licenseBox.y + licenseBox.height <= bodyBox.y + bodyBox.height + 1, label + ': license summary reachable');
            await license.click();
            assert.match(await page.locator('#appLicenseText').innerText(), /^MIT License/m, label);
            await license.click();
            assert.ok(await body.evaluate(el => el.scrollWidth <= el.clientWidth + 1), label + ': Help width');
            const headerBox = await page.locator('#helpDialog .dialog-header').boundingBox();
            assert.ok(headerBox && headerBox.y >= 0 && headerBox.y + headerBox.height <= height, label + ': header visible');
            if (file === 'dist/index.html' && [1360, 320].includes(width)) {
              await page.screenshot({ path: path.join(results, `help-${language}-${width}.png`) });
            }
            const beforeScroll = await page.evaluate(() => scrollY);
            await page.mouse.move(2, Math.floor(height / 2));
            await page.mouse.wheel(0, 400);
            await page.waitForTimeout(100);
            assert.equal(await page.evaluate(() => scrollY), beforeScroll, label + ': background locked');
            await page.keyboard.press('Escape');
            assert.equal(await page.locator('#helpDialog').isVisible(), false, label + ': Escape');
            await page.locator('#helpButton').click();
            await page.locator('#closeHelpButton').click();
            assert.equal(await page.locator('#helpDialog').isVisible(), false, label + ': reopen and Close');
            assert.deepEqual(errors, [], label + ': console errors');
            assert.deepEqual(requests, [], label + ': external runtime requests');
            console.log('PASS ' + label);
          } catch (error) {
            await page.screenshot({ path: path.join(results, `failure-${file.replace(/[^a-z0-9]/gi, '-')}-${language}-${width}x${height}.png`) }).catch(() => {});
            throw error;
          } finally {
            await context.close();
          }
        }
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
