// Reconstructed local packaging source, approved 2026-10-16 (Asia/Tokyo).
// This is a Node build adapter; it is NOT deployed to the retired Sites host.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

export const VERSION = '6.85.0';
export const BASELINE_BLOB = 'ee0c1d906375c7d34ebc3046719abef10d42c7ae';
export const CORE_START = 'function e(){if(window.__genericFashionAutoPagerV641)return;';
export const REALTIME_GUARD = 'if(/^search\\.yahoo\\.co\\.jp$/i.test(location.hostname)&&/^\\/realtime\\/search\\/?$/i.test(location.pathname))return;';
export const PRODUCT_GUARD = 'if(isGenericFashionProductPageV646())return;';
export const COMMERCE_IMAGE_REPLACEMENTS = [
  ['function _(t,e){if(!t)return!1;let n=!1;', 'function _(t,e){if(!t)return!1;const c=useGenericCommerceLazyImagesV646(t);let n=!1;'],
  [String.raw`i.setAttribute("loading",/(^|\.)buzzap\.jp$/i.test(location.hostname)?"lazy":"eager")`, String.raw`i.setAttribute("loading",/(^|\.)buzzap\.jp$/i.test(location.hostname)||c?"lazy":"eager")`],
];
// Capture before legacy hydration exposes hidden images. Restore only the imported
// Google subtree; no source CSS is inserted into the first page.
export const GOOGLE_LAYOUT_REPLACEMENTS = [
  ['function(t,e){for(const n of t.querySelectorAll("img"))', 'await async function(t,e){await captureGenericGoogleLayoutRequiredV662(t);for(const n of t.querySelectorAll("img"))'],
  ['const u=function(e,n,o){const i=document.createElement("section");', 'const u=await async function(e,n,o){const i=document.createElement("section");'],
  ['const u=document.importNode(e,!0);', 'const u=document.importNode(e,!0);if(r&&isGenericGoogleLayoutSourceV647(e)&&!await applyGenericGoogleLayoutV647(e,u))throw new Error("検索結果の表示が更新されました。再読み込みしてください");'],
  ['function y(t,e){if(!t?.querySelector)return!1;', 'function y(t,e){if(!t?.querySelector||hasGenericGoogleLayoutV647(t))return!1;'],
  ['function M(t){if(!t)return;', 'function M(t){if(!t||hasGenericGoogleLayoutV647(t))return;'],
  ['function _(t,e){if(!t)return!1;', 'function _(t,e){if(!t||hasGenericGoogleLayoutV647(t))return!1;'],
  ['o<=3&&r.size<=4&&e.push({card:n,titleInfo:t})', 'o<=3&&r.size<=4&&!hasGenericGoogleMultipleResultsV658(n)&&e.push({card:n,titleInfo:t})'],
  ['const m=()=>{r&&t.googleFixBrokenMultiImageRichResults&&(y(u,i),M(u))}', 'const m=()=>{r&&t.googleFixBrokenMultiImageRichResults&&(y(u,i),M(u));if(r)repairGenericGoogleResultBoundariesV658(u)}'],
];
// Keep Google titles and recurring tail controls settled before they are shown.
export const GOOGLE_PAGINATION_REPLACEMENTS = [
  ["const o=[\"a#pnnext[href]\",'a[aria-label=\"Next page\"][href]','a[aria-label=\"次へ\"][href]','a[aria-label*=\"次のページ\"][href]','a[rel~=\"next\" i][href]','nav a[href*=\"start=\"]','[role=\"navigation\"] a[href*=\"start=\"]','a[href*=\"/search?\"][href*=\"start=\"]'];for(const c of o)for(const o of e.querySelectorAll(c)){const e=et(o,n);if(!nt(e,n))continue;const r=rt(n),i=rt(e);if(!r||!i)continue;const a=V(r.searchParams.get(\"start\"))??0,s=V(i.searchParams.get(\"start\"));if(null!==s&&s>a)return t.googleForceJapaneseUi?b(i.href):i.href}", 'const next=genericGoogleForwardLink(e,n);if(next)return t.googleForceJapaneseUi?b(next):next;'],
  ['function U(t){const e=', 'function U(t){const result=genericGoogleResultOrGate(t);if(result!==null)return result;const e='],
  ['if(!o.has(s)&&(o.add(s),n.push(s),n.length>=8))break', 'if(!o.has(s)){o.add(s);n.push(s)}'],
];
export const GOOGLE_STAGING_REPLACEMENTS = [
  ["if(!u||!u.childElementCount)throw new Error(\"追加できる本文がありません\");","if(!u||!u.childElementCount)throw new Error(\"追加できる本文がありません\");if(r){cleanGenericGoogleImportedTailV663(u);if(t.googleRestoreYouTubeOriginalTitles)await prepareGenericGoogleTitlesV663(u,S,C,v)}"],
  [",r&&t.googleRestoreYouTubeOriginalTitles&&async function(t){if(!t)return;const e=new Set,n=[];for(const i of t.querySelectorAll(\"a[href]\")){const o=S(i.getAttribute(\"href\")||i.href);if(!o)continue;let r=i;for(let e=0;r&&r!==t&&e<9&&!r.querySelector?.('h3,[role=\"heading\"]');e+=1)r=r.parentElement;if(!r||r===t||e.has(r))continue;e.add(r);const a=r.querySelector(\"h3\")||Array.from(r.querySelectorAll('[role=\"heading\"]')).find(t=>{const e=Number(t.getAttribute(\"aria-level\")||0);return!e||e>=2});if(!a)continue;const s=w(r,a);s&&v(a,s),n.push({titleElement:a,video:o})}let o=0;const r=Math.min(3,n.length);await Promise.all(Array.from({length:r},async()=>{for(;o<n.length;){const{titleElement:t,video:e}=n[o];o+=1;try{const n=await C(e);if(!n||!t.isConnected)continue;v(t,n)}catch{}}}))}(u);",";/* generic-google-titles-prepared-v663 */"],
  ["function(t){const e=l.nextUrl;if(e)for","function(t){if(r)return;const e=l.nextUrl;if(e)for"],
  ["function dt(t,e=\"\"){","function dt(t,e=\"\"){if(r)syncGenericGoogleTailV663(l.target,!l.paused&&!l.stopped&&!!l.nextUrl,l.nextUrl);"],
  ["function ut(){","function ut(){if(r)syncGenericGoogleTailV663(l.target,false,l.nextUrl);"],
  ["function mt(){","function mt(){if(r)syncGenericGoogleTailV663(l.target,false,l.nextUrl);"],
];
// Google keeps one prepared page ahead of the reader. Other sites retain their
// existing sentinel, delay and resume behavior exactly.
export const GOOGLE_READ_AHEAD_REPLACEMENTS = [
  [';async function f(){if(l.loading||l.paused||l.stopped)return;', ';const genericGoogleReadAheadV665=r?createGenericGoogleReadAheadV665(l,f):null;async function f(){if(l.loading||l.paused||l.stopped||genericGoogleReadAheadV665&&!genericGoogleReadAheadV665.valid())return;const googleReadAheadTicketV665=genericGoogleReadAheadV665?.ticket();'],
  ['(/(^|\\.)buzzap\\.jp$/i.test(location.hostname)&&"primary"===l.target?.id&&d?.parentNode===l.target?l.target.insertBefore(u,d):l.target.appendChild(u));', 'if(genericGoogleReadAheadV665&&(!genericGoogleReadAheadV665.valid(googleReadAheadTicketV665)||l.paused||l.stopped))return;(/(^|\\.)buzzap\\.jp$/i.test(location.hostname)&&"primary"===l.target?.id&&d?.parentNode===l.target?l.target.insertBefore(u,d):l.target.appendChild(u));if(genericGoogleReadAheadV665)genericGoogleReadAheadV665.appended(u);'],
  ['finally{o&&o(),l.loading=!1,setTimeout(()=>{', 'finally{o&&o(),l.loading=!1;if(genericGoogleReadAheadV665)genericGoogleReadAheadV665.schedule();else setTimeout(()=>{'],
  ['}catch(i){l.lastError=i instanceof Error?i.message:String(i),', '}catch(i){if(genericGoogleReadAheadV665&&(!genericGoogleReadAheadV665.valid(googleReadAheadTicketV665)||l.paused))return;l.lastError=i instanceof Error?i.message:String(i),'],
  ['(()=>{const t=/(^|\\.)buzzap\\.jp$/i.test(location.hostname),e="IntersectionObserver"in window;', '(()=>{if(genericGoogleReadAheadV665)return;const t=/(^|\\.)buzzap\\.jp$/i.test(location.hostname),e="IntersectionObserver"in window;'],
  ['(dt(`自動 ${l.pages}/${t.maxPages}`),ct()<=h&&f())', '(dt(`自動 ${l.pages}/${t.maxPages}`),genericGoogleReadAheadV665?genericGoogleReadAheadV665.schedule():ct()<=h&&f())'],
];
export const GOOGLE_FRAME_PREPARATION_REPLACEMENTS = [
  ["return await async function(t,e,n){const o=t=>new Promise(e=>window.setTimeout(e,t)),r=e.scrollingElement||e.documentElement,i=Math.max(0,r.scrollHeight-t.innerHeight),a=i>0?[.35,.7,1]:[0];for(const c of a)t.scrollTo(0,Math.floor(i*c)),t.dispatchEvent(new Event(\"scroll\")),await o(180);const s=Array.from(n.querySelectorAll(\"img\"));s.length?await Promise.race([Promise.allSettled(s.slice(0,24).map(t=>new Promise(e=>{if(t.complete)return e();t.addEventListener(\"load\",e,{once:!0}),t.addEventListener(\"error\",e,{once:!0})}))),o(1600)]):await o(450)}(o,i,c)","return await hydrateGenericGoogleFrameV666(o,i,c,K)"],
  ["await async function(t,e){await captureGenericGoogleLayoutRequiredV662(t);for(const n of t.querySelectorAll(\"img\")){const t=n.currentSrc||n.src||n.getAttribute(\"src\")||\"\";t&&!K(t)&&(Z(n,\"src\",t,e),n.removeAttribute(\"srcset\"));const o=n.getBoundingClientRect().width,r=n.getBoundingClientRect().height;o>1&&!n.getAttribute(\"width\")&&n.setAttribute(\"width\",String(Math.round(o))),r>1&&!n.getAttribute(\"height\")&&n.setAttribute(\"height\",String(Math.round(r))),n.setAttribute(\"loading\",\"eager\"),n.style.setProperty(\"opacity\",\"1\",\"important\"),n.style.setProperty(\"visibility\",\"visible\",\"important\"),n.style.removeProperty(\"display\")}for(const n of t.querySelectorAll(\"*\")){const t=n.ownerDocument.defaultView?.getComputedStyle(n).backgroundImage||\"\";t&&\"none\"!==t&&/url\\(/i.test(t)&&n.style.setProperty(\"background-image\",t,\"important\")}}(c,a)","await captureGenericGoogleLayoutRequiredV662(c),await hydrateGenericGoogleCapturedImagesV666(c,a,K,Z)"],
  ["let n,i,a;if(r&&t.googleUseRenderedFrame){","let n,i,a,googleTitleStartedV666;if(r&&t.googleUseRenderedFrame){"],
  ["const c=await p(i,t.googleFrameTimeoutMs);","const c=await p(i,t.googleFrameTimeoutMs);const googleTitleStartedV666=t.googleRestoreYouTubeOriginalTitles?primeGenericGoogleTitlesV666(c,S,C):undefined;"],
  ["{document:i,root:c,url:a,cleanup:r}","{document:i,root:c,url:a,cleanup:r,titleStarted:googleTitleStartedV666}"],
  ["a=r.root,o=r.cleanup}else{","a=r.root,o=r.cleanup,googleTitleStartedV666=r.titleStarted}else{"],
  ["await prepareGenericGoogleTitlesV663(u,S,C,v)","await prepareGenericGoogleTitlesV663(u,S,C,v,{preparation:googleTitleStartedV666,shouldYield:()=>genericGoogleReadAheadV665?.urgent()})"],
];

// Exact original ranges are pinned so unrelated legacy features cannot drift.
export const MODULE_REPLACEMENTS = [
  { path: 'src/cityhill-autopager.js', marker: '/* generic-cityhill-product-autopager-v644 */', length: 25163, sha256: '5d78b160a166cf9ab2725ac7baa2b462bca090fde2469e98475db5f7fbe6ebd1' },
  { path: 'src/fashion-autopager.js', marker: '/* generic-fashion-product-autopager-v641 */', length: 20704, sha256: 'c8a9c1da5696c0828a0aa4c1d0c7d00e4a2460fb458dfd2f1eccbf9c9d94772a' },
  { path: 'src/rlab-autopager.js', marker: '/* generic-rlab-product-autopager-v640 */', length: 12926, sha256: '3a9977843a009eca38ec73418a40f21d5685493cf065c6812c261be7cfca132e' },
];
export const END = '// ==/UserScript==';
const root = new URL('../', import.meta.url);

export async function buildUserscript() {
  const bytes = await readFile(new URL('Android_Generic_AutoPager_v6.44.js', root));
  const blob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
  assert.equal(blob, BASELINE_BLOB, 'Frozen v6.44 baseline changed; rebase before building');
  const baseline = bytes.toString('utf8');
  const end = baseline.indexOf(END) + END.length;
  const original = baseline.slice(end);
  assert.equal(original.split(CORE_START).length, 2, 'Generic core boundary is ambiguous');
  let body = original;
  for (const spec of MODULE_REPLACEMENTS) {
    assert.equal(body.split(spec.marker).length, 2, 'Ambiguous module: ' + spec.path);
    const start = body.indexOf(spec.marker), old = body.slice(start, start + spec.length);
    assert.equal(createHash('sha256').update(old).digest('hex'), spec.sha256, 'Baseline module mismatch: ' + spec.path);
    const replacement = (await readFile(new URL(spec.path, root), 'utf8')).trim();
    assert(replacement.startsWith(spec.marker) && replacement.endsWith('})();'));
    body = body.slice(0, start) + replacement + body.slice(start + spec.length);
  }
  const guardHelper = (await readFile(new URL('src/fashion-product-guard.js', root), 'utf8')).trim();
  body = body.replace(CORE_START, `${guardHelper}\nfunction e(){${REALTIME_GUARD}${PRODUCT_GUARD}${CORE_START.slice('function e(){'.length)}`);
  for (const [from, to] of COMMERCE_IMAGE_REPLACEMENTS) {
    assert.equal(body.split(from).length, 2, 'Generic image hydration boundary changed');
    body = body.replace(from, to);
  }
  for (const [from, to] of [...GOOGLE_PAGINATION_REPLACEMENTS, ...GOOGLE_STAGING_REPLACEMENTS]) {
    assert.equal(body.split(from).length, 2, 'Google staging boundary changed');
    body = body.replace(from, to);
  }
  for (const [from, to] of GOOGLE_LAYOUT_REPLACEMENTS) {
    assert.equal(body.split(from).length, 2, 'Google layout boundary changed');
    body = body.replace(from, to);
  }
  for (const [from, to] of GOOGLE_READ_AHEAD_REPLACEMENTS) {
    assert.equal(body.split(from).length, 2, 'Google read-ahead boundary changed');
    body = body.replace(from, to);
  }
  for (const [from, to] of GOOGLE_FRAME_PREPARATION_REPLACEMENTS) {
    assert.equal(body.split(from).length, 2, 'Google frame preparation boundary changed');
    body = body.replace(from, to);
  }
  const oldPaint = 'if(r)repairGenericGoogleResultBoundariesV658(u)';
  const cleanClone = 'for(const t of u.querySelectorAll(s))t.remove();';
  assert.equal(body.split(cleanClone).length, 2, 'Google clone cleanup boundary changed');
  body = body.replace(cleanClone, 'if(r)pruneGenericGoogleFeaturedProductsV672?.(u);' + cleanClone);
  assert.equal(body.split(oldPaint).length, 2, 'Google result boundary hook changed');
  body = body.replace(oldPaint, 'if(r){repairGenericGoogleResultBoundariesV658(u);repairGenericGoogleMobileFramesV668(u)}');
  const googleMobileFrames = (await readFile(new URL('src/google-mobile-result-frames.js', root), 'utf8')).trim();
  const pagination = (await readFile(new URL('src/google-pagination.js', root), 'utf8')).trim();
  const googleLayout = (await readFile(new URL('src/google-import-layout.js', root), 'utf8')).trim();
  const googleStaging = (await readFile(new URL('src/google-import-staging.js', root), 'utf8')).trim();
  const googleReadAhead = (await readFile(new URL('src/google-read-ahead.js', root), 'utf8')).trim();
  const leadingGap = (await readFile(new URL('src/google-leading-gap.js', root), 'utf8')).trim();
  const localReferences = (await readFile(new URL('src/google-local-references.js', root), 'utf8')).trim();
  const startup = (await readFile(new URL('src/google-startup.js', root), 'utf8')).trim();
  const boot = 'return n=!0,void e();t+=1,t<80';
  assert.equal(body.split(boot).length, 2, 'Expected one document ready entry point');
  body = body.replace(boot, 'return n=!0,void startGenericPagerWithGoogleResults(e);t+=1,t<80');
  const frameReady = 'if(a&&a.querySelector("a[href]"))return void n(a);const s=U(t);';
  assert.equal(body.split(frameReady).length, 2, 'Expected one rendered Google root wait');
  body = body.replace(frameReady, 'if(genericGoogleReadyFrameRoot(a))return void n(a);const s=U(t);');
  const signatureLink = 'let t=et(r,e);if(!t)continue;const i=rt(t);';
  assert.equal(body.split(signatureLink).length, 2, 'Expected one Google result signature loop');
  body = body.replace(signatureLink, 'let t=genericGoogleGotoDestination(r,e)||et(r,e);if(!t)continue;const i=rt(t);');
  const signatureURL = 'if(/^(?:www\\.)?google\\.[a-z.]+$/i.test(a.hostname))continue;a.hash="";const s=a.href;';
  assert.equal(body.split(signatureURL).length, 2, 'Expected one Google signature destination');
  body = body.replace(signatureURL, 'a.hash="";const s=/^(?:www\\.)?google\\.[a-z.]+$/i.test(a.hostname)?(a.pathname==="/goto"?genericGoogleGotoIdentity(r,e):""):a.href;if(!s)continue;');
  const cloneReady = 'u.dataset.genericAutopagerPage=String(o),i.appendChild(u)';
  assert.equal(body.split(cloneReady).length, 2, 'Expected one Google clone mount');
  body = body.replace(cloneReady, 'u.dataset.genericAutopagerPage=String(o),normalizeGenericGoogleGotoLinks(u,n),scopeGenericGoogleReferences(u,o,n,e.ownerDocument.URL),i.appendChild(u)');
  const hiddenPanels = 'for(const u of t.querySelectorAll("[hidden],[inert]"))u.remove();for(const u of t.querySelectorAll(\'[aria-expanded="false"][aria-controls]\')){const e=u.getAttribute("aria-controls");if(!e)continue;const n=Array.from(t.querySelectorAll("[id]")).find(t=>t.id===e);n&&n.remove()}';
  assert.equal(body.split(hiddenPanels).length, 2, 'Expected one Google hidden panel cleanup');
  body = body.replace(hiddenPanels, 'pruneGenericGoogleHiddenPanels(t)');
  const appended = 'if(genericGoogleReadAheadV665)genericGoogleReadAheadV665.appended(u);';
  assert.equal(body.split(appended).length, 2, 'Expected one Google page append hook');
  body = body.replace(appended, 'const emptyImportedGooglePage=genericGoogleReadAheadV665?.appended(u)===false;if(r&&!emptyImportedGooglePage)checkGenericGooglePageStart(u);');
  // A blank source page can point to another genuine page. Follow that link,
  // but never synthesize endless offsets from a page with no remaining content.
  const afterPage = 'l.pages+=1,l.retryCount=0,l.nextUrl=$(n,i,l.rule)';
  const address = 't.updateAddressBar)try{history.replaceState(history.state,"",i)}';
  const loadedEvent = 'document.dispatchEvent(new CustomEvent("GenericAutoPagerLoaded",{detail:{page:l.pages,url:i,container:u}}))';
  for (const marker of [afterPage, address, loadedEvent]) assert.equal(body.split(marker).length, 2);
  body = body.replace(afterPage, 'l.pages+=1,l.retryCount=0,l.nextUrl=emptyImportedGooglePage?genericGoogleForwardLink(n,i):$(n,i,l.rule)')
    .replace(address, '!emptyImportedGooglePage&&' + address)
    .replace(loadedEvent, 'emptyImportedGooglePage||' + loadedEvent);
  const googleFramePreparation = (await readFile(new URL('src/google-frame-preparation.js', root), 'utf8')).trim();
  assert.equal(body.split('function e(){').length, 2, 'Google layout helper boundary changed');
  body = body.replace('function e(){', () => `${googleLayout}\n${googleStaging}\n${pagination}\n${googleReadAhead}\n${googleFramePreparation}\n${googleMobileFrames}\n${leadingGap}\n${localReferences}\n${startup}\nfunction e(){`);
  let header = baseline.slice(0, end).replace(/^(\/\/ @version\s+)6\.44\.0$/m, `$1${VERSION}`);
  header = header.replace('// @description  ', '// @description  Yahooリアルタイム検索の「もっと見る」をスクロールで自動読込。公式ボタン利用・二重読込防止・エラー時の手動操作を維持。');
  header = header.replace('// @description  ', '// @description  服ブランド一覧のスクロール負荷を削減。商品詳細の誤ページ探索防止・CITYHILLサムネイルのタップ補助。');
  header = header.replace('// @description  ', '// @description  Google追加ページの動画・商品・記事カードの表示崩れを修正。取得元の配置・配色・非表示状態を引き継ぎ、画像・再生ボタン・説明文の重なりと記事の誤変換を防止。');
  const module = await readFile(new URL('src/yahoo-realtime-autopager.js', root), 'utf8');
  assert(module.includes('__genericYahooRealtimeAutoPagerV645'));
  const gallery = await readFile(new URL('src/cityhill-gallery-compat.js', root), 'utf8');
  const googleCleanup = await readFile(new URL('src/google-search-cleanup.js', root), 'utf8');
  header = header.replace('// @description  ', '// @description  Google検索が白いままになる不具合を修正。表示設定の書き換え競合を制限し、ページ全体・検索欄・結果一覧の誤非表示を防止。補正案内・現在地帯・AI概要の非表示を継続。');
  header = header.replace('// @description  ', '// @description  Google検索語の再編集・日本語変換時の重さを修正。入力中の不要な走査を休止し、候補更新とキーボード表示による全結果再走査を除外。長い処理を分割し、検索確定後に自動再開。');
  header = header.replace('// @description  ', '// @description  Google追加ページの同じ枠内にある独立した検索結果の区切りを補修。サイトURLとリンクから境界を判定し、見出し形式や大きなページにも対応。複数結果を料金から商品1枚にまとめる誤変換を防止。');
  header = header.replace('// @description  ', '// @description  Google検索の一覧直下に並ぶ結果の区切り欠落を修正。既存の余白へ区切りを描画し、表示間隔を維持。同じ見出し内の親ドメインのサイト名とサブドメインURLの二重計数を修正。');
  header = header.replace('// @description  ', '// @description  Google追加結果の区切り補修が背景色の違いだけで中止される問題を修正。既存の隙間へ明示的に描画し、細い枠線と結果の配置を維持。');
  header = header.replace('// @description  ', '// @description  Google追加ページの商品カードの横並び幅、角丸背景、星評価、在庫アイコンとCSSの区切りを保持。大きなページでも表示の引き継ぎを中止せず、非表示部分を省いて処理を分割。');
  header = header.replace('// @description  ', '// @description  Googleの同一枠内の検索結果の区切りを補修。自動追加中の末尾案内を整理し、YouTubeの見出しを追加前に確定。Google診断ログ機能を削除。');
  header = header.replace('// @description  ', '// @description  Google追加結果の接したカードと、PDF表示・折返し装飾を含むURL行で区切り補修から漏れる条件を修正。既存の余白内で描画し、結果の位置と高さを維持。');
  header = header.replace('// @description  ', '// @description  Googleのページ境界でスクロールが止まる待ち時間を軽減。次の1ページを先に準備し、閲覧位置に応じて先読みを継続。検索語の変更・一時停止・画面離脱時の古い結果の追加を防止。');
  header = header.replace('// @description  ', '// @description  Googleの連続スクロール時に次ページの準備が追いつかない問題を修正。描画の固定待機と背景情報の二重走査を削除。動画タイトル取得を並行し、スクロール中は遅いタイトル応答でページ全体を止めません。');
  header = header.replace('// @description  ', '// @description  Googleの自動追加ページで、同じ枠に並ぶ検索結果の間に灰色の区切りを表示。前のページとリンク先・見出し・本文が一致する通常の検索結果の重複表示を抑制。');
  header = header.replace('// @description  ', '// @description  Googleモバイル検索の追加ページで、結果の間から消えていた背景色を引き継ぎ、複数の結果がひと続きに見える箇所に区切りを追加。');
  header = header.replace('// @description  ', '// @description  Google検索でページをまたいで同じTikTok動画が2回表示される問題を修正。');
  header = header.replace('// @description  ', '// @description  Google検索の「注目されている商品」で、横並びのカードと画像付きの価格帯が残る表示を修正。');
  header = header.replace('// @description  ', '// @description  「注目されている商品」の2列の商品一覧と「その他の商品」を除去。自動追加する各ページも表示前に処理。');
  header = header.replace('// @description  ', '// @description  Google検索のレシピ欄を初回・追加ページで非表示にします。');
  header = header.replace('// @description  ', '// @description  Google検索の商品欄から取り残された価格帯と空の開閉行を非表示にします。');
  header = header.replace('// @description  ', '// @description  Google検索の「その他の画像」の直後に残る空行と価格帯を、リンクやボタンの形式によらずまとめて除去。');
  header = header.replace('// @description  ', '// @description  Google検索の画像一覧の下に残る、開閉ボタン付きの価格帯を余白と区切り線ごと非表示にします。');
  header = header.replace('// @description  ', '// @description  Google検索の連続スクロールで、別の検索語への移動、ページ飛ばし、先頭8リンクの一致や確認画面の文言による誤停止、古いWebViewでの区切り処理エラーを修正。');
  header = header.replace('// @description  ', '// @description  Google検索のページ追加で、サイト指定・言語・地域などの検索条件が外れる問題を修正。');
  header = header.replace('// @description  ', '// @description  Google検索の追加ページで、ページ見出しと先頭の検索結果の間に残る大きな空枠を折りたたみます。');
  header = header.replace('// @description  ', '// @description  Googleの追加ページで地図が消えたりボタンのタップ範囲が縮んだりする問題を修正。');
  header = header.replace('// @description  ', '// @description  Google追加ページの大きな先頭余白、別ページに向くページ内リンク・入力ラベル、画面幅変更後のグリッドのはみ出しを修正。');
  header = header.replace('// @description  ', '// @description  Google検索で結果欄の生成が遅い場合や、掲載先がGoogleの/gotoリンクで渡される場合に次ページの追加が止まる問題を修正。');
  header = header.replace('// @description  ', '// @description  Googleの追加ページで、映画などの検索結果の見出し・説明・評価・画像が右端に重なる問題を修正。');
  header = header.replace('// @description  ', '// @description  Google検索の追加ページで、別ページの折りたたみが閉じる問題、注釈リンクの再読み込み、読み上げ用の説明の取り違えを修正。');
  header = header.replace('// @description  ', '// @description  Google検索で結果が残っていないページに区切りだけを追加し、次ページがないのに先読みする問題を修正。');
  header = header.replace('// @description  ', '// @description  Googleの店舗検索で写真や地図の前に通常の検索結果が一瞬表示される現象を軽減。AI概要と一緒に店舗情報が消える問題を修正。');
  const output = `${header}\n\n${googleCleanup.trim()}\n${module.trim()}\n${gallery.trim()}\n${body}`;
  new Function(output);
  return output;
}

export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === '/android-generic-autopager.user.js' || path === '/Android_Generic_AutoPager_v6.63.js') {
      return new Response(await buildUserscript(), { headers: { 'content-type': 'application/javascript; charset=utf-8' } });
    }
    if (path === '/android-generic-autopager.meta.js') {
      const script = await buildUserscript();
      return new Response(script.slice(0, script.indexOf(END) + END.length) + '\n');
    }
    return new Response('Not found', { status: 404 });
  },
};
