'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { createApp, loadHtml } = require('./voting-test-harness.cjs');
const filename = path.resolve(__dirname, '..', process.env.PASS_THE_PHONE_VOTE_SOURCE || 'src/index.template.html');
const html = loadHtml(filename);

test('build information is the final Help body item, not main-page content', () => {
  const app = createApp(filename);
  const build = app.document.querySelector('.build-details');
  const body = app.el('helpDialog').querySelector('.dialog-body');
  assert.ok(build.parentElement === body, 'Build information belongs inside the scrolling Help body.');
  assert.ok(body.children.at(-1) === build, 'Build information follows all Help notes.');
  assert.equal(app.document.querySelector('main').querySelector('.build-details'), null);
  assert.equal(app.document.querySelectorAll('.build-details').length, 1);
  assert.ok(build.querySelector('summary'));
  for (const id of ['buildVersion', 'builtAt', 'appLicenseText']) {
    assert.equal(app.document.querySelectorAll('#' + id).length, 1, id + ' stays unique.');
    assert.ok(app.el(id).closest('.build-details') === build);
  }
});

test('header omits the version; app info and footer use the canonical version', () => {
  const app = createApp(filename, { language: 'en' });
  assert.doesNotMatch(html, /versionBadge|version-badge/);
  const version = require('../app.config.json').version;
  assert.equal(app.el('buildVersion').textContent, version);
  assert.equal(app.el('footerVersion').textContent, 'v' + version);
  assert.equal(app.run("t('buildInfo')"), 'About this app');
  assert.equal(app.run("t('localBadge')"), 'Fully local processing');
  app.el('languageButton').click();
  assert.equal(app.run("t('buildInfo')"), 'アプリ情報');
  assert.equal(app.run("t('localBadge')"), '完全ローカル処理');
  assert.match(html, /<a class="footer-link" href="https:\/\/github\.com\/ttomohisa\/htmlapps-pass-the-phone-vote"/);
  const license = html.match(/<pre [^>]*id="appLicenseText">([\s\S]*?)<\/pre>/)?.[1];
  assert.equal(license?.replaceAll('\r\n', '\n').trim(), fs.readFileSync(path.join(__dirname, '../LICENSE'), 'utf8').replaceAll('\r\n', '\n').trim());
});

test('keyboard clicks inside Help do not masquerade as backdrop clicks', () => {
  const app = createApp(filename);
  const dialog = app.el('helpDialog');
  dialog.getBoundingClientRect = () => ({ left: 100, top: 100, right: 740, bottom: 700 });
  app.el('helpButton').click();
  dialog.dispatch('click', { target: dialog.querySelector('.build-details').querySelector('summary'), clientX: 0, clientY: 0 });
  assert.equal(dialog.open, true, 'Keyboard activation of build details keeps Help open.');
  dialog.dispatch('click', { target: dialog, clientX: -1, clientY: -1 });
  assert.equal(dialog.open, false, 'A genuine backdrop click still closes Help.');
});

test('the footer alone is hidden on phones; About this app stays in Help', () => {
  const mobileCss = html.match(/@media\(max-width:680px\)\{([\s\S]*?)\n\s*@media/)?.[1] || '';
  assert.match(mobileCss, /\n\s+footer\{display:none\}/);
  assert.doesNotMatch(mobileCss, /\.build-details[^}]*display:none/);
  assert.match(html, /<details data-bk-about class="build-details">/);
});

// Source contracts complement native wheel, geometry, and keyboard checks.
test('native modal root and body locks are scoped to an open modal', () => {
  assert.match(html, /html:has\(dialog:modal\),\s*body:has\(dialog:modal\)\s*\{\s*overflow:\s*hidden;?\s*\}/);
});

test('Help omits internal layout and focus audit prose', () => {
  assert.doesNotMatch(html, /data-i18n="helpModalScroll"/);
  assert.doesNotMatch(html, /ダイアログを開いている間は背景のスクロールが止まります。/);
  assert.doesNotMatch(html, /Background scrolling is paused while a dialog is open\./);
});

test('the existing decorative local-processing shield is retained', () => {
  const badge = html.match(/<div class="local-badge">([\s\S]*?)<\/div>/)?.[1] || '';
  assert.match(badge, /aria-hidden="true"/);
  assert.match(badge, /d="M12 3 5 6v5c0 4\.6 2\.8 8 7 10 4\.2-2 7-5\.4 7-10V6z"/);
  assert.match(badge, /d="m9 12 2 2 4-5"/);
});

test('Help retains its bounded shell, fixed header, and scrollable reading body', () => {
  const shell = html.match(/#helpDialog\[open\]\s*\{([^}]+)\}/)?.[1] || '';
  const header = html.match(/\.dialog-header\s*\{([^}]+)\}/)?.[1] || '';
  const body = html.match(/\.dialog-body\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(shell, /display:\s*flex/);
  assert.match(shell, /flex-direction:\s*column/);
  assert.match(shell, /max-height:\s*calc\(100dvh - 28px - env\(safe-area-inset-top\) - env\(safe-area-inset-bottom\)\)/);
  assert.match(header, /flex:\s*0 0 auto/);
  assert.match(body, /min-height:\s*0/);
  assert.match(body, /flex:\s*1 1 auto/);
  assert.match(body, /overflow:\s*auto/);
  assert.match(body, /overscroll-behavior:\s*contain/);
  assert.match(body, /env\(safe-area-inset-bottom\)/);
});

test('confirmation and recovery share an open-only bounded flex shell', () => {
  const shell = html.match(/\.app-confirm-dialog\[open\]\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(shell, /display:\s*flex/);
  assert.match(shell, /flex-direction:\s*column/);
  assert.match(shell, /max-height:\s*min\(760px,calc\(100dvh - 28px - env\(safe-area-inset-top\) - env\(safe-area-inset-bottom\)\)\)/);
  for (const id of ['appConfirmDialog', 'sessionRecoveryDialog']) {
    assert.match(html, new RegExp(`<dialog class="app-confirm-dialog" id="${id}"`));
  }
});

test('confirmation and recovery headers cannot shrink away', () => {
  const header = html.match(/\.app-confirm-dialog \.app-confirm-header\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(header, /flex:\s*0 0 auto/);
});

test('confirmation and recovery bodies scroll through both existing actions', () => {
  const body = html.match(/\.app-confirm-dialog \.app-confirm-body\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(body, /min-height:\s*0/);
  assert.match(body, /flex:\s*1 1 auto/);
  assert.match(body, /overflow:\s*auto/);
  assert.match(body, /overscroll-behavior:\s*contain/);
  for (const [dialogId, firstAction, lastAction] of [
    ['appConfirmDialog', 'appConfirmCancel', 'appConfirmOk'],
    ['sessionRecoveryDialog', 'sessionRecoveryDiscard', 'sessionRecoveryContinue'],
  ]) {
    const dialog = html.match(new RegExp(`<dialog[^>]*id="${dialogId}"[^>]*>([\\s\\S]*?)<\\/dialog>`))?.[1] || '';
    assert.match(dialog, new RegExp(`<div class="app-confirm-body">[\\s\\S]*?<div class="app-confirm-actions">[\\s\\S]*?id="${firstAction}"[\\s\\S]*?id="${lastAction}"`));
  }
});

const recoveryKey = 'pass-the-phone-vote:vote-session:v1';
async function oneVoteSession(language = 'en') {
  const app = createApp(filename, { language });
  app.input(app.el('questionInput'), 'Synthetic recovery');
  app.inputs().forEach((input, index) => app.input(input, `Choice ${index + 1}`));
  app.input(app.el('participantCount'), '2');
  app.el('startVoteButton').click();
  app.el('appConfirmOk').click();
  await app.settle();
  app.el('beginVoteButton').click();
  app.el('voteOptions').children[0].click();
  app.el('confirmVoteButton').click();
  assert.equal(app.screen(), 'handoffScreen');
  assert.equal(JSON.parse(app.storage.get(recoveryKey)).state.completed, 1);
  return app;
}

// Model native default actions after running the actual application listeners.
// Close requests can be non-cancelable; this does not substitute for browser QA.
function platformCloseRequest(dialog, { closedBySupported = true, cancelable = true } = {}) {
  if (!dialog.open || (closedBySupported && dialog.getAttribute('closedby') === 'none')) return;
  const cancel = dialog.dispatch('cancel', { cancelable });
  if (!cancel.defaultPrevented && dialog.open) dialog.close();
  return cancel;
}
function pressEscape(dialog, options) {
  const keydown = dialog.dispatch('keydown', { key: 'Escape' });
  if (!keydown.defaultPrevented) platformCloseRequest(dialog, options);
  return keydown;
}

for (const language of ['en', 'ja']) {
  test(`recovery requires an explicit Continue or Discard decision in ${language}`, async () => {
    const previous = await oneVoteSession(language);
    for (const action of ['sessionRecoveryContinue', 'sessionRecoveryDiscard']) {
      const app = createApp(filename, { language, storage: previous.storage });
      const dialog = app.el('sessionRecoveryDialog');
      const saved = app.storage.get(recoveryKey);
      assert.equal(dialog.open, true);
      assert.equal(dialog.dispatch('cancel').defaultPrevented, true);
      assert.equal(dialog.dispatch('cancel', { cancelable: false }).defaultPrevented, false);
      dialog.dispatch('click', { clientX: -1, clientY: -1 });
      assert.equal(dialog.open, true);
      assert.equal(app.screen(), 'setupScreen');
      assert.equal(app.storage.get(recoveryKey), saved);
      app.el(action).click();
      assert.equal(dialog.open, false);
      if (action === 'sessionRecoveryContinue') {
        assert.equal(app.screen(), 'handoffScreen');
        assert.equal(app.run('state.completed'), 1);
        assert.equal(app.run('state.options[0].votes'), 1);
        assert.equal(app.storage.get(recoveryKey), saved);
      } else {
        assert.equal(app.screen(), 'setupScreen');
        assert.equal(app.run('state'), null);
        assert.equal(app.storage.has(recoveryKey), false);
      }
    }
  });

  test(`recovery rejects repeated platform close requests without activation in ${language}`, async () => {
    const previous = await oneVoteSession(language);
    const app = createApp(filename, { language, storage: previous.storage });
    const dialog = app.el('sessionRecoveryDialog');
    const saved = app.storage.get(recoveryKey);
    for (let attempt = 0; attempt < 3; attempt++) {
      platformCloseRequest(dialog, { cancelable: false });
      assert.equal(dialog.open, true);
      assert.equal(app.run('state'), null);
      assert.equal(app.storage.get(recoveryKey), saved);
    }
    app.el('sessionRecoveryContinue').click();
    assert.equal(app.screen(), 'handoffScreen');
    assert.equal(app.run('state.completed'), 1);
  });

  test(`recovery Escape fallback blocks dismissal when closedby is unsupported in ${language}`, async () => {
    const previous = await oneVoteSession(language);
    const app = createApp(filename, { language, storage: previous.storage });
    const dialog = app.el('sessionRecoveryDialog');
    const saved = app.storage.get(recoveryKey);
    for (let attempt = 0; attempt < 3; attempt++) {
      const keydown = pressEscape(dialog, { closedBySupported: false, cancelable: false });
      assert.equal(keydown.defaultPrevented, true);
      assert.equal(dialog.open, true);
      assert.equal(app.run('state'), null);
      assert.equal(app.storage.get(recoveryKey), saved);
    }
    assert.equal(dialog.dispatch('keydown', { key: 'Tab' }).defaultPrevented, false);
    assert.equal(dialog.dispatch('keydown', { key: 'Enter' }).defaultPrevented, false);
    app.el('sessionRecoveryDiscard').click();
    assert.equal(dialog.open, false);
    assert.equal(app.storage.has(recoveryKey), false);
  });

  for (const cancelable of [true, false]) {
    test(`Help and ordinary confirmation retain Escape dismissal in ${language}, cancelable=${cancelable}`, async () => {
      const app = createApp(filename, { language });
      app.el('helpButton').click();
      pressEscape(app.el('helpDialog'), { cancelable });
      assert.equal(app.el('helpDialog').open, false);
      const result = app.run("AppConfirm.ask({title:'Synthetic confirm',message:'Cancel safely'})");
      pressEscape(app.el('appConfirmDialog'), { cancelable });
      assert.equal(app.el('appConfirmDialog').open, false);
      assert.equal(await result, false);
      assert.equal(app.screen(), 'setupScreen');
    });
  }
}


test('setup hints remain in heading rows while help and save controls stay accessible', () => {
  const app = createApp(filename);
  assert.ok(app.el('setupTitle').classList.contains('sr-only'));
  for (const key of ['questionHelp', 'choicesHelp', 'participantsHelp']) {
    const hint = app.document.querySelector('[data-i18n="' + key + '"]');
    assert.ok(hint && hint.closest('.field-heading'), key + ' belongs beside its label');
  }
  assert.equal(app.document.querySelector('[data-i18n="presetHelp"]'), null);
  assert.ok(app.el('outputFilename').closest('.result-export-row'));
  assert.equal(app.el('revealScreen').querySelector('.abort-vote-button'), null);
});


test('CSS consolidation removes obsolete selectors and keeps result groups and textarea rules', () => {
  assert.doesNotMatch(html, /\.result-actions\s*\{/);
  assert.doesNotMatch(html, /\.option-number\s*\{/);
  assert.match(html, /\.result-share-actions\s*\{/);
  assert.match(html, /\.result-repeat-actions\s*\{/);
  assert.match(html, /\.filename-extension\s*\{/);
  const question = html.match(/\.question-input\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(question, /min-height:80px/);
  assert.match(question, /padding:12px 16px/);
});
