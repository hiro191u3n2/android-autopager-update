// Synthetic local results. The delayed heading fills an existing slot so any
// movement of the organic result comes from cleanup, not a growing fixture.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { buildUserscript } from '../worker/index.js';

const previous = await readFile(new URL('../Android_Generic_AutoPager_v6.84.js', import.meta.url), 'utf8');
const candidate = await buildUserscript();
const notices = {
  overview: '<div id="notice" data-attrid="AIOverview"><h2>AI による概要</h2><p>お店の概要</p></div>',
  error: '<div id="notice">現在、AI による概要を生成できません。また後でお試しください。</div>',
};
function fixture(notice) {
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <style>h3{margin:0}#photo{height:180px}#hours{height:40px}</style>
    <main id="search"><div id="rso">
      <section class="MjjYud" id="details">
        <div id="photo">写真</div><a id="call" href="tel:555">電話</a>
        <a id="route" href="/maps/dir/">ルート</a><a href="https://shop.example/">ウェブサイト</a>
        ${notice}
        <div id="address" data-attrid="kc:/location/location:address">住所</div><div id="hours"></div>
      </section>
      <article><a href="https://shop.example/"><h3 id="organic">公式サイト</h3></a></article>
      <section id="standalone" class="MjjYud"><div data-attrid="AIOverview"><h2>AI による概要</h2><p>概要本文</p></div></section>
      <section class="MjjYud"><div data-aquarium><h2>AI による概要</h2><p id="answer">生成された回答</p><a href="tel:555">電話</a></div></section>
    </div></main>`;
}

const browser = await chromium.launch({executablePath: process.env.GOOGLE_TEST_CHROMIUM_EXECUTABLE});
try {
  for (const [name, script] of [['v6.84', previous], ['candidate', candidate]]) {
    for (const [kind, notice] of Object.entries(notices)) {
      const page = await browser.newPage({viewport:{width:390,height:800}, isMobile:true, hasTouch:true});
      const errors = [];
      page.on('pageerror', error => errors.push(String(error)));
      try {
        await page.route('**/*', route => route.request().frame() === page.mainFrame()
          ? route.fulfill({contentType:'text/html', body:fixture(notice)}) : route.abort());
        await page.addInitScript({content:script});
        await page.goto('https://www.google.co.jp/search?q=sample');
        const frames = await page.evaluate(async () => {
          const sample = () => new Promise(resolve => requestAnimationFrame(() => {
            const visible = id => document.getElementById(id).getClientRects().length > 0;
            resolve({
              details: ['photo','call','route','address'].map(visible),
              hidden: !visible('notice') && !visible('standalone') && !visible('answer'),
              top: document.getElementById('organic').getBoundingClientRect().top,
            });
          }));
          const before = await sample();
          document.getElementById('hours').innerHTML = '<h3>営業時間</h3>';
          return [before, await sample(), await sample()];
        });
        const label = name + ' ' + kind;
        assert.deepEqual(errors, [], label);
        assert(frames.every(frame => frame.hidden), label + ' hides both AI notices');
        if (name === 'v6.84') {
          assert(frames[0].details.every(value => !value), label + ' reproduces hidden local content');
          if (kind === 'overview') assert(frames.at(-1).top - frames[0].top >= 180, label + ' reproduces jump');
          else assert(frames.at(-1).details.every(value => !value), label + ' stays hidden');
        } else {
          assert(frames.every(frame => frame.details.every(Boolean)), label + ' preserves local content');
          assert(frames.every(frame => frame.top > 180 && frame.top === frames[0].top), label + ' stable result');
        }
        console.log('PASS', label, frames.map(frame => frame.top));
      } finally { await page.close(); }
    }
  }
} finally { await browser.close(); }
