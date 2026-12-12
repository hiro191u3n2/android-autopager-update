// A synthetic mobile business result. The local panel arrives in stages and
// Google briefly removes it on replacement. Exercise actual hit testing at
// paint time with the packaged script, without real searches or remote assets.
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { buildUserscript } from '../worker/index.js';

const old = await readFile(new URL('../Android_Generic_AutoPager_v6.84.js', import.meta.url), 'utf8');
const code = await buildUserscript();
const browser = await chromium.launch({executablePath: process.env.GOOGLE_TEST_CHROMIUM_EXECUTABLE});
const local = '<div id="local"><h2>サンプル店</h2><div id="tabs"><button>概要</button><button>写真</button><button>クチコミ</button><button>詳細</button></div></div>';
const panel = '<section id="panel"><div id="photos">写真</div><a id="call" href="tel:555">電話</a><a href="/maps/dir/">ルート</a></section>';
const listings = '<article id="one" class="MjjYud"><p>お店の公式サイト</p><a href="https://shop.example/"><h3>トップページ</h3></a></article>' +
  '<div class="Ww4FFb" id="two"><a href="/goto?url=signed&gsessionid=id"><span role="heading">関連サイト</span></a></div>';
const sample = `<script>
  const hit=id=>{
    const el=document.getElementById(id);
    if (!el) return false;
    const r=el.getBoundingClientRect();
    return r.height>0 && el.contains(document.elementFromPoint(r.x+10,r.y+6));
  };
  window.framesSeen=[];
  function tick(){
    const one=document.getElementById('one');
    if (one) framesSeen.push({stage:window.stage||'early',first:hit('one'),second:hit('two'),
      header:hit('query')&&hit('tabs'),photo:hit('photos'),top:one.getBoundingClientRect().top,
      indexed:one.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})});
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
</script>`;
async function run(name, script, { suffix='', header=local, ready='', stream=false, width=390, release='' }={}) {
  const page=await browser.newPage({viewport:{width,height:840},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  try {
    const html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <style>body{margin:0;font:16px/24px sans-serif}h2,h3,p{margin:0}button,input{height:42px}#photos{height:260px}#one,#two{padding:12px;min-height:110px}#query{width:80%}</style>
      <header><input id="query" name="q" value="サンプル"></header><main id="search">${header}<div id="rso">
      <div id="mount">${ready}</div><div id="group">${listings}<p id="other">関連する質問</p></div>${sample}
      <script>
      const mount=document.getElementById('mount');
      if (${stream}) {
        setTimeout(()=>{stage='photo';mount.innerHTML=${JSON.stringify(panel)};},125);
        setTimeout(()=>{stage='swap';mount.replaceChildren();},225);
        setTimeout(()=>{stage='final';mount.innerHTML=${JSON.stringify(panel)};},300);
      }
      </script><script src="/block.js"></script></div></main>`;
    await page.route('**/*', async route=>{
      const r=route.request();
      if (r.frame()!==page.mainFrame()) return route.abort();
      if (r.url().endsWith('/block.js')) {
        await new Promise(resolve=>setTimeout(resolve,80));
        return route.fulfill({contentType:'application/javascript',body:''});
      }
      return route.fulfill({contentType:'text/html',body:html});
    });
    await page.addInitScript({content:script});
    await page.goto('https://www.google.com/search?q=sample'+suffix);
    if (release) await page.evaluate(action=>{
      if (action==='edit') document.getElementById('query').focus();
      if (action==='route') history.replaceState({},'', '/search?q=another');
      if (action==='leave') dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
      if (action==='touch') document.body.dispatchEvent(new Event('touchstart',{bubbles:true}));
      window.stage='released';
    }, release);
    await page.waitForTimeout(stream || name==='timeout' ? 500 : 80);
    const frames=await page.evaluate(()=>window.framesSeen);
    assert.deepEqual(errors,[],name);
    assert(frames.length>1,name+' captured frames');
    if (header===local) assert(frames.every(f=>f.header),name+' keeps controls visible');
    assert(frames.every(f=>f.indexed),name+' keeps original listing measurable');
    assert(await page.evaluate(()=>hit('other')),name+' keeps adjacent content visible');
    if (stream) {
      for (const stage of ['early','photo','swap','final']) assert(frames.some(f=>f.stage===stage),name+' '+stage);
      const before=frames.filter(f=>['early','swap'].includes(f.stage));
      assert(frames.filter(f=>['photo','final'].includes(f.stage)).every(f=>f.photo),name+' shows photos immediately');
      if (script===old) assert(before.every(f=>f.first&&f.second),'v6.84 must demonstrate both flashes');
      else assert(before.every(f=>!f.first&&!f.second),name+' no premature listings '+JSON.stringify(before.filter(f=>f.first||f.second)));
      assert(frames.at(-1).first && frames.at(-1).second && frames.at(-1).top>260,name+' final links');
    } else if (release || name==='timeout') {
      assert(frames.some(f=>!f.first&&!f.second),name+' exercised guard');
      assert(frames.at(-1).first && frames.at(-1).second,name+' restored links');
      assert(frames.filter(f=>f.stage==='released').every(f=>f.first&&f.second),name+' synchronous release');
    } else assert(frames.every(f=>f.first&&f.second),name+' no delay');
    assert.equal(await page.locator('[data-generic-google-local-pending]').count(),0,name+' no stale flags');
    assert.equal(await page.locator('#one a').getAttribute('href'),'https://shop.example/');
    console.log('PASS',name);
  } finally {await page.close();}
}
try {
  await run('v6.84 control',old,{stream:true});
  await run('stream and replace',code,{stream:true});
  await run('timeout',code);
  for (const release of ['touch','edit','route','leave']) await run(release,code,{release});
  await run('ordinary',code,{header:''});
  await run('similar prose',code,{header:'<div><span>概要</span><span>この商品の写真やクチコミが見られます</span></div>'});
  await run('complete panel',code,{ready:panel});
  await run('compact panel',code,{ready:'<a href="tel:555">電話</a>'});
  await run('desktop',code,{width:1200});
  for (const suffix of ['&udm=2','&udm=50','&tbm=vid','&start=10']) await run(suffix,code,{suffix});
} finally {await browser.close();}
