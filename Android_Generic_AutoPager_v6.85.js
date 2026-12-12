// ==UserScript==
// @name         Android 汎用オートページャー
// @namespace    https://example.local/userscripts
// @version      6.85.0
// @description  Googleの店舗検索で写真や地図の前に通常の検索結果が一瞬表示される現象を軽減。AI概要と一緒に店舗情報が消える問題を修正。Google検索で結果が残っていないページに区切りだけを追加し、次ページがないのに先読みする問題を修正。Google検索の追加ページで、別ページの折りたたみが閉じる問題、注釈リンクの再読み込み、読み上げ用の説明の取り違えを修正。Googleの追加ページで、映画などの検索結果の見出し・説明・評価・画像が右端に重なる問題を修正。Google検索で結果欄の生成が遅い場合や、掲載先がGoogleの/gotoリンクで渡される場合に次ページの追加が止まる問題を修正。Google追加ページの大きな先頭余白、別ページに向くページ内リンク・入力ラベル、画面幅変更後のグリッドのはみ出しを修正。Googleの追加ページで地図が消えたりボタンのタップ範囲が縮んだりする問題を修正。Google検索の追加ページで、ページ見出しと先頭の検索結果の間に残る大きな空枠を折りたたみます。Google検索のページ追加で、サイト指定・言語・地域などの検索条件が外れる問題を修正。Google検索の連続スクロールで、別の検索語への移動、ページ飛ばし、先頭8リンクの一致や確認画面の文言による誤停止、古いWebViewでの区切り処理エラーを修正。Google検索の画像一覧の下に残る、開閉ボタン付きの価格帯を余白と区切り線ごと非表示にします。Google検索の「その他の画像」の直後に残る空行と価格帯を、リンクやボタンの形式によらずまとめて除去。Google検索の商品欄から取り残された価格帯と空の開閉行を非表示にします。Google検索のレシピ欄を初回・追加ページで非表示にします。「注目されている商品」の2列の商品一覧と「その他の商品」を除去。自動追加する各ページも表示前に処理。Google検索の「注目されている商品」で、横並びのカードと画像付きの価格帯が残る表示を修正。Google検索でページをまたいで同じTikTok動画が2回表示される問題を修正。Googleモバイル検索の追加ページで、結果の間から消えていた背景色を引き継ぎ、複数の結果がひと続きに見える箇所に区切りを追加。Googleの自動追加ページで、同じ枠に並ぶ検索結果の間に灰色の区切りを表示。前のページとリンク先・見出し・本文が一致する通常の検索結果の重複表示を抑制。Googleの連続スクロール時に次ページの準備が追いつかない問題を修正。描画の固定待機と背景情報の二重走査を削除。動画タイトル取得を並行し、スクロール中は遅いタイトル応答でページ全体を止めません。Googleのページ境界でスクロールが止まる待ち時間を軽減。次の1ページを先に準備し、閲覧位置に応じて先読みを継続。検索語の変更・一時停止・画面離脱時の古い結果の追加を防止。Google追加結果の接したカードと、PDF表示・折返し装飾を含むURL行で区切り補修から漏れる条件を修正。既存の余白内で描画し、結果の位置と高さを維持。Googleの同一枠内の検索結果の区切りを補修。自動追加中の末尾案内を整理し、YouTubeの見出しを追加前に確定。Google診断ログ機能を削除。Google追加ページの商品カードの横並び幅、角丸背景、星評価、在庫アイコンとCSSの区切りを保持。大きなページでも表示の引き継ぎを中止せず、非表示部分を省いて処理を分割。Google追加結果の区切り補修が背景色の違いだけで中止される問題を修正。既存の隙間へ明示的に描画し、細い枠線と結果の配置を維持。Google検索の一覧直下に並ぶ結果の区切り欠落を修正。既存の余白へ区切りを描画し、表示間隔を維持。同じ見出し内の親ドメインのサイト名とサブドメインURLの二重計数を修正。Google追加ページの同じ枠内にある独立した検索結果の区切りを補修。サイトURLとリンクから境界を判定し、見出し形式や大きなページにも対応。複数結果を料金から商品1枚にまとめる誤変換を防止。Google検索語の再編集・日本語変換時の重さを修正。入力中の不要な走査を休止し、候補更新とキーボード表示による全結果再走査を除外。長い処理を分割し、検索確定後に自動再開。Google検索が白いままになる不具合を修正。表示設定の書き換え競合を制限し、ページ全体・検索欄・結果一覧の誤非表示を防止。補正案内・現在地帯・AI概要の非表示を継続。Google追加ページの動画・商品・記事カードの表示崩れを修正。取得元の配置・配色・非表示状態を引き継ぎ、画像・再生ボタン・説明文の重なりと記事の誤変換を防止。服ブランド一覧のスクロール負荷を削減。商品詳細の誤ページ探索防止・CITYHILLサムネイルのタップ補助。Yahooリアルタイム検索の「もっと見る」をスクロールで自動読込。公式ボタン利用・二重読込防止・エラー時の手動操作を維持。CITYHILLのpno実リンク・表示枠なし要素・取得先レイアウト照合を修正。追加失敗時は商品末尾の実リンクへ自動遷移。現在ページ番号の長押しでローカル診断。CITYHILL予約一覧の検索URL型ページ送り・番号のみ/装飾矢印・色違いcc・商品末尾/内部スクロール検知を修正。CITYHILL検索一覧のスマホ用URL・相対商品リンク・ページナビ・JS式次ページ・遅延描画・取得失敗時の再試行に対応。PAL CLOSET・atomicboxx・CITYHILL商品一覧の自動ページ追加。色違い維持・複数検索条件・動的商品表示に対応。Rlab store（ROJITA）の商品一覧末尾で次ページを自動追加。専用ページ送り・data-layzr画像・重複防止・最終ページ判定に対応。汎用オートページャー。固定URLからの直接更新に対応。Google追加ページ内の全商品カードを価格要素から特定し、実ページ配色の隔離レイアウトと検索結果区切りで重なり・色ずれ・連結表示を防止。「他の人はこちらも検索」非表示、YouTube原題復元・複数画像対策、PimEyes全画面日本語化・Android画像選択のフォーカス不具合修正、Yahooニュース全文表示・一覧限定UA・記事動画のEdge互換UAと公式プレイヤー準備までの前面サムネ表示・ニュース一覧先行描画と初期監視軽量化・初回一括整理による高速表示・可変案内枠非表示・記事一覧の画像拡大崩れ防止・リアルタイム検索上部キャンペーン枠非表示、スマホダイジェスト・Buzzap専用の解析完了待機・定期監視・3経路取得・継続再試行対応、Buzzapのフォロー案内枠を丸ごと非表示。
// @downloadURL  https://hiro191u3n2.github.io/android-autopager-update/android-generic-autopager.user.js
// @updateURL    https://hiro191u3n2.github.io/android-autopager-update/android-generic-autopager.meta.js
// @homepageURL  https://hiro191u3n2.github.io/android-autopager-update/
// @match        http://*/*
// @match        https://*/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      www.youtube.com
// @connect      youtube.com
// @connect      buzzap.jp
// @connect      www.buzzap.jp
// ==/UserScript==

// Hide Google's search notices without changing the query or the results.
// The public AI selectors are hints; ordinary result cards and question panels
// are always outside the text-matching path. No network requests are made.
var pruneGenericGoogleFeaturedProductsV672;
(function installGoogleSearchCleanupV648() {
  'use strict';
  const googleSuffixes = new Set(('com cat ad ae com.af com.ag com.ai am co.ao com.ar as at com.au az ba com.bd be bf bg com.bh bi bj com.bn com.bo com.br bs bt co.bw by com.bz ca cd cf cg ch ci co.ck cl cm cn com.co co.cr com.cu cv com.cy cz de dj dk dm com.do dz com.ec ee com.eg es com.et fi com.fj fm fr ga ge gg com.gh com.gi gl gm gp gr com.gt gy com.hk hn hr ht hu co.id ie co.il im co.in iq is it je com.jm jo co.jp co.ke com.kh ki kg co.kr com.kw kz la com.lb li lk co.ls lt lu lv com.ly co.ma md me mg mk ml com.mm mn ms com.mt mu mv mw com.mx com.my co.mz com.na com.ng com.ni ne nl no com.np nr nu co.nz com.om com.pa com.pe com.pg com.ph com.pk pl pn com.pr ps pt com.py com.qa ro ru rw com.sa com.sb sc se com.sg sh si sk com.sl sn so sm sr st com.sv td tg co.th com.tj tl tm tn to com.tr tt com.tw co.tz com.ua co.ug co.uk com.uy co.uz com.vc co.ve vg co.vi com.vn vu ws rs co.za co.zm co.zw').split(' '));
  const host = location.hostname.toLowerCase().replace(/^www\./, '');
  if (!host.startsWith('google.') || !googleSuffixes.has(host.slice(7))) return;
  if (window.__genericGoogleSearchCleanupV648) return;
  window.__genericGoogleSearchCleanupV648 = true;

  const MARK = 'data-generic-google-cleanup-v648';
  const ACTIVE = 'data-generic-google-cleanup-active-v648';
  const STYLE_ID = 'generic-google-cleanup-style-v648';
  const SHIELD = 'data-generic-google-cleanup-shield-v648';
  const LOCAL_PENDING = 'data-generic-google-local-pending';
  const BOUNDARY = 'html,body,main,#rso,#search,#main,#center_col,#taw,#topstuff,[role="main"]';
  // .g and .tF2Cxc are reused for UI wrappers on mobile; only real linked
  // result headings protect a result card. Notices can precede #search/#rso.
  const PROTECTED = 'nav,header,footer,aside,#rhs,input,textarea,select,[contenteditable="true"],[role="complementary"],[role="navigation"],[role="dialog"],[role="listbox"],.related-question-pair,[jscontroller="Da4hkd"],[data-initq],[data-q],[data-attrid*="people_also_ask"],[data-ssid="lcl_legacy_tile"]';
  // A current-location strip may be a child of the search header or Places
  // container. Walk those parents, but only the location-specific path may
  // cross their protection; ordinary text/content remains protected.
  const HARD_PROTECTED = PROTECTED.split(',').filter(selector => selector !== 'header' && selector !== '[data-ssid="lcl_legacy_tile"]').join(',');
  const AI_ROOT = '[data-attnms],[data-aquarium],[data-subtree="mfc"],[data-attrid="AIOverview"],[data-async-type="folsrch"],[data-mg-cp="YzCcne"]';
  const AI_CONTAINER = AI_ROOT + ',[data-mcpr],[data-mcp]';
  // Observed on Google's live location strip. These describe the UI's purpose,
  // unlike an icon's pixels, a generated separator, or the chosen city name.
  const LOCATION_SEED = 'update-location,[aria-label="検索の場所:"],[aria-label="現在地情報の使用方法"],[aria-label="Search location:"],[aria-label="How your location is used"]';
  const LOCATION_AUX = 'g-dialog,[role="dialog"],g-snackbar,location-snackbar-with-learn-more';
  const LOCATION_EXCLUDED = 'footer,aside,#rhs,form,nav,[role="navigation"],[role="complementary"],' + LOCATION_AUX + ',.related-question-pair,[jscontroller="Da4hkd"],[data-attrid*="people_also_ask"]';
  // A TreeWalker does not filter its root or its root's ancestors. Ignore
  // editing/suggestion subtrees before creating any walker, including when a
  // candidate is supplied directly as a mutation root. Keep shared data-q
  // wrappers available to the separate native-location scan.
  const INPUT_SCOPE = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="searchbox"],[role="combobox"],[role="listbox"],[role="option"]';
  const EDITOR = 'input:not([type="hidden"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="range"]),textarea,[contenteditable]:not([contenteditable="false"]),[role="searchbox"]';
  const PAGE_ROOT = 'html,body,main,#rso,#search,#main,#center_col,[role="main"]';
  const LOCAL_DETAILS = '[data-attrid^="kc:/local"],[data-attrid^="kc:/location"],[data-local-attribute],a[href^="tel:"],a[href^="/maps/dir/"],a[href*="google.com/maps/dir/"]';
  const savedDisplay = new WeakMap();
  const displayRewrites = new WeakMap();
  const mutationRecords = [];
  let mutationScheduled = false;
  const jobs = [];
  const queued = new Set();
  let scheduled = false;
  let enabled = false;
  let currentHref = '';
  let currentSearch = '';
  let stopLocalPreview = null;
  let editing = false;
  let editor = null;
  let editHoldUntil = 0;
  let resumeTimer = 0;
  let mutationOverflow = false;
  const featuredGroups = new Map();
  let featuredEnabled = false;
  const beforePaint = typeof queueMicrotask === 'function' ? queueMicrotask : callback => Promise.resolve().then(callback);

  function inputScope(element) {
    return !!element?.closest(INPUT_SCOPE);
  }

  function inputPaused() {
    return editing && (performance.now() < editHoldUntil || editor?.isConnected && document.activeElement === editor);
  }

  function scheduleDrain(yieldToPage = false) {
    if (scheduled || !jobs.length || inputPaused()) return;
    scheduled = true;
    if (yieldToPage) setTimeout(drain, 0);
    else beforePaint(drain);
  }

  function scheduleMutations(yieldToPage = false) {
    if (mutationScheduled || !mutationRecords.length || inputPaused()) return;
    mutationScheduled = true;
    if (yieldToPage) setTimeout(processMutations, 0);
    else beforePaint(processMutations);
  }

  function resumeInputWork() {
    resumeTimer = 0;
    if (inputPaused()) return;
    editing = false;
    editor = null;
    if (mutationOverflow) {
      mutationOverflow = false;
      mutationRecords.length = 0;
      jobs.length = 0;
      queued.clear();
      // A long edit must not retain an unbounded MutationRecord queue. A
      // single recovery scan also releases notices recycled during that edit.
      revalidateHiddenNotices();
      if (enabled && document.documentElement) enqueue(document.documentElement);
    }
    scheduleMutations();
    scheduleDrain();
  }

  function holdInput(event) {
    const control = event.target?.nodeType === 1 ? event.target.closest(EDITOR) : null;
    if (!enabled || !control) return;
    editing = true;
    editor = control;
    // pointerdown runs before Google's focus/overlay handlers. The short hold
    // also spans temporary blur/replacement of the field during Japanese IME.
    editHoldUntil = performance.now() + 180;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(resumeInputWork, 200);
  }

  function releaseInput() {
    editing = false;
    editor = null;
    editHoldUntil = 0;
    clearTimeout(resumeTimer);
    resumeTimer = 0;
  }

  function ensureStyle() {
    if (!document.documentElement || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    const active = 'html[' + ACTIVE + '] ';
    // Attribute hints alone do not establish a node's scope. Never let CSS
    // bypass the JavaScript guards that protect shared page/search shells.
    style.textContent = active + '[' + MARK + ']' +
      '{display:none!important;min-height:0!important;height:0!important;margin:0!important;padding:0!important;border:0!important}' +
      active + '[' + LOCAL_PENDING + ']{clip-path:inset(50%)!important;pointer-events:none!important}' +
      active + '[' + SHIELD + ']{position:absolute!important;visibility:hidden!important;clip-path:inset(50%)!important;max-width:0!important;max-height:0!important;overflow:hidden!important;pointer-events:none!important}';
    (document.head || document.documentElement).appendChild(style);
  }

  function routeEnabled() {
    try {
      const url = new URL(location.href);
      return /^\/search\/?$/.test(url.pathname) && url.searchParams.get('udm') !== '50';
    } catch (_) { return false; }
  }

  function searchIdentity() {
    try {
      const url = new URL(location.href);
      return JSON.stringify([url.pathname, ...['q', 'udm', 'tbm', 'start'].map(key => url.searchParams.get(key))]);
    } catch (_) { return location.href; }
  }

  function syncRoute(force) {
    ensureStyle();
    // documentElement can be created after the document-start invocation.
    if (document.documentElement) document.documentElement.toggleAttribute(ACTIVE, enabled);
    if (!force && currentHref === location.href) return;
    // A submitted SPA search can retain focus on the same input node. Resume
    // for the new results even when the browser does not emit focusout.
    const nextSearch = searchIdentity();
    const changedSearch = currentSearch !== nextSearch;
    if (changedSearch) stopLocalPreview?.();
    if (currentHref && changedSearch) releaseInput();
    currentHref = location.href;
    currentSearch = nextSearch;
    enabled = routeEnabled();
    if (changedSearch) {
      for (const group of featuredGroups.values()) for (const part of group.parts) unmark(part, true);
      featuredGroups.clear();
      const params = new URLSearchParams(location.search);
      featuredEnabled = enabled && !params.get('tbm') && /^(?:0|14)?$/.test(params.get('udm') || '');
    }
    if (document.documentElement) document.documentElement.toggleAttribute(ACTIVE, enabled);
    if (!editing && mutationOverflow) {
      mutationOverflow = false;
      mutationRecords.length = 0;
      revalidateHiddenNotices();
    }
    // Never briefly reveal old notices on pageshow or a new query. Recycled
    // nodes are revalidated by the mutation path; leaving search releases all.
    if (!enabled) for (const element of document.querySelectorAll('[' + MARK + ']')) unmark(element, true);
    // Suggestion UI can change a fragment or tracking parameter while the
    // actual search is unchanged. That must not end an ongoing edit or scan.
    if (!force && !changedSearch) return;
    jobs.length = 0;
    queued.clear();
    if (enabled && document.documentElement) enqueue(document.documentElement);
  }

  function normalize(text) {
    return String(text || '').replace(/[\u200b-\u200f\ufeff]/g, '').replace(/\s+/g, ' ').trim();
  }

  // Read only a bounded amount, avoiding textContent on an entire result list.
  function shortText(element, limit) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement && node.parentElement.closest('script,style,noscript,template,svg,input,textarea,select') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let text = '', node, count = 0;
    while ((node = walker.nextNode())) {
      if (++count > 80 || text.length + node.data.length > limit) return null;
      text += node.data;
    }
    return normalize(text);
  }

  function isExternalLink(anchor) {
    try {
      const url = new URL(anchor.getAttribute('href'), location.href);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return false;
      const linkHost = url.hostname.replace(/^www\./, '');
      return !linkHost.startsWith('google.') || !googleSuffixes.has(linkHost.slice(7)) || url.pathname === '/url';
    } catch (_) { return false; }
  }

  function hasResultHeading(element) {
    for (const heading of element.querySelectorAll('h3')) {
      const link = heading.closest('a[href]') || heading.querySelector('a[href]');
      if (link && isExternalLink(link)) return true;
    }
    return false;
  }

  // Google may stream the local tabs, the ordinary listings and only then
  // the photo strip and business actions. Check only the initial mobile view.
  // A clipped card keeps its layout and its visibility for duplicate indexing.
  function watchLocalPreview() {
    const params = new URLSearchParams(location.search);
    if (!enabled || window.top !== window.self || !params.get('q') || params.get('tbm') ||
        !/^0?$/.test(params.get('udm') || '') || Number(params.get('start')) !== 0 ||
        document.readyState !== 'loading' || location.hash) return;
    const cards = new Set();
    const protectedUI = LOCAL_DETAILS + ',form,nav,input,textarea,select,[role="search"],[role="tablist"],g-scrolling-carousel';
    const headingSelector = 'h3,[role="heading"]';
    const events = ['pagehide', 'pointerdown', 'touchstart', 'keydown', 'focusin', 'scroll'];
    let frame = 0, tabs = null, settled = 0, deadline = setTimeout(stop, 1600);
    const changes = new MutationObserver(schedule);
    function reveal() {
      for (const card of cards) card.removeAttribute(LOCAL_PENDING);
      cards.clear();
    }
    function stop(event) {
      if (event?.type === 'scroll' && !scrollY) return;
      changes.disconnect();
      clearTimeout(deadline);
      clearTimeout(settled);
      cancelAnimationFrame(frame);
      for (const type of events) window.removeEventListener(type, stop, true);
      reveal();
      stopLocalPreview = null;
    }
    function findTabs(first) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let i = 0, node; i < 320 && (node = walker.nextNode()); i++) {
        if (node.data.length > 32 || !/^(?:概要|Overview)$/i.test(normalize(node.data))) continue;
        if (!(node.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
        let row = node.parentElement;
        for (let depth = 0; row && depth < 8 && !row.matches(BOUNDARY) && !row.contains(first); depth++, row = row.parentElement) {
          if (!shortText(row, 160)) break;
          const labels = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
          let photo = false, review = false, item;
          while ((item = labels.nextNode())) {
            const label = normalize(item.data);
            if (/^(写真|Photos)$/i.test(label)) photo = true;
            if (/^(クチコミ|口コミ|レビュー|Reviews)$/i.test(label)) review = true;
          }
          if (!photo || !review) continue;
          const rect = row.getBoundingClientRect();
          if (rect.height > 0 && rect.height <= 100 && rect.bottom > 0 && rect.bottom < innerHeight) return row;
        }
      }
      return null;
    }
    function check() {
      frame = 0;
      const root = document.getElementById('rso') || document.getElementById('search') || document.querySelector('main,#main,[role="main"]');
      if (!root || !document.body) return;
      if (innerWidth > 800 || scrollY > 0 || !enabled || inputPaused()) return stop();
      if (tabs && !tabs.isConnected) return stop();
      // A previously clipped listing can be repurposed for business actions.
      for (const card of cards) {
        if (!card.isConnected || card.querySelector(protectedUI) || card.querySelectorAll(headingSelector).length > 1) {
          card.removeAttribute(LOCAL_PENDING);
          cards.delete(card);
        }
      }
      let first = true;
      for (const heading of root.querySelectorAll(headingSelector)) {
        const link = heading.closest('a[href]') || heading.querySelector('a[href]');
        if (!link || !(isExternalLink(link) || link.getAttribute('href').startsWith('/goto?')) ||
            heading.closest('.generic-autopager-page,[role="tablist"],[hidden],[' + MARK + '],' + AI_ROOT)) continue;
        const box = heading.getBoundingClientRect();
        if (!box.height || !box.width) continue;
        if (first) {
          first = false;
          const watching = !!tabs;
          if (!tabs) tabs = findTabs(heading);
          if (!tabs) return stop();
          const gap = box.top - tabs.getBoundingClientRect().bottom;
          // Photos/actions are never clipped. Wait for the replacement pass
          // before exposing the lower cards, even if a first panel has landed.
          if (gap < 0 || gap > 140 || Array.from(document.querySelectorAll(LOCAL_DETAILS)).some(node =>
              (tabs.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) &&
              (node.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING) &&
              node.getClientRects().length)) {
            if (!watching) return stop();
            if (!settled) settled = setTimeout(stop, 180);
            return;
          }
          clearTimeout(settled);
          settled = 0;
          if (!watching) {
            clearTimeout(deadline);
            deadline = setTimeout(stop, 420);
          }
        }
        if (box.top > innerHeight + 120) break;
        let card = link.contains(heading) ? link : heading;
        while (!card.matches('article,.MjjYud,.Ww4FFb,[data-snhf]')) {
          const parent = card.parentElement;
          if (!parent || parent.matches(BOUNDARY) || parent.contains(tabs) ||
              parent.querySelector(protectedUI) || parent.querySelectorAll(headingSelector).length > 1) break;
          card = parent;
        }
        if (!cards.has(card) && !card.contains(tabs) && !card.querySelector(protectedUI)) {
          cards.add(card);
          card.setAttribute(LOCAL_PENDING, '');
        }
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(check);
    }
    stopLocalPreview = stop;
    for (const type of events) window.addEventListener(type, stop, { capture: true, passive: true });
    changes.observe(document, { subtree: true, childList: true });
    schedule();
  }

  function eligible(element, strongAI, locationOnly = false) {
    if (!element || !element.isConnected || (element.matches(BOUNDARY) && !(locationOnly && element.matches('#taw,#topstuff'))) || !document.body?.contains(element) || element.closest(locationOnly ? HARD_PROTECTED : PROTECTED)) return false;
    // A local panel can receive an AI summary or its short error text before
    // the rest of the business headings. Keep its actions and address in place.
    if (!locationOnly && !(strongAI && element.matches(AI_CONTAINER)) &&
        (element.matches(LOCAL_DETAILS) || element.querySelector(LOCAL_DETAILS))) return false;
    // An AI hint must never make a shared page/search container disposable.
    // Citations inside an isolated AI module are still allowed below.
    if (strongAI && element.querySelector(BOUNDARY + ',header,nav,form,input,textarea,select,[role="navigation"],[role="search"]')) return false;
    const enclosingLink = element.closest('a[href]');
    if (enclosingLink && isExternalLink(enclosingLink)) return false;
    if (!strongAI && hasResultHeading(element)) return false;
    // A notice quoted inside its own result/question card is content. A result
    // in a separate sibling card does not disqualify a notice in a shared div.
    for (let parent = element; parent && !parent.matches(BOUNDARY); parent = parent.parentElement) {
      for (const heading of parent.querySelectorAll('h2,[role="heading"]')) {
        const label = shortText(heading, 80);
        if (!label || !/^(?:関連する質問|他の人はこちらも質問|People also ask)$/i.test(label)) continue;
        const panel = heading.closest('.MjjYud,section,article') || heading.parentElement;
        if (panel && panel.contains(element)) return false;
      }
      for (const heading of parent.querySelectorAll('h3')) {
        const link = heading.closest('a[href]') || heading.querySelector('a[href]');
        if (!link || !isExternalLink(link) || (strongAI && element.contains(heading))) continue;
        const card = heading.closest('.MjjYud,.g,.tF2Cxc,article') || link.parentElement;
        if (card && card.contains(element)) return false;
      }
    }
    return true;
  }

  function correctionText(text) {
    return /も含めた検索結果を表示|(?:次の|以下の)検索結果を表示|の検索結果を表示しています|もしかして\s*[:：]|Showing results for|Including results for|Did you mean\s*[:：]/i.test(text);
  }

  function locationText(text) {
    return /(?:地域を選択|場所を選択|Choose area|Choose location)\s*[⋮⋯︙…]*\s*$/i.test(text) && text.length < 180;
  }

  function aiHeading(text) {
    return /^(?:AIによる概要|AI概要|AIOverview|AIOverviews)[:：]?$/.test(text.replace(/\s/g, ''));
  }

  function aiError(text) {
    const compact = text.replace(/\s/g, '');
    return compact.length <= 350 && (/AI(?:による)?概要(?:を|は|が).{0,70}(?:生成できません|表示できません|利用できません)/.test(compact) ||
      /(?:(?:An? )?AI Overview (?:is not available|isn't available|couldn't be generated)|Can't generate an AI overview|Unable to generate an AI overview|We can't generate an AI overview)/i.test(text));
  }

  function beforeResults(element) {
    // Location inference is only for the strip before the first actual result.
    // In particular, addresses and menus inside the Places widget stay intact.
    for (const result of document.querySelectorAll('h3,[data-ssid="lcl_legacy_tile"]')) {
      if (result.closest('header,nav,footer,aside,' + AI_ROOT)) continue;
      // The location strip may live above the map inside this same wrapper.
      // Use the first actual linked result inside it as the ordering boundary.
      if (result.contains(element)) continue;
      const link = result.closest('a[href]') || result.querySelector('a[href]');
      if (result.tagName === 'H3' && (!link || !isExternalLink(link))) continue;
      if (element.contains(result) || !(element.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_FOLLOWING)) return false;
      return true;
    }
    // Streaming markup may not have a result yet. Only consider the top band.
    const rect = element.getBoundingClientRect();
    return rect.top + scrollY < 650;
  }

  function locationContent(element, selector) {
    return Array.from(element.querySelectorAll(selector)).filter(node => !node.closest(LOCATION_AUX));
  }

  function nativeLocationTarget(seed) {
    if (!seed.isConnected || !document.body?.contains(seed) || seed.closest(LOCATION_EXCLUDED)) return null;
    for (let element = seed, depth = 0; element && depth < 10; element = element.parentElement, depth++) {
      if (element.matches(BOUNDARY)) break;
      if (element.closest(LOCATION_EXCLUDED) || element.closest('a[href]') && isExternalLink(element.closest('a[href]'))) break;
      // Do not absorb the following map/results or a search/navigation control.
      // Hidden location dialogs are ancillary to the strip, not result content.
      if (locationContent(element, 'h1,h3,iframe,video,canvas,input,textarea,select,nav,[role="navigation"],[data-ssid="lcl_legacy_tile"]').length) break;
      if (locationContent(element, 'a[href]').some(isExternalLink)) break;
      const headingMarkers = locationContent(element, '[aria-label="検索の場所:"],[aria-label="Search location:"],.BBwThe');
      if (!headingMarkers.length) continue;
      const otherHeading = locationContent(element, 'h2,[role="heading"]').some(node => !headingMarkers.some(marker => node.contains(marker)));
      if (otherHeading) break;
      const menu = locationContent(element, '[aria-label="現在地情報の使用方法"],[aria-label="How your location is used"]')[0];
      const nativeOwner = element.matches('dynamic-visibility-control') && element.querySelector('update-location');
      // Known row classes are only used together with a location-specific
      // marker. They let streamed markup be suppressed before the menu arrives.
      if ((menu || nativeOwner || element.matches('.vqkKIe,.O4T6Pe')) && beforeResults(element)) return element;
    }
    return null;
  }

  function scanNativeLocations(root) {
    // This narrow semantic scan intentionally precedes the generic walker.
    // Google can put the strip in a shared data-q/.MjjYud wrapper, which must
    // remain protected from the broad text-based removal paths below.
    const scope = root.closest('.vqkKIe,.O4T6Pe,dynamic-visibility-control') || root;
    const seeds = [...scope.querySelectorAll(LOCATION_SEED)];
    if (scope.matches(LOCATION_SEED)) seeds.unshift(scope);
    for (const seed of seeds) {
      if (seed.closest('[' + MARK + ']')) continue;
      const target = nativeLocationTarget(seed);
      if (target) mark(target, 'location');
    }
  }

  function locationBand(element, text) {
    if (!text || text.length > 160) return false;
    if (element.querySelector('h1,h2,h3,iframe,video,canvas,input,textarea,select,[data-ssid="lcl_legacy_tile"]')) return false;
    if (Array.from(element.querySelectorAll('a[href]')).some(isExternalLink)) return false;
    const nativeLocation = element.matches('update-location') ||
      (element.matches('dynamic-visibility-control') && element.querySelector('update-location'));
    if (nativeLocation) return eligible(element, false, true) && beforeResults(element);
    const controls = Array.from(element.querySelectorAll('button,[role="button"],[aria-haspopup],[jsaction],[tabindex],g-menu-button,g-popup'));
    // Google nests several jsaction owners around the same overflow menu.
    // Prefer its label/dots, never a broad clickable parent containing the name.
    const menu = controls.find(control => /(?:その他|メニュー|オプション|more|options|menu)/i.test(control.getAttribute('aria-label') || '') ||
      /^[⋮⋯︙…]+$/.test(normalize(control.textContent))) ||
      Array.from(element.querySelectorAll('span')).find(span => /^[⋮⋯︙…]+$/.test(normalize(span.textContent))) ||
      controls.slice().reverse().find(control => control.querySelector('svg') && normalize(control.textContent).length < 12);
    if (!menu || !eligible(element, false, true)) return false;
    // The icon can be an image, CSS background/mask, SVG use, or a path. The
    // middle dot may be generated by ::after and therefore absent in textContent.
    const label = normalize(text.replace(normalize(menu.textContent), '')).replace(/[⋮⋯︙…]+$/g, '').trim();
    const pieces = [element, ...element.querySelectorAll('span,b,strong,i,svg,img,[aria-label],[data-icon]')].slice(0, 40);
    const generatedDot = !/[・·•]\s*$/.test(label) && pieces.some(piece => !menu.contains(piece) &&
      ['::before', '::after'].some(pseudo => /^["']?[・·•]["']?$/.test(getComputedStyle(piece, pseudo).content.trim())));
    if (!/[・·•]\s*$/.test(label) && !generatedDot) return false;
    const locationIcon = pieces.some(icon => {
      if (icon === element || menu.contains(icon)) return false;
      const rect = icon.getBoundingClientRect();
      if (rect.width < 5 || rect.height < 5 || rect.width > 40 || rect.height > 40) return false;
      const meaning = [icon.getAttribute('aria-label'), icon.getAttribute('alt'), icon.getAttribute('data-icon'), normalize(icon.textContent)].filter(Boolean).join(' ');
      if (/(?:現在地|自宅|位置情報|current location|\bhome\b|location_on|\bplace\b)/i.test(meaning)) return true;
      const tag = icon.tagName.toLowerCase(), style = getComputedStyle(icon);
      const picture = tag === 'svg' || tag === 'img' || style.backgroundImage !== 'none' || (style.maskImage && style.maskImage !== 'none');
      // Generic small icons are accepted only beside a short geographic label
      // in this pre-result strip; business cards and navigation are excluded.
      return picture && label.length <= 70 && /[都道府県市区町村郡]|[A-Za-z]{2}/.test(label);
    });
    if (!locationIcon || !beforeResults(element)) return false;
    if (Array.from(element.querySelectorAll('img')).some(img => { const r = img.getBoundingClientRect(); return r.width > 40 || r.height > 40; })) return false;
    const rect = element.getBoundingClientRect();
    return rect.width >= Math.min(180, innerWidth * 0.4) && rect.height > 0 && rect.height <= 112;
  }

  function aiTarget(seed) {
    const module = seed.closest('.MjjYud,section,g-section-with-header');
    if (!module || module === seed || !eligible(module, true)) return seed;
    if (module.querySelector('[data-ssid="lcl_legacy_tile"],.related-question-pair,[jscontroller="Da4hkd"]')) return seed;
    if (Array.from(module.querySelectorAll('g-scrolling-carousel,video,img,[role="tablist"]')).some(node => !seed.contains(node))) return seed;
    if (Array.from(module.querySelectorAll('h3')).some(h => !seed.contains(h))) return seed;
    return module;
  }

  function safelyPromote(seed, kind) {
    let target = seed;
    for (let depth = 0, parent = seed.parentElement; parent && depth < 7; depth++, parent = parent.parentElement) {
      if (!eligible(parent, false, kind === 'location') || parent.querySelector('input,textarea,select,iframe,video,canvas,img,nav,[role="navigation"],.related-question-pair,[data-initq],[data-q]')) break;
      const text = shortText(parent, kind === 'correction' ? 700 : 360);
      if (!text) break;
      if (kind === 'location' && !locationText(text) && !locationBand(parent, text)) break;
      if (kind === 'correction' && !correctionText(text)) break;
      if (kind === 'ai' && !aiError(text) && !aiHeading(text)) break;
      if (Array.from(parent.querySelectorAll('a[href]')).some(isExternalLink)) break;
      target = parent;
    }
    return target;
  }

  function queueMutationRecords(records) {
    if (!records.length) return;
    for (const record of records) {
      const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (!target) continue;
      if (inputScope(target)) {
        restoreInputScope(target);
        continue;
      }
      // Opening the keyboard/overlay changes page scroll-lock styles/classes;
      // it does not change the notices' content. Never rescan all results for
      // these changes. Actual inserted/text/semantic-attribute changes remain.
      if (record.type === 'attributes' && /^(?:style|class)$/.test(record.attributeName) && target.matches(PAGE_ROOT) && !savedDisplay.has(target)) continue;
      if (mutationOverflow) continue;
      if (inputPaused() && mutationRecords.length >= 200) {
        mutationRecords.length = 0;
        mutationOverflow = true;
        continue;
      }
      mutationRecords.push(record);
    }
    if (editing && !inputPaused() && !resumeTimer) resumeTimer = setTimeout(resumeInputWork, 0);
    scheduleMutations();
  }

  function writeDisplay(element, value, priority = '') {
    // Remove only this synchronous style write from our observer's queue.
    // Earlier page mutations and synchronous custom-element reactions are
    // retained. A restored child's style must not invalidate its hidden parent.
    queueMutationRecords(observer.takeRecords());
    const previous = element.getAttribute('style');
    if (value) element.style.setProperty('display', value, priority);
    else element.style.removeProperty('display');
    let consumed = false;
    queueMutationRecords(observer.takeRecords().filter(record => {
      if (!consumed && record.type === 'attributes' && record.target === element && record.attributeName === 'style' && record.oldValue === previous) {
        consumed = true;
        return false;
      }
      return true;
    }));
  }

  function hide(element, kind) {
    element.setAttribute(MARK, kind);
    if (!savedDisplay.has(element)) savedDisplay.set(element, {
      value: element.style.getPropertyValue('display'),
      priority: element.style.getPropertyPriority('display')
    });
    if ((displayRewrites.get(element) || 0) >= 3 && !element.hasAttribute(SHIELD)) element.setAttribute(SHIELD, '');
    // Author inline !important declarations outrank our stylesheet. Preserve
    // the original display value so recycled nodes and non-search routes work.
    if (!element.hasAttribute(SHIELD) && (element.style.getPropertyValue('display') !== 'none' || element.style.getPropertyPriority('display') !== 'important')) {
      writeDisplay(element, 'none', 'important');
    }
  }

  function unmark(element, leavingSearch = false) {
    element.removeAttribute(MARK);
    element.removeAttribute(SHIELD);
    // Attribute/text revalidation must not reset the conflict budget. A page
    // renderer can rewrite class/ARIA together with display on every attempt.
    if (leavingSearch) displayRewrites.delete(element);
    const old = savedDisplay.get(element);
    savedDisplay.delete(element);
    if (!old) return;
    if (element.style.getPropertyValue('display') !== 'none' || element.style.getPropertyPriority('display') !== 'important') return;
    writeDisplay(element, old.value, old.priority);
  }

  function restoreInputScope(element) {
    // A page can recycle an AI container into the search candidate list. Such
    // a control must be released even while ordinary cleanup is paused.
    let marked = element.closest('[' + MARK + ']');
    if (!marked && !savedDisplay.has(element)) return;
    while (marked) {
      unmark(marked);
      marked = element.closest('[' + MARK + ']');
    }
    for (const child of element.querySelectorAll('[' + MARK + ']')) unmark(child);
  }

  function revalidateHiddenNotices() {
    for (const seed of featuredGroups.keys()) updateFeatured(seed);
    const roots = Array.from(document.querySelectorAll('[' + MARK + ']')).filter(element => element.getAttribute(MARK) !== 'featured-products').filter(element => !element.parentElement?.closest('[' + MARK + ']'));
    for (const root of roots) {
      unmark(root);
      for (const child of root.querySelectorAll('[' + MARK + ']')) unmark(child);
      // Reclassify existing hidden nodes before yielding a bulk recovery scan;
      // otherwise a notice near the end of a long page would flash on resume.
      enqueue(root);
    }
  }

  function mark(element, kind) {
    if (!element || (element.matches(BOUNDARY) && !(kind === 'location' && element.matches('#taw,#topstuff')))) return;
    hide(element, kind);
    // Collapse only transparent wrappers: no sibling text, controls, or result
    // content may be swallowed to remove padding/dividers around a notice.
    let current = element;
    for (let depth = 0; depth < 4; depth++) {
      const parent = current.parentElement;
      if (!parent || !eligible(parent, kind === 'ai') || parent.matches(BOUNDARY)) break;
      const siblings = Array.from(parent.childNodes).filter(n => n !== current && !(n.nodeType === 3 && !n.data.trim()) && !(n.nodeType === 1 && n.matches('script,style,template')));
      if (siblings.length) break;
      hide(parent, kind);
      current = parent;
    }
  }

  const featuredLabel = /^(?:注目\s*されて\s*い?る\s*商品|注目\s*の\s*商品|popular products|featured products|レシピ|recipes|その他の画像|more images)$/i;
  const imageFooter = /^(?:その他の画像|more images)$/i;
  const recipeLabel = /^(?:レシピ|recipes)$/i;
  const price = /[¥￥$€£]\s*\d|\d[\d,.]*\s*円/;
  const featureBoundary = BOUNDARY + ',.generic-autopager-page,.generic-autopager-google-source-root';
  const featureControls = 'button,[role="button"],a[href],summary';
  const productImage = 'img,g-img,[role="img"],picture,[style*="background-image"]';
  const moduleHeading = 'h1,h2,h3,h4,[role="heading"]';
  const productSearchScope = '#rso,#search,#main,#center_col,main,[role="main"],.generic-autopager-page,.generic-autopager-google-source-root';
  const productExclusions = 'nav,body>header,[role="banner"],footer,form,aside,blockquote,[role="navigation"],[role="dialog"],[role="listbox"],g-related-question,.related-question-pair,[data-attrid*="people_also_ask"]';

  function isImageFooter(el) {
    return !!el && (imageFooter.test(shortText(el, 48) || '') ||
      el.matches('a[href],button,[role="button"],' + moduleHeading) && imageFooter.test(normalize(el.getAttribute('aria-label'))));
  }

  function isFeaturedHeading(el) {
    if (!el) return false;
    if (featuredLabel.test(shortText(el, 48) || '') ||
        el.matches('a[href],button,[role="button"]') && imageFooter.test(normalize(el.getAttribute('aria-label')))) return true;
    if (!el.matches(moduleHeading)) return false;
    if (featuredLabel.test(normalize(el.getAttribute('aria-label')))) return true;
    return [...el.childNodes].some(n => n.nodeType === 3 && featuredLabel.test(normalize(n.data))) &&
      [...el.children].every(child => child.matches('svg,button,[role="button"],[aria-hidden="true"]') || child.querySelector('button,[aria-haspopup]'));
  }

  function bandLabel(value) {
    return /^(?:[¥$€£][\d.,]+|[\d.,]+円)(?:以下|未満|以上|超|から|まで|[~〜‐-―−-](?:[¥$€£]?[\d.,]+円?))$/.test(
      normalize(value).normalize('NFKC').replace(/[\s\u061c\u202a-\u202e\u2066-\u2069]/g, ''));
  }

  // Some mobile layouts put a price-range link and an unlabelled row
  // directly after the Images footer. Neither row needs to be a button.
  function pricePartsAfterImages(seed, scope) {
    const link = seed.closest('a[href]');
    if (link && isExternalLink(link)) return [];
    const footer = seed.closest('a,button,[role="button"]') || seed;
    if (!scope.contains(footer)) return [];
    const excluded = productExclusions + ',input,select,textarea,[data-initq],[jscontroller="Da4hkd"],.generic-autopager-page';
    const ignored = 'script,style,template,noscript,svg,[hidden],[inert]';
    const previousParts = featuredGroups.get(seed)?.parts || [];
    const toggleCaption = /^(?:開く|閉じる|展開|折りたたむ|(?:詳細|価格帯)(?:を表示|を開く|を展開|を閉じる|を折りたたむ)|expand|collapse|show details|hide details)$/i;
    const priceChars = /^[\s\d０-９.,，．¥￥$€£円以下未満以上超からまで~〜～‐-―−－\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069-]*$/;
    function ignoredNode(el) {
      if (el.matches(ignored)) return true;
      // The original shelf can still be in the document with display:none.
      // Revalidate our own rows, while stepping past the already hidden shelf.
      if (savedDisplay.has(el)) return !previousParts.includes(el) && !bandLabel(shortText(el, 70));
      const style = el.isConnected ? getComputedStyle(el) : el.style;
      return style && (style.display === 'none' || style.visibility === 'hidden' ||
        style.contentVisibility === 'hidden' || style.height === '0px' && /hidden|clip/.test(style.overflowY));
    }
    // Read the displayed label without folding hidden offer details or SVG
    // titles into it. A mixed subtree is visited in document order below.
    function rangeText(el) {
      let text = '', budget = 140;
      function collect(node) {
        if (--budget < 0) return false;
        if (node.nodeType === 3) {
          // Google can put a visually clipped instruction inside the toggle.
          // Only disregard an exact action caption owned by an expand control.
          if (toggleCaption.test(normalize(node.data)) && node.parentElement.closest('button,summary,[role="button"],[aria-expanded]')) return true;
          text += node.data;
          return text.length <= 100 && priceChars.test(node.data);
        }
        if (node.nodeType !== 1 || ignoredNode(node)) return true;
        if (node.matches(excluded + ',cite') || node.matches('a[href]') && isExternalLink(node)) return false;
        for (const child of node.childNodes) if (!collect(child)) return false;
        return true;
      }
      return collect(el) ? normalize(text) : null;
    }
    const parts = [], empty = [];
    let budget = 100;
    function visit(el) {
      if (--budget < 0 || el.matches(excluded + ',cite') ||
          el.matches('a[href]') && isExternalLink(el)) return false;
      if (ignoredNode(el)) return true;
      const label = rangeText(el);
      if (bandLabel(label || (label === '' && el.getAttribute('aria-label')))) {
        parts.push(...empty, el);
        empty.length = 0;
        return true;
      }
      if (label === '') {
        // Do not collect an independent link, a result icon or the footer's
        // own inline chevron as a blank row.
        if (!el.matches('a[href],img,span,i') && !el.querySelector('cite,a[href]')) empty.push(el);
        return true;
      }
      if (parts.length || el.matches('article,' + moduleHeading)) return false;
      for (const child of el.childNodes) {
        if (child.nodeType === 3 && normalize(child.data)) return false;
        if (child.nodeType === 1 && !visit(child)) return false;
      }
      return true;
    }
    for (let node = footer; node && node !== scope; node = node.parentElement) {
      for (let next = node.nextSibling; next; next = next.nextSibling) {
        if (next.nodeType === 3 && normalize(next.data) || next.nodeType === 1 && !visit(next)) return parts;
      }
    }
    return parts;
  }

  // A collapsed shopping accordion can be rendered independently of its
  // heading and offers. A price inside an ordinary result is not an accordion.
  const bandControl = 'button,summary,[role="button"],[aria-expanded],[jsaction*="click"]';
  const bandProtected = productExclusions + ',article,p,cite,form,input,select,textarea,.tF2Cxc,[data-initq],[jscontroller="Da4hkd"]';
  function accordionControl(el) {
    return el.matches(bandControl) ? el : el.querySelector(bandControl);
  }
  function bandRowFor(el, scope) {
    if (!scope || el.closest(bandProtected + ',a[href]')) return null;
    for (let row = el; row && row !== scope && !row.matches(featureBoundary); row = row.parentElement) {
      const value = shortText(row, 70);
      if (value === null) break;
      if (!bandLabel(value || row.getAttribute('aria-label'))) {
        if (/^[\s¥￥$€£\d.,円~〜～–—−-]*$/.test(value)) continue;
        break;
      }
      if (row.querySelector(bandProtected + ',a[href],' + moduleHeading)) break;
      if (accordionControl(row) && row.querySelector(productImage)) return row;
    }
    return null;
  }
  function bandRowParts(row, scope) {
    if (bandRowFor(row, scope) !== row) return [];
    function matchingRow(el) {
      if (!el || el.matches(featureBoundary + ',' + bandProtected + ',a[href]') ||
          el.querySelector(bandProtected + ',a[href],' + moduleHeading)) return false;
      const control = accordionControl(el);
      if (!control) return false;
      const value = shortText(el, 70);
      if (value === null) return false;
      const label = value || control.getAttribute('aria-label');
      if (bandLabel(label)) return true;
      return !value && (!label || /^(?:開く|閉じる|展開|折りたたむ|expand|collapse)$/i.test(label)) &&
        (control.hasAttribute('aria-expanded') || !!el.querySelector('svg'));
    }
    let unit = row;
    while (unit.parentElement) {
      const parent = unit.parentElement;
      const parts = [unit];
      for (let el = unit.previousElementSibling; matchingRow(el); el = el.previousElementSibling) parts.unshift(el);
      for (let el = unit.nextElementSibling; matchingRow(el); el = el.nextElementSibling) parts.push(el);
      if (parent === scope || parent.matches(featureBoundary + ',' + bandProtected) ||
          [...parent.childNodes].some(n => n.nodeType === 3 && n.data.trim() ||
            n.nodeType === 1 && !parts.includes(n) && !n.matches('script,style,template,hr'))) return parts;
      unit = parent;
    }
    return [unit];
  }

  // The mobile page can put the heading, carousel and price accordions in
  // different wrappers, including a wrapper shared with the next web result.
  // Use the range between the heading and the last price row. Return only
  // complete elements so an adjacent result never shares a hidden ancestor.
  function pricedSectionParts(seed, scope) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.nodeType === 1 && node.matches('script,style,noscript,template,svg') ?
          NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    walker.currentNode = seed;
    let media = false, priced = false, last = null;
    for (let n, count = 0; count < 1800 && (n = walker.nextNode()); count++) {
      if (last?.contains(n) || seed.contains(n)) continue;
      if (n.nodeType === 1) {
        if (n.matches(productExclusions + ',.generic-autopager-page,.tF2Cxc') ||
            (n.matches('article') && n.querySelector('cite') && hasResultHeading(n))) break;
        if (n.matches('h3,[role="heading"][aria-level="3"]')) {
          const link = n.closest('a[href]') || n.querySelector('a[href]');
          if (link && isExternalLink(link) && !n.closest('g-scrolling-carousel,[role="listitem"],[data-docid]')) {
            let tile = n.parentElement;
            while (tile && tile !== scope && !tile.contains(seed) && !isProductRail(tile)) tile = tile.parentElement;
            if (!tile || tile === scope || tile.contains(seed)) break;
          }
        }
        if (n.matches('h1,h2,[role="heading"][aria-level="2"]') && !bandLabel(shortText(n, 55))) break;
        if (n.matches(productImage)) media = true;
        continue;
      }
      if (!/\d/.test(n.data)) continue;
      let row = n.parentElement;
      let label = shortText(row, 60);
      if (!bandLabel(label) && row.parentElement && bandLabel(shortText(row.parentElement, 60))) {
        row = row.parentElement;
        label = shortText(row, 60);
      }
      if (!bandLabel(label)) {
        if (last) break;
        if (price.test(n.data) || price.test(label || '')) priced = true;
        continue;
      }
      if (!media || !priced) break;
      while (row.parentElement && row.parentElement !== scope && bandLabel(shortText(row.parentElement, 60))) row = row.parentElement;
      last = row;
    }
    return last ? sectionPartsBetween(seed, last, scope) : [];
  }

  function sectionPartsBetween(seed, last, scope) {
    const adjacent = (node, direction) => {
      for (let s = node[direction]; s; s = s[direction]) {
        if (s.nodeType === 3 && s.data.trim() || s.nodeType === 1 && !s.matches('script,style,template,[hidden]')) return true;
      }
      return false;
    };
    let first = seed;
    while (first.parentElement && first.parentElement !== scope && !first.parentElement.matches(featureBoundary) && !adjacent(first, 'previousSibling')) first = first.parentElement;
    while (last.parentElement && last.parentElement !== scope && !last.parentElement.matches(featureBoundary) && !adjacent(last, 'nextSibling')) last = last.parentElement;
    if (first === last) return [first];
    const span = document.createRange();
    span.setStartBefore(first);
    span.setEndAfter(last);
    const probe = document.createRange(), owned = [];
    function collect(parent) {
      for (const el of parent.children) {
        if (!span.intersectsNode(el)) continue;
        probe.selectNode(el);
        if (span.compareBoundaryPoints(Range.START_TO_START, probe) <= 0 && span.compareBoundaryPoints(Range.END_TO_END, probe) >= 0) owned.push(el);
        else collect(el);
      }
    }
    collect(span.commonAncestorContainer);
    return owned;
  }

  const moreProducts = /^(?:その他の商品|さらに商品を表示|商品をもっと見る|more products|show more products)$/i;
  function isolatedFeaturedModule(seed, scope) {
    const unit = seed.closest('section,.MjjYud,.Ww4FFb,block-component,g-section-with-header,[data-attrid*="product"]');
    if (!unit || unit === scope || unit.matches(featureBoundary) || !scope.contains(unit)) return null;
    const before = document.createRange();
    before.selectNodeContents(unit);
    before.setEndBefore(seed);
    if (normalize(before.toString())) return null;
    if (unit.querySelector('article,.tF2Cxc,nav,form,.related-question-pair') ||
        [...unit.querySelectorAll('cite')].some(c => /^https?:\/\//i.test(c.textContent.trim()))) return null;
    // Related sections and independent web results sometimes share a Google
    // wrapper. They must go through the bounded interval classifier instead.
    for (const h of unit.querySelectorAll(moduleHeading)) {
      if (h.contains(seed) || seed.contains(h)) continue;
      if (!h.closest('[role="listitem"],[itemtype*="Product"],[data-docid]')) return null;
    }
    for (const link of unit.querySelectorAll('a[href]')) {
      if (!isExternalLink(link) || moreProducts.test(shortText(link, 40) || '')) continue;
      let tile = link;
      while (tile !== unit && !(tile.querySelector(productImage) && price.test(tile.textContent))) tile = tile.parentElement;
      if (tile === unit || tile.contains(seed) || !shortText(tile, 650)) return null;
    }
    const amounts = unit.textContent.match(/[¥￥$€£]\s*\d[\d,.]*|\d[\d,.]*\s*円/g);
    return amounts?.length >= 2 && unit.querySelectorAll(productImage).length >= 2 ? unit : null;
  }
  function gridSectionParts(seed, scope) {
    const normalResult = el => el.matches('.tF2Cxc') ||
      (el.matches('article,.g,.Ww4FFb,.MjjYud') && [...el.querySelectorAll('cite')].some(c => /^https?:\/\//i.test(c.textContent.trim())) && hasResultHeading(el));
    function offerFor(node) {
      for (let el = node; el && el !== scope && !el.contains(seed); el = el.parentElement) {
        if (normalResult(el) || el.matches(featureBoundary) || el.querySelector('nav,article')) break;
        // A seller's name may itself be a cite. Product tiles can also be
        // unlinked. Look for an individual priced offer with its own image.
        if (!el.querySelector(productImage) || !price.test(el.textContent)) continue;
        if (el.querySelector('a[href],cite,[role="link"]') || /[\p{L}]{2}/u.test(el.textContent.replace(/送料無料|税込/g,''))) return el;
      }
      return null;
    }
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(n) { return n.nodeType === 1 && n.matches('script,style,template,noscript,svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    walker.currentNode = seed;
    let lastCard = null, lastControl = null, count = 0, prices = 0, hasImage = false;
    for (let n; (n = walker.nextNode());) {
      if (seed.contains(n) || lastCard?.contains(n)) continue;
      if (n.nodeType === 1) {
        if (n.matches(productExclusions + ',.generic-autopager-page') || normalResult(n)) break;
        if (n.matches(productImage)) hasImage = true;
        if (moreProducts.test(normalize(n.getAttribute('aria-label')))) { lastControl = n; break; }
        if (n.matches(moduleHeading)) {
          if (moreProducts.test(shortText(n, 36) || '')) { lastControl = n; break; }
          if ((n.matches('h1,h2,[aria-level="2"]') && !n.closest('a[href],[role="listitem"],[itemtype*="Product"]')) || !offerFor(n)) break;
        }
        continue;
      }
      const value = normalize(n.data);
      if (!value) continue;
      const parent = n.parentElement;
      if (moreProducts.test(value) || /その他|more/i.test(value) && moreProducts.test(shortText(parent, 36) || '')) {
        lastControl = parent.closest('button,[role="button"],a[href],summary') || parent;
        break;
      }
      if (!/\d/.test(value) || !(price.test(value) || price.test(shortText(parent, 40) || ''))) continue;
      if (bandLabel(value) || bandLabel(shortText(parent, 50))) break;
      prices++;
      const card = offerFor(parent);
      if (!card || lastCard && card.contains(lastCard)) continue;
      count++;
      lastCard = card;
    }
    // A named expander also establishes the end of a lazy product module,
    // even if its individual image/price/merchant nodes have no common tile.
    const owner = seed.closest('section,.MjjYud,.Ww4FFb,block-component,g-section-with-header,[data-attrid*="product"]');
    if (count < 2 && !(lastControl && (owner?.contains(lastControl) || hasImage && prices >= 2))) return [];
    return sectionPartsBetween(seed, lastControl || lastCard, scope);
  }
  function isProductRail(branch) {
    const collection = 'g-scrolling-carousel,[data-attrid*="popular_products"],[data-attrid*="popular-products"]';
    for (let list = branch, depth = 0; list && depth < 6; depth++) {
      if (list.matches('cite,nav,footer')) return false;
      if (list.matches(collection) && price.test(list.textContent) && list.querySelector(productImage)) return true;
      const children = [...list.children].filter(child => !child.matches('script,style,template,[hidden],[aria-hidden="true"]'));
      if (children.length === 1) { list = children[0]; continue; }
      const tiles = children.filter(child => !child.matches('cite,.tF2Cxc') && !child.querySelector('cite,[data-dtld],.tF2Cxc') &&
        child.querySelector(productImage) && price.test(child.textContent));
      if (tiles.length >= 2 && children.every(child => tiles.includes(child) || child.matches('button,[role="button"],g-left-button,g-right-button'))) return true;
      const rail = children.find(child => child.matches(collection));
      return !!rail && children.every(child => child === rail || child.matches('button,[role="button"],g-left-button,g-right-button') || priceFilters(child)) && isProductRail(rail);
    }
    return false;
  }

  function priceFilters(node) {
    const controls = node.matches(featureControls) ? [node] : [...node.querySelectorAll(featureControls)];
    if (node.matches('article,nav') || node.querySelector('cite,h2,h3,[role="heading"]')) return false;
    const text = normalize(node.textContent).replace(/\s/g, '');
    return (controls.length ? controls.every(control => price.test(control.textContent)) : price.test(text) && /以下|以上|未満|から|まで|[〜～~–－−-]/.test(text)) &&
      /^(?=.*\d)[¥￥$€£\d.,円万千以下以上未満超からまで〜～~–－−-]+$/.test(text);
  }

  function recipeParts(seed, scope) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        return normalize(n.data) && !n.parentElement.closest('script,style,svg,noscript,template') ?
          NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    walker.currentNode = seed;
    let last = seed, cards = 0, more = false;
    for (let node; (node = walker.nextNode());) {
      if (last.contains(node)) continue;
      const el = node.parentElement;
      if (el.closest(productExclusions + ',.tF2Cxc')) break;
      const article = el.closest('article');
      if (article && !article.contains(seed) && !article.matches('[itemtype$="/Recipe"]') && article.querySelector('p')) break;
      const control = el.closest(featureControls) || el;
      const label = shortText(control, 25);
      if (cards && /^(?:フィードバック|feedback)$/i.test(label)) { last = control; break; }
      if (cards && !more && /^(?:もっと見る|その他のレシピ|show more|more recipes)$/i.test(label)) {
        more = true;
        last = control;
        continue;
      }
      if (more) break;
      let card = null;
      for (let unit = el; unit && unit !== scope && !unit.contains(seed) && !unit.contains(last); unit = unit.parentElement) {
        if (unit.matches(featureBoundary) || !shortText(unit, 550) ||
            unit.querySelector('article,.tF2Cxc,.related-question-pair')) break;
        const links = unit.matches('a[href]') ? [unit] : [...unit.querySelectorAll('a[href]')].filter(isExternalLink);
        if (new Set(links.map(a => a.href)).size > 1) break;
        if (!links.some(isExternalLink) || !unit.querySelector(productImage)) continue;
        if ([...unit.querySelectorAll(moduleHeading)].some(h => !h.closest('a[href]') && !h.querySelector('a[href]'))) break;
        if (unit.matches('[itemtype$="/Recipe"]') ||
            /レビューなし|件のレビュー|no reviews|\d[\d,.]*\s*(?:件|分|時間|min\b|reviews?\b)/i.test(unit.textContent) ||
            unit.querySelector('[aria-label*="保存"],[aria-label*="Save" i],[itemprop="aggregateRating"]')) {
          card = unit;
        }
      }
      if (!card) break;
      cards++;
      last = card;
    }
    return cards ? sectionPartsBetween(seed, last, scope) : [];
  }

  function featuredParts(seed, importedRoot) {
    const images = isImageFooter(seed);
    const scope = importedRoot || seed.closest(productSearchScope) || (images || seed.matches(moduleHeading) ? document.body : null);
    if (images && scope && !seed.closest(productExclusions)) return pricePartsAfterImages(seed, scope);
    const link = seed.closest('a[href]') || seed.querySelector('a[href]');
    if (!scope || seed.closest(productExclusions + ',article p') || link && isExternalLink(link) ||
        !isFeaturedHeading(seed)) return [];
    if (recipeLabel.test(shortText(seed, 48)) || recipeLabel.test(seed.getAttribute('aria-label'))) return recipeParts(seed, scope);
    const isolated = isolatedFeaturedModule(seed, scope);
    if (isolated) return [isolated];
    const priced = pricedSectionParts(seed, scope);
    if (priced.length) return priced;
    const grid = gridSectionParts(seed, scope);
    if (grid.length) return grid;
    for (let head = seed, depth = 0; head.parentElement && depth < 8; head = head.parentElement, depth++) {
      const parent = head.parentElement;
      if (head.matches(featureBoundary) || head.closest(productExclusions)) break;
      const children = [...parent.children].filter(child => !child.matches('script,style,template,[hidden]') &&
        (savedDisplay.has(child) || child === head || getComputedStyle(child).display !== 'none'));
      const next = children.indexOf(head) + 1;
      if (next && children[next] && isProductRail(children[next])) {
        const parts = [head, children[next]];
        for (const sibling of children.slice(next + 1)) {
          if (!priceFilters(sibling)) break;
          parts.push(sibling);
        }
        const hasLooseText = [...parent.childNodes].some(node => node.nodeType === 3 && node.data.trim());
        if (parts.length !== children.length || hasLooseText || parent.matches(featureBoundary)) return parts;
        let unit = parent;
        while (unit.parentElement && !unit.parentElement.matches(featureBoundary) &&
            unit.parentElement.childNodes.length === 1) unit = unit.parentElement;
        return [unit];
      }
      // Walk through title wrappers (including an overflow button), never
      // use an article or a preceding unrelated listing as the heading.
      if (parent.matches(featureBoundary) || children.some(child => child !== head &&
          !child.matches('button,[role="button"],g-menu-button,[aria-hidden="true"]') &&
          !(child.querySelector('button,[role="button"],[aria-haspopup]') && !shortText(child, 40))) ||
          [...parent.childNodes].some(node => node.nodeType === 3 && node.data.trim())) break;
    }
    return [];
  }

  function updateFeatured(seed, band = featuredGroups.get(seed)?.band || false) {
    const old = featuredGroups.get(seed);
    const scope = band && seed.closest(productSearchScope);
    const valid = seed.isConnected && featuredEnabled && (band ? scope && bandRowFor(seed, scope) === seed : isFeaturedHeading(seed));
    const parts = valid ? (band ? bandRowParts(seed, scope) : featuredParts(seed)) : [];
    for (const part of old?.parts || []) if (!parts.includes(part) &&
        ![...featuredGroups.values()].some(group => group !== old && group.parts.includes(part))) unmark(part, true);
    if (!valid) { featuredGroups.delete(seed); return; }
    for (const part of parts) if (!savedDisplay.has(part)) hide(part, 'featured-products');
    const owner = seed.closest('section,g-section-with-header,.Ww4FFb,.MjjYud,article');
    let watch = parts[0] || owner?.parentElement || seed.parentElement?.parentElement || seed;
    for (const part of parts) while (!watch.contains(part)) watch = watch.parentElement;
    const images = !band && isImageFooter(seed);
    if (images) while (!watch.contains(seed)) watch = watch.parentElement;
    featuredGroups.set(seed, {parts, watch, band, images});
    if (!images && parts.some(part => !old?.parts.includes(part))) {
      for (const [footer, group] of featuredGroups) {
        if (group.images && !group.parts.length && footer.closest(productSearchScope) === seed.closest(productSearchScope)) updateFeatured(footer);
      }
    }
  }

  function featuredLabels(root) {
    const seeds = new Set(), walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) {
      if (/[¥￥$€£円]/.test(n.data)) {
        const row = bandRowFor(n.parentElement, root);
        if (row) seeds.add(row);
      }
      if (!/注目|popular|featured|レシピ|recipes|その他|画像|images/i.test(n.data)) continue;
      for (let el = n.parentElement; el && root.contains(el); el = el.parentElement) {
        const label = shortText(el, 48);
        if (el.closest('script,style,template,noscript,' + productExclusions)) break;
        if (isFeaturedHeading(el)) {
          const heading = el.closest(moduleHeading);
          seeds.add(isFeaturedHeading(heading) ? heading : el);
          break;
        }
        if (!label) break;
      }
    }
    for (const h of root.querySelectorAll('[role="heading"][aria-label],h2[aria-label],h3[aria-label]')) {
      if (featuredLabel.test(normalize(h.getAttribute('aria-label')))) seeds.add(h);
    }
    for (const el of root.querySelectorAll('[aria-expanded][aria-label],[role="button"][aria-label],button[aria-label],a[href][aria-label]')) {
      if (imageFooter.test(normalize(el.getAttribute('aria-label'))) && !el.closest(productExclusions)) seeds.add(el);
      else if (bandLabel(el.getAttribute('aria-label'))) {
        const row = bandRowFor(el, root);
        if (row) seeds.add(row);
      }
    }
    // First remove the named shelf, then inspect what follows the image footer.
    // The detached import has no MutationObserver to run a second cleanup.
    const footers = [...seeds].filter(seed => isImageFooter(seed));
    for (const footer of footers) { seeds.delete(footer); seeds.add(footer); }
    return seeds;
  }

  // Filter both import paths after layout mapping but before the legacy
  // image/product formatter can discard the source section boundaries.
  pruneGenericGoogleFeaturedProductsV672 = function (root) {
    if (!featuredEnabled || !root || root.isConnected) return;
    for (const part of root.querySelectorAll('[' + MARK + '="featured-products"]')) part.remove();
    for (const seed of featuredLabels(root)) {
      if (!root.contains(seed)) continue;
      const parts = isFeaturedHeading(seed) ? featuredParts(seed, root) : bandRowParts(seed, root);
      for (const part of parts) if (part !== root && root.contains(part)) part.remove();
    }
  };

  function inspect(element) {
    if (!enabled || inputScope(element) || element.closest('[' + MARK + ']')) return;
    if (element.matches(AI_ROOT) && eligible(element, true)) {
      mark(aiTarget(element), 'ai');
      return;
    }
    // Google's g-inner-card/update-location custom elements may own text
    // directly. A tag-name whitelist skipped them entirely in v6.48.
    if (element.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
    // A form or another shared parent can contain both a search field and a
    // notice. Inspect the child notice without hiding the shared controls.
    if (element.querySelector('input,textarea,select,nav,[role="navigation"]')) return;
    const text = shortText(element, 700);
    const possibleBand = text || element.getAttribute('aria-label') || '';
    if (featuredEnabled && possibleBand.length <= 70 && price.test(possibleBand) && bandLabel(possibleBand)) {
      const row = bandRowFor(element, element.closest(productSearchScope));
      if (row && !featuredGroups.has(row)) updateFeatured(row, true);
      if (!row) for (const [seed, group] of featuredGroups) {
        if (group.images && !group.parts.length && (seed.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) &&
            seed.closest(productSearchScope) === element.closest(productSearchScope)) updateFeatured(seed);
      }
    }
    if (featuredEnabled && (featuredLabel.test(text || '') || element.matches(moduleHeading + ',a[href][aria-label],button[aria-label],[role="button"][aria-label]') && isFeaturedHeading(element)) && (!element.closest('p,blockquote') || element.matches(moduleHeading))) {
      const headingParent = element.closest(moduleHeading);
      const seed = isFeaturedHeading(headingParent) ? headingParent : element;
      const link = seed.closest('a[href]') || seed.querySelector('a[href]');
      // Plain mobile labels can be wrapped in several identical text spans.
      const heading = seed.matches('h2,h3,h4,[role="heading"]') || imageFooter.test(normalize(seed.getAttribute('aria-label'))) ||
        ![...seed.children].some(child => featuredLabel.test(shortText(child, 45) || ''));
      if (heading && !(link && isExternalLink(link)) && !seed.closest(productExclusions) &&
          !featuredGroups.has(seed) && ![...featuredGroups.keys()].some(other => other.contains(seed))) updateFeatured(seed);
    }
    if (!text) return;
    if (element.matches('h1,h2,[role="heading"]') && aiHeading(text)) {
      const identified = element.closest(AI_CONTAINER);
      if (identified && eligible(identified, true)) {
        mark(identified, 'ai');
        return;
      }
    }
    if (locationBand(element, text)) {
      mark(safelyPromote(element, 'location'), 'location');
      return;
    }
    const correction = correctionText(text), location = locationText(text), error = aiError(text), heading = aiHeading(text);
    // Ordinary result text is overwhelmingly common. Do the inexpensive text
    // checks before walking result/PAA ancestors for a possible notice.
    if (!(correction || location || error || heading) || !eligible(element, false)) return;
    if (correction && (element.id === 'fprs' || element.querySelector('a[href*="/search"],a[href*="nfpr="]'))) {
      mark(safelyPromote(element, 'correction'), 'correction');
      return;
    }
    if (location) {
      const controls = element.matches('a,button,[role="button"]') ? [element] : element.querySelectorAll('a,button,[role="button"]');
      if (Array.from(controls).some(control => /^(?:地域を選択|場所を選択|Choose area|Choose location)$/i.test(normalize(control.textContent)) && !isExternalLink(control))) {
        mark(safelyPromote(element, 'location'), 'location');
        return;
      }
    }
    if (error) {
      mark(safelyPromote(element, 'ai'), 'ai');
      return;
    }
    if (heading) {
      // The complete answer can be long. Only an identified module, with the
      // AI label as its own heading, is eligible for whole-module removal.
      const container = element.closest(AI_CONTAINER);
      if (container && eligible(container, true) && !container.matches(BOUNDARY)) mark(container, 'ai');
      else mark(safelyPromote(element, 'ai'), 'ai');
    }
  }

  function enqueue(root) {
    if (!enabled || !root || root.nodeType !== 1 || !root.isConnected || inputScope(root)) return;
    // Inspect the changed root immediately, before merging it into a pending
    // large traversal. Notices inserted beside result lists must not wait for
    // an overflow task, while their bulk descendants may safely yield.
    if (!inputPaused()) {
      scanNativeLocations(root);
      inspect(root);
    }
    if (queued.has(root) || root.closest('[' + MARK + ']')) return;
    // Merge only overlapping work. Never replace unrelated mutation roots with
    // a repeated body-wide scan, even during a burst of Google updates.
    // A running walker may already have passed the insertion point. Only a
    // not-yet-started ancestor job can safely cover a newly inserted subtree.
    for (const job of jobs) if (!job.walker && job.root.contains(root)) return;
    queued.add(root);
    jobs.push({ root, walker: null });
    scheduleDrain();
  }

  function drain() {
    if (currentHref !== location.href) syncRoute(false);
    if (!enabled || inputPaused()) { scheduled = false; return; }
    const started = performance.now();
    let count = 0;
    // During initial parsing, one forced layout can consume a whole slice.
    // Finish a small header batch so nearby notices do not flash while the
    // next timer waits. Large traversals and post-load edits still yield.
    const minimum = document.readyState === 'loading' ? 32 : 0;
    while (jobs.length && count < 600 && (count < minimum || performance.now() - started < 10)) {
      const job = jobs[0];
      if (!job.root.isConnected || inputScope(job.root)) { jobs.shift(); queued.delete(job.root); continue; }
      if (!job.walker) {
        scanNativeLocations(job.root);
        inspect(job.root);
        job.walker = document.createTreeWalker(job.root, NodeFilter.SHOW_ELEMENT, {
          acceptNode(node) {
            // data-q also appears on ordinary mobile result wrappers. The
            // general notice walker skips them to protect question panels.
            if (featuredEnabled && node.hasAttribute('data-q') && !node.closest(productExclusions + ',[data-initq],[jscontroller="Da4hkd"]')) {
              for (const h of featuredLabels(node)) inspect(h);
            }
            return node.matches('script,style,noscript,template,svg,[' + MARK + ']') || node.matches(INPUT_SCOPE) || node.matches(HARD_PROTECTED) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
          }
        });
      }
      const node = job.walker.nextNode();
      count++;
      if (node) inspect(node);
      else { jobs.shift(); queued.delete(job.root); }
    }
    scheduled = false;
    // Another microtask would run in the same checkpoint and still starve
    // native input/paint. Only the first bounded pass runs before paint.
    scheduleDrain(true);
  }

  function processMutations() {
    syncRoute(false);
    if (!enabled) mutationRecords.length = 0;
    if (!enabled || inputPaused()) { mutationScheduled = false; return; }
    const started = performance.now();
    let count = 0;
    const changedGroups = new Set();
    const minimum = document.readyState === 'loading' ? 32 : 0;
    while (mutationRecords.length && count++ < 80 && (count <= minimum || performance.now() - started < 8)) {
      const record = mutationRecords.shift();
      const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (!target) continue;
      if (inputScope(target)) { restoreInputScope(target); continue; }
      if (target.closest('script,style,noscript,template,svg')) continue;
      if (record.type === 'attributes' && record.attributeName === 'style' && savedDisplay.has(target)) {
        // Ignore our own hide writes. If Google reasserts inline display on a
        // classified node, retain that new original value and suppress it again.
        if (target.style.getPropertyValue('display') === 'none' && target.style.getPropertyPriority('display') === 'important') continue;
        savedDisplay.set(target, { value: target.style.getPropertyValue('display'), priority: target.style.getPropertyPriority('display') });
        const rewrites = (displayRewrites.get(target) || 0) + 1;
        displayRewrites.set(target, rewrites);
        // Do not fight another style observer forever in the pre-paint queue.
        // Collapse/clip only this classified notice through CSS instead.
        if (rewrites >= 3) {
          if (!target.hasAttribute(SHIELD)) target.setAttribute(SHIELD, '');
        }
        else hide(target, target.getAttribute(MARK));
        continue;
      }
      const marked = target.closest('[' + MARK + ']');
      for (const [seed, group] of featuredGroups) {
        if (!seed.isConnected || group.watch.contains(target) ||
            record.type === 'childList' && group.watch.parentElement === target) changedGroups.add(seed);
      }
      if (marked && marked.getAttribute(MARK) !== 'featured-products') {
        // Google may recycle a notice node for ordinary content on navigation.
        let outer = marked;
        while (outer.parentElement && outer.parentElement.hasAttribute(MARK)) outer = outer.parentElement;
        unmark(outer);
        for (const old of outer.querySelectorAll('[' + MARK + ']')) unmark(old);
        enqueue(outer);
      }
      if (record.type === 'characterData' || record.type === 'attributes') enqueue(target);
      else {
        for (const node of record.addedNodes) enqueue(node.nodeType === 1 ? node : target);
      }
      // Parent inspection recognizes a label assembled across sibling nodes;
      // the subtree itself is scanned only through the bounded queue above.
      if (!target.matches(BOUNDARY)) inspect(target);
    }
    for (const seed of changedGroups) updateFeatured(seed);
    mutationScheduled = false;
    scheduleMutations(true);
  }
  const observer = new MutationObserver(queueMutationRecords);
  observer.observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeOldValue: true, attributeFilter: ['id', 'class', 'style', 'role', 'aria-label', 'data-attnms', 'data-aquarium', 'data-subtree', 'data-attrid', 'data-async-type', 'data-mg-cp'] });
  for (const event of ['pointerdown', 'touchstart', 'focusin', 'focusout', 'beforeinput', 'input', 'compositionstart', 'compositionupdate', 'compositionend']) {
    document.addEventListener(event, holdInput, { capture: true, passive: true });
  }
  for (const method of ['pushState', 'replaceState']) {
    const original = history[method];
    try {
      history[method] = function () {
        const result = original.apply(this, arguments);
        syncRoute(false);
        return result;
      };
    } catch (_) { /* Mutation and navigation events still check the route. */ }
  }
  addEventListener('popstate', () => syncRoute(true));
  addEventListener('pageshow', () => syncRoute(true));
  document.addEventListener('DOMContentLoaded', () => syncRoute(true), { once: true });
  syncRoute(true);
  watchLocalPreview();
  function scanInitialProductHeadings() {
    if (!featuredEnabled || inputPaused() || !document.body) return;
    for (const seed of featuredLabels(document.body)) inspect(seed);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scanInitialProductHeadings, { once: true });
  else scanInitialProductHeadings();
})();
/* generic-yahoo-realtime-native-autopager-v645 */
(() => {
  'use strict';
  const supported = () => location.hostname === 'search.yahoo.co.jp' && /^\/realtime\/search\/?$/.test(location.pathname);
  if (!supported() || window.top !== window.self || window.__genericYahooRealtimeAutoPagerV645) return;
  window.__genericYahooRealtimeAutoPagerV645 = true;

  // Activate Yahoo's own React handler. Never fetch guessed URLs or replace its list.
  const MORE = ':scope > [class*="More_More__"] > a[data-cl-params*="_cl_link:more;"]';
  const POSTS = 'a[class*="Tweet_overallLink__"][href*="/realtime/search/tweet/"]';
  const LOADING = ':scope > p[class*="Loading_Loading__"]';
  const ERROR = ':scope > [class*="LoadingError_LoadingError__"],:scope > [class*="Timeline_LoadingError__"],a[data-cl-params*="_cl_link:resc;"]';
  const PRELOAD = 600, NO_PROGRESS_MS = 2200, RETRY_DELAY_MS = 400, GESTURE_MS = 2200;
  let root = null, route = location.pathname + location.search;
  let ids = [], tail = '', more = null, loading = false, failed = false;
  let attempts = 0, blockedTail = '', flight = null, retryAt = 0;
  let armed = false, gestureUntil = 0, touchY = null, pointerDown = false;
  let lastY = window.scrollY || 0, suspended = false, dispatching = false;
  let dirty = true, frame = 0, wakeTimer = 0, wakeAt = 0;
  const paused = () => suspended || document.hidden || navigator.onLine === false || !supported();
  const now = () => Date.now();
  const currentRoute = () => location.pathname + location.search;

  function cancelSchedule() {
    if (frame) cancelAnimationFrame(frame);
    if (wakeTimer) clearTimeout(wakeTimer);
    frame = wakeTimer = wakeAt = 0;
  }
  function clearIntent() {
    armed = false; gestureUntil = 0; touchY = null; pointerDown = false; retryAt = 0;
    // Lifecycle/reset boundaries revoke retry permission as well as scroll intent.
    if (flight) flight.automatic = false;
    lastY = window.scrollY || 0;
  }
  function schedule(delay = 0) {
    if (paused()) return;
    if (delay > 0) {
      const due = now() + delay;
      if (wakeTimer && wakeAt <= due) return;
      if (wakeTimer) clearTimeout(wakeTimer);
      wakeAt = due;
      wakeTimer = setTimeout(() => { wakeTimer = wakeAt = 0; schedule(); }, delay);
      return;
    }
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; tick(); });
  }
  function resetContext() {
    clearIntent(); cancelSchedule();
    ids = []; tail = ''; more = null; loading = failed = false;
    attempts = 0; blockedTail = ''; flight = null; dirty = true;
  }
  const rootObserver = new MutationObserver(() => { dirty = true; schedule(); });
  // This observer only checks root identity/route, not the contents of the whole page.
  const documentObserver = new MutationObserver(() => {
    if (route !== currentRoute() || root !== document.getElementById('sr')) { dirty = true; schedule(); }
  });
  function connectObservers() {
    if (document.documentElement) documentObserver.observe(document.documentElement, {childList: true, subtree: true});
    if (root) rootObserver.observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'aria-disabled', 'aria-busy', 'hidden']});
  }
  function context() {
    const nextRoute = currentRoute(), nextRoot = document.getElementById('sr');
    if (nextRoute !== route || nextRoot !== root) {
      rootObserver.disconnect();
      route = nextRoute; root = nextRoot;
      resetContext();
      if (root && !suspended) rootObserver.observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'aria-disabled', 'aria-busy', 'hidden']});
    }
    return !!root && !paused();
  }
  function scan() {
    if (!dirty || !root) return;
    const previousTail = tail;
    const previousIDs = new Set(ids);
    ids = Array.from(root.querySelectorAll(POSTS), a => (a.getAttribute('href') || '').match(/\/tweet\/(\d+)(?:[/?#]|$)/)?.[1]).filter(Boolean);
    tail = ids[ids.length - 1] || '';
    more = root.querySelector(MORE);
    loading = !!root.querySelector(LOADING);
    failed = !!root.querySelector(ERROR);
    dirty = false;
    if (previousTail && tail !== previousTail) {
      // A prepend alone keeps the old tail. A disappearing tail is a reset, not success.
      const oldIndex = ids.indexOf(previousTail);
      const appended = oldIndex >= 0 && ids.slice(oldIndex + 1).some(id => !previousIDs.has(id));
      attempts = 0; blockedTail = ''; retryAt = 0;
      if (!appended) { flight = null; clearIntent(); }
    }
  }
  function visibleControl(a) {
    if (!a || !a.isConnected || !root.contains(a) || a.closest('[hidden],[aria-hidden="true"],[disabled],[aria-disabled="true"],[aria-busy="true"]')) return false;
    const style = getComputedStyle(a);
    if (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse') return false;
    const rect = a.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom >= 0 && rect.top <= (window.innerHeight || document.documentElement.clientHeight) + PRELOAD;
  }
  function beginFlight(automatic) {
    flight = {tail, ids: new Set(ids), automatic, sawLoading: loading, deadline: now() + NO_PROGRESS_MS};
    armed = false; retryAt = 0;
    schedule(NO_PROGRESS_MS);
  }
  function appendedSince(f) {
    const index = ids.indexOf(f.tail);
    return index >= 0 && ids.slice(index + 1).some(id => !f.ids.has(id));
  }
  function tick() {
    if (!context()) return;
    scan();
    if (!tail) return; // Do not activate unrelated/no-result controls.
    if (failed) {
      blockedTail = tail; flight = null; clearIntent();
      return; // Retry/reload links are always left to the user.
    }
    if (loading) {
      // Yahoo also auto-loads its first few pages. Treat that as an in-flight request.
      if (!flight) beginFlight(false);
      flight.sawLoading = true;
      retryAt = 0;
      return; // A stuck spinner never causes a second request.
    }
    if (flight) {
      if (appendedSince(flight)) {
        flight = null; attempts = 0; blockedTail = ''; retryAt = 0;
      } else if (!ids.includes(flight.tail)) {
        flight = null; clearIntent();
        return;
      } else if (now() < flight.deadline) {
        schedule(flight.deadline - now());
        return;
      } else {
        const retry = flight.automatic && !flight.sawLoading && attempts < 2 && !!more;
        flight = null; armed = false;
        if (retry) { retryAt = now() + RETRY_DELAY_MS; schedule(RETRY_DELAY_MS); }
        else { blockedTail = tail; retryAt = 0; }
        return;
      }
    }
    if ((!armed && !retryAt) || blockedTail === tail || attempts >= 2) return;
    if (retryAt && now() < retryAt) { schedule(retryAt - now()); return; }
    // Re-read these cheap, root-scoped controls immediately before clicking: React
    // may have started its own request since the last MutationObserver callback.
    if (root.querySelector(LOADING) || root.querySelector(ERROR)) { dirty = true; schedule(); return; }
    more = root.querySelector(MORE);
    if (!visibleControl(more)) return;
    attempts++;
    beginFlight(true);
    dispatching = true;
    try { more.click(); } catch (_) { /* Keep native control and bounded timeout recovery. */ }
    finally { dispatching = false; }
    dirty = true;
    schedule();
  }

  function scrolling() {
    const y = window.scrollY || 0;
    if (!paused() && y > lastY + 1 && (pointerDown || now() <= gestureUntil)) armed = true;
    lastY = y;
    schedule();
  }
  function intent() { if (!paused()) gestureUntil = now() + GESTURE_MS; }
  window.addEventListener('scroll', scrolling, {passive: true});
  window.addEventListener('wheel', e => { if (e.deltaY > 0) intent(); }, {passive: true});
  window.addEventListener('touchstart', e => { touchY = e.touches.length === 1 ? e.touches[0].clientY : null; }, {passive: true});
  window.addEventListener('touchmove', e => {
    if (touchY !== null && e.touches.length === 1) {
      const y = e.touches[0].clientY;
      if (y < touchY - 1) intent();
      touchY = y;
    }
  }, {passive: true});
  window.addEventListener('touchend', () => { touchY = null; }, {passive: true});
  window.addEventListener('touchcancel', () => { touchY = null; }, {passive: true});
  window.addEventListener('pointerdown', e => {
    // Desktop scrollbar drags may have no wheel/keyboard event.
    if (e.pointerType === 'mouse' && e.clientX >= document.documentElement.clientWidth - 24) pointerDown = true;
  }, {passive: true});
  window.addEventListener('pointerup', () => { pointerDown = false; }, {passive: true});
  window.addEventListener('pointercancel', () => { pointerDown = false; }, {passive: true});
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])')) return;
    if (['ArrowDown', 'PageDown', 'End', ' ', 'Spacebar'].includes(e.key)) intent();
  }, {passive: true});
  // Observe manual clicks without cancelling or changing them. This prevents an
  // adjacent scroll event from dispatching a second click before React renders.
  document.addEventListener('click', e => {
    if (dispatching || !context()) return;
    const a = e.target?.closest?.('a[data-cl-params*="_cl_link:more;"]');
    if (!a || a !== root.querySelector(MORE)) return;
    dirty = true; scan();
    if (!flight) beginFlight(false);
    else {
      // A manual click supersedes any pending hydration retry from our click.
      flight.automatic = false;
      flight.deadline = now() + NO_PROGRESS_MS;
      schedule(NO_PROGRESS_MS);
    }
    armed = false; retryAt = 0;
  }, true);

  function pauseOrResume() {
    clearIntent();
    if (paused()) cancelSchedule();
    else { dirty = true; schedule(); }
  }
  document.addEventListener('visibilitychange', pauseOrResume);
  window.addEventListener('offline', pauseOrResume);
  window.addEventListener('online', pauseOrResume);
  window.addEventListener('popstate', () => { dirty = true; clearIntent(); schedule(); });
  window.addEventListener('pagehide', () => {
    suspended = true; clearIntent(); cancelSchedule();
    rootObserver.disconnect(); documentObserver.disconnect();
  });
  window.addEventListener('pageshow', () => {
    suspended = false; clearIntent(); dirty = true;
    connectObservers(); schedule();
  });
  // Snapshot only: no data uploads, DOM writes, or controls exposed to the page.
  window.__genericYahooRealtimeAutoPagerDiagnostics = () => ({
    tail, attempts, inFlight: !!flight, armed, blocked: blockedTail === tail && !!tail,
    more: !!more, loading, paused: paused(), route
  });
  function start() { connectObservers(); schedule(); }
  if (document.documentElement) start();
  else document.addEventListener('DOMContentLoaded', start, {once: true});
})();
/* generic-cityhill-gallery-compat-v646 */
(() => {
  'use strict';
  if (window.top !== window.self || !/^store\.cityhill\.co\.jp$/i.test(location.hostname) ||
      !/^\/(?:sp\/)?(?:majesticlegon\/)?item\/\d+\.html$/i.test(location.pathname) ||
      window.__genericCityhillGalleryCompatV646) return;
  window.__genericCityhillGalleryCompatV646 = true;

  // CITYHILL's Swiper 11 thumbs listen to Swiper's internal `tap`, not DOM
  // click. Touch-only / click-only WebView delivery can miss that internal
  // event. Let the native handlers run first, then use their existing API.
  const GRACE = 180, MAX_MOVE = 5, MAX_PRESS = 900;
  let gesture = null, timer = 0, ticket = 0, blockedUntil = 0;
  const now = () => Date.now();
  function cancelPending() {
    ticket++;
    clearTimeout(timer);
    timer = 0;
  }
  function target(node) {
    const slide = node?.closest?.('.thumnailSlider .swiper-slide');
    const wrapper = slide?.parentElement;
    const container = wrapper?.parentElement;
    const area = container?.closest('#imageArea');
    if (!slide || !wrapper?.classList.contains('swiper-wrapper') ||
        !container?.classList.contains('thumnailSlider') || !area) return null;
    return { slide, wrapper, container, area };
  }
  function nativeGallery(t) {
    if (!t.slide.isConnected || !t.area.contains(t.container)) return null;
    const index = [...t.wrapper.children].filter(el => el.classList.contains('swiper-slide')).indexOf(t.slide);
    if (index < 0) return null;
    let area;
    try {
      const realm = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
      area = realm.document.getElementById('imageArea');
    } catch (_) { return null; }
    const mainNode = area?.querySelector('.mainSlider');
    const thumbNode = area?.querySelector('.thumnailSlider');
    if (!thumbNode || !t.container.isSameNode(thumbNode)) return null;
    const main = mainNode?.swiper, thumb = thumbNode?.swiper;
    if (!main || !thumb || main.destroyed || thumb.destroyed || main.enabled === false ||
        thumb.enabled === false || main.thumbs?.swiper !== thumb ||
        main.allowSlideNext === false || main.allowSlidePrev === false ||
        !Number.isInteger(main.realIndex) || index >= (main.slides?.length || 0)) return null;
    const method = main.params?.loop ? 'slideToLoop' : 'slideTo';
    if (typeof main[method] !== 'function') return null;
    return { main, index, method };
  }
  function schedule(t) {
    cancelPending();
    const id = ticket;
    timer = setTimeout(() => {
      timer = 0;
      if (id !== ticket || document.hidden) return;
      const native = nativeGallery(t);
      if (!native || native.main.realIndex === native.index ||
          (native.main.animating && native.main.params?.preventInteractionOnTransition)) return;
      native.main[native.method](native.index);
    }, GRACE);
  }
  function invalidate() {
    cancelPending();
    blockedUntil = now() + 1500;
    if (gesture) { gesture.invalid = true; gesture.updatedAt = now(); }
  }
  const point = e => ({ x: Number(e.clientX ?? e.pageX), y: Number(e.clientY ?? e.pageY) });
  function begin(e, p, kind, id) {
    cancelPending();
    const t = target(e.target);
    if (!t) { gesture = null; return; }
    const xy = point(p), at = now();
    if (!Number.isFinite(xy.x) || !Number.isFinite(xy.y)) { gesture = null; return; }
    // Android normally emits both pointerdown and touchstart for one gesture.
    if (gesture && !gesture.invalid && gesture.endedAt === undefined && gesture.target.slide === t.slide &&
        at - gesture.startedAt < 100 && gesture[kind] === undefined) {
      gesture[kind] = id;
      return;
    }
    gesture = { target: t, x: xy.x, y: xy.y, startedAt: at, updatedAt: at,
      invalid: false, [kind]: id };
    blockedUntil = 0;
  }
  function move(p) {
    if (!gesture) return;
    const xy = point(p);
    gesture.updatedAt = now();
    if (!Number.isFinite(xy.x) || !Number.isFinite(xy.y) ||
        Math.hypot(xy.x - gesture.x, xy.y - gesture.y) > MAX_MOVE) invalidate();
  }
  function finish(e, p) {
    if (!gesture) return;
    move(p);
    gesture.endedAt = now();
    const t = target(e.target);
    if (gesture.invalid || !t || t.slide !== gesture.target.slide ||
        now() - gesture.startedAt > MAX_PRESS) { invalidate(); return; }
    schedule(gesture.target);
  }
  const options = { capture: true, passive: true };
  document.addEventListener('pointerdown', e => {
    if (!e.isTrusted) return;
    if (e.isPrimary === false || (e.button !== undefined && e.button !== 0)) { invalidate(); return; }
    begin(e, e, 'pointerId', e.pointerId);
  }, options);
  document.addEventListener('pointermove', e => {
    if (e.isTrusted && gesture?.pointerId === e.pointerId) move(e);
  }, options);
  document.addEventListener('pointerup', e => {
    if (e.isTrusted && gesture?.pointerId === e.pointerId) finish(e, e);
  }, options);
  document.addEventListener('pointercancel', e => {
    if (e.isTrusted && gesture?.pointerId === e.pointerId) invalidate();
  }, options);
  document.addEventListener('touchstart', e => {
    if (!e.isTrusted) return;
    if (e.touches.length !== 1) { invalidate(); return; }
    const p = e.touches[0];
    begin(e, p, 'touchId', p.identifier);
  }, options);
  document.addEventListener('touchmove', e => {
    if (!e.isTrusted) return;
    if (e.touches.length !== 1) { invalidate(); return; }
    const p = [...e.touches].find(t => t.identifier === gesture?.touchId);
    if (p) move(p);
  }, options);
  document.addEventListener('touchend', e => {
    if (!e.isTrusted) return;
    if (e.touches.length) { invalidate(); return; }
    const p = [...e.changedTouches].find(t => t.identifier === gesture?.touchId);
    if (p) finish(e, p);
  }, options);
  document.addEventListener('touchcancel', e => { if (e.isTrusted) invalidate(); }, options);
  document.addEventListener('click', e => {
    if (!e.isTrusted || e.defaultPrevented || now() < blockedUntil ||
        (e.button !== undefined && e.button !== 0)) return;
    const t = target(e.target);
    if (!t) return;
    if (gesture && now() - gesture.updatedAt < 1500 &&
        (gesture.invalid || gesture.target.slide !== t.slide || now() - gesture.startedAt > MAX_PRESS)) return;
    schedule(t);
  }, options);
  window.addEventListener('pagehide', cancelPending, { passive: true });
})();


/* generic-cityhill-pno-guard-v644 */
(() => {
  'use strict';
  if (!/^store\.cityhill\.co\.jp$/i.test(location.hostname) ||
      !/^\/(?:sp\/)?(?:majesticlegon\/)?item\/(?:preorder|search)\.html$/i.test(location.pathname) ||
      window.top !== window.self || window.__genericCityhillPnoGuard) return;
  window.__genericCityhillPnoGuard = true;
  const EXCLUDE = 'header,footer,aside,[hidden],[aria-hidden="true"],[class*="recommend" i],[id*="recommend" i],[class*="recent" i],[class*="carousel" i],#generic-cityhill-render';
  const canonical = p => p.replace(/^\/sp\//, '/').replace(/preorder\.html$/i, 'search.html');
  const values = (q, k) => JSON.stringify(q.getAll(k).sort());
  const number = v => /^[1-9]\d*$/.test(v || '') && Number.isSafeInteger(+v) ? +v : null;
  // Only follow an existing next-page URL. Never synthesize a missing page or change filters.
  function target(raw, base = location.href) {
    try {
      const from = new URL(base), to = new URL(raw, base);
      if (to.origin !== from.origin || !/^https?:$/.test(to.protocol) ||
          canonical(to.pathname) !== canonical(from.pathname) ||
          to.searchParams.getAll('pno').length !== 1 || from.searchParams.getAll('pno').length > 1) return null;
      const current = from.searchParams.has('pno') ? number(from.searchParams.get('pno')) : 1;
      if (current === null || number(to.searchParams.get('pno')) !== current + 1) return null;
      if (/preorder\.html$/i.test(from.pathname)) from.searchParams.set('rsv', '1');
      if (/preorder\.html$/i.test(to.pathname)) to.searchParams.set('rsv', '1');
      for (const k of new Set([...from.searchParams.keys(), ...to.searchParams.keys()])) {
        if (k === 'pno') continue;
        if (!to.searchParams.has(k)) for (const v of from.searchParams.getAll(k)) to.searchParams.append(k, v);
        if (values(from.searchParams, k) !== values(to.searchParams, k)) return null;
      }
      to.hash = '';
      return to.href;
    } catch (_) { return null; }
  }
  function bounds(el) {
    if (!el || el.closest(EXCLUDE)) return null;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse') return null;
    let r = el.getBoundingClientRect();
    if (!r.width && !r.height) {
      const range = document.createRange(); range.selectNodeContents(el); r = range.getBoundingClientRect();
    }
    return r.width || r.height ? r : null;
  }
  function candidate() {
    let found = null;
    for (const a of document.querySelectorAll('a[href]')) {
      if (a.closest('[disabled],[aria-disabled="true"],.disabled,.is-disabled') || a.querySelector('img,picture')) continue;
      const url = target(a.getAttribute('href')), r = url && bounds(a);
      if (!r) continue;
      // The lower copy wins on templates with both top and bottom pagination.
      found = {node:a, url, rect:r};
    }
    return found;
  }
  let scrolled = false, innerScroll = 0, armedURL = '', armedAt = 0, stopped = false, timer = 0;
  let lastY = 0, hold = 0, held = false, pointerX = 0, pointerY = 0;
  let gestureNeeded = performance.getEntriesByType('navigation').some(e => e.type === 'back_forward');
  const snapshot = (state, extra = {}) => {
    window.__genericCityhillPnoGuardDiagnostics = {version:'6.44.0', state, ...extra};
  };
  function inspect() {
    if (stopped || gestureNeeded || document.hidden || !document.body) return;
    const core = window.__genericCityhillAutoPagerDiagnostics;
    // Once appending succeeds, never jump back to the original page-2 link.
    if (!scrolled || (core && core.page > 1) || document.querySelector('[data-generic-fashion-page]')) {
      armedURL = ''; armedAt = 0; return;
    }
    const c = candidate();
    const lowerPager = c && c.rect.top + Math.max(window.scrollY, innerScroll) > innerHeight;
    const onScreen = c && c.rect.bottom > 0 && c.rect.top < innerHeight;
    if (!c || !lowerPager || !onScreen || document.activeElement?.matches('input,textarea,select,[contenteditable="true"]')) {
      armedURL = ''; armedAt = 0; return;
    }
    if (armedURL !== c.url) { armedURL = c.url; armedAt = Date.now(); snapshot('watching', {nextURL:c.url}); return; }
    // Give normal insertion time to finish. Its network timeout is 28 seconds.
    const wait = core?.state === 'loading' ? 32000 : 6500;
    if (Date.now() - armedAt < wait) return;
    // Recheck all guards immediately before navigation; no retries and no loop across page loads.
    const latest = window.__genericCityhillAutoPagerDiagnostics;
    if ((latest && latest.page > 1) || document.querySelector('[data-generic-fashion-page]') || target(c.node.getAttribute('href')) !== c.url) return;
    stopped = true; clearInterval(timer);
    snapshot('native-navigation', {nextURL:c.url, reason:latest?.state || 'adapter-not-started'});
    location.assign(c.url);
  }
  function diagnostics() {
    const c = candidate();
    return JSON.stringify({version:'6.44.0', url:location.href,
      viewport:[innerWidth,innerHeight], readyState:document.readyState,
      core:window.__genericCityhillAutoPagerDiagnostics || null,
      guard:window.__genericCityhillPnoGuardDiagnostics || null,
      nextURL:c?.url || null,
      pageLinks:[...document.querySelectorAll('a[href]')].filter(a => /(?:\?|&)pno=/.test(a.getAttribute('href'))).slice(0,12).map(a=>({href:a.getAttribute('href'),visible:!!bounds(a)}))
    }, null, 2);
  }
  function currentPageTarget(el) {
    const n = String(number(new URL(location.href).searchParams.get('pno')) || 1);
    const e = el?.closest('span,strong,em,b,li,a');
    if (!e || (e.textContent || '').trim() !== n || e.closest(EXCLUDE)) return false;
    let p = e.parentElement;
    for (let i=0; p && i<3; i++,p=p.parentElement) {
      if (p === document.body || p.matches('main') || p.querySelector('img,picture')) break;
      if ([...p.querySelectorAll('a[href]')].some(a => /(?:\?|&)pno=/.test(a.getAttribute('href')))) return true;
    }
    return false;
  }
  function begin() {
    snapshot('ready');
    window.addEventListener('wheel', e => { if (e.deltaY > 0) gestureNeeded = false; }, {passive:true});
    window.addEventListener('touchmove', () => { gestureNeeded = false; }, {passive:true});
    window.addEventListener('keydown', e => { if (['ArrowDown','PageDown',' '].includes(e.key)) gestureNeeded = false; });
    document.addEventListener('scroll', e => {
      const y = e.target === document ? window.scrollY : (e.target.scrollTop || 0);
      if (y > 32 && y >= lastY) scrolled = true;
      if (y < lastY - 16) { armedURL = ''; armedAt = 0; }
      lastY = y; if (e.target !== document) innerScroll = y;
    }, {passive:true,capture:true});
    // An explicit long press on the current page number opens a local, copyable diagnostic.
    // No telemetry, cookies, product data, background uploads, or persistent storage.
    document.addEventListener('pointerdown', e => {
      clearTimeout(hold); held = false; pointerX = e.clientX; pointerY = e.clientY;
      if (!currentPageTarget(e.target)) return;
      hold = setTimeout(() => { held = true; window.prompt('CITYHILL オートページャー診断（コピーして送ってください）', diagnostics()); }, 900);
    }, {passive:true});
    for (const type of ['pointerup','pointercancel']) document.addEventListener(type, () => clearTimeout(hold), {passive:true});
    document.addEventListener('pointermove', e => { if (Math.hypot(e.clientX-pointerX,e.clientY-pointerY)>12) clearTimeout(hold); }, {passive:true});
    document.addEventListener('contextmenu', e => {
      if (!currentPageTarget(e.target)) return;
      e.preventDefault(); clearTimeout(hold);
      if (!held) { held = true; window.prompt('CITYHILL オートページャー診断（コピーして送ってください）', diagnostics()); }
    });
    timer = setInterval(() => { try { inspect(); } catch (e) { snapshot('guard-error', {error:String(e.message).slice(0,160)}); } }, 500);
  }
  window.addEventListener('pagehide', () => { stopped = true; clearInterval(timer); clearTimeout(hold); });
  window.addEventListener('pageshow', e => { if (e.persisted) { stopped = false; gestureNeeded = true; scrolled = false; lastY = window.scrollY; innerScroll = 0; armedURL = ''; armedAt = 0; timer = setInterval(inspect, 500); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin, {once:true}); else begin();
})();

/* generic-cityhill-product-autopager-v644 */
(() => {
  'use strict';
  const listPath = p => /^\/(?:sp\/)?(?:majesticlegon\/)?item\/(?:search|preorder|new|newarrival|ranking|sale|index|list)(?:\.html|\/)?$/i.test(p);
  if (!/^store\.cityhill\.co\.jp$/i.test(location.hostname) || !listPath(location.pathname)) return;
  // Reserve CITYHILL before the v6.41 adapter/generic engine runs, including child frames.
  window.__genericFashionAutoPagerV641 = true;
  if (window.top !== window.self || window.__genericCityhillAutoPagerV644) return;
  window.__genericCityhillAutoPagerV644 = true;
  const ATTR = 'data-generic-cityhill-autopager', PRELOAD = 1400, MAX_PAGES = 80;
  const PAGER = '[class*="pagina" i],[class*="pagenation" i],[class*="paging" i],[class*="pager" i],[class*="page_navi" i],[class*="page-navi" i],[class*="pagenavi" i],[class*="page_nav" i],[class*="page-nav" i],[class*="pageNav" i],[class*="page_link" i],[class*="page-link" i],[class*="pageLink" i],[class*="page_num" i],[class*="page-num" i],[class*="pageNumber" i],[id*="pagina" i],[id*="paging" i],[id*="pager" i],[id*="page_navi" i],[id*="pageNavi" i],[role="navigation"][aria-label*="ページ"],[role="navigation"][aria-label*="pag" i],[class~="page"],[class~="pages"],.pageList,.page-list,.page_list,[class*="page_next" i],[class*="page-next" i],[class*="pageNext" i]';
  const EXCLUDE = 'header,footer,aside,[hidden],[aria-hidden="true"],[class*="recommend" i],[id*="recommend" i],[class*="ranking" i],[class*="recent" i],[class*="carousel" i],[class*="slick" i],#generic-cityhill-render';
  const PAGE = /^(?:p|pg|page|pageno|page_no|pno|pn|paged|page_num|pagenum|page_number|pagenumber|pageindex|page_index|currentpage|current_page|start|offset)$/i;
  const NUM = v => /^\d+$/.test(String(v ?? '')) && Number.isSafeInteger(+v) ? +v : null;
  const text = e => (e?.textContent || '').replace(/\s+/g,' ').trim();
  const route = p => p.replace(/^\/sp\//,'/').replace(/\/$/,'');
  const keyURL = raw => { const u = new URL(raw,location.href); u.hash='';u.searchParams.sort();return u.href; };
  const CURRENT = '[aria-current="page"],[aria-current="true"],.current,.active,.is-current,.is-active,.on,.selected,.is-selected';
  const CONTROL = 'a,button,input[type="button"],input[type="submit"],[role="button"],[onclick],[data-page],[data-pno],[data-pageno]';
  const sameValues = (a,b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const disabled = el => !!el?.closest('[disabled],[aria-disabled="true"],.disabled,.is-disabled,.off');
  function elementRect(el) {
    let r=el.getBoundingClientRect();
    if(!r.width&&!r.height) {
      const range=el.ownerDocument.createRange();range.selectNodeContents(el);r=range.getBoundingClientRect();
    }
    return r;
  }
  function visible(el) {
    if (el.closest('[hidden],[aria-hidden="true"]')) return false;
    const view=el.ownerDocument.defaultView;
    if(!view)return true;
    const style=view.getComputedStyle(el);
    if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse')return false;
    const r=elementRect(el);return !!(r.width||r.height);
  }
  function productURL(a, base) {
    try {
      const u = new URL(a.getAttribute('href'),base);
      if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return null;
      if (!/\/item\/(?:\d+(?:[-_]\w+)?\.html|detail(?:\.html|\/[^/]+))$/i.test(u.pathname)) return null;
      if (/\/detail\.html$/i.test(u.pathname) && ![...u.searchParams.keys()].some(k => /^(id|item_?id|code|item_?code)$/i.test(k))) return null;
      return u;
    } catch (_) { return null; }
  }
  function productLinks(root,base) {
    return [...(root.matches?.('a[href]')?[root]:[]),...root.querySelectorAll('a[href]')].filter(a=>productURL(a,base));
  }
  function productID(a,base) {
    const u=productURL(a,base); if(!u)return null;
    if(/\/detail\.html$/i.test(u.pathname))return route(u.pathname)+'?'+[...u.searchParams].filter(([k])=>/^(id|item_?id|code|item_?code)$/i.test(k)).map(([k,v])=>k+'='+v).join('&');
    return route(u.pathname);
  }
  function itemKey(el,base) {
    const links=productLinks(el,base), a=links.find(a=>a.querySelector('img,picture')) || links[0];
    if(!a)return null;const u=productURL(a,base), q=new URLSearchParams();
    for(const [k,v] of u.searchParams) if(/^(?:id|code|item_?id|item_?code|cc|colorno|color_no|cl|colvar|color.*|clr|sku|variation.*)$/i.test(k))q.append(k,v);
    for(const k of ['data-color','data-color-id','data-color-code','data-color-cd','data-cc','data-sku']) if(el.getAttribute(k))q.append(k,el.getAttribute(k));
    q.sort();return route(u.pathname)+'?'+q.toString();
  }
  const cards=(list,base)=>[...list.children].filter(el=>productLinks(el,base).length && !el.hasAttribute('data-cityhill-sentinel'));
  function listing(doc,base,reference=null) {
    const fingerprint=e=>e?e.tagName+'#'+e.id+'.'+[...e.classList].filter(c=>!/^generic-|^lazy|^is-/i.test(c)).sort().join('.'):'';
    const affinity=e=>{
      if(!reference||e.tagName!==reference.tagName)return 0;
      let score=reference.id&&e.id===reference.id?100000:0;
      if(fingerprint(e)===fingerprint(reference))score+=10000;
      if(fingerprint(e.parentElement)===fingerprint(reference.parentElement))score+=4000;
      if(fingerprint(e.parentElement?.parentElement)===fingerprint(reference.parentElement?.parentElement))score+=1000;
      return score;
    };
    const candidates=new Set();
    for(const a of doc.querySelectorAll('a[href]')) {
      if(!productURL(a,base)||a.closest(EXCLUDE)||!visible(a))continue;
      let el=a.parentElement;
      for(let depth=0;el&&depth<7;depth++,el=el.parentElement) {
        if(el===doc.body || el.matches('header,footer,aside') || el.closest(EXCLUDE))break;
        candidates.add(el);
      }
    }
    let best=null,score=-1;
    for(const el of candidates) {
      const children=cards(el,base);if(!children.length||!visible(el))continue;
      if(children.some(c=>new Set(productLinks(c,base).map(a=>productID(a,base))).size>1))continue;
      const hint=el.id+' '+el.className;
      const n=affinity(el)+Math.min(children.length,200)*20+(/item|product|goods/i.test(hint)?35:0)+(/list|grid/i.test(hint)?45:0);
      if(n>score){best=el;score=n;}
    }
    return best;
  }
  function paginationHint(el) {
    return [text(el),el?.getAttribute('rel'),el?.getAttribute('aria-label'),el?.getAttribute('title'),el?.querySelector('img')?.alt,el?.value,el?.className,el?.parentElement?.className].join(' ');
  }
  function explicitNext(el) { return /次(?:へ|の|ページ|を|$)|next|[›»＞→]|^\s*>\s*$/i.test(paginationHint(el)); }
  function forwardURL(raw,base,explicit=false) {
    try {
      if(!raw || /^\s*(?:#|javascript:)/i.test(raw))return null;
      const from=new URL(base),to=new URL(raw,base);
      if(!/^https?:$/.test(to.protocol)||to.origin!==from.origin||!listPath(to.pathname))return null;
      const f=route(from.pathname),t=route(to.pathname);
      if(f!==t) {
        const prefix=p=>p.slice(0,p.lastIndexOf('/')+1);
        const pre=p=>/\/preorder\.html$/i.test(p),search=p=>/\/search\.html$/i.test(p);
        if(prefix(f)!==prefix(t)||!((pre(f)&&search(t))||(search(f)&&pre(t))))return null;
        if((from.searchParams.has('rsv')&&from.searchParams.get('rsv')!=='1') ||
           (to.searchParams.has('rsv')&&to.searchParams.get('rsv')!=='1'))return null;
        // These aliases are permitted only when a real forward pagination link is present.
        to.searchParams.set('rsv','1');
      }
      let change=null,distance=Infinity;
      for(const k of to.searchParams.keys()) {
        if(!PAGE.test(k))continue;
        const v=NUM(to.searchParams.get(k));if(v===null)continue;
        const old=NUM(from.searchParams.get(k)) ?? (/start|offset|index/i.test(k)?0:1);
        const step=/start|offset/i.test(k)?(NUM(from.searchParams.get('rows')||from.searchParams.get('limit')||from.searchParams.get('count')||from.searchParams.get('ls'))||null):1;
        if(v>old&&((step&&v===old+step)||explicit)){change=k;distance=v-old;break;}
        if(explicit&&!from.searchParams.has(k)&&v===1){change=k;distance=1;break;}
      }
      if(!change)return null;
      for(const k of new Set(from.searchParams.keys())) {
        if(k===change)continue;
        if(to.searchParams.has(k)) {if(!sameValues(from.searchParams.getAll(k),to.searchParams.getAll(k)))return null;}
        else for(const v of from.searchParams.getAll(k))to.searchParams.append(k,v);
      }
      // preorder may also expose search.html links without the implicit reservation flag.
      if(/\/preorder\.html$/i.test(f)&&to.searchParams.has('rsv')&&to.searchParams.get('rsv')!=='1')return null;
      to.hash='';return {url:to.href,distance};
    } catch(_){return null;}
  }
  function equivalentPage(a,b) {
    try {
      const x=new URL(a),y=new URL(b);if(x.origin!==y.origin)return false;
      x.pathname=route(x.pathname);y.pathname=route(y.pathname);
      if(x.pathname!==y.pathname) {
        const prefix=p=>p.slice(0,p.lastIndexOf('/')+1);
        if(prefix(x.pathname)!==prefix(y.pathname)||
           !([x.pathname,y.pathname].some(p=>/\/preorder\.html$/i.test(p))&&
             [x.pathname,y.pathname].some(p=>/\/search\.html$/i.test(p))))return false;
        for(const u of [x,y]) {
          if(u.searchParams.has('rsv')&&u.searchParams.get('rsv')!=='1')return false;
          u.pathname=u.pathname.replace(/preorder\.html$/i,'search.html');u.searchParams.set('rsv','1');
        }
      }
      return keyURL(x.href)===keyURL(y.href);
    }catch(_){return false;}
  }
  function controlURL(el) {
    for(const k of ['href','data-href','data-url']) {
      const raw=el.getAttribute(k);
      if(raw&&!/^\s*(?:#|javascript:)/i.test(raw))return raw;
    }
    // Extract literal navigation only. No eval or execution of scraped handler text.
    const code=(el.getAttribute('onclick')||'')+' '+(el.getAttribute('href')||'');
    const m=code.match(/(?:location(?:\.href)?\s*=\s*|location\.(?:assign|replace)\s*\(\s*)(["'])([^"']+)\1/i);
    return m?.[2]||null;
  }
  function pagerRoots(doc) {
    const roots=new Set(doc.querySelectorAll(PAGER));
    // Support unlabelled numeric pagers without treating product sizes/prices as navigation.
    for(const el of doc.querySelectorAll(CONTROL)) {
      if(!/^\d{1,4}$/.test(text(el))||el.closest(EXCLUDE)||el.querySelector('img,picture'))continue;
      let p=el.parentElement;
      for(let depth=0;p&&depth<3;depth++,p=p.parentElement) {
        if(p===doc.body||p.matches('main,header,footer,aside')||p.querySelector('img,picture'))break;
        const controls=[...p.querySelectorAll(CONTROL)].filter(n=>/^\d{1,4}$/.test(text(n)));
        const nums=new Set(controls.map(n=>NUM(text(n))));
        if(nums.size>=2&&text(p).length<180){roots.add(p);break;}
      }
    }
    return [...roots];
  }
  function pagerControls(doc) {
    return [...new Set(pagerRoots(doc).flatMap(p=>[...(p.matches(CONTROL)?[p]:[]),...p.querySelectorAll(CONTROL)]).concat([...doc.querySelectorAll('a[rel~="next"],button[rel~="next"]')]))]
      .filter(el=>!el.querySelector('a,button,input[type="button"],input[type="submit"]'));
  }
  function currentNumber(doc,base,roots) {
    for(const p of roots) {
      for(const el of p.querySelectorAll(CURRENT)) {
        if(!visible(el))continue;const n=NUM(text(el));if(n!==null)return n;
      }
      // Several templates use a bare span/strong for the current page, with no class.
      for(const el of p.querySelectorAll('span,strong,em,b,li')) {
        const n=NUM(text(el));if(n===null||!visible(el)||el.matches(CONTROL)||el.closest('a,button,[onclick]')||el.querySelector(CONTROL))continue;
        return n;
      }
    }
    const u=new URL(base);for(const [k,v] of u.searchParams)if(PAGE.test(k)&&!/start|offset|index/i.test(k)&&NUM(v)!==null)return NUM(v);
    return 1;
  }
  function nextControl(doc,base) {
    const roots=pagerRoots(doc),controls=pagerControls(doc),all=[...new Set([...doc.querySelectorAll('link[rel~="next"][href],a[href]'),...controls])],direct=[];
    const inPager=el=>roots.some(p=>p===el||p.contains(el));
    for(const a of all) {
      if(disabled(a)||(!a.matches('link')&&(!visible(a)||a.closest(EXCLUDE))))continue;
      const raw=controlURL(a),found=forwardURL(raw,base,explicitNext(a));
      const concretePno=found&&new URL(found.url).searchParams.has('pno');
      if(!concretePno&&!a.matches('link[rel~="next"]')&&!inPager(a)&&!explicitNext(a)&&!/^\d+$/.test(text(a)))continue;
      if(found)direct.push({...found,node:a,priority:explicitNext(a)?0:1,kind:'url'});
    }
    direct.sort((a,b)=>a.priority-b.priority||a.distance-b.distance);
    if(direct.length)return direct[0];
    const current=currentNumber(doc,base,roots);
    for(const el of controls) {
      if(disabled(el)||!visible(el)||el.closest(EXCLUDE))continue;
      const n=NUM(el.getAttribute('data-page')||el.getAttribute('data-pno')||el.getAttribute('data-pageno')||text(el));
      if(!explicitNext(el)&&n!==current+1)continue;
      const raw=controlURL(el);
      // A concrete URL that failed validation must never be activated as a native fallback.
      if(raw)continue;
      const href=el.getAttribute('href');
      if(href&&!/^\s*(?:#|javascript:)/i.test(href))continue;
      return {kind:'native',node:el,url:null};
    }
    const l=listing(doc,base);
    if(l)for(const el of doc.querySelectorAll('button,a,[role="button"]')) {
      if(disabled(el)||!visible(el)||el.closest(EXCLUDE)||l.contains(el))continue;
      const label=text(el)||el.getAttribute('aria-label')||'';
      if(!/^(?:もっと(?:見る|表示|読み込む)|さらに(?:表示|読み込む)|次の\s*\d+\s*件(?:を表示)?|load\s*more|show\s*more)$/i.test(label))continue;
      if(!(l.compareDocumentPosition(el)&4))continue;
      const href=controlURL(el)||el.getAttribute('href');if(href&&!/^\s*(?:#|javascript:)/i.test(href))continue;
      return {kind:'native',node:el,url:null};
    }
    return null;
  }
  function prepare(root,base) {
    root.querySelectorAll('script,iframe,object,embed,base,link,style').forEach(e=>e.remove());
    for(const el of [root,...root.querySelectorAll('*')]) {
      for(const a of [...el.attributes])if(/^on/i.test(a.name)||a.name==='srcdoc')el.removeAttribute(a.name);
      for(const k of ['href','src','poster','action']) {
        const v=el.getAttribute(k);if(!v||v[0]==='#')continue;
        if(/^\s*(?:javascript|vbscript):/i.test(v)){el.removeAttribute(k);continue;}
        try{el.setAttribute(k,new URL(v,base).href);}catch(_){}
      }
    }
    for(const img of root.querySelectorAll('img')) {
      const source=['data-src','data-original','data-lazy-src','data-lazy','data-layzr','data-echo'].map(k=>img.getAttribute(k)).find(Boolean);
      if(source)try{const u=new URL(source,base);if(/^https?:$/.test(u.protocol))img.src=u.href;}catch(_){}
      const srcset=img.getAttribute('data-srcset')||img.getAttribute('data-lazy-srcset');if(srcset)img.srcset=srcset;
      img.loading='lazy';img.decoding='async';img.classList.remove('lazy','lazyload','lazyloading');img.classList.add('lazyloaded');
      img.style.setProperty('opacity','1');img.style.setProperty('visibility','visible');
      for(const k of ['data-src','data-original','data-lazy-src','data-lazy','data-layzr','data-echo'])img.removeAttribute(k);
    }
    for(const el of root.querySelectorAll('source[data-srcset]'))el.srcset=el.getAttribute('data-srcset');
    return root;
  }
  const log=[];
  function status(state,detail={}) {
    document.documentElement.setAttribute(ATTR,state);
    if(list)list.setAttribute('data-generic-fashion-autopager',state==='waiting-controls'?'end':state);
    log.push({time:Date.now(),state,...detail});if(log.length>40)log.shift();
    window.__genericCityhillAutoPagerDiagnostics={version:'6.46.0',state,items:seen.size,page:pageCount,sourceURL:base,nextURL:next?.url||null,list:list?{tag:list.tagName,id:list.id,className:list.className}:null,nextMode:next?.kind||null,events:log.slice()};
  }
  let list=null,base=location.href,entry=keyURL(location.href),next=null,busy=false,blocked=false,pageCount=1;
  let seen=new Set(),seenURLs=new Set(),lastSignature='',timer=0,retryAt=0,failures=0,controller=null,frame=null,frameBase=null;
  let sourceDoc=document,observer=null,sourceObserver=null,paused=false;
  let cardCache=[],cardKeys=[],cardsDirty=true,controlsDirty=true,discoveryDirty=true;
  const CARD_ATTRIBUTES=['href','data-color','data-color-id','data-color-code','data-color-cd','data-cc','data-sku'];
  const OBSERVED_ATTRIBUTES=[...CARD_ATTRIBUTES,'data-href','data-url','onclick','data-page','data-pno','data-pageno','rel','disabled','aria-disabled','aria-current','aria-label','hidden','aria-hidden','class','style'];
  const signature=(l,b)=>cards(l,b).map(e=>itemKey(e,b)).filter(Boolean).join('|');
  function refreshCards() {
    cardCache=cards(list,location.href);cardKeys=cardCache.map(el=>itemKey(el,location.href)).filter(Boolean);cardsDirty=false;
    return cardKeys.join('|');
  }
  function controlMutation(node,descendants=true) {
    const el=node?.nodeType===1?node:node?.parentElement;
    if(!el)return false;
    // A previously selected control becoming hidden still invalidates its cached state.
    if(next?.node&&(el===next.node||next.node.contains(el)))return true;
    if(el.closest(EXCLUDE))return false;
    return el.matches(PAGER+',link[rel~="next"],'+CONTROL)||!!el.closest(PAGER)||
      (descendants&&!!el.querySelector(PAGER+',a[href],button,[role="button"],[data-page],[data-pno]'));
  }
  function mutations(records,remote=false) {
    let changed=false;
    for(const record of records) {
      const target=record.target.nodeType===1?record.target:record.target.parentElement;
      if(!target||target.closest('#generic-cityhill-render'))continue;
      const inside=!remote&&list&&(target===list||list.contains(target));
      if(record.type==='attributes') {
        if(inside) {
          if(CARD_ATTRIBUTES.includes(record.attributeName))cardsDirty=true;
          // Visibility can change without invalidating the product identities.
          changed=true;
        } else {
          if(!remote&&!list) {discoveryDirty=true;changed=true;}
          // Sticky-header/body class changes during scroll are not pagination mutations.
          if(controlMutation(target,false)) {
            if(remote||sourceDoc===document)controlsDirty=true;
            changed=true;
          }
        }
      } else if(record.type==='childList') {
        const nodes=[...record.addedNodes,...record.removedNodes].filter(n=>n.nodeType===1&&!n.matches('script,style,iframe'));
        if(inside) {
          if(nodes.some(n=>cardCache.includes(n)||n.matches('a[href],img,picture')||n.querySelector('a[href],img,picture'))) {
            cardsDirty=true;changed=true;
          }
        } else {
          if(!remote&&(!list||!list.isConnected)&&nodes.length) {discoveryDirty=true;changed=true;}
          if(nodes.some(node=>controlMutation(node))||controlMutation(target,false)) {
            if(remote||sourceDoc===document)controlsDirty=true;
            changed=true;
          }
        }
      } else if(!inside&&controlMutation(target,false)) {
        if(remote||sourceDoc===document)controlsDirty=true;
        changed=true;
      }
    }
    if(changed)schedule();
  }
  function setSource(doc) {
    sourceObserver?.disconnect();sourceObserver=null;sourceDoc=doc;
    // A native pager may insert its next controls later inside the retained frame.
    // Detached fetch documents are immutable and need no polling or observation.
    if(doc!==document&&doc.defaultView&&doc.documentElement) {
      sourceObserver=new MutationObserver(records=>mutations(records,true));
      sourceObserver.observe(doc.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:OBSERVED_ATTRIBUTES});
    }
  }
  function disposeFrame(){sourceObserver?.disconnect();sourceObserver=null;if(frame)frame.remove();frame=null;frameBase=null;}
  function reset(newList) {
    controller?.abort();disposeFrame();list=newList;base=location.href;entry=keyURL(base);next=null;busy=false;blocked=false;
    pageCount=1;failures=0;retryAt=0;seenURLs=new Set([keyURL(base)]);lastSignature=refreshCards();seen=new Set(cardKeys);
    discoveryDirty=false;controlsDirty=true;setSource(document);status('waiting-controls',{items:seen.size});
  }
  function frameRead() {
    try {
      const doc=frame?.contentDocument;if(!doc||doc.readyState==='loading'||!doc.location||doc.location.origin!==location.origin||!listPath(doc.location.pathname))return null;
      const l=listing(doc,doc.location.href,list);return l?{doc,list:l,url:doc.location.href}:null;
    }catch(_){return null;}
  }
  function waitFrame(signal,predicate) {
    return new Promise((resolve,reject)=>{
      let mark='',since=0,poll=0;
      const finish=(err,value)=>{clearInterval(poll);signal.removeEventListener('abort',abort);err?reject(err):resolve(value);};
      const abort=()=>finish(new Error('Cancelled'));
      if(signal.aborted)return abort();signal.addEventListener('abort',abort,{once:true});
      poll=setInterval(()=>{
        const r=frameRead();if(!r||!predicate(r)){mark='';return;}
        const s=signature(r.list,r.url)+'#'+text(nextControl(r.doc,r.url)?.node);
        if(s!==mark){mark=s;since=Date.now();return;}
        if(Date.now()-since>=500)finish(null,r);
      },120);
    });
  }
  async function rendered(control,signal) {
    const target=control.kind==='url'?control.url:base;
    if(control.kind==='url'||!frame||frameBase!==base) {
      disposeFrame();frame=document.createElement('iframe');frame.id='generic-cityhill-render';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;
      frame.setAttribute('sandbox','allow-same-origin allow-scripts allow-forms');
      frame.style.cssText=`position:fixed;left:-20000px;top:0;width:${Math.max(320,innerWidth)}px;height:1000px;opacity:0;pointer-events:none;border:0;`;
      frame.src=target;document.body.appendChild(frame);frameBase=base;
      await waitFrame(signal,r=>equivalentPage(r.url,target));
    }
    if(control.kind==='native') {
      const before=frameRead();if(!before)throw new Error('Frame not ready');
      const mark=signature(before.list,before.url),c=nextControl(before.doc,before.url);
      if(!c)throw new Error('Native next control not ready');
      if(c.kind==='url')frame.src=c.url;
      else {
        const el=c.node;if(el.tagName==='A')el.setAttribute('target','_self');
        el.click();
      }
      await waitFrame(signal,r=>signature(r.list,r.url)!==mark);
    }
    const live=await waitFrame(signal,()=>true);
    frameBase=live.url;
    // Retain native DOM references only inside the private frame; imported markup is sanitized.
    return live;
  }
  async function readPage(control,signal) {
    if(control.kind==='native')return rendered(control,signal);
    try {
      const r=await fetch(control.url,{credentials:'same-origin',signal,headers:{Accept:'text/html,application/xhtml+xml'}});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const pageURL=r.url||control.url;
      if(!equivalentPage(pageURL,control.url))throw new Error('Unexpected redirect');
      const type=r.headers.get('content-type')||'';if(type&&!/html/i.test(type))throw new Error('Non-HTML response');
      const doc=new DOMParser().parseFromString(await r.text(),'text/html'),l=listing(doc,pageURL,list);
      if(l&&cards(l,pageURL).some(el=>!seen.has(itemKey(el,pageURL)))) {
        const scripted=[...doc.querySelectorAll('script')].some(s=>/^(?:|module|text\/javascript|application\/javascript)$/i.test(s.type||'')&&(s.src||s.textContent.trim()));
        const following=nextControl(doc,pageURL),roots=pagerRoots(doc);
        const current=currentNumber(doc,pageURL,roots),controls=pagerControls(doc);
        const terminal=controls.length>0&&controls.some(el=>NUM(text(el))!==null)&&
          controls.every(el=>disabled(el)||(!explicitNext(el)&&(NUM(text(el))===null||NUM(text(el))<=current)));
        if(!following&&scripted&&!terminal)return rendered({...control,url:pageURL},signal);
        return {doc,list:l,url:pageURL};
      }
      throw new Error('Unrendered or repeated listing');
    }catch(e){if(signal.aborted)throw e;return rendered(control,signal);}
  }
  async function load(control) {
    if(busy||blocked||pageCount>=MAX_PAGES)return;
    if(control.kind==='url'&&seenURLs.has(keyURL(control.url))){blocked=true;status('duplicate');return;}
    busy=true;status('loading',{page:pageCount+1,mode:control.kind});controller=new AbortController();
    const own=controller,oldList=list,oldEntry=entry,timeout=setTimeout(()=>own.abort(),28000);
    try {
      const r=await readPage(control,own.signal);
      if(own.signal.aborted||list!==oldList||keyURL(location.href)!==oldEntry||!oldList.isConnected)return;
      const fresh=[],keys=new Set();
      for(const el of cards(r.list,r.url)){const k=itemKey(el,r.url);if(k&&!seen.has(k)&&!keys.has(k)){keys.add(k);fresh.push(el);}}
      if(!fresh.length){blocked=true;status('duplicate');return;}
      const following=nextControl(r.doc,r.url),fragment=document.createDocumentFragment();
      for(const el of fresh){const clone=prepare(document.importNode(el,true),r.url);clone.setAttribute('data-generic-fashion-page',String(pageCount+1));fragment.appendChild(clone);}
      list.appendChild(fragment);for(const k of keys)seen.add(k);
      if(control.url)seenURLs.add(keyURL(control.url));base=r.url;next=following;pageCount++;failures=0;retryAt=0;
      lastSignature=refreshCards();setSource(r.doc);controlsDirty=false;
      status(next?'ready':'waiting-controls',{page:pageCount,added:fresh.length,total:seen.size});
      document.dispatchEvent(new CustomEvent('GenericAutoPagerLoaded',{detail:{site:'city',url:base,page:pageCount,added:fresh.length}}));
      if(pageCount>=MAX_PAGES){blocked=true;disposeFrame();status('limit');}
    }catch(e){
      if(list!==oldList||entry!==oldEntry)return;
      failures++;retryAt=Date.now()+Math.min(60000,1500*Math.pow(2,Math.min(failures-1,5)));
      disposeFrame();status('retry',{attempt:failures,error:String(e.message).slice(0,140)});
    }finally{clearTimeout(timeout);if(controller===own){controller=null;busy=false;}schedule();}
  }
  function check() {
    timer=0;if(paused||document.hidden||!document.body)return;
    if(!list||!list.isConnected||entry!==keyURL(location.href)) {
      if(list&&(!list.isConnected||entry!==keyURL(location.href)))discoveryDirty=true;
      if(!discoveryDirty)return;
      discoveryDirty=false;
      const found=listing(document,location.href);if(!found){status('waiting-list');return;}reset(found);
    }
    // Rebuild identities only when relevant markup changed, never on ordinary scroll ticks.
    if(cardsDirty) {
      const sig=refreshCards();
      if(sig!==lastSignature) {
        if(cardKeys.some(k=>!seen.has(k))||cardKeys.length<seen.size)reset(list);
        else lastSignature=sig;
      }
    }
    if(blocked||busy||Date.now()<retryAt)return;
    if(controlsDirty) {next=nextControl(sourceDoc,base);controlsDirty=false;}
    // A missing next control is cached until the document or native source actually changes.
    if(!next){if(document.documentElement.getAttribute(ATTR)!=='waiting-controls')status('waiting-controls');return;}
    const liveControl=next.node?.ownerDocument===document;
    const pager=liveControl&&visible(next.node)?elementRect(next.node):null;
    if(liveControl&&!pager)return;
    if(!visible(list))return;
    const tail=[];
    for(let i=cardCache.length-1;i>=0&&tail.length<2;i--)if(cardCache[i].isConnected&&visible(cardCache[i]))tail.push(cardCache[i]);
    const edge=tail.length?Math.max(...tail.map(el=>elementRect(el).bottom)):elementRect(list).bottom;
    if(edge<=innerHeight+PRELOAD||(pager&&pager.top>=0&&pager.top<=innerHeight+PRELOAD))void load(next);
  }
  function schedule(){if(!paused&&!timer)timer=setTimeout(()=>{try{check();}catch(e){timer=0;status('adapter-error',{error:String(e.message).slice(0,160)});}},150);}
  function begin(){
    observer=new MutationObserver(records=>mutations(records));
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:OBSERVED_ATTRIBUTES});
    for(const e of ['scroll','resize','pageshow','popstate','online'])window.addEventListener(e,schedule,{passive:true});
    document.addEventListener('scroll',schedule,{passive:true,capture:true});
    document.addEventListener('visibilitychange',schedule);setInterval(schedule,1800);schedule();
  }
  window.addEventListener('pagehide',()=>{paused=true;controller?.abort();disposeFrame();clearTimeout(timer);timer=0;});
  window.addEventListener('pageshow',()=>{paused=false;schedule();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else if(document.body)begin();
})();


/* generic-fashion-product-autopager-v641 */
(() => {
  'use strict';
  if (window.top !== window.self) return;
  const host = location.hostname, path = location.pathname;
  const site = /^(?:www\.)?palcloset\.jp$/i.test(host) && /^\/display\/display\/?$/.test(path) ? 'pal'
    : /^(?:www\.)?atomicboxx\.com$/i.test(host) && /^\/ap\/s\/s\/?$/.test(path) ? 'atomic'
    : /^store\.cityhill\.co\.jp$/i.test(host) && /^\/(?:majesticlegon\/)?item\/(?!\d+\.html)[^/]*(?:\.html|\/)?$/.test(path) ? 'city' : null;
  if (!site || window.__genericFashionAutoPagerV641) return;
  window.__genericFashionAutoPagerV641 = true;
  const ATTR = 'data-generic-fashion-autopager';
  const PRELOAD = 1400, MAX_PAGES = 30;
  const PAGE_KEYS = ['page', 'p', 'page_no', 'pageNo', 'pageno', 'pg', 'start', 'offset'];
  const PAGER = site === 'pal' ? '.pager_wrap' : site === 'atomic' ? '.pager' :
    '[class*="pagination" i],[class*="pagenation" i],[class*="paging" i],[class*="pager" i],[id*="pagination" i],[id*="pager" i]';
  const LINK = site === 'pal' ? 'a[href*="/display/item/"]' : site === 'atomic' ? 'a[href*="/ap/item/i/"]' : 'a[href*="/item/"]';
  const EXCLUDE = 'header,footer,nav,aside,[hidden],[aria-hidden="true"],[class*="recommend" i],[id*="recommend" i],[class*="ranking" i],[class*="recent" i],[class*="carousel" i],[class*="slick" i]';
  const number = (v, fallback = null) => /^\d+$/.test(String(v ?? '')) && Number.isSafeInteger(+v) ? +v : fallback;
  const urlKey = value => { const u = new URL(value, location.href); u.hash = ''; u.searchParams.sort(); return u.href; };
  const sameValues = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const pageIndex = value => {
    const u = new URL(value, location.href);
    if (site === 'pal') return number(u.searchParams.get('p'), 1);
    if (site === 'atomic') return Math.floor(number(u.searchParams.get('start'), 0) / (number(u.searchParams.get('rows'), 30) || 30)) + 1;
    for (const k of PAGE_KEYS) if (u.searchParams.has(k)) return number(u.searchParams.get(k), 1);
    return 1;
  };
  const productLink = item => {
    const links = [...(item.matches?.(LINK) ? [item] : []), ...item.querySelectorAll(LINK)];
    return links.find(a => {
      try {
        const u = new URL(a.getAttribute('href'), location.href);
        return u.origin === location.origin && (site !== 'city' || /\/item\/(?:\d+\.html|detail\/[^/]+)/.test(u.pathname));
      } catch (_) { return false; }
    }) || null;
  };
  const itemKey = (item, base) => {
    if (site === 'atomic' && item.getAttribute('data-cd')) return 'cd:' + item.getAttribute('data-cd');
    const link = productLink(item);
    if (!link) return null;
    const u = new URL(link.getAttribute('href'), base);
    // PAL lists colors as separate cards; never collapse color variants by product ID alone.
    const variants = new URLSearchParams();
    for (const key of ['cl', 'colvar', 'color', 'color_id', 'color_cd', 'clr', 'sku', 'variation']) {
      for (const value of u.searchParams.getAll(key)) variants.append(key, value);
    }
    variants.sort();
    return u.pathname + '?' + variants.toString();
  };
  const cards = list => [...list.children].filter(el => productLink(el));
  function listing(doc) {
    if (site !== 'city') {
      const list = site === 'pal' ? (doc.querySelector('#item_pic_block .ix-content-list-grid') || doc.querySelector('#item_list')) : doc.querySelector('#item_container');
      return list && cards(list).length ? list : null;
    }
    const candidates = new Set();
    for (const a of doc.querySelectorAll(LINK)) {
      if (!productLink(a) || a.closest(EXCLUDE)) continue;
      let el = a.parentElement;
      for (let depth = 0; el && depth < 5; depth++, el = el.parentElement) {
        if (el === doc.body || el.matches('main') || el.closest(EXCLUDE)) break;
        candidates.add(el);
      }
    }
    let best = null, bestScore = -1;
    for (const list of candidates) {
      const children = cards(list);
      if (!children.length) continue;
      // A true grid's direct children each describe one product, not a nested whole list.
      if (children.some(child => new Set([...child.querySelectorAll(LINK)].filter(a => productLink(a)).map(a => itemKey(a, location.href))).size > 1)) continue;
      const hint = String(list.id) + ' ' + String(list.className);
      const score = Math.min(children.length, 120) * 10 + (/item|product|goods/i.test(hint) ? 25 : 0) + (/list|grid/i.test(hint) ? 35 : 0);
      if (score > bestScore) { best = list; bestScore = score; }
    }
    return best;
  }
  function validNext(href, base) {
    try {
      const from = new URL(base), to = new URL(href, base);
      if (!/^https?:$/.test(to.protocol) || to.origin !== from.origin || to.pathname !== from.pathname) return null;
      let changing = null;
      if (site === 'pal') {
        if (number(to.searchParams.get('p')) !== number(from.searchParams.get('p'), 1) + 1) return null;
        changing = 'p';
      } else if (site === 'atomic') {
        const rows = number(from.searchParams.get('rows'), 30);
        if (!rows || number(to.searchParams.get('start')) !== number(from.searchParams.get('start'), 0) + rows) return null;
        changing = 'start';
      } else {
        for (const key of PAGE_KEYS) {
          if (!to.searchParams.has(key)) continue;
          const old = number(from.searchParams.get(key), /start|offset/.test(key) ? 0 : 1);
          const next = number(to.searchParams.get(key));
          const step = /start|offset/.test(key) ? number(from.searchParams.get('rows') || from.searchParams.get('limit'), null) : 1;
          if (step && next === old + step) { changing = key; break; }
        }
        if (!changing) return null;
      }
      for (const key of new Set(from.searchParams.keys())) {
        if (key === changing) continue;
        const values = from.searchParams.getAll(key);
        if (to.searchParams.has(key)) {
          if (!sameValues(values, to.searchParams.getAll(key))) return null;
        } else for (const value of values) to.searchParams.append(key, value);
      }
      to.hash = '';
      return to.href;
    } catch (_) { return null; }
  }
  function nextURL(doc, base) {
    if (site === 'pal') {
      const expected = pageIndex(base) + 1;
      const control = [...doc.querySelectorAll('.pager_wrap .arrow_r, .pager_wrap .pager_number a, .pager_wrap p a')]
        .find(a => number(a.getAttribute('id') || a.getAttribute('data-page') || a.textContent.trim()) === expected && !a.closest('.disabled,[aria-disabled="true"]'));
      if (!control) return null;
      const u = new URL(base); u.searchParams.set('p', String(expected)); return validNext(u.href, base);
    }
    const controls = [...doc.querySelectorAll(PAGER)].flatMap(el => [...el.querySelectorAll('a[href]')]);
    controls.unshift(...doc.querySelectorAll('link[rel~="next"][href],a[rel~="next"][href]'));
    const preferred = controls.filter(a => /次|next|[›»＞>→]/i.test((a.textContent || '') + ' ' + a.className + ' ' + a.parentElement?.className + ' ' + a.getAttribute('aria-label')));
    for (const a of [...preferred, ...controls]) {
      if (a.closest('.disabled,.is-disabled,[aria-disabled="true"]')) continue;
      const href = a.getAttribute('href');
      if (!href || /^(?:#|javascript:)/i.test(href.trim())) continue;
      const valid = validNext(href, base);
      if (valid) return valid;
    }
    return null; // Never invent a page when the site's next-page control is absent.
  }
  function prepare(root, base) {
    root.querySelectorAll('script,iframe,object,embed,base,link').forEach(el => el.remove());
    for (const el of [root, ...root.querySelectorAll('*')]) {
      for (const attr of [...el.attributes]) if (/^on/i.test(attr.name) || attr.name === 'srcdoc') el.removeAttribute(attr.name);
      for (const attr of ['href','src','poster','action']) {
        const value = el.getAttribute(attr);
        if (!value || value[0] === '#') continue;
        if (/^\s*(?:javascript|vbscript):/i.test(value)) { el.removeAttribute(attr); continue; }
        try { el.setAttribute(attr, new URL(value, base).href); } catch (_) {}
      }
    }
    for (const img of root.querySelectorAll('img')) {
      const source = ['data-src','data-original','data-lazy-src','data-layzr','data-echo'].map(k => img.getAttribute(k)).find(Boolean);
      if (source) {
        try { const u = new URL(source, base); if (/^https?:$/.test(u.protocol)) img.src = u.href; } catch (_) {}
      }
      for (const attr of ['data-srcset','data-lazy-srcset']) if (img.getAttribute(attr)) img.setAttribute('srcset', img.getAttribute(attr));
      if (!img.alt && img.getAttribute('data-alt')) img.alt = img.getAttribute('data-alt');
      img.loading = 'lazy'; img.decoding = 'async';
      img.classList.remove('lazy','lazyload','lazyloading'); img.classList.add('lazyloaded');
      img.style.setProperty('opacity', '1'); img.style.setProperty('visibility', 'visible');
      for (const attr of ['data-src','data-original','data-lazy-src','data-layzr','data-echo']) img.removeAttribute(attr);
    }
    for (const s of root.querySelectorAll('source[data-srcset]')) s.srcset = s.getAttribute('data-srcset');
    return root;
  }
  function normalizePager(root, base) {
    if (site === 'pal') for (const a of root.querySelectorAll('a')) {
      const n = number(a.getAttribute('id') || a.getAttribute('data-page') || a.textContent.trim());
      if (n && n > 0) { const u = new URL(base); u.searchParams.set('p', String(n)); a.href = u.href; }
    }
    return prepare(root, base);
  }
  function renderFrame(url, signal, enhanced = false) {
    return new Promise((resolve, reject) => {
      const frame = document.createElement('iframe');
      frame.setAttribute('aria-hidden','true'); frame.tabIndex = -1;
      frame.style.cssText = `position:fixed;left:-20000px;top:0;width:${Math.max(320,innerWidth)}px;height:900px;opacity:0;pointer-events:none;border:0;`;
      frame.referrerPolicy = 'same-origin';
      let poll = 0, deadline = 0, settled = false, stable = '', stableAt = 0;
      const finish = (error, result) => {
        if (settled) return; settled = true; clearInterval(poll); clearTimeout(deadline); signal.removeEventListener('abort', abort); frame.remove();
        error ? reject(error) : resolve(result);
      };
      const abort = () => finish(new Error('Cancelled'));
      signal.addEventListener('abort', abort, {once:true});
      if (signal.aborted) return abort();
      const check = () => {
        try {
          const doc = frame.contentDocument;
          if (!doc || doc.readyState === 'loading' || !doc.location || urlKey(doc.location.href) !== urlKey(url)) return;
          const list = listing(doc); if (!list || (enhanced && !list.matches('.ix-content-list-grid'))) return;
          const mark = cards(list).map(el => itemKey(el,url)).join('|');
          if (mark !== stable) { stable = mark; stableAt = Date.now(); return; }
          if (Date.now() - stableAt < 600) return;
          const detached = new DOMParser().parseFromString(doc.documentElement.outerHTML,'text/html');
          finish(null,{doc:detached,list:listing(detached),url});
        } catch (_) { /* A cross-origin redirect must time out without importing content. */ }
      };
      poll = setInterval(check,150); deadline = setTimeout(() => finish(new Error('Rendered listing timeout')),20000);
      frame.src = url; (document.body || document.documentElement).appendChild(frame);
    });
  }
  async function fetchHTML(url, signal) {
    if (site === 'pal' && activeList?.matches('.ix-content-list-grid')) return renderFrame(url, signal, true);
    const r = await fetch(url,{credentials:'same-origin',signal,headers:{Accept:'text/html,application/xhtml+xml'}});
    if (!r.ok) throw new Error('HTTP '+r.status);
    if (r.url && urlKey(r.url) !== urlKey(url)) throw new Error('Unexpected listing redirect');
    const type = r.headers.get('content-type') || '';
    if (type && !/html/i.test(type)) throw new Error('Non-HTML listing');
    const doc = new DOMParser().parseFromString(await r.text(),'text/html');
    const list = listing(doc);
    return list ? {doc,list,url} : renderFrame(url,signal);
  }
  async function fetchAtomic(url, signal) {
    let realm, template;
    try {
      realm = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
      const source = document.querySelector('#template')?.textContent;
      if (source && typeof realm._?.template === 'function') template = realm._.template(source);
    } catch (_) { /* A userscript sandbox may not expose the page's renderer. */ }
    if (!template) return renderFrame(url,signal);
    const listingURL = new URL(url), api = new URL('/ise/select',url);
    api.search = listingURL.search; api.searchParams.set('wt','json');
    const rows = number(listingURL.searchParams.get('rows'),30), start = number(listingURL.searchParams.get('start'),0);
    if (!rows || rows > 1000) throw new Error('Invalid page size');
    const r = await fetch(api.href,{credentials:'same-origin',signal,headers:{Accept:'application/json'}});
    if (!r.ok) throw new Error('HTTP '+r.status);
    if (r.url && new URL(r.url).origin !== location.origin) throw new Error('Unexpected API redirect');
    const data = await r.json(), response = data.response;
    if (!response || !Array.isArray(response.docs) || number(response.start ?? data.responseHeader?.params?.start,0) !== start || number(response.numFound) === null) throw new Error('Invalid search response');
    const doc = document.implementation.createHTMLDocument(''), list = doc.createElement('ul');
    list.id = 'item_container'; list.className = 'goods_list item_list'; doc.body.appendChild(list);
    for (const item of response.docs) {
      if (!item.cd || !item.bd) throw new Error('Invalid product');
      // Reuse the site's own renderer so price, sale flags and color chips stay consistent.
      list.insertAdjacentHTML('beforeend',template({doc:item,favorite:false}));
    }
    const pager = doc.createElement('ol'); pager.className = 'pager bottom'; doc.body.appendChild(pager);
    try {
      const source = document.querySelector('#pagingTemplate')?.textContent;
      if (source) pager.innerHTML = realm._.template(source)({numFound:response.numFound,rows,start});
    } catch (_) {}
    if (!pager.children.length && start + response.docs.length < response.numFound && response.docs.length) {
      const next = new URL(url); next.searchParams.set('start',String(start+rows));
      const li = doc.createElement('li'); li.className='pager_next'; const a=doc.createElement('a'); a.href=next.href; a.textContent='次へ';li.appendChild(a);pager.appendChild(li);
    }
    return {doc,list,url,total:response.numFound};
  }
  let stopActive = null, activeList = null, bootObserver = null, bootTimer = 0;
  function start() {
    const list = listing(document);
    if (!list) return false;
    if (list === activeList || list.hasAttribute(ATTR)) return true;
    if (site === 'atomic' && !document.querySelector('.pager_number') && !nextURL(document,location.href)) return false;
    stopActive?.('replaced'); activeList = list;
    let source = location.href, next = nextURL(document,source), pages = 1, busy = false, stopped = false;
    let timer = 0, retry = 0, failures = 0, interval = 0, intersection = null, resize = null, controller = null;
    const entryURL = urlKey(location.href), seenURLs = new Set([urlKey(source)]), seenItems = new Set(cards(list).map(item=>itemKey(item,source)).filter(Boolean));
    list.setAttribute(ATTR,next ? 'ready':'end');
    if (!next) return true;
    const sentinel = document.createElement('div'); sentinel.setAttribute('data-generic-fashion-sentinel',site);sentinel.setAttribute('aria-hidden','true');
    sentinel.style.cssText='display:block;width:100%;height:1px;clear:both;pointer-events:none;overflow-anchor:none;';list.after(sentinel);
    const stop = reason => {
      if (stopped) return;stopped=true;list.setAttribute(ATTR,reason);controller?.abort();clearTimeout(timer);clearTimeout(retry);clearInterval(interval);
      intersection?.disconnect();resize?.disconnect();sentinel.remove();
      for (const event of ['scroll','resize','pageshow','online']) window.removeEventListener(event,schedule);
      document.removeEventListener('visibilitychange',schedule);
    };
    stopActive=stop;
    function controls(doc,base) {
      const replacement=doc.querySelector(PAGER);
      for (const old of document.querySelectorAll(PAGER)) {
        if (old.parentElement?.closest(PAGER) || old.contains(list) || list.contains(old)) continue;
        if (replacement) old.replaceWith(normalizePager(document.importNode(replacement,true),base));
      }
    }
    async function load() {
      if (busy || stopped || !next || document.hidden || retry) return;
      if (!list.isConnected || urlKey(location.href)!==entryURL) return stop('changed');
      if (pages>=MAX_PAGES) return stop('limit');
      const requested=next;
      if (seenURLs.has(urlKey(requested))) return stop('duplicate');
      busy=true;list.setAttribute(ATTR,'loading');controller=new AbortController();
      const timeout=setTimeout(()=>controller?.abort(),25000);
      try {
        const result=await (site==='atomic' ? fetchAtomic(requested,controller.signal) : fetchHTML(requested,controller.signal));
        if (stopped || !list.isConnected || urlKey(location.href)!==entryURL) return stop('changed');
        if (!validNext(result.url,source)) throw new Error('Invalid next page');
        const incoming=cards(result.list), pageKeys=new Set();
        if (!incoming.length) throw new Error('Empty product list');
        const fresh=incoming.filter(item=>{const key=itemKey(item,result.url);if(!key||seenItems.has(key)||pageKeys.has(key))return false;pageKeys.add(key);return true;});
        if (!fresh.length) return stop('duplicate');
        const following=nextURL(result.doc,result.url), fragment=document.createDocumentFragment();
        for (const item of fresh) {const clone=prepare(document.importNode(item,true),result.url);clone.setAttribute('data-generic-fashion-page',String(pageIndex(result.url)));fragment.appendChild(clone);}
        list.appendChild(fragment);
        for (const key of pageKeys) seenItems.add(key);seenURLs.add(urlKey(requested));source=result.url;next=following;pages++;failures=0;
        controls(result.doc,result.url);list.setAttribute(ATTR,next?'ready':'end');
        document.dispatchEvent(new CustomEvent('GenericAutoPagerLoaded',{detail:{site,url:source,page:pageIndex(source),added:fresh.length}}));
        if (!next) stop('end');
      } catch (error) {
        if (stopped) return;
        failures++;list.setAttribute(ATTR,'retry');
        if (failures<=2) retry=setTimeout(()=>{retry=0;schedule();},900*failures);
        else {console.warn('[Android AutoPager/'+site+']',error);stop('error');}
      } finally {clearTimeout(timeout);controller=null;busy=false;if(!stopped&&!retry)schedule();}
    }
    function check() {
      timer=0;
      if (!list.isConnected || urlKey(location.href)!==entryURL) {stop('changed');setTimeout(boot,300);return;}
      if (!stopped&&!busy&&!retry&&!document.hidden&&sentinel.isConnected&&sentinel.getBoundingClientRect().top<=innerHeight+PRELOAD) void load();
    }
    function schedule() {if(!stopped&&!timer)timer=setTimeout(check,120);}
    if ('IntersectionObserver' in window) {intersection=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))schedule();},{rootMargin:PRELOAD+'px 0px'});intersection.observe(sentinel);}
    if ('ResizeObserver' in window) {resize=new ResizeObserver(schedule);resize.observe(list);}
    for (const event of ['scroll','resize','pageshow','online']) window.addEventListener(event,schedule,{passive:true});
    document.addEventListener('visibilitychange',schedule);interval=setInterval(schedule,1500);schedule();return true;
  }
  function boot() {
    if(start()) {bootObserver?.disconnect();bootObserver=null;clearTimeout(bootTimer);return;}
    if(!document.body || bootObserver) return;
    let queued=0;
    bootObserver=new MutationObserver(()=>{if(!queued)queued=setTimeout(()=>{queued=0;if(start()){bootObserver?.disconnect();bootObserver=null;clearTimeout(bootTimer);}},100);});
    bootObserver.observe(document.body,{childList:true,subtree:true});bootTimer=setTimeout(()=>{bootObserver?.disconnect();bootObserver=null;},45000);
  }
  const begin=()=>{if(site==='pal')setTimeout(boot,1200);else boot();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else begin();
})();


/* generic-rlab-product-autopager-v640 */
(() => {
  'use strict';
  if (window.top !== window.self || !/^(?:www\.)?rlab-store\.jp$/i.test(location.hostname)) return;
  if (!/^\/(?:c\/|p\/search(?:\/|$))/.test(location.pathname)) return;
  const KEY = '__genericRlabAutoPagerV640';
  if (window[KEY]) return;
  window[KEY] = true;
  const ITEM = '.fs-c-productList__list__item';
  const PRELOAD = 1400;
  const MAX_PAGES = 30;
  const text = node => (node?.textContent || '').replace(/[\s,\u3000]+/g, '');
  const pageNumber = value => {
    const raw = new URL(value, location.href).searchParams.get('page') || '1';
    return /^\d+$/.test(raw) && Number.isSafeInteger(+raw) && +raw > 0 ? +raw : null;
  };
  const keyURL = value => {
    const url = new URL(value, location.href);
    url.hash = '';
    url.searchParams.sort();
    return url.href;
  };
  const listing = doc => {
    const roots = Array.from(doc.querySelectorAll('.fs-c-productList'));
    const candidates = roots.map(root => ({root, list: Array.from(root.children).find(el => el.matches('.fs-c-productList__list'))}))
      .filter(x => x.list && !x.root.closest('aside, [hidden], .fs-c-productImageModal'));
    return candidates.find(x => x.root.closest('.fs-l-pageMain, main')) || candidates[0] || null;
  };
  const items = list => Array.from(list.children).filter(el => el.matches(ITEM));
  const itemKey = (item, base) => {
    const id = item.getAttribute('data-product-id');
    if (id) return 'id:' + id;
    const link = item.querySelector('.fs-c-productListItem__productName a[href], .fs-c-productListItem__image a[href]');
    return link ? 'url:' + keyURL(new URL(link.getAttribute('href'), base)) : null;
  };
  const validNext = (href, base) => {
    try {
      const current = new URL(base), next = new URL(href, base);
      if (!/^https?:$/.test(next.protocol) || next.origin !== current.origin || next.pathname !== current.pathname) return null;
      const currentPage = pageNumber(current.href);
      if (!currentPage || pageNumber(next.href) !== currentPage + 1) return null;
      for (const name of new Set(current.searchParams.keys())) {
        if (name === 'page') continue;
        const values = current.searchParams.getAll(name);
        if (next.searchParams.has(name)) {
          if (JSON.stringify(values) !== JSON.stringify(next.searchParams.getAll(name))) return null;
        } else values.forEach(value => next.searchParams.append(name, value));
      }
      if (!current.searchParams.has('sort') && next.searchParams.has('sort') && next.searchParams.get('sort') !== 'latest') return null;
      next.hash = '';
      return next.href;
    } catch (_) { return null; }
  };
  const statusRange = root => {
    const total = text(root.querySelector('.fs-c-listControl__status__total')).match(/^(\d+)/);
    const range = text(root.querySelector('.fs-c-listControl__status__indication')).match(/^(\d+)[-–－](\d+)/);
    return total && range ? {total: +total[1], start: +range[1], end: +range[2]} : null;
  };
  const findNext = (root, base) => {
    const range = statusRange(root);
    if (range && range.end >= range.total) return null;
    const links = Array.from(root.querySelectorAll('.fs-c-pagination a[href]'));
    const preferred = links.filter(a => a.matches('.fs-c-pagination__item--next, [rel~="next"]') || /次のページ|次へ|next/i.test(a.getAttribute('aria-label') || ''));
    for (const a of [...preferred, ...links]) {
      if (a.closest('[aria-disabled="true"], .is-disabled, .disabled')) continue;
      const url = validNext(a.getAttribute('href'), base);
      if (url) return url;
    }
    return null; // Do not invent page=2: out-of-range Rlab URLs repeat page 1.
  };
  const prepare = (root, base) => {
    root.querySelectorAll('script, iframe, object, embed, base, link[rel="canonical"]').forEach(el => el.remove());
    for (const el of [root, ...root.querySelectorAll('*')]) {
      for (const attr of Array.from(el.attributes || [])) {
        if (/^on/i.test(attr.name)) el.removeAttribute(attr.name);
      }
      for (const name of ['href', 'src', 'action', 'poster']) {
        const value = el.getAttribute(name);
        if (!value || value.startsWith('#')) continue;
        if (/^\s*javascript:/i.test(value)) { el.removeAttribute(name); continue; }
        try { el.setAttribute(name, new URL(value, base).href); } catch (_) {}
      }
    }
    // Only hydrate visible-list images; do not eagerly download entire modal galleries.
    for (const img of root.querySelectorAll('img')) {
      if (img.closest('.fs-c-productImageModal, .fs-c-variationAndActions, [hidden]')) continue;
      const source = img.getAttribute('data-layzr') || img.getAttribute('data-src') || img.getAttribute('data-original');
      if (source) {
        try { img.src = new URL(source, base).href; } catch (_) {}
        img.removeAttribute('data-layzr');
      }
      const srcset = img.getAttribute('data-layzr-srcset') || img.getAttribute('data-srcset');
      if (srcset) img.setAttribute('srcset', srcset);
      img.loading = 'lazy';
      img.decoding = 'async';
    }
    return root;
  };
  function start() {
    const found = listing(document);
    if (!found || found.root.hasAttribute('data-generic-rlab-autopager')) return !!found;
    const {root, list} = found;
    const startRange = statusRange(root);
    let source = location.href, next = findNext(root, source), busy = false, pages = 1;
    let stopped = false, timer = 0, retryTimer = 0, failures = 0;
    const seenURLs = new Set([keyURL(source)]);
    const seenItems = new Set(items(list).map(item => itemKey(item, source)).filter(Boolean));
    const initialCount = items(list).length;
    let addedCount = 0;
    root.setAttribute('data-generic-rlab-autopager', next ? 'ready' : 'end');
    if (!next) return true;
    const sentinel = document.createElement('div');
    sentinel.id = 'generic-rlab-autopager-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'display:block;height:1px;width:100%;clear:both;pointer-events:none;';
    list.after(sentinel);
    let intersection = null, resize = null, interval = 0;
    function stop(reason) {
      stopped = true;
      root.setAttribute('data-generic-rlab-autopager', reason);
      clearTimeout(timer); clearTimeout(retryTimer); clearInterval(interval);
      intersection?.disconnect(); resize?.disconnect(); sentinel.remove();
      for (const event of ['scroll', 'resize', 'pageshow', 'online']) window.removeEventListener(event, schedule);
      document.removeEventListener('visibilitychange', schedule);
      // Keep native pagination available, especially after network errors or the page cap.
    }
    function updateControls(fetchedRoot, base) {
      for (const selector of ['.fs-c-pagination', '.fs-c-listControl__status']) {
        const replacement = fetchedRoot.querySelector(selector);
        for (const old of root.querySelectorAll(selector)) {
          if (!replacement) { if (selector === '.fs-c-pagination') old.remove(); continue; }
          const copy = prepare(document.importNode(replacement, true), base);
          if (selector === '.fs-c-listControl__status') {
            const indication = copy.querySelector('.fs-c-listControl__status__indication');
            if (indication) {
              const first = startRange?.start || 1;
              indication.textContent = `${first}-${first + initialCount + addedCount - 1}件表示`;
            }
          }
          old.replaceWith(copy);
        }
      }
    }
    async function load() {
      if (busy || stopped || !next || document.hidden || retryTimer) return;
      if (pages >= MAX_PAGES) return stop('limit');
      if (!root.isConnected || !list.isConnected) return stop('detached');
      const requested = next, normalized = keyURL(requested);
      if (seenURLs.has(normalized)) return stop('duplicate');
      busy = true;
      root.setAttribute('data-generic-rlab-autopager', 'loading');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(requested, {method: 'GET', credentials: 'same-origin', redirect: 'follow', signal: controller.signal, headers: {Accept: 'text/html,application/xhtml+xml'}});
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const type = response.headers.get('content-type') || '';
        if (type && !/text\/html|application\/xhtml\+xml/i.test(type)) throw new Error('Non-HTML response');
        const finalURL = response.url || requested;
        if (!validNext(finalURL, source)) throw new Error('Unexpected pagination redirect');
        const expected = new URL(requested), actual = new URL(finalURL);
        for (const name of new Set([...expected.searchParams.keys(), ...actual.searchParams.keys()])) {
          if (name === 'page') continue;
          const want = expected.searchParams.getAll(name), got = actual.searchParams.getAll(name);
          if (name === 'sort' && (!want.length || want.join() === 'latest') && (!got.length || got.join() === 'latest')) continue;
          if (JSON.stringify(want) !== JSON.stringify(got)) throw new Error('Pagination redirect changed filters');
        }
        const html = await response.text();
        const fetched = listing(new DOMParser().parseFromString(html, 'text/html'));
        if (!fetched) throw new Error('Product list is missing');
        const incoming = items(fetched.list);
        if (!incoming.length) throw new Error('Product list is empty');
        const pageKeys = new Set();
        const fresh = incoming.filter(item => {
          const key = itemKey(item, finalURL);
          if (!key || seenItems.has(key) || pageKeys.has(key)) return false;
          pageKeys.add(key); return true;
        });
        if (!fresh.length) return stop('duplicate');
        if (!root.isConnected || !list.isConnected) return stop('detached');
        const following = findNext(fetched.root, finalURL);
        const fragment = document.createDocumentFragment();
        for (const item of fresh) {
          const clone = prepare(document.importNode(item, true), finalURL);
          clone.setAttribute('data-generic-rlab-page', String(pageNumber(finalURL)));
          fragment.appendChild(clone);
        }
        list.appendChild(fragment); // Keep the site's direct-child grid structure intact.
        pageKeys.forEach(key => seenItems.add(key));
        seenURLs.add(normalized); seenURLs.add(keyURL(finalURL));
        addedCount += fresh.length; pages += 1; failures = 0;
        source = finalURL; next = following;
        updateControls(fetched.root, finalURL);
        root.setAttribute('data-generic-rlab-autopager', next ? 'ready' : 'end');
        document.dispatchEvent(new CustomEvent('GenericAutoPagerLoaded', {detail: {url: finalURL, page: pageNumber(finalURL), added: fresh.length}}));
        if (!next) stop('end');
      } catch (error) {
        failures += 1;
        root.setAttribute('data-generic-rlab-autopager', 'retry');
        if (failures <= 2) {
          retryTimer = setTimeout(() => { retryTimer = 0; schedule(); }, 900 * failures);
        } else {
          console.warn('[Android AutoPager/Rlab]', error);
          stop('error');
        }
      } finally {
        clearTimeout(timeout);
        busy = false;
        if (!stopped && !retryTimer) schedule();
      }
    }
    function check() {
      timer = 0;
      if (!stopped && !busy && !retryTimer && !document.hidden && sentinel.isConnected && sentinel.getBoundingClientRect().top <= (window.innerHeight || 800) + PRELOAD) void load();
    }
    function schedule() { if (!stopped && !timer) timer = setTimeout(check, 120); }
    if ('IntersectionObserver' in window) {
      intersection = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) schedule(); }, {rootMargin: `${PRELOAD}px 0px`});
      intersection.observe(sentinel);
    }
    if ('ResizeObserver' in window) { resize = new ResizeObserver(schedule); resize.observe(list); }
    for (const event of ['scroll', 'resize', 'pageshow', 'online']) window.addEventListener(event, schedule, {passive: true});
    document.addEventListener('visibilitychange', schedule);
    interval = setInterval(schedule, 1500);
    schedule();
    return true;
  }
  function boot() {
    if (start()) return;
    if (document.body?.id !== 'fs_ProductCategory' && !document.body?.classList.contains('fs-body-search')) return;
    const observer = new MutationObserver(() => { if (start()) { observer.disconnect(); clearTimeout(timeout); } });
    const timeout = setTimeout(() => observer.disconnect(), 10000);
    observer.observe(document.body, {childList: true, subtree: true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once: true});
  else boot();
})();


/* generic-buzzap-followbox-prehide-v639 */
(() => {
  "use strict";
  if (!/(^|\.)buzzap\.jp$/i.test(location.hostname)) return;

  const STYLE_ID = "generic-buzzap-followbox-style-v639";
  const HIDDEN_CLASS = "generic-buzzap-followbox-hidden-v639";
  const TARGET = "フォローして最新情報を手に入れよう";
  const TARGET_NORM = TARGET.replace(/[\s\u00a0\u3000]+/g, "");

  const normalize = (value) => String(value || "")
    .replace(/[\s\u00a0\u3000]+/g, "")
    .trim();

  const installStyle = () => {
    if (document.getElementById(STYLE_ID)) return true;
    const parent = document.head || document.documentElement;
    if (!parent) return false;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = "." + HIDDEN_CLASS + "{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;}";
    parent.appendChild(style);
    return true;
  };

  const eligible = (element) => {
    if (!(element instanceof HTMLElement)) return false;
    if (element === document.body || element === document.documentElement) return false;
    if (element.matches("main,article,[role='main'],#primary,#content,#main")) return false;
    if (element.querySelector("h1,h2,h3,article")) return false;
    return true;
  };

  const chooseBox = (start) => {
    const candidates = [];
    let element = start;
    for (let depth = 0; element && depth < 7; depth += 1, element = element.parentElement) {
      if (!eligible(element)) continue;
      const text = normalize(element.innerText || element.textContent);
      if (!text.includes(TARGET_NORM) || text.length > 160) continue;
      const descendants = element.querySelectorAll("*").length;
      if (descendants > 90) continue;

      const rect = element.getBoundingClientRect();
      const height = Math.max(rect.height || 0, element.scrollHeight || 0);
      const width = Math.max(rect.width || 0, element.scrollWidth || 0);
      if (height > 320) continue;
      if (width > Math.max(480, (window.innerWidth || 0) * 1.35)) continue;

      const hint = String(element.id || "") + " " + String(element.className || "");
      let score = depth * 8;
      if (/follow|sns|social|subscribe|reader|news/i.test(hint)) score += 120;
      if (text.includes("フォローする")) score += 25;
      if (text.includes("GoogleNews")) score += 25;
      if (height >= 40 && height <= 220) score += 10;
      if (rect.width >= (window.innerWidth || 0) * 0.55) score += 10;
      candidates.push({ element, score, depth });
    }
    candidates.sort((a, b) => b.score - a.score || b.depth - a.depth);
    return candidates[0]?.element || (eligible(start) ? start : null);
  };

  const hideMatch = (element) => {
    const box = chooseBox(element);
    if (!box || box.classList.contains(HIDDEN_CLASS)) return;
    box.classList.add(HIDDEN_CLASS);
    box.setAttribute("aria-hidden", "true");
  };

  const scan = () => {
    installStyle();
    const root = document.body || document.documentElement;
    if (!root) return;
    const elements = root.querySelectorAll("div,section,aside,header,footer,p,span,strong");
    for (const element of elements) {
      const text = normalize(element.textContent);
      if (!text.includes(TARGET_NORM)) continue;
      hideMatch(element);
    }
  };

  let timer = 0;
  const schedule = () => {
    if (timer) return;
    timer = window.setTimeout(() => {
      timer = 0;
      if (!document.hidden) scan();
    }, 60);
  };

  installStyle();
  scan();
  new MutationObserver(schedule).observe(document, { childList: true, subtree: true, characterData: true });
  document.addEventListener("DOMContentLoaded", schedule, { once: true });
  window.addEventListener("pageshow", schedule, { passive: true });
  document.addEventListener("GenericAutoPagerLoaded", schedule, { passive: true });
})();

/* generic-sumahodigest-home-prehide-v638 */
(() => {
  "use strict";
  if (!/(^|\.)sumahodigest\.com$/i.test(location.hostname)) return;

  const STYLE_ID = "generic-sumahodigest-home-prehide-style-v638";
  const CSS = [
    "body.home.front-top-page #list-wrap .list-new-entries > .list-more-button-wrap",
    "body.home.front-top-page #list-wrap > #list-columns",
    "body.home.front-top-page #list-wrap #list-columns"
  ].join(",") + "{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;}";

  const install = () => {
    if (document.getElementById(STYLE_ID)) return true;
    const parent = document.head || document.documentElement;
    if (!parent) return false;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    parent.appendChild(style);
    return true;
  };

  if (!install()) {
    const observer = new MutationObserver(() => {
      if (install()) observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
  }
})();


(()=>{"use strict";/* generic-pimeyes-ja-upload-v633 */(function pimEyesJapaneseUploadV633Runtime() {
  if (window.top !== window.self) return;
  if (!/(^|\.)pimeyes\.com$/i.test(location.hostname)) return;

  const instanceKey = "__androidGenericPimEyesJapaneseUploadV633";
  if (window[instanceKey]) return;
  window[instanceKey] = true;

  const translations = new Map([
    ["PimEyes: Face Recognition Search Engine and Reverse Image Search", "PimEyes：顔認識・画像検索"],
    ["Home", "ホーム"],
    ["Pricing", "料金"],
    ["About Us", "PimEyesについて"],
    ["Privacy & Ethics", "プライバシーと倫理"],
    ["Opt-Out", "オプトアウト"],
    ["Blog", "ブログ"],
    ["Register", "新規登録"],
    ["Log in", "ログイン"],
    ["Explore", "見る"],
    ["Solutions", "ソリューション"],
    ["Resources", "リソース"],
    ["Legal & Company", "法務・会社情報"],
    ["For Professionals", "専門家向け"],
    ["For Creators", "クリエイター向け"],
    ["For Everyday Users", "一般ユーザー向け"],
    ["For Public Figures", "著名人向け"],
    ["Tutorials", "使い方"],
    ["Support", "サポート"],
    ["FAQ", "よくある質問"],
    ["Privacy Policy", "プライバシーポリシー"],
    ["Terms and Conditions", "利用規約"],
    ["Terms of Service", "利用規約"],
    ["World's Best Face Search Engine", "世界最高峰の顔検索エンジン"],
    ["Face Search And Reverse Image Search Engine", "顔検索・画像逆検索エンジン"],
    [
      "Discover where your images appear online, track reuse, and safeguard your privacy.",
      "画像が掲載されている場所を見つけ、転載を追跡し、プライバシーを守ります。",
    ],
    ["Start Search", "検索を開始"],
    ["By performing search, you agree to the", "検索を実行すると、"],
    ["and", "および"],
    ["Upload Your Photo", "写真をアップロード"],
    ["Upload your photo", "写真をアップロード"],
    ["Use Camera", "カメラを使う"],
    ["Results in less than 5 seconds", "最短5秒で結果表示"],
    ["Drop your photo here or Click to browse", "写真をここにドロップ、またはタップして選択"],
    ["Take a photo or Click to browse", "写真を撮る、またはタップして選択"],
    ["Supports photos up to 15 MB", "最大15MBの写真に対応"],
    ["Maximum 5 photos", "最大5枚"],
    [
      "Your photos are processed securely and never stored without your permission",
      "写真は安全に処理され、許可なく保存されません。",
    ],
    ["Face Search", "顔検索"],
    ["Trusted Privacy:", "安心のプライバシー保護："],
    ["GDPR Compliant", "GDPR準拠"],
    ["SSL Encrypted", "SSL暗号化"],
    ["99.5% Search Accuracy", "検索精度99.5%"],
    ["Find Your Face Across The Open Web", "公開ウェブ全体からあなたの顔を検索"],
    [
      "Discover the true scale of your digital footprint. PimEyes leverages advanced face recognition technology to help you monitor your images, protect your privacy, and audit copyright usage across the entire internet.",
      "自分のデジタル上の足跡を確認できます。PimEyesは高度な顔認識技術を使い、画像の掲載状況の確認、プライバシー保護、著作権利用の調査を支援します。",
    ],
    ["How PimEyes Works", "PimEyesの仕組み"],
    ["Four simple steps to discover and protect your online presence", "オンライン上の存在を見つけて守る4つの簡単なステップ"],
    [
      "PimEyes is an online face search engine available for everyone. Start by uploading a clear photo to perform a reverse image search and find pictures containing given faces across the Internet.",
      "PimEyesは誰でも使えるオンライン顔検索エンジンです。顔がはっきり写った写真をアップロードすると、同じ顔が含まれる画像をインターネット上から検索します。",
    ],
    ["AI-Powered Face Search", "AIによる顔検索"],
    [
      "Our advanced face search technologies go through the web in seconds. This facial search online system allows you to search by image and identify every instance where your face appears.",
      "高度な顔検索技術がウェブを短時間で調査し、画像を使って自分の顔が掲載されている場所を探します。",
    ],
    ["Review Results", "検索結果を確認"],
    [
      "Access a comprehensive face picture search report. Find a face and check exactly where the image appears online with detailed source information for every match found.",
      "顔画像の検索結果を一覧で確認できます。一致した画像ごとに、掲載元の詳しい情報を確認できます。",
    ],
    ["Monitor & Protect", "監視して保護"],
    [
      "Our face finder helps you protect your privacy. It is a great tool to audit copyright infringement, set up alerts for new appearances, and take control of your digital identity.",
      "顔検索でプライバシーを守り、無断転載の確認、新しい掲載の通知設定、デジタル上の本人情報の管理ができます。",
    ],
    ["Powerful Features For Complete Protection", "万全の保護を実現する強力な機能"],
    ["Everything you need to discover, monitor, and protect your digital image presence", "ネット上の画像を発見・監視・保護するための機能を備えています"],
    ["Advanced Face Search", "高精度な顔検索"],
    ["Search billions of images across the web with industry-leading facial recognition accuracy", "高精度な顔認識でウェブ上の数十億枚の画像を検索"],
    ["Search across 10+ billion images", "100億枚以上の画像を検索"],
    ["99.5% accuracy rate", "精度99.5%"],
    ["Results in under 5 seconds", "5秒以内に結果表示"],
    ["Advanced Filtering options", "高度な絞り込み"],
    ["Real-Time Monitoring", "リアルタイム監視"],
    ["Get instant alerts when your image appears in new locations online", "自分の画像が新しい場所に掲載されたらすぐに通知"],
    [
      "Set up monitoring for your face and receive instant notifications whenever new matches are detected, so you can act before issues escalate.",
      "自分の顔を監視対象に登録すると、新しい一致画像が見つかった時に通知を受け取り、問題が広がる前に対応できます。",
    ],
    ["Removal Guidance", "削除ガイド"],
    ["Step-by-step assistance to remove unwanted images from websites", "不要な画像をウェブサイトから削除するための手順を案内"],
    [
      "Use PimEyes' built-in tools to identify unauthorized appearances of your image and submit removal requests directly to website owners and search engines.",
      "PimEyesの機能で画像の無断掲載を特定し、サイト運営者や検索エンジンへ削除を依頼できます。",
    ],
    ["Privacy First", "プライバシー最優先"],
    ["Bank-level encryption and GDPR compliance ensure your data stays secure", "強固な暗号化とGDPR準拠でデータを保護"],
    [
      "Your uploaded images are never stored, never shared, and never used to train models. All searches are encrypted end-to-end and discarded after results are returned.",
      "アップロード画像は保存・共有・AI学習に使用されません。検索は暗号化され、結果の返却後に破棄されます。",
    ],
    ["Solutions For Every Identity Challenge", "あらゆる画像・本人確認ニーズに対応"],
    [
      "From individual privacy to corporate security, PimEyes provides advanced facial recognition tools tailored for every stage of your digital journey.",
      "個人のプライバシー保護から企業のセキュリティまで、目的に応じた高度な顔認識機能を提供します。",
    ],
    ["For creators & influencers", "クリエイター・インフルエンサー向け"],
    ["For Creators & Influencers", "クリエイター・インフルエンサー向け"],
    ["Protect your visual copyright with AI", "AIで画像の著作権を保護"],
    [
      "Instantly detect unauthorized use of your photography or digital designs. PimEyes’ reverse image search technology monitors the open web to help you take back control of your intellectual property.",
      "写真やデザインの無断使用を素早く発見します。PimEyesの画像検索が公開ウェブを監視し、知的財産の管理を支援します。",
    ],
    ["Master your digital footprint", "自分のデジタル上の足跡を把握"],
    ["Master Your Digital Footprint", "自分のデジタル上の足跡を把握"],
    [
      "See where your images appear online. Use our facial recognition technology to protect your personal privacy and prevent identity theft across the global web.",
      "自分の画像が掲載されている場所を確認し、顔認識技術でプライバシーを守って、なりすましを防ぎます。",
    ],
    ["For Public Figures & PR", "著名人・広報向け"],
    ["Elite reputation management", "高度な評判管理"],
    ["Stay ahead of the narrative. Use our real-time alerts to detect new appearances of your image online and manage your public profile before a crisis emerges", "リアルタイム通知で新しい画像掲載を早期に発見し、問題が起きる前に公開イメージを管理できます。"],
    ["For Legal & Security Professionals", "法務・セキュリティ専門家向け"],
    ["Advanced investigative infrastructure", "高度な調査基盤"],
    [
      "Enterprise-grade reverse image search designed for lawyers, private investigators, and security teams requiring high-volume data auditing and precise discovery.",
      "大量データの調査と高精度な発見を必要とする弁護士、調査員、セキュリティ部門向けの業務用画像検索です。",
    ],
    ["Learn more", "詳しく見る"],
    ["Choose The Right PimEyes Subscription", "最適なPimEyesプランを選択"],
    [
      "Select a PimEyes pricing plan tailored to your privacy needs. Join millions of users utilizing our advanced facial search engine to monitor their digital identity and protect image rights online",
      "用途に合った料金プランを選べます。高度な顔検索で、ネット上の本人画像を監視し、画像の権利を守れます。",
    ],
    ["Monthly", "月払い"],
    ["Yearly", "年払い"],
    ["The entry point for individual facial search", "個人向け顔検索の基本プラン"],
    ["Get Started", "始める"],
    ["Unlock up to 75 searches daily", "1日最大75回検索"],
    ["Unlock up to 10 PimEyes Alerts", "PimEyes通知を最大10件"],
    ["No CAPTCHA verification", "CAPTCHA認証なし"],
    ["Blur-free images", "ぼかしなしの画像"],
    ["Learn more about all features", "全機能を見る"],
    ["MOST POPULAR", "一番人気"],
    ["Professional monitoring & automated defense", "専門的な監視と自動保護"],
    ["Unlock up to 125 searches daily", "1日最大125回検索"],
    ["Unlock up to 20 PimEyes Alerts", "PimEyes通知を最大20件"],
    ["AI-generated reports", "AI生成レポート"],
    ["Result Management", "検索結果の管理"],
    ["Optional: Takedown Agent Support", "オプション：削除代行サポート"],
    ["Add for ? / month", "月額追加料金で利用"],
    ["Advanced", "アドバンスド"],
    ["The ultimate search engine for high-volume research", "大量調査向けの最上位検索プラン"],
    ["Unlimited daily searches", "1日の検索回数は無制限"],
    ["500 active PimEyes Alerts", "有効なPimEyes通知500件"],
    ["More than PROtect", "PROtect以上の機能"],
    ["Full Deep Search access", "Deep Searchをすべて利用可能"],
    ["Trusted By Millions To Secure Digital Identities", "世界中で利用されるデジタル本人保護サービス"],
    ["daily index updates", "毎日のインデックス更新"],
    ["users worldwide", "世界中のユーザー"],
    ["search accuracy", "検索精度"],
    ["What is a reverse image search?", "画像逆検索とは？"],
    [
      "A reverse image search is a technique that allows finding things, people, brands, etc. using a photo. While performing a regular search you usually type a word or phrase that is related to the information you are trying to find; when you do a reverse image search, you upload a picture to a search engine. In the results of regular searches, you receive a list of websites that are connected to these phrases. When you perform a reverse image search, in the results you receive photos of similar things, people, etc, linked to websites about them. Reverse search by image is the best solution to use when looking for similar images, smaller/bigger versions of them, or twin content. The best-known reverse image search engine is Google Images.",
      "画像逆検索は、文字ではなく写真を使って物、人、ブランドなどを探す方法です。通常の検索では言葉に関連するサイトが表示されますが、画像逆検索では似た写真、同一画像の別サイズ、転載先などを確認できます。",
    ],
    ["How to reverse image search?", "画像逆検索の使い方"],
    [
      "To perform a reverse image search you have to upload a photo to a search engine or take a picture from your camera (it is automatically added to the search bar). Usually, you upload a picture to a search bar or some dedicated area on the page. When performing a reverse image search, pay attention to the technical requirements your picture should meet. Usually they are related to the image's size, quality, and file format, but sometimes also to the photo’s composition or depicted items. The uploaded photo is used to perform a search. It is measured and analyzed in order to find similar images or pictures with similar objects. The best reverse image search is supported by high-quality images. The reverse image search mechanism can be used on mobile phones or any other device.",
      "画像逆検索を行うには、検索サービスへ写真をアップロードするか、カメラで撮影します。画像のサイズ、品質、形式、写り方などの条件に注意してください。高品質な画像ほど精度が上がり、スマートフォンからも利用できます。",
    ],
    ["More than a reverse image search", "画像逆検索を超えた顔検索"],
    [
      "PimEyes uses a reverse image search mechanism and enhances it by face recognition technology to allow you to find your face on the Internet (but only the open web, excluding social media and video platforms). Like in a reverse image search you perform a query using a photo and you receive the list of indexed photos in the results. But PimEyes is more than that. In the results we display not only similar photos to the one you have uploaded to the search bar but also pictures in which you appear on a different background, with other people, or even with a different haircut. This improvement is possible thanks to our search engine focusing on a given face, not the whole picture. Try PimEyes’ reverse image search engine and find where your face appears online.",
      "PimEyesは画像逆検索に顔認識を組み合わせ、公開ウェブ上から自分の顔を探します。SNSや動画サービスは対象外です。画像全体ではなく顔を中心に照合するため、背景、同席者、髪型が異なる写真も見つけられます。",
    ],
    ["Latest from our Blog", "ブログ最新記事"],
    ["Your path to privacy starts with knowledge", "プライバシー保護は知ることから始まります"],
    ["DEFAULT", "記事"],
    ["For Legal & Security Professionals - Advanced Investigative Infrastructure", "法務・セキュリティ専門家向け―高度な調査基盤"],
    [
      "Precision discovery for professional investigations Legal and security work runs on evidence, and increasingly that evidence is visual. Verifying an identity, tracing the origin of an image, connecting a photo to a person or place, uncovering fraud, or auditing a large volume of visual material - these are core tasks for lawyers, private investigators, and corporate security teams. PimEyes provides the infrastructure to do them at scale and with precision.",
      "専門調査には正確な発見が必要です。法務やセキュリティでは画像が重要な証拠となり、本人確認、画像の出所調査、人や場所との関連付け、不正の発見、大量画像の監査が求められます。PimEyesは、これらを大規模かつ高精度に行うための基盤を提供します。",
    ],
    ["Elite Reputation Management For Public Figures & PR", "著名人・広報向けの高度な評判管理"],
    [
      "In reputation, timing is everything For a public figure, an image can define a moment before a single word is spoken. A photo taken out of context, a manipulated image, an unauthorised endorsement, or a fabricated deepfake can travel across the web in hours. The difference between a manageable situation and a full-blown crisis is almost always how early you knew. The traditional problem for public figures and their PR teams is that they find out last. By the time a damaging image reaches a client's inbox, it has usually already spread. Elite reputation management inverts that - it's about seeing new appearances of a client's image as they emerge, so the response can begin before the narrative sets.",
      "評判管理では早さが重要です。文脈を外れた写真、加工画像、無断広告、偽のディープフェイクは数時間で拡散します。著名人や広報担当者が新しい画像掲載を早期に把握できれば、問題が広がる前に対応できます。",
    ],
    [
      "You have a digital footprint. It's bigger than you think. Most of us have spent years online - social profiles, tagged photos from friends, old accounts, event pages, forum posts, and images we don't even remember uploading. Every one of those leaves a trace. The result is a \"digital footprint\": the collection of images and information about you scattered across the public web, much of which you never put there yourself and can't easily see. The uncomfortable truth is that this footprint is far more visible to strangers than it is to you. Anyone can search; you're the only one who assumes it's all under control. PimEyes exists to flip that around - to let you see what's out there, so you can decide what to do about it.",
      "私たちのデジタル上の足跡は想像以上に広がっています。SNS、友人がタグ付けした写真、古いアカウント、イベントページ、掲示板への投稿などが公開ウェブ上に残ります。PimEyesを使うと、自分に関する画像がどこにあるかを確認し、どう対応するか判断できます。",
    ],
    [
      "Your work is everywhere. Do you know where? If you create for a living - photography, design, video, or your own personal brand - your images are your inventory. Every shoot, edit, and post represents hours of work and years of built-up style. The problem is that once an image is online, it travels. It gets screenshotted, reposted, cropped, watermarked over, and quietly used by brands, resellers, and content farms that never asked permission and never paid. Most creators only find out by accident: a follower sends a message, or you stumble across your own face selling a product you've never heard of. By then the image has already spread. PimEyes exists to close that gap - to show you where your work appears across the open web so you can act on it, not just discover it too late.",
      "写真、デザイン、動画、個人ブランドを仕事にする人にとって、画像は大切な資産です。しかし公開後の画像は、スクリーンショット、転載、切り抜き、透かしの追加などで無断利用されることがあります。PimEyesは作品が公開ウェブのどこに掲載されているかを示し、早期対応を支援します。",
    ],
    ["What PimEyes Can (and Can’t) See", "PimEyesで見つけられるもの・見つけられないもの"],
    [
      "by Sophia - your AI guide through the digital world. Have you ever wondered what PimEyes can actually “see”? It’s a fair question - especially in a world where AI, privacy, and personal data often seem tangled together. As PimEyes’ AI guide, I’m here to explain - clearly and calmly - what this technology truly does, and what it doesn’t. Because when it comes to online visibility, understanding the limits is just as important as knowing the possibilities.",
      "デジタル世界を案内するAIのSophiaが、PimEyesで実際に確認できるものとできないものを分かりやすく説明します。オンライン上の公開範囲を理解するには、技術の可能性だけでなく限界を知ることも大切です。",
    ],
    ["Have You Been Turned Into a Meme Without Knowing?", "知らないうちに自分がミームになっていませんか？"],
    [
      "Imagine scrolling through your feed, laughing at memes—then suddenly you stop. Is that you? Being turned into a meme without your consent happens more often than you think. In today’s digital world, your face can go viral in seconds. Here’s how it happens—and how PimEyes can help you protect your image online.",
      "フィードを見ていて、突然自分の顔を使ったミームを見つけることがあります。許可なくミーム化されることは珍しくありません。画像が拡散する仕組みと、PimEyesで自分の画像を守る方法を紹介します。",
    ],
    ["Response from PimEyes to U.S. Senate Remarks: How Open-Web Image Search Protects Privacy and Transparency", "米国上院の発言に対するPimEyesの見解―公開ウェブ画像検索とプライバシー・透明性"],
    [
      "Recently, Biometric Update mentioned PimEyes in a discussion about privacy, law enforcement, and transparency around image-search technologies. This conversation offers an important opportunity to clarify what PimEyes is - and how it’s designed to support safety, privacy, and compliance with the world’s strictest data standards.",
      "画像検索技術をめぐるプライバシー、法執行、透明性の議論を受け、PimEyesの仕組みと、安全性・プライバシー・厳格なデータ基準への対応方針を説明します。",
    ],
    ["How to Spot Catfishing: Red Flags, Risks & Protection with PimEyes", "なりすましを見抜く方法―危険な兆候とPimEyesによる保護"],
    [
      "Not everyone online is who they claim to be. All it takes is one perfect selfie and a few sweet texts to fool someone. But what if your “soulmate” is actually Larry from Ohio with a WiFi router collection? From romance scams to stolen photos, catfishing is a growing online threat. The good news? You can spot the signs early—and with tools like PimEyes, protect yourself and your identity.",
      "ネット上の相手が名乗っている本人とは限りません。恋愛詐欺や盗用画像を使ったなりすましは増えています。危険な兆候を早く見抜き、PimEyesなどの機能で自分と本人情報を守る方法を紹介します。",
    ],
    ["How PimEyes Alert Helps You Stay In Control Of Your Privacy", "PimEyes通知でプライバシーを管理する方法"],
    [
      "Your face is your identity — don’t let anyone use it without your consent. PimEyes Alert gives you real-time notifications when your photos appear online, helping you protect your image, reputation, and privacy.",
      "顔は本人を示す大切な情報です。PimEyes通知は自分の写真がネット上に現れた時に知らせ、画像、評判、プライバシーの保護を支援します。",
    ],
    ["Read more", "続きを読む"],
    ["Start Your Privacy Journey Today", "今日からプライバシー保護を始めましょう"],
    ["Ready To Take Control Of Your Digital Image", "自分のデジタル画像を管理する準備はできましたか"],
    ["Join 500,000+ users who trust PimEyes to protect their online privacy.", "50万人以上がPimEyesでオンライン上のプライバシーを守っています。"],
    ["Start with a free search and see where your images appear online", "まずは無料検索で、自分の画像がどこに掲載されているか確認できます"],
    ["Start free search now", "今すぐ無料検索を開始"],
    ["Learn about PimEyes", "PimEyesについて知る"],
    [
      "PimEyes is a privacy-first online face search engine and reverse image search technology. We empower individuals to monitor their online presence, protect their digital identity, and audit copyright infringement with advanced facial search solutions.",
      "PimEyesはプライバシーを重視したオンライン顔検索・画像逆検索サービスです。高度な顔検索で、ネット上の本人画像の監視、デジタル上の本人情報の保護、著作権侵害の確認を支援します。",
    ],
    ["Consent", "同意"],
    ["Details", "詳細"],
    ["Ad Settings", "広告設定"],
    ["About", "概要"],
    ["Responsible use of your data", "データの適切な利用"],
    ["We and", "当社と"],
    [
      "process your personal data, e.g. your IP-number, using technology such as cookies to store and access information on your device in order to serve personalized ads and content, ad and content measurement, audience research and services development. You have a choice in who uses your data and for what purposes. Your privacy choices are only applicable on this digital property where you have made your choices. You can change or withdraw your consent any time from the Cookie Declaration or by clicking on the Privacy trigger icon.",
      "は、IPアドレスなどの個人データを処理し、Cookie等を使って端末情報を保存・参照します。目的は広告・コンテンツの提供と測定、利用状況の調査、サービス改善です。データの利用者と利用目的を選択でき、Cookie宣言またはプライバシー設定からいつでも同意を変更・撤回できます。",
    ],
    ["If you allow, we would also like to:", "許可した場合、次の情報も利用します："],
    ["Collect information about your geographical location which can be accurate to within several meters", "数メートル単位までの正確な位置情報を取得"],
    ["Identify your device by actively scanning it for specific characteristics (fingerprinting)", "端末固有の特徴を調べて端末を識別（フィンガープリント）"],
    ["Find out more about how your personal data is processed and set your preferences in the", "個人データの処理方法を確認し、利用設定を変更するには"],
    ["details section", "詳細設定"],
    [
      "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you’ve provided to them or that they’ve collected from your use of their services.",
      "当サイトは、コンテンツや広告の最適化、SNS機能の提供、アクセス解析のためにCookieを使用します。サイトの利用情報はSNS・広告・解析の提携先と共有され、他の提供情報や各社サービスの利用情報と組み合わせられる場合があります。",
    ],
    ["Consent Selection", "同意項目の選択"],
    ["Necessary", "必須"],
    ["Preferences", "設定"],
    ["Statistics", "統計"],
    ["Marketing", "マーケティング"],
    ["Unclassified", "未分類"],
    ["Purposes", "利用目的"],
    ["Features", "機能"],
    ["Partners", "パートナー"],
    ["Show details", "詳細を表示"],
    ["Reject all", "すべて拒否"],
    ["Accept all", "すべて同意"],
    ["Deny", "拒否"],
    ["Allow selection", "選択した項目を許可"],
    ["Allow all", "すべて許可"],
    ["Maximum Storage Duration", "最長保存期間"],
    ["Type", "種類"],
    ["Pending", "確認中"],
    ["Privacy policy:", "プライバシーポリシー："],
    ["Legitimate Interest:", "正当な利益："],
    ["About Ad Settings", "広告設定について"],
    ["View our list of partners", "パートナー一覧を見る"],
    ["Do not sell or share my personal information", "個人情報を販売・共有しない"],
    ["Upload file", "画像を選択"],
    ["Take your picture", "写真を撮影"],
    ["PimEyes home", "PimEyesホーム"],
    ["Toggle navigation menu", "メニューを開閉"],
    ["Previous slide", "前のスライド"],
    ["Next slide", "次のスライド"],
    ["Toggle PROtect Agent Support add-on", "PROtect削除代行オプションを切り替え"],
    ["Takedown Agent Support", "削除代行サポート"],
    ["Search", "検索"],
    ["Searching...", "検索中…"],
    ["Loading...", "読み込み中…"],
    ["Continue", "続ける"],
    ["Cancel", "キャンセル"],
    ["Close", "閉じる"],
    ["Back", "戻る"],
    ["Next", "次へ"],
    ["Try again", "もう一度試す"],
    ["Select face", "顔を選択"],
    ["Please select a face", "検索する顔を選択してください"],
    ["No face detected", "顔を検出できませんでした"],
    ["Something went wrong", "エラーが発生しました"],
    ["Image is too large", "画像サイズが大きすぎます"],
    ["Unsupported file type", "対応していない画像形式です"],
    ["Phone showing PimEyes face search results", "PimEyesの顔検索結果を表示したスマートフォン"],
    ["Demonstration of a PimEyes face search", "PimEyes顔検索のデモ"],
    ["Facial recognition scan mapping a woman's face", "顔を解析する顔認識スキャン"],
    ["Face search result showing a matched photo of a creator reused on another website", "別サイトで再利用されたクリエイター画像の一致結果"],
    ["Investigator reviewing photos of a face found across websites", "複数サイトで見つかった顔写真を確認する調査員"],
    ["„It's quick, it's accurate, it's facial recognition on steroids”", "「速くて正確。非常に強力な顔認識です」"],
    ["„PimEyes, a search engine that’s handy for reverse image searching and facial recognition”", "「画像逆検索と顔認識に役立つ検索エンジン、PimEyes」"],
    ["„The facial recognition site PimEyes is one of the most capable face-searching tools on the planet”", "「PimEyesは世界でも特に高性能な顔検索ツールの一つです」"],
    ["„For $29.99 a month PimEyes offers a potentially dangerous superpower from the world of science fiction”", "「月額29.99ドルで、SFのように強力な能力を提供します」"],
    ["BBC logo", "BBCロゴ"],
    ["Vice logo", "Viceロゴ"],
    ["The Washington Post logo", "ワシントン・ポストのロゴ"],
    ["New York Times logo", "ニューヨーク・タイムズのロゴ"],
    ["PimEyes on Instagram", "InstagramのPimEyes"],
    ["PimEyes on Facebook", "FacebookのPimEyes"],
    ["PimEyes on TikTok", "TikTokのPimEyes"],
    ["PimEyes on X", "XのPimEyes"],
    ["PimEyes on YouTube", "YouTubeのPimEyes"],
    ["PimEyes on LinkedIn", "LinkedInのPimEyes"],
    ["Cookiebot by Usercentrics - opens in a new window", "UsercentricsのCookiebot（新しいウィンドウで開く）"],
    ["Privacy policy - opens in a new window", "プライバシーポリシー（新しいウィンドウで開く）"],
    ["Legitimate Interest - opens in a new window", "正当な利益（新しいウィンドウで開く）"],
    ["opens in a new window", "新しいウィンドウで開く"],
    ["Expand", "展開"],
  ]);

  const attributeNames = ["aria-label", "title", "placeholder", "alt"];
  const excludedSelector =
    "script,style,noscript,template,textarea,pre,code,[contenteditable='true']";
  let touchGesture = null;
  let observer = null;
  let scheduledFrame = 0;
  const pendingRoots = new Set();

  function normalize(value) {
    return String(value || "")
      .replace(/[\s\u00a0]+/g, " ")
      .trim();
  }

  function translateDynamic(value) {
    let match = value.match(/^our\s+(\d+)\s+partners$/i);
    if (match) return `提携先${match[1]}社`;
    match = value.match(/^(Necessary|Preferences|Statistics|Marketing|Unclassified|Purposes|Features|Partners)\s+\((\d+)\)$/i);
    if (match) return `${translations.get(match[1]) || match[1]}（${match[2]}件）`;
    match = value.match(/^You have\s+(\d+)\s+of\s+(\d+)\s+searches left today\.$/i);
    if (match) return `本日の検索残り回数：${match[1]}/${match[2]}回`;
    if (/^We and our \d+ partners process your personal data,/i.test(value)) {
      return "当社と提携先は、Cookieなどの技術を使って端末情報を保存・参照し、広告やコンテンツの提供・測定、利用状況の調査、サービス改善のために個人データを処理します。利用目的や利用者を選択でき、同意内容はいつでも変更できます。";
    }
    return value;
  }

  function translated(value) {
    const key = normalize(value);
    if (!key) return key;
    return translations.get(key) || translateDynamic(key);
  }

  function isExcluded(element) {
    if (!element || element.nodeType !== 1) return true;
    try {
      return Boolean(element.closest(excludedSelector));
    } catch {
      return /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA|PRE|CODE)$/i.test(
        element.tagName || "",
      );
    }
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const source = normalize(node.nodeValue);
    const replacement = translated(source);
    if (!source || !replacement || source === replacement) return;
    if (isExcluded(node.parentElement)) return;
    const raw = String(node.nodeValue || "");
    const leading = raw.match(/^\s*/)?.[0] || "";
    const trailing = raw.match(/\s*$/)?.[0] || "";
    node.nodeValue = `${leading}${replacement}${trailing}`;
  }

  function translateAttributes(element) {
    if (!element || element.nodeType !== 1 || isExcluded(element)) return;
    for (const name of attributeNames) {
      const source = element.getAttribute?.(name);
      if (!source) continue;
      const replacement = translated(source);
      if (replacement && replacement !== normalize(source)) {
        element.setAttribute(name, replacement);
      }
    }
  }

  function translateSubtree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1 && isExcluded(root)) return;
    if (root.nodeType === 1) translateAttributes(root);
    let walker = null;
    try {
      walker = document.createTreeWalker(root, 4);
    } catch {}
    if (walker) {
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        translateTextNode(node);
      }
    }
    const scope = root.querySelectorAll ? root : document;
    for (const element of scope.querySelectorAll(
      "[aria-label],[title],[placeholder],[alt]",
    )) {
      translateAttributes(element);
    }
  }

  function dropzoneForSurface(surface) {
    let current = surface?.parentElement || null;
    for (let depth = 0; current && depth < 7; depth += 1, current = current.parentElement) {
      const input = Array.from(current.children || []).find((child) =>
        child.matches?.(
          'input[type="file"][multiple][accept*="image"]:not([capture])',
        ),
      );
      if (input) return { input, root: current };
    }
    return null;
  }

  function surfaceFromPath(event) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    for (const node of path) {
      if (!node || node.nodeType !== 1) continue;
      if (!node.matches?.('input[type="text"][inputmode="none"]')) continue;
      if (dropzoneForSurface(node)) return node;
    }
    return null;
  }

  function activeConsentDialog() {
    const dialog = document.getElementById("CybotCookiebotDialog");
    if (!dialog) return false;
    try {
      const style = getComputedStyle(dialog);
      const rect = dialog.getBoundingClientRect();
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        Number(style.opacity || 1) > 0 &&
        rect.width > 0 &&
        rect.height > 0 &&
        dialog.classList.contains("CybotCookiebotDialogActive")
      );
    } catch {
      return dialog.classList?.contains("CybotCookiebotDialogActive") || false;
    }
  }

  function onTouchStart(event) {
    touchGesture = null;
    if (!event.isTrusted || event.touches?.length !== 1 || activeConsentDialog()) return;
    const surface = surfaceFromPath(event);
    const dropzone = dropzoneForSurface(surface);
    if (!surface || !dropzone || dropzone.input.disabled) return;
    const touch = event.touches[0];
    touchGesture = {
      id: touch.identifier,
      input: dropzone.input,
      startedAt: Date.now(),
      surface,
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function onTouchEnd(event) {
    const gesture = touchGesture;
    touchGesture = null;
    if (!gesture || !event.isTrusted || !event.cancelable || event.touches?.length) return;
    const touch = Array.from(event.changedTouches || []).find(
      (candidate) => candidate.identifier === gesture.id,
    );
    if (!touch) return;
    const distance = Math.hypot(touch.clientX - gesture.x, touch.clientY - gesture.y);
    if (distance > 12 || Date.now() - gesture.startedAt > 900) return;
    if (
      !gesture.surface.isConnected ||
      !gesture.input.isConnected ||
      gesture.input.disabled ||
      gesture.input.getAttribute?.("aria-disabled") === "true" ||
      gesture.input.closest?.('[aria-busy="true"],[data-loading="true"]') ||
      document.activeElement !== gesture.surface
    ) {
      return;
    }
    try {
      gesture.surface.blur();
      gesture.surface.dataset.genericPimEyesUploadFocusV633 = "repaired";
    } catch {}
  }

  function flushPending() {
    scheduledFrame = 0;
    const roots = Array.from(pendingRoots);
    pendingRoots.clear();
    for (const root of roots) {
      try {
        translateSubtree(root);
      } catch {}
    }
  }

  function schedule(root = document) {
    pendingRoots.add(root || document);
    if (scheduledFrame) return;
    const run = () => flushPending();
    scheduledFrame =
      typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame(run)
        : window.setTimeout(run, 0);
  }

  function boot() {
    try {
      document.documentElement?.setAttribute("lang", "ja");
      const start = () => {
        schedule(document);
        observer = new MutationObserver((records) => {
          for (const record of records) {
            if (record.type === "characterData" || record.type === "attributes") {
              schedule(record.target);
            }
            for (const node of record.addedNodes || []) schedule(node);
          }
        });
        observer.observe(document.documentElement || document, {
          attributes: true,
          attributeFilter: attributeNames,
          characterData: true,
          childList: true,
          subtree: true,
        });
      };
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(() => window.requestAnimationFrame(start));
      } else {
        window.setTimeout(start, 0);
      }
      window.addEventListener("pageshow", () => schedule(document));
      window.addEventListener("popstate", () => schedule(document));
      window.addEventListener("hashchange", () => schedule(document));
    } catch {}
  }

  const isAndroid = /Android/i.test(navigator.userAgent || "");
  const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (isAndroid && !isIos) {
    document.addEventListener("touchstart", onTouchStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchend", onTouchEnd, {
      capture: true,
      passive: true,
    });
    document.addEventListener(
      "touchcancel",
      () => {
        touchGesture = null;
      },
      { capture: true, passive: true },
    );
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    window.setTimeout(boot, 0);
  }
})();/* generic-yahoo-article-edge-ua-v632 */(function yahooArticleUaV632Runtime() {
  if (window.top !== window.self) return;
  if (!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)) return;
  if (!/^\/(?:articles|expert\/articles|feature|pickup)(?:\/|$)/i.test(location.pathname)) {
    return;
  }

  const ua =
    "Mozilla/5.0 (Linux; Android 10; Pixel 3 XL) AppleWebKit/537.36 " +
    "(KHTML, like Gecko) Chrome/88.0.4324.181 Mobile Safari/537.36 EdgA/46.1.2.5140";

  function apply(targetUa, realm = window) {
    const targetNavigator = realm.navigator;
    const prototype = realm.Navigator?.prototype || Object.getPrototypeOf(targetNavigator);
    const define = (target, key, getter) => {
      if (!target) return false;
      try {
        Object.defineProperty(target, key, {
          configurable: true,
          enumerable: true,
          get: getter,
        });
        return true;
      } catch {
        return false;
      }
    };
    define(prototype, "userAgent", () => targetUa) ||
      define(targetNavigator, "userAgent", () => targetUa);
    define(prototype, "appVersion", () => targetUa.replace(/^Mozilla\//, "")) ||
      define(targetNavigator, "appVersion", () => targetUa.replace(/^Mozilla\//, ""));
    define(prototype, "vendor", () => "Google Inc.") ||
      define(targetNavigator, "vendor", () => "Google Inc.");
    define(prototype, "platform", () => "Linux armv8l") ||
      define(targetNavigator, "platform", () => "Linux armv8l");
  }

  try {
    apply(ua);
  } catch {}
  try {
    if (typeof unsafeWindow === "object" && unsafeWindow && unsafeWindow !== window) {
      apply(ua, unsafeWindow);
    }
  } catch {}
  try {
    const inject = () => {
      try {
        const script = document.createElement("script");
        const parent = document.documentElement || document.head;
        if (!parent) return false;
        script.id = "generic-yahoo-article-edge-ua-v632";
        script.textContent = `;(${apply.toString()})(${JSON.stringify(ua)});`;
        parent.appendChild(script);
        script.remove();
        return true;
      } catch {
        return false;
      }
    };
    if (!inject()) {
      const retry = () => {
        if (inject()) document.removeEventListener("readystatechange", retry);
      };
      document.addEventListener("readystatechange", retry);
      window.setTimeout(retry, 0);
    }
  } catch {}
})();/* generic-yahoo-article-video-guard-v632 */(function yahooArticleVideoGuardV632Runtime() {
  if (window.top !== window.self) return;
  if (!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)) return;
  if (!/^\/(?:articles|expert\/articles|feature|pickup)(?:\/|$)/i.test(location.pathname)) {
    return;
  }

  const instanceKey = "__androidGenericYahooArticleVideoGuardV632";
  if (window[instanceKey]) return;
  window[instanceKey] = true;

  const slotMarker = "genericYahooArticleVideoSlotV632";
  const overlayMarker = "genericYahooArticleVideoOverlayV632";
  const readyMarker = "genericYahooArticleVideoReadyV632";
  const overlaySelector = '[data-generic-yahoo-article-video-overlay-v632="1"]';
  const playerScriptSelector = 'script[src*="/images/yvpub/player/js/player.js"]';
  let queued = false;
  let observer = null;

  function posterUrl() {
    const value = String(
      document.querySelector('meta[property="og:image"][content]')?.getAttribute("content") ||
        document.querySelector('meta[name="twitter:image"][content]')?.getAttribute("content") ||
        "",
    ).trim();
    try {
      const url = new URL(value, location.href);
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function stylePoster(node, poster) {
    node.style.setProperty("background-color", "#111", "important");
    if (poster) {
      node.style.setProperty("background-image", `url(${JSON.stringify(poster)})`, "important");
      node.style.setProperty("background-position", "center", "important");
      node.style.setProperty("background-repeat", "no-repeat", "important");
      node.style.setProperty("background-size", "cover", "important");
    }
  }

  function overlayFor(slot) {
    const overlay = slot.querySelector?.(overlaySelector);
    return overlay instanceof HTMLElement ? overlay : null;
  }

  function ensureOverlay(slot, poster) {
    if (!(slot instanceof HTMLElement)) return null;
    slot.dataset[slotMarker] = "1";
    slot.style.setProperty("position", "relative", "important");
    stylePoster(slot, poster);
    let overlay = overlayFor(slot);
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.dataset[overlayMarker] = "1";
      overlay.setAttribute("aria-hidden", "true");
      overlay.style.setProperty("position", "absolute", "important");
      overlay.style.setProperty("inset", "0", "important");
      overlay.style.setProperty("z-index", "2147483646", "important");
      overlay.style.setProperty("pointer-events", "none", "important");
      stylePoster(overlay, poster);
      slot.appendChild(overlay);
    }
    overlay.style.setProperty(
      "display",
      slot.dataset[readyMarker] === "1" ? "none" : "block",
      "important",
    );
    return overlay;
  }

  function findSlot(node) {
    let current = node instanceof HTMLElement ? node : null;
    for (let depth = 0; current && depth < 8; depth += 1) {
      if (current.querySelector?.(playerScriptSelector)) return current;
      current = current.parentElement;
    }
    return null;
  }

  function setReady(slot, ready) {
    if (!(slot instanceof HTMLElement)) return;
    slot.dataset[readyMarker] = ready ? "1" : "0";
    const overlay = ready ? overlayFor(slot) : ensureOverlay(slot, posterUrl());
    if (overlay) {
      overlay.style.setProperty("display", ready ? "none" : "block", "important");
    }
  }

  function onMediaReady(event) {
    setReady(findSlot(event.target), true);
  }

  function onMediaError(event) {
    setReady(findSlot(event.target), false);
  }

  function onPlayerMessage(event) {
    if (event.origin !== "https://s.yimg.jp") return;
    let payload = event.data;
    if (typeof payload === "string") {
      try {
        payload = JSON.parse(payload);
      } catch {
        return;
      }
    }
    if (!payload || typeof payload !== "object") return;
    const id = String(payload.id || "");
    const name = String(payload.evt || "");
    if (!id || !name) return;
    const frame = document.getElementById(id);
    const slot = findSlot(frame);
    if (!slot) return;
    if (/(?:loadedcontentdata|startvideo|timeupdate|play|playing|isplaying)$/i.test(name)) {
      setReady(slot, true);
    } else if (/error$/i.test(name)) {
      setReady(slot, false);
    }
  }

  function scan() {
    queued = false;
    const poster = posterUrl();
    for (const script of document.querySelectorAll(
      `.article_body ${playerScriptSelector}`,
    )) {
      ensureOverlay(script.parentElement, poster);
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      try {
        scan();
      } catch {
        queued = false;
      }
    });
  }

  try {
    for (const eventName of [
      "yvpubLoadedcontentdata",
      "yvpubStartVideo",
      "yvpubTimeupdate",
      "yvpubPlay",
      "yvpubPlaying",
      "yvpubIsPlaying",
    ]) {
      document.addEventListener(eventName, onMediaReady, true);
    }
    document.addEventListener("yvpubError", onMediaError, true);
    window.addEventListener("message", onPlayerMessage, false);
    schedule();
    observer = new MutationObserver(schedule);
    observer.observe(document, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
    window.addEventListener("pageshow", schedule);
    window.setTimeout(() => {
      observer?.disconnect();
      observer = null;
    }, 120000);
  } catch {}
})();!function(){
  if(window.top!==window.self)return;
  if(!/^search\.yahoo\.co\.jp$/i.test(location.hostname))return;
  if(!/^\/realtime(?:\/|$)/i.test(location.pathname))return;

  const INSTANCE_KEY="__androidGenericYahooRealtimePromoV626";
  if(window[INSTANCE_KEY])return;
  window[INSTANCE_KEY]=true;

  const STYLE_ID="generic-yahoo-realtime-promo-style-v626";
  const SELECTOR='#mhd_banner_wrapper,[data-mhd="mhdBannerWrapper"],[data-mhd="mhd"] [data-mhd="spBanner"],[data-mhd="mhd"] .spBanner,#mhd_prem_header_sp,[data-mhd="spBanner__MhdPremHeaderSp"]';
  const HEADER_SELECTOR='#msthd,[data-mhd="mhd"].mhd,[data-mhd="spHeader"].mhdSpHeader';
  const ZERO_STYLES=[
    ["display","none"],
    ["height","0"],
    ["min-height","0"],
    ["max-height","0"],
    ["margin","0"],
    ["padding","0"],
    ["border","0"],
    ["overflow","hidden"],
    ["visibility","hidden"]
  ];
  const HEADER_STYLES=[
    ["height","44px"],
    ["min-height","44px"],
    ["max-height","44px"]
  ];

  function installStyle(){
    if(document.getElementById(STYLE_ID))return true;
    const parent=document.head||document.documentElement;
    if(!parent)return false;
    const style=document.createElement("style");
    style.id=STYLE_ID;
    style.textContent=SELECTOR+"{display:none!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;visibility:hidden!important}"+
      '[data-mhd="spHeader"].mhdSpHeader{height:44px!important;min-height:44px!important;max-height:44px!important}'+
      '@media screen and (max-width:989px){#msthd,[data-mhd="mhd"].mhd{height:44px!important;min-height:44px!important;max-height:44px!important}}'+
      '#msthd:has([data-mhd="spHeader"]),[data-mhd="mhd"].mhd:has([data-mhd="spHeader"]){height:44px!important;min-height:44px!important;max-height:44px!important}';
    parent.appendChild(style);
    return true;
  }

  function hidePromoFrame(){
    installStyle();
    for(const node of document.querySelectorAll(SELECTOR)){
      if(!(node instanceof HTMLElement))continue;
      for(const [name,value] of ZERO_STYLES)node.style.setProperty(name,value,"important");
      node.dataset.genericYahooRealtimePromoV626="1";
      node.setAttribute("aria-hidden","true");
    }
    const spHeader=document.querySelector('[data-mhd="spHeader"].mhdSpHeader');
    if(!spHeader)return;
    for(const node of document.querySelectorAll(HEADER_SELECTOR)){
      if(!node||1!==node.nodeType)continue;
      for(const [name,value] of HEADER_STYLES)node.style.setProperty(name,value,"important");
      if(node.matches?.('[data-mhd="spHeader"].mhdSpHeader')&&!node.classList.contains("mhdSpHeader__noBanner"))node.classList.add("mhdSpHeader__noBanner");
      if(node.matches?.('[data-mhd="mhd"].mhd')&&!node.classList.contains("mhd__noBanner"))node.classList.add("mhd__noBanner");
    }
  }

  let queued=false;
  function schedule(){
    if(queued)return;
    queued=true;
    queueMicrotask(()=>{
      queued=false;
      try{hidePromoFrame()}catch{}
    });
  }

  try{
    installStyle();
    hidePromoFrame();
    const observer=new MutationObserver(schedule);
    observer.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:["id","class","data-mhd"]});
    document.addEventListener("DOMContentLoaded",schedule,{once:true});
    window.addEventListener("pageshow",schedule);
    window.addEventListener("popstate",schedule);
  }catch{}
}();!function(){
  if(window.top!==window.self)return;
  if(!/(^|\.)buzzap\.jp$/i.test(location.hostname))return;

  const INSTANCE_KEY="__androidGenericBuzzapPagerV624";
  if(window[INSTANCE_KEY])return;
  window[INSTANCE_KEY]=true;

  const MAX_PAGES=30;
  const PRELOAD_PX=4200;
  const loadedUrls=new Set();
  const state={
    initialized:false,
    loading:false,
    paused:false,
    done:false,
    pages:1,
    nextUrl:null,
    retryCount:0,
    retryTimer:0
  };

  let target=null;
  let sentinel=null;
  let status=null;
  let observer=null;
  let watchdogId=0;
  let scheduledCheck=0;
  let bootAttempts=0;

  function normalizeUrl(value,base){
    try{
      const url=new URL(value,base||location.href);
      url.hash="";
      return url.href;
    }catch{
      return "";
    }
  }

  function nextFrom(doc,base){
    try{
      const anchor=
        doc.querySelector('link[rel~="next"][href]')||
        doc.querySelector('nav.posts-navigation .nav-previous a[href]');
      if(!anchor)return null;
      const next=new URL(anchor.getAttribute("href"),base);
      next.hash="";
      if(!/^https?:$/.test(next.protocol))return null;
      if(next.origin!==location.origin)return null;
      const normalized=normalizeUrl(next.href);
      return normalized&&normalized!==normalizeUrl(base)?normalized:null;
    }catch{
      return null;
    }
  }

  function installStyle(){
    if(document.getElementById("generic-buzzap-pager-style-v624"))return;
    const style=document.createElement("style");
    style.id="generic-buzzap-pager-style-v624";
    style.textContent=
      "#generic-buzzap-autopager-status-v624{position:fixed!important;z-index:2147483647!important;right:max(10px,env(safe-area-inset-right))!important;bottom:max(10px,env(safe-area-inset-bottom))!important;min-width:76px!important;max-width:170px!important;box-sizing:border-box!important;padding:7px 10px!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:999px!important;background:rgba(25,25,25,.62)!important;color:#fff!important;box-shadow:0 3px 14px rgba(0,0,0,.18)!important;font:600 11.5px/1.25 system-ui,sans-serif!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;text-align:center!important;touch-action:manipulation!important}"+
      ".generic-buzzap-autopager-page-v624{display:block!important;position:relative!important;max-width:100%!important}"+
      ".generic-buzzap-autopager-divider-v624{box-sizing:border-box!important;width:100%!important;margin:28px 0 20px!important;padding:9px 12px!important;border-top:2px solid rgba(127,127,127,.45)!important;border-bottom:1px solid rgba(127,127,127,.25)!important;background:rgba(127,127,127,.08)!important;text-align:center!important;font:600 13px/1.4 system-ui,sans-serif!important;clear:both!important}";
    (document.head||document.documentElement).appendChild(style);
  }

  function setPhase(label,detail){
    const root=document.documentElement;
    if(root){
      root.dataset.genericBuzzapPagerV624=label;
      root.dataset.genericBuzzapPage=String(state.pages);
      root.dataset.genericBuzzapNext=state.nextUrl||"";
    }
    if(!status)return;
    status.textContent=label;
    status.title=detail||label;
    status.setAttribute("aria-label",detail||label);
    status.dataset.page=String(state.pages);
    status.dataset.phase=label;
  }

  function ensureStatus(){
    if(status&&status.isConnected)return status;
    installStyle();
    status=document.getElementById("generic-buzzap-autopager-status-v624");
    if(!status){
      status=document.createElement("button");
      status.id="generic-buzzap-autopager-status-v624";
      status.type="button";
      status.textContent="Buzzap 自動";
      document.body.appendChild(status);
      status.addEventListener("click",function(){
        if(state.done)return;
        if(state.retryTimer){
          clearTimeout(state.retryTimer);
          state.retryTimer=0;
          state.retryCount=0;
          setPhase("再試行","手動で再試行します");
          loadNext(true);
          return;
        }
        state.paused=!state.paused;
        setPhase(
          state.paused?"停止":"自動 "+state.pages+"/"+MAX_PAGES,
          state.paused?"タップすると再開します":"Buzzap専用自動読込"
        );
        if(!state.paused)scheduleCheck();
      });
    }
    return status;
  }

  function absolutize(root,base){
    for(const element of root.querySelectorAll("[href]")){
      const value=element.getAttribute("href");
      if(!value)continue;
      try{element.setAttribute("href",new URL(value,base).href)}catch{}
    }
    for(const element of root.querySelectorAll("[src]")){
      const value=element.getAttribute("src");
      if(!value)continue;
      try{element.setAttribute("src",new URL(value,base).href)}catch{}
    }
    for(const image of root.querySelectorAll("img")){
      const lazySource=
        image.getAttribute("data-lazy-src")||
        image.getAttribute("data-src");
      const currentSource=image.getAttribute("src")||"";
      if(lazySource&&(!currentSource||/^data:/i.test(currentSource))){
        try{image.setAttribute("src",new URL(lazySource,base).href)}catch{}
      }
      const lazySourceSet=
        image.getAttribute("data-lazy-srcset")||
        image.getAttribute("data-srcset");
      if(lazySourceSet&&!image.getAttribute("srcset")){
        image.setAttribute("srcset",lazySourceSet);
      }
      image.setAttribute("loading","lazy");
      image.setAttribute("decoding","async");
      image.setAttribute("fetchpriority","low");
    }
    for(const element of root.querySelectorAll("[srcset]")){
      const value=element.getAttribute("srcset");
      if(!value)continue;
      element.setAttribute(
        "srcset",
        value.split(",").map(function(candidate){
          const match=candidate.trim().match(/^(\S+)(\s+.+)?$/);
          if(!match)return candidate;
          try{
            return new URL(match[1],base).href+(match[2]||"");
          }catch{
            return candidate;
          }
        }).join(", ")
      );
    }
  }

  async function loadWithFetch(url){
    const fetchFunction=
      typeof window.fetch==="function"
        ?window.fetch.bind(window)
        :typeof fetch==="function"
          ?fetch
          :null;
    if(!fetchFunction)throw new Error("native fetch unavailable");

    const controller=
      typeof AbortController==="function"
        ?new AbortController()
        :null;
    const timeoutId=controller?setTimeout(function(){controller.abort()},25000):0;

    try{
      const response=await fetchFunction(url,{
        method:"GET",
        credentials:"include",
        redirect:"follow",
        headers:{Accept:"text/html,application/xhtml+xml"},
        signal:controller?controller.signal:undefined
      });
      if(!response.ok)throw new Error("fetch HTTP "+response.status);
      const contentType=response.headers&&response.headers.get
        ?response.headers.get("content-type")||""
        :"";
      if(contentType&&!/text\/html|application\/xhtml\+xml/i.test(contentType)){
        throw new Error("fetch returned non-HTML");
      }
      const text=await response.text();
      if(!text)throw new Error("fetch returned empty body");
      return {text:text,url:response.url||url,via:"fetch"};
    }finally{
      if(timeoutId)clearTimeout(timeoutId);
    }
  }

  function loadWithGm(url){
    const request=
      typeof GM_xmlhttpRequest==="function"
        ?GM_xmlhttpRequest
        :typeof GM==="object"&&GM&&typeof GM.xmlHttpRequest==="function"
          ?GM.xmlHttpRequest.bind(GM)
          :null;
    if(!request)return Promise.reject(new Error("GM request unavailable"));

    return new Promise(function(resolve,reject){
      let settled=false;
      const finish=function(callback,value){
        if(settled)return;
        settled=true;
        callback(value);
      };
      try{
        request({
          method:"GET",
          url:url,
          timeout:25000,
          responseType:"text",
          headers:{Accept:"text/html,application/xhtml+xml"},
          onload:function(response){
            const statusCode=Number(response&&response.status||0);
            const text=String(
              response&&(
                response.responseText!==undefined
                  ?response.responseText
                  :response.response!==undefined
                    ?response.response
                    :""
              )
            );
            if(statusCode<200||statusCode>=400){
              finish(reject,new Error("GM HTTP "+statusCode));
              return;
            }
            if(!text){
              finish(reject,new Error("GM returned empty body"));
              return;
            }
            finish(resolve,{
              text:text,
              url:response.finalUrl||response.responseURL||url,
              via:"gm"
            });
          },
          onerror:function(){
            finish(reject,new Error("GM network error"));
          },
          ontimeout:function(){
            finish(reject,new Error("GM timeout"));
          },
          onabort:function(){
            finish(reject,new Error("GM aborted"));
          }
        });
      }catch(error){
        finish(reject,error);
      }
    });
  }

  function loadWithFrame(url){
    return new Promise(function(resolve,reject){
      const frame=document.createElement("iframe");
      let settled=false;
      let timerId=0;

      const cleanup=function(){
        frame.onload=null;
        frame.onerror=null;
        frame.remove();
      };
      const fail=function(error){
        if(settled)return;
        settled=true;
        if(timerId)clearTimeout(timerId);
        cleanup();
        reject(error instanceof Error?error:new Error(String(error||"iframe failed")));
      };

      frame.setAttribute("aria-hidden","true");
      frame.tabIndex=-1;
      frame.style.cssText=
        "position:fixed!important;left:-10000px!important;top:0!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;border:0!important";
      frame.onload=function(){
        if(settled)return;
        try{
          const frameDocument=frame.contentDocument;
          if(!frameDocument||!frameDocument.documentElement||!frameDocument.querySelector("#primary")){
            fail(new Error("iframe body unavailable"));
            return;
          }
          const html="<!doctype html>"+frameDocument.documentElement.outerHTML;
          const finalUrl=
            frame.contentWindow&&frame.contentWindow.location
              ?frame.contentWindow.location.href
              :url;
          settled=true;
          if(timerId)clearTimeout(timerId);
          cleanup();
          resolve({text:html,url:finalUrl,via:"iframe"});
        }catch(error){
          fail(error);
        }
      };
      frame.onerror=function(){
        fail(new Error("iframe load error"));
      };
      timerId=setTimeout(function(){
        fail(new Error("iframe timeout"));
      },25000);
      frame.src=url;
      (document.body||document.documentElement).appendChild(frame);
    });
  }

  async function requestPage(url){
    const errors=[];
    for(const loader of [loadWithFetch,loadWithGm,loadWithFrame]){
      try{
        return await loader(url);
      }catch(error){
        errors.push(error instanceof Error?error.message:String(error));
      }
    }
    throw new Error(errors.join(" / ")||"next page request failed");
  }

  function buildSection(pageDocument,sourceUrl,pageNumber){
    const sourceRoot=pageDocument.querySelector("#primary");
    if(!sourceRoot)throw new Error("next page #primary missing");

    const imported=document.importNode(sourceRoot,true);
    for(const element of imported.querySelectorAll(
      "nav.posts-navigation,script,noscript,template,style,#generic-autopager-sentinel"
    )){
      element.remove();
    }
    if(!imported.querySelector("article")){
      throw new Error("next page articles missing");
    }
    absolutize(imported,sourceUrl);

    const section=document.createElement("section");
    section.className="generic-buzzap-autopager-page-v624";
    section.dataset.page=String(pageNumber);
    section.dataset.sourceUrl=sourceUrl;

    const divider=document.createElement("div");
    divider.className="generic-buzzap-autopager-divider-v624";
    const link=document.createElement("a");
    link.href=sourceUrl;
    link.rel="nofollow";
    link.textContent="ページ "+pageNumber;
    divider.appendChild(link);
    section.appendChild(divider);

    while(imported.firstChild){
      section.appendChild(imported.firstChild);
    }
    return section;
  }

  function hideOriginalNavigation(){
    if(!target)return;
    for(const navigation of target.querySelectorAll("nav.posts-navigation")){
      navigation.dataset.genericAutopagerHidden="true";
      navigation.setAttribute("aria-hidden","true");
      navigation.style.setProperty("display","none","important");
    }
  }

  function markDone(detail){
    state.done=true;
    state.nextUrl=null;
    if(observer)observer.disconnect();
    if(watchdogId){
      clearInterval(watchdogId);
      watchdogId=0;
    }
    if(state.retryTimer){
      clearTimeout(state.retryTimer);
      state.retryTimer=0;
    }
    setPhase("完了",detail||"最終ページです");
  }

  function scheduleRetry(error){
    state.retryCount+=1;
    let delay=0;
    let label="";
    if(state.retryCount<=5){
      delay=Math.min(8000,800*Math.pow(2,state.retryCount-1));
      label="再試行 "+state.retryCount+"/5";
    }else{
      state.retryCount=0;
      delay=30000;
      label="通信待ち";
    }
    const detail=error instanceof Error?error.message:String(error);
    setPhase(label,detail);
    if(status)status.dataset.lastError=detail;
    if(state.retryTimer)clearTimeout(state.retryTimer);
    state.retryTimer=setTimeout(function(){
      state.retryTimer=0;
      if(!state.paused&&!state.done)loadNext(true);
    },delay);
  }

  async function loadNext(force){
    if(state.loading||state.paused||state.done||!state.nextUrl)return;
    if(state.retryTimer&&!force)return;
    if(state.pages>=MAX_PAGES){
      markDone("上限 "+MAX_PAGES+" ページ");
      return;
    }

    const requestedUrl=normalizeUrl(state.nextUrl);
    if(!requestedUrl||loadedUrls.has(requestedUrl)){
      markDone("同じページを検出しました");
      return;
    }

    state.loading=true;
    setPhase("読込 "+(state.pages+1),"次ページを取得しています");

    try{
      const result=await requestPage(requestedUrl);
      const finalUrl=normalizeUrl(result.url||requestedUrl);
      if(!finalUrl||loadedUrls.has(finalUrl)){
        markDone("同じページを検出しました");
        return;
      }

      const pageDocument=new DOMParser().parseFromString(result.text,"text/html");
      const nextPageNumber=state.pages+1;
      const section=buildSection(pageDocument,finalUrl,nextPageNumber);
      const followingUrl=nextFrom(pageDocument,finalUrl);

      target.insertBefore(section,sentinel);
      loadedUrls.add(requestedUrl);
      loadedUrls.add(finalUrl);
      state.pages=nextPageNumber;
      state.nextUrl=followingUrl;
      state.retryCount=0;
      if(state.retryTimer){
        clearTimeout(state.retryTimer);
        state.retryTimer=0;
      }

      hideOriginalNavigation();
      if(status){
        status.dataset.transport=result.via;
        status.dataset.lastError="";
      }
      try{
        document.dispatchEvent(new CustomEvent("GenericAutoPagerLoaded",{
          detail:{
            page:state.pages,
            url:finalUrl,
            container:section,
            source:result.via
          }
        }));
      }catch{}

      if(state.nextUrl){
        setPhase("自動 "+state.pages+"/"+MAX_PAGES,result.via);
        setTimeout(scheduleCheck,300);
      }else{
        markDone("最終ページです");
      }
    }catch(error){
      console.warn("[Buzzap AutoPager]",error);
      scheduleRetry(error);
    }finally{
      state.loading=false;
    }
  }

  function checkDistance(){
    if(
      document.hidden||
      state.loading||
      state.paused||
      state.done||
      state.retryTimer||
      !sentinel||
      !sentinel.isConnected
    )return;
    const viewportHeight=
      window.visualViewport&&window.visualViewport.height
        ?window.visualViewport.height
        :window.innerHeight;
    if(sentinel.getBoundingClientRect().top<=viewportHeight+PRELOAD_PX){
      loadNext(false);
    }
  }

  function scheduleCheck(){
    if(scheduledCheck)return;
    const run=function(){
      scheduledCheck=0;
      checkDistance();
    };
    if(typeof window.requestAnimationFrame==="function"){
      scheduledCheck=window.requestAnimationFrame(run);
    }else{
      scheduledCheck=window.setTimeout(run,0);
    }
  }

  function initialize(){
    if(state.initialized)return true;
    if(document.readyState==="loading"||!document.body)return false;

    const foundTarget=document.getElementById("primary");
    if(!foundTarget)return false;

    const foundNext=nextFrom(document,location.href);
    state.initialized=true;
    target=foundTarget;
    ensureStatus();

    if(!foundNext){
      markDone("次ページリンクがありません");
      return true;
    }

    state.nextUrl=foundNext;
    loadedUrls.add(normalizeUrl(location.href));
    sentinel=document.createElement("div");
    sentinel.id="generic-autopager-sentinel";
    sentinel.setAttribute("aria-hidden","true");
    sentinel.style.cssText=
      "height:1px;width:100%;pointer-events:none;clear:both;";
    target.appendChild(sentinel);
    setPhase("自動 1/"+MAX_PAGES,"Buzzap専用 v6.24");

    if(typeof window.IntersectionObserver==="function"){
      observer=new window.IntersectionObserver(function(entries){
        if(entries.some(function(entry){return entry.isIntersecting})){
          scheduleCheck();
        }
      },{
        root:null,
        rootMargin:PRELOAD_PX+"px 0px",
        threshold:0
      });
      observer.observe(sentinel);
    }

    window.addEventListener("scroll",scheduleCheck,{passive:true});
    document.addEventListener("scroll",scheduleCheck,{passive:true,capture:true});
    window.addEventListener("resize",scheduleCheck,{passive:true});
    window.addEventListener("pageshow",scheduleCheck,{passive:true});
    window.addEventListener("online",scheduleCheck,{passive:true});
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden)scheduleCheck();
    });
    if(window.visualViewport){
      window.visualViewport.addEventListener("scroll",scheduleCheck,{passive:true});
      window.visualViewport.addEventListener("resize",scheduleCheck,{passive:true});
    }

    watchdogId=window.setInterval(scheduleCheck,600);
    window.setTimeout(function(){loadNext(true)},450);
    scheduleCheck();
    return true;
  }

  function boot(){
    if(state.initialized)return;
    if(initialize())return;
    bootAttempts+=1;
    if(bootAttempts<300){
      window.setTimeout(boot,100);
      return;
    }
    if(document.body){
      ensureStatus();
      setPhase("待機","Buzzap本文の準備を確認できません");
    }
  }

  document.addEventListener("DOMContentLoaded",boot,{once:true});
  boot();
}();!function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;if("/"!==location.pathname&&!/^\/categories(?:\/|$)/i.test(location.pathname))return;const t=document.documentElement;if(!t)return;t.dataset.genericYahooCompactLeadV45="1",document.getElementById("generic-yahoo-compact-lead-style-v45")?.remove();for(const t of document.querySelectorAll(".generic-yahoo-compact-lead-v45,.generic-yahoo-compact-lead-image-v45"))t.classList.remove("generic-yahoo-compact-lead-v45","generic-yahoo-compact-lead-image-v45")}();!function(){
  if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)||"/"!==location.pathname)return;
  const t="generic-yahoo-major-instant-hide-v619",
    v="data-generic-yahoo-prepaint-v619",
    g="generic-yahoo-prepaint-style-v619",
    w="generic-yahoo-initial-ready-v619",
    x="data-generic-yahoo-feed-ready-v619",
    e='[data-cl-params*="_cl_vmodule:cmt_tl"]',
    n='[data-cl-params*="_cl_vmodule:live_ch"]',
    o='[data-cl-params*="_cl_vmodule:to_video"]',
    p='[data-cl-params*="_cl_vmodule:tpc_maj"]',
    u="#newsFeed,#ualmods-newsfeed-major,#uamods-newsfeed-major,#uamods-topics,"+p,
    z=':is('+u+'):is(a[href],:has(a[href]))',
    h="genericYahooMajorInstantHideV619",
    d=[["display","none"],["height","0"],["min-height","0"],["max-height","0"],["margin","0"],["padding","0"],["border","0"],["overflow","hidden"]];
  let y=!1,E=!1,m=0,q=0,M=null;
  const f=()=>{
    if(y)return;
    y=!0;
    clearTimeout(m);
    clearTimeout(q);
    M?.disconnect();
    M=null;
    try{
      document.documentElement?.removeAttribute(v);
      document.documentElement?.removeAttribute(x);
      document.getElementById(g)?.remove();
    }catch{}
  },k=()=>{
    if(y)return!1;
    const r=document.documentElement;
    if(!r)return!1;
    if(!document.getElementById(g)){
      const t=document.createElement("style");
      t.id=g;
      t.textContent='html['+v+'="1"] #contentsWrap,html['+v+'="1"] #tab-panel-major,html['+v+'="1"] body>main,html['+v+'="1"] [role="main"]{visibility:hidden!important;pointer-events:none!important;transition:none!important}html['+v+'="1"] '+z+'{visibility:visible!important;pointer-events:auto!important;transition:none!important}html['+v+'="1"]['+x+'="1"] :is('+u+'){visibility:visible!important;pointer-events:auto!important;transition:none!important}';
      (document.head||r).appendChild(t);
    }
    r.setAttribute(v,"1");
    return!0;
  },j=r=>{
    if(y||E||!(r instanceof Element))return E;
    let t=!1;
    try{t=r.matches(z)||!!r.closest(z)||!!r.querySelector(z)}catch{}
    if(!t)return!1;
    E=!0;
    document.documentElement?.setAttribute(x,"1");
    return!0;
  },i=()=>{
    if(document.getElementById(t))return!0;
    const r=document.head||document.documentElement;
    if(!r)return!1;
    const s=document.createElement("style");
    s.id=t;
    s.textContent='#contentsWrap>:is(div,section):not(#newsFeed):not(#ualmods-newsfeed-major):not(#uamods-newsfeed-major):not(#uamods-topics):not('+p+'):not(:has('+u+')):has('+e+','+n+'),#tab-panel-major>:is(div,section):not(#newsFeed):not(#ualmods-newsfeed-major):not(#uamods-newsfeed-major):not(#uamods-topics):not('+p+'):not(:has('+u+')):has('+e+','+o+'){display:none!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}';
    r.appendChild(s);
    return!0;
  },l=t=>{
    if("1"!==t.dataset[h])return;
    for(const[e]of d)t.style.removeProperty(e);
    delete t.dataset[h];
    t.removeAttribute("aria-hidden");
  },a=r=>{
    if(!(r instanceof Element))return;
    for(const p of[r,...r.querySelectorAll(e+','+n+','+o+','+u)]){
      const t=p.closest("#contentsWrap,#tab-panel-major");
      if(!t)continue;
      let i=p;
      for(;i.parentElement&&i.parentElement!==t;)i=i.parentElement;
      if(i.parentElement!==t)continue;
      const s=i.matches(u)||i.querySelector(u);
      if(s){l(i);continue}
      const c="contentsWrap"===t.id&&(i.matches(e+','+n)||i.querySelector(e+','+n))||"tab-panel-major"===t.id&&(i.matches(e+','+o)||i.querySelector(e+','+o));
      if(!c){l(i);continue}
      for(const[t,e]of d)i.style.setProperty(t,e,"important");
      i.dataset[h]="1";
      i.setAttribute("aria-hidden","true");
    }
  },b=()=>{
    if(y)return;
    try{i();a(document.documentElement)}finally{f()}
  },c=()=>{y||(q=setTimeout(b,650))};
  m=setTimeout(b,5e3);
  try{
    k();
    i();
    a(document.documentElement);
    j(document.documentElement);
    M=new MutationObserver(r=>{
      try{
        for(const t of r){
          if("attributes"===t.type){
            a(t.target);
            j(t.target);
          }else for(const e of t.addedNodes){
            a(e);
            j(e);
          }
        }
      }catch{f()}
    });
    M.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-cl-params"]});
    document.addEventListener(w,b,{once:!0});
    "loading"===document.readyState?document.addEventListener("DOMContentLoaded",c,{once:!0}):queueMicrotask(c);
    window.addEventListener("pagehide",f,{once:!0});
  }catch{f()}
}();!function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t="generic-yahoo-inf-top-style-v616",e="genericYahooInfTopV616",n=[["display","none"],["height","0"],["min-height","0"],["max-height","0"],["margin","0"],["padding","0"],["border","0"],["overflow","hidden"]];let o=!1;const r=()=>{if(document.getElementById(t))return!0;const e=document.head||document.documentElement;if(!e)return!1;const n=document.createElement("style");return n.id=t,n.textContent="#inf_top{display:none!important;height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}",e.appendChild(n),!0},i=()=>{r();for(const t of document.querySelectorAll("#inf_top")){if(!(t instanceof HTMLElement))continue;for(const[e,o]of n)t.style.setProperty(e,o,"important");t.dataset[e]="1",t.setAttribute("aria-hidden","true")}},a=()=>{if(o)return;o=!0,queueMicrotask(()=>{o=!1;try{i()}catch{}})};try{r(),i();const t=new MutationObserver(a);t.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["id"]}),document.addEventListener("DOMContentLoaded",a,{once:!0}),window.addEventListener("popstate",a),window.addEventListener("hashchange",a)}catch{}}();/* generic-yahoo-home-ua-v631 */(function yahooHomeUaV631Runtime() {
  if (window.top !== window.self) return;
  if (!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)) return;
  if (location.pathname !== "/" && !/^\/categories(?:\/|$)/i.test(location.pathname)) {
    return;
  }

  const nativeUa = String(navigator.userAgent || "");
  const chromeVersion = nativeUa.match(/Chrome\/([\d.]+)/i)?.[1] || "";
  const chromeMajor = Number.parseInt(chromeVersion, 10);
  const ua =
    /Android/i.test(nativeUa) && Number.isFinite(chromeMajor) && chromeMajor >= 151
      ? `Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Mobile Safari/537.36`
      : "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.7922.173 Mobile Safari/537.36";

  function apply(targetUa, realm = window) {
    const targetNavigator = realm.navigator;
    const prototype = realm.Navigator?.prototype || Object.getPrototypeOf(targetNavigator);
    const define = (target, key, getter) => {
      if (!target) return false;
      try {
        Object.defineProperty(target, key, {
          configurable: true,
          enumerable: true,
          get: getter,
        });
        return true;
      } catch {
        return false;
      }
    };
    define(prototype, "userAgent", () => targetUa) ||
      define(targetNavigator, "userAgent", () => targetUa);
    define(prototype, "appVersion", () => targetUa.replace(/^Mozilla\//, "")) ||
      define(targetNavigator, "appVersion", () => targetUa.replace(/^Mozilla\//, ""));
    define(prototype, "vendor", () => "Google Inc.") ||
      define(targetNavigator, "vendor", () => "Google Inc.");
    define(prototype, "platform", () => "Linux armv8l") ||
      define(targetNavigator, "platform", () => "Linux armv8l");
    define(prototype, "userAgentData", () => undefined) ||
      define(targetNavigator, "userAgentData", () => undefined);
  }

  try {
    apply(ua);
  } catch {}
  try {
    if (typeof unsafeWindow === "object" && unsafeWindow && unsafeWindow !== window) {
      apply(ua, unsafeWindow);
    }
  } catch {}
  try {
    const inject = () => {
      try {
        const script = document.createElement("script");
        const parent = document.documentElement || document.head;
        if (!parent) return false;
        script.id = "generic-yahoo-home-chrome-ua-v631";
        script.textContent = `;(${apply.toString()})(${JSON.stringify(ua)});`;
        parent.appendChild(script);
        script.remove();
        return true;
      } catch {
        return false;
      }
    };
    if (!inject()) {
      const retry = () => {
        if (inject()) document.removeEventListener("readystatechange", retry);
      };
      document.addEventListener("readystatechange", retry);
      window.setTimeout(retry, 0);
    }
  } catch {}
})();// Called only at generic-pager boot, never from scroll or mutation callbacks.
// Product galleries and next-product links are not listing pagination.
function isGenericFashionProductPageV646() {
  const host = location.hostname, path = location.pathname;
  if (/^store\.cityhill\.co\.jp$/i.test(host) && /^\/(?:sp\/)?(?:majesticlegon\/)?item\/\d+\.html\/?$/i.test(path)) return true;
  if (/^(?:www\.)?palcloset\.jp$/i.test(host) && /^\/display\/item\/[^/]+/i.test(path)) return true;
  if (/^(?:www\.)?atomicboxx\.com$/i.test(host) && /^\/ap\/item\/i\/[^/]+/i.test(path)) return true;
  // These are detail-page declarations, unlike Product microdata on list cards.
  if (document.body?.matches('.template-product,.fs-body-product,#itemDetailPage,#productDetail,#product_detail')) return true;
  return Boolean(document.querySelector('meta[property="og:type"][content="product" i],meta[property="og:type"][content="product.item" i]'));
}

// Generic adapters also import cards from other brands. Resolve their lazy src
// as before, but let the browser defer offscreen product images. This inspects
// only the imported subtree; it never sweeps the current page or gallery.
function useGenericCommerceLazyImagesV646(root) {
  if (/(^|\.)google\.[a-z.]+$/i.test(location.hostname) || /(^|\.)buzzap\.jp$/i.test(location.hostname)) return false;
  const selector = '[itemtype~="https://schema.org/Product"],[itemtype~="http://schema.org/Product"],.product-card,.productCard,.product_card,.product-tile,.productTile,.product_tile,.fs-c-productList';
  return Boolean(root.matches?.(selector) || root.querySelector?.(selector));
}
// Google loads result-specific CSS in each fetched document. Preserve the
// rendered source layout when importing its nodes instead of guessing which
// price, article, or video template Google returned. This runs only once per
// imported page. Bounded batches yield to input; there are no scroll listeners,
// recurring timers, or document observers.
const genericGoogleLayoutSourcesV647 = new WeakMap();
const genericGoogleLayoutClonesV647 = new WeakSet();
const genericGoogleSourceSurfacesV668 = new WeakSet();
const genericGoogleLayoutMarkerV647 = 'data-generic-google-layout-v647';
const genericGoogleLayoutPseudoMarkV662 = 'data-generic-google-pseudo-v662';
let genericGoogleLayoutScopeV662 = 0;
const genericGoogleLayoutPropertiesV647 = [
  'display', 'position', 'top', 'right', 'bottom', 'left', 'float', 'clear',
  'box-sizing', 'min-width', 'max-width', 'min-height', 'max-height',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'overflow-x', 'overflow-y', 'overflow-wrap', 'word-break', 'white-space',
  'text-overflow', 'vertical-align', 'z-index', 'isolation',
  'flex-direction', 'flex-wrap', 'flex-grow', 'flex-shrink', 'flex-basis',
  'justify-content', 'align-items', 'align-content', 'align-self', 'order',
  'row-gap', 'column-gap', 'grid-template-columns', 'grid-template-rows',
  'grid-template-areas', 'justify-items', 'justify-self',
  'grid-auto-flow', 'grid-auto-columns', 'grid-auto-rows',
  'grid-column-start', 'grid-column-end', 'grid-row-start', 'grid-row-end',
  'font-family', 'font-size', 'font-style', 'font-weight', 'font-variant',
  'line-height', 'letter-spacing', 'text-align', 'text-indent',
  'text-transform', 'text-decoration-line', 'text-decoration-style',
  'text-decoration-color', 'text-decoration-thickness', 'text-shadow',
  'color', 'background-color', 'background-image', 'background-size',
  'background-position', 'background-repeat', 'background-clip',
  'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
  'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
  'border-top-left-radius', 'border-top-right-radius',
  'border-bottom-left-radius', 'border-bottom-right-radius', 'box-shadow',
  'opacity', 'visibility', 'object-fit', 'object-position', 'aspect-ratio',
  'transform', 'transform-origin', 'translate', 'rotate', 'scale',
  'clip', 'clip-path', 'filter', 'list-style-type', 'list-style-position',
  'mask-image', 'mask-size', 'mask-position', 'mask-repeat', 'mask-origin',
  'mask-clip', 'mask-mode', 'mask-composite',
  '-webkit-mask-image', '-webkit-mask-size', '-webkit-mask-position',
  '-webkit-mask-repeat', '-webkit-mask-origin', '-webkit-mask-clip',
  '-webkit-mask-composite', 'background-origin', 'background-blend-mode',
  '-webkit-line-clamp', '-webkit-box-orient', '-webkit-text-fill-color',
  'fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity',
  'pointer-events', 'direction', 'writing-mode',
];

function getGenericGoogleLayoutValuesV662(computed) {
  const values = [];
  for (const property of genericGoogleLayoutPropertiesV647) {
    const value = computed.getPropertyValue(property);
    if (value) values.push([property, value]);
  }
  return values;
}

// Typed OM preserves auto/percent/calc widths instead of resolving every box
// to pixels. In older engines the measured width still preserves columns;
// replacing all ordinary boxes with auto destroyed width-constrained cards.
function getGenericGoogleLayoutWidthV662(node, computed) {
  try {
    const value = node.computedStyleMap?.().get('width');
    if (value) return String(value);
  } catch (_) { }
  return computed.width;
}

function getGenericGoogleLayoutPseudosV662(node, view) {
  const pseudos = [];
  for (const pseudo of ['::before', '::after']) {
    const computed = view.getComputedStyle(node, pseudo);
    if (!computed.content || /^(?:none|normal)$/.test(computed.content) || computed.display === 'none') continue;
    const values = getGenericGoogleLayoutValuesV662(computed);
    // Keep stretched backgrounds tied to their card when text grows. Explicit
    // dimensions of stars, stock dots and divider strips remain unchanged.
    const absolute = /^(?:absolute|fixed)$/.test(computed.position);
    const width = absolute && computed.left === '0px' && computed.right === '0px' ? 'auto' : computed.width;
    const height = absolute && computed.top === '0px' && computed.bottom === '0px' ? 'auto' : computed.height;
    values.push(['content', computed.content], ['width', width], ['height', height]);
    pseudos.push({ pseudo, values });
  }
  return pseudos;
}

const yieldGenericGoogleLayoutV662 = () => new Promise(resolve => window.setTimeout(resolve, 0));

async function captureGenericGoogleLayoutRequiredV662(root) {
  if (await captureGenericGoogleLayoutV647(root)) return;
  // Google can replace a result while the batched read yields. Retry before
  // legacy image hydration touches the source, never import a partial layout.
  await yieldGenericGoogleLayoutV662();
  if (!await captureGenericGoogleLayoutV647(root)) throw new Error('検索結果の表示を取得できませんでした。再読み込みしてください');
}

function isGenericGoogleLayoutSourceV647(root) {
  try {
    const sourceURL = new URL(root.ownerDocument.URL);
    const currentURL = new URL(location.href);
    return root.isConnected && Boolean(root.ownerDocument.defaultView) &&
      /^(?:www\.)?google\.[a-z.]+$/i.test(sourceURL.hostname) &&
      /^(?:www\.)?google\.[a-z.]+$/i.test(currentURL.hostname) &&
      sourceURL.pathname === '/search' && currentURL.pathname === '/search';
  } catch {
    return false;
  }
}

// The mobile results container often has no paint of its own. Its 8px card
// margins expose a solid surface several ancestors outside #rso. Those
// ancestors do not travel with the imported subtree.
function getGenericGoogleSourceBackdropV668(root, view, rootBox) {
  const doc = root.ownerDocument;
  for (let node = root; node; node = node.parentElement) {
    const css = view.getComputedStyle(node);
    if (css.backgroundImage !== 'none' || css.opacity !== '1' ||
        css.mixBlendMode !== 'normal' || css.filter !== 'none' ||
        css.backdropFilter !== 'none' || css.maskImage !== 'none' || css.clipPath !== 'none') return null;
    if (node !== root) {
      for (const pseudo of ['::before', '::after']) {
        const paint = view.getComputedStyle(node, pseudo);
        if (!['none', 'normal'].includes(paint.content) && paint.display !== 'none' &&
            paint.visibility === 'visible' && (paint.backgroundImage !== 'none' ||
              !['transparent', 'rgba(0, 0, 0, 0)'].includes(paint.backgroundColor))) return null;
      }
    }
    const color = css.backgroundColor;
    if (color === 'transparent' || /^rgba\([^)]*,\s*0(?:\.0+)?\)$/.test(color)) continue;
    // Leave partial alpha, gradients and composited effects to the browser.
    // An already colored root keeps the CSS from its own snapshot.
    if (node === root || !/^rgb\([\d.,\s]+\)$/.test(color) || css.backgroundClip !== 'border-box') return null;
    const local = node !== doc.body && node !== doc.documentElement;
    if (local) {
      const box = node.getBoundingClientRect();
      if (box.top > rootBox.top + 1 || box.bottom < rootBox.bottom - 1 ||
          box.left > rootBox.left + 1 || box.right < rootBox.right - 1 ||
          css.borderRadius !== '0px') return null;
    }
    return { color, local };
  }
  return null;
}

function captureGenericGoogleLayoutV647(root) {
  if (!root?.querySelectorAll || !isGenericGoogleLayoutSourceV647(root)) return false;
  if (genericGoogleLayoutSourcesV647.has(root)) return true;
  const nodes = [root, ...root.querySelectorAll('*')];
  const view = root.ownerDocument.defaultView;
  const rootRect = root.getBoundingClientRect();
  // A detached/blocked/non-rendered document cannot provide a reliable layout.
  if (rootRect.width < 100 || rootRect.height < 1) return false;
  return (async () => { try {
    const rectangles = new WeakMap();
    const rectangle = node => {
      if (!rectangles.has(node)) rectangles.set(node, node.getBoundingClientRect());
      return rectangles.get(node);
    };
    const mediaFrames = new WeakSet();
    const titleContainers = new WeakSet();
    for (const node of nodes) {
      if (!node.matches('h1,h2,h3,h4,[role="heading"]')) continue;
      for (let parent = node; parent; parent = parent.parentElement) {
        titleContainers.add(parent);
        if (parent === root) break;
      }
    }
    for (const node of nodes) {
      if (!node.matches('img,video,canvas,svg')) continue;
      const imageRect = rectangle(node);
      if (imageRect.width < 48 || imageRect.height < 38) continue;
      mediaFrames.add(node);
      // Preserve the thumbnail's box and its overlay containing block. Do not
      // freeze the result card or any text column to the old title's height.
      let parent = node.parentElement;
      for (let depth = 0; parent && parent !== root && depth < 4; depth++, parent = parent.parentElement) {
        if (parent.querySelector('h1,h2,h3,h4,[role="heading"]')) break;
        const frameRect = rectangle(parent);
        if (Math.abs(frameRect.width - imageRect.width) > 12 ||
            Math.abs(frameRect.height - imageRect.height) > 12) break;
        mediaFrames.add(parent);
      }
    }
    const styles = [], hiddenBranches = new WeakSet();
    let batchStart = performance.now();
    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      if (index && (index % 64 === 0 || performance.now() - batchStart >= 6)) {
        await yieldGenericGoogleLayoutV662();
        if (!root.isConnected) return false;
        batchStart = performance.now();
      }
      // A large hidden menu must not disable preservation for the entire page.
      // Its root's display:none is captured; descendants need no style reads.
      if (hiddenBranches.has(node.parentElement)) {
        hiddenBranches.add(node); styles.push(null); continue;
      }
      if (node.matches('script,style,link,meta,template')) { styles.push(null); continue; }
      const computed = view.getComputedStyle(node);
      const values = getGenericGoogleLayoutValuesV662(computed);
      // getComputedStyle returns pixel tracks even for a fluid CSS grid.
      if (computed.display === 'grid' || computed.display === 'inline-grid') {
        const tracks = node.computedStyleMap?.().get('grid-template-columns');
        if (tracks && String(tracks) !== 'none') values.push(['grid-template-columns', String(tracks)]);
      }
      if (computed.display === 'none') hiddenBranches.add(node);
      const positioned = /^(?:absolute|fixed)$/.test(computed.position);
      const media = mediaFrames.has(node) || node.matches('img,video,canvas,svg');
      const decoration = !node.childElementCount && !node.textContent.trim();
      // A collapsed panel still has offer text in the DOM. Changing its zero
      // height to auto exposes those offers and breaks price-row boundaries.
      const collapsed = computed.height === '0px' && /^(?:hidden|clip)$/.test(computed.overflowY);
      // Text heights remain flexible when a restored YouTube title grows.
      // Empty CSS icons/spacers, unlike text boxes, need their original height.
      values.push(['width', getGenericGoogleLayoutWidthV662(node, computed)]);
      values.push(['height', positioned || media || decoration || collapsed ? computed.height : 'auto']);
      // An empty absolute background may use height:100%, with an outline
      // sized to calc(100% + 2px) inside it. Keep these sizes tied to the
      // cloned card when its text reflows. A frozen pixel height paints over
      // the following gutter. Likewise, bottom-anchored edges need top:auto.
      if (!media && (positioned || decoration) && !node.textContent.trim()) {
        const authored = node.computedStyleMap?.();
        if (authored) {
          const height = String(authored.get('height'));
          const top = String(authored.get('top')), bottom = String(authored.get('bottom'));
          if (height.includes('%') || positioned && height === 'auto' && top !== 'auto' && bottom !== 'auto') {
            values.push(['height', height]);
          }
          if (positioned) values.push(['top', top], ['bottom', bottom]);
        }
      }
      if (!positioned && !media && !decoration && !collapsed) {
        values.push(['min-height', '0']);
        const clamped = Number.parseInt(computed.getPropertyValue('-webkit-line-clamp'), 10) > 0;
        if (titleContainers.has(node) && !clamped) values.push(['max-height', 'none']);
        if (/^(?:inline-)?grid$/.test(computed.display) && node.textContent.trim()) {
          const rows = computed.getPropertyValue('grid-template-rows');
          const tracks = rows.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/);
          // getComputedStyle resolves even authored auto tracks into pixels.
          // Preserve track count/names but let each text row grow with a newly
          // restored title. Media-only grids keep their original dimensions.
          if (tracks.length && tracks.every(track => /^(?:\d+(?:\.\d+)?|\.\d+)px$/.test(track))) {
            values.push(['grid-template-rows', rows.replace(/(?:\d+(?:\.\d+)?|\.\d+)px/g, 'auto')]);
          }
        }
      }
      // A viewport with out-of-flow artwork has no intrinsic content height.
      // Leave its height responsive when the source uses percentages or calc().
      if (!media && computed.position === 'relative' && /^(?:hidden|clip)$/.test(computed.overflowY) &&
          parseFloat(computed.height) > 0 && node.childElementCount && !titleContainers.has(node)) {
        const children = Array.from(node.children);
        if (children.some(child => view.getComputedStyle(child).position === 'absolute') &&
            children.every(child => {
              const style = view.getComputedStyle(child);
              return style.position === 'absolute' || style.display === 'none';
            })) {
          const authored = node.computedStyleMap?.().get('height');
          values.push(['height', authored && String(authored) !== 'auto' ? String(authored) : computed.height]);
        }
      }
      // Preserve the source's explicit tap area as a minimum. Longer labels
      // can still wrap and grow, including after a title has been restored.
      if (!positioned && !media && !decoration && !collapsed && !titleContainers.has(node) &&
          node.closest('a[href],button,[role="button"]') && parseFloat(computed.height) > 0) {
        const authored = node.computedStyleMap?.().get('height');
        const height = authored ? String(authored) : node.style.height;
        const minimum = computed.minHeight;
        if (/^[\d.]+px$/.test(height) && parseFloat(height) > 0) {
          const floor = minimum === 'auto' || minimum === '0px' ? height : 'max(' + height + ',' + minimum + ')';
          values.push(['min-height', view.CSS.supports('min-height', floor) ? floor : minimum]);
        } else if (minimum !== 'auto' && minimum !== '0px') {
          values.push(['min-height', minimum]);
        }
      }
      styles.push({
        values,
        pseudos: computed.display === 'none' ? [] : getGenericGoogleLayoutPseudosV662(node, view),
        hidden: node.hasAttribute('hidden'),
        ariaHidden: node.getAttribute('aria-hidden'),
      });
    }
    const currentNodes = [root, ...root.querySelectorAll('*')];
    if (!root.isConnected || currentNodes.length !== nodes.length || currentNodes.some((node, index) => node !== nodes[index])) return false;
    const backdrop = getGenericGoogleSourceBackdropV668(root, view, rectangle(root));
    genericGoogleLayoutSourcesV647.set(root, { nodes, styles, backdrop });
    return true;
  } catch {
    return false;
  } })();
}

function applyGenericGoogleLayoutV647(source, clone) {
  const snapshot = genericGoogleLayoutSourcesV647.get(source);
  if (!snapshot || !clone?.querySelectorAll) return false;
  const nodes = [clone, ...clone.querySelectorAll('*')];
  const currentSourceNodes = [source, ...source.querySelectorAll('*')];
  if (nodes.length !== snapshot.nodes.length || currentSourceNodes.length !== snapshot.nodes.length || nodes.some((node, i) =>
    currentSourceNodes[i] !== snapshot.nodes[i] ||
    node.localName !== snapshot.nodes[i].localName ||
    node.namespaceURI !== snapshot.nodes[i].namespaceURI)) return false;
  return (async () => {
  const scope = String(++genericGoogleLayoutScopeV662);
  const scopeSelector = `[data-generic-google-scope-v662="${scope}"]:is(#generic-google-layout-specificity-v662,*)`;
  const rules = [`${scopeSelector}::before,${scopeSelector}::after,${scopeSelector} *::before,${scopeSelector} *::after{content:none!important}`];
  let batchStart = performance.now();
  for (let i = 0; i < nodes.length; i++) {
    if (i && (i % 64 === 0 || performance.now() - batchStart >= 6)) {
      await yieldGenericGoogleLayoutV662(); batchStart = performance.now();
    }
    const node = nodes[i], entry = snapshot.styles[i];
    if (!entry) continue;
    for (const [property, value] of entry.values) node.style.setProperty(property, value, 'important');
    if (entry.hidden) node.setAttribute('hidden', '');
    if (entry.ariaHidden !== null) node.setAttribute('aria-hidden', entry.ariaHidden);
    if (entry.pseudos.length) {
      node.setAttribute(genericGoogleLayoutPseudoMarkV662, String(i));
      for (const { pseudo, values } of entry.pseudos) {
        const selector = i === 0 ? scopeSelector : `${scopeSelector} [${genericGoogleLayoutPseudoMarkV662}="${i}"]`;
        rules.push(`${selector}${pseudo}{${values.map(([property, value]) => `${property}:${value}!important;`).join('')}}`);
      }
    }
  }
  const stylesheet = clone.ownerDocument.createElement('style');
  stylesheet.setAttribute('data-generic-google-pseudo-style-v662', scope);
  stylesheet.textContent = rules.join('\n');
  clone.setAttribute('data-generic-google-scope-v662', scope);
  clone.appendChild(stylesheet);
  if (snapshot.backdrop) {
    clone.style.setProperty('background-color', snapshot.backdrop.color, 'important');
    if (snapshot.backdrop.local) genericGoogleSourceSurfacesV668.add(clone);
  }
  clone.setAttribute(genericGoogleLayoutMarkerV647, '1');
  genericGoogleLayoutClonesV647.add(clone);
  genericGoogleLayoutSourcesV647.delete(source);
  return true;
  })();
}

function getGenericGoogleLayoutRootsV647(root) {
  if (!root?.querySelectorAll) return [];
  const roots = root.hasAttribute?.(genericGoogleLayoutMarkerV647) ? [root] : [];
  roots.push(...root.querySelectorAll(`[${genericGoogleLayoutMarkerV647}="1"]`));
  return roots.filter(node => genericGoogleLayoutClonesV647.has(node));
}

function hasGenericGoogleLayoutV647(root) {
  if (!/^(?:www\.)?google\.[a-z.]+$/i.test(location.hostname) || location.pathname !== '/search') return false;
  return getGenericGoogleLayoutRootsV647(root).length > 0;
}

// Each organic result owns a source address and an external destination. Use
// that pair, not Google's choice of h3/div/ARIA heading or the page's node count,
// to find independent results. Only imported pages are ever painted below.
const genericGoogleBoundaryMarkV658 = 'data-generic-google-boundary-v658';
const genericGoogleMultipleResultsV658 = new WeakMap();

// Some mobile results show a site/channel name and a time in place of a URL.
// Accept that source only inside its own main heading link, paired with a small
// rendered favicon. A separate body link or sitelink cannot borrow this row.
function getGenericGoogleNamedSourceV663(anchor, title, identities, rendered) {
  if (!rendered || !title.matches('h1,h2,h3,h4,h5,h6,[role="heading"],[aria-level]')) return null;
  const view = anchor.ownerDocument.defaultView;
  for (const image of anchor.querySelectorAll('img')) {
    if (image.closest('[hidden],[inert],[aria-hidden="true"]') || title.contains(image) || !(image.compareDocumentPosition(title) & 4)) continue;
    const box = image.getBoundingClientRect(), imageStyle = view.getComputedStyle(image);
    if (box.width < 8 || box.width > 48 || box.height < 8 || box.height > 48 ||
        imageStyle.visibility !== 'visible' || Number.parseFloat(imageStyle.opacity || '1') === 0) continue;
    for (let node = image.parentElement; node && node !== anchor; node = node.parentElement) {
      if (node.contains(title) || node.querySelector('h1,h2,h3,h4,h5,h6,[role="heading"],[aria-level],button,[role="button"]')) break;
      const text = node.textContent.trim(), rect = node.getBoundingClientRect();
      if (text.length < 2) continue;
      if (text.length > 180 || rect.height > 80 || node.querySelectorAll('img').length !== 1) break;
      if (identities.some(source => node.contains(source.node))) break;
      if (rect.width > 0 && rect.height > 0 && view.getComputedStyle(node).visibility === 'visible') return node;
    }
  }
  return null;
}

// A displayed URL can be split by inline emphasis/wbr or followed by a PDF
// badge. Read only a short, URL-only inline row; a card, snippet, second source
// or linked heading must never become one source identity through textContent.
function getGenericGoogleInlineSourceTextV664(node, rendered) {
  const elements = [], parts = [];
  let visited = 0, badge = false, invalid = false;
  const read = (parent, depth) => {
    if (depth > 6) { invalid = true; return; }
    for (const child of parent.childNodes) {
      if (++visited > 40) { invalid = true; return; }
      if (child.nodeType === 3) {
        if (badge && child.textContent.trim()) { invalid = true; return; }
        parts.push(child.textContent);
        continue;
      }
      if (child.nodeType !== 1) continue;
      if (!/^(?:SPAN|WBR|B|STRONG|EM|I|SMALL)$/.test(child.tagName) ||
          child.matches('[hidden],[inert],[aria-hidden="true"],[role],[aria-level],[tabindex],[contenteditable]')) {
        invalid = true; return;
      }
      elements.push(child);
      if (!child.childElementCount && /^PDF$/i.test(child.textContent.trim())) {
        if (badge || !parts.join('').trim()) { invalid = true; return; }
        badge = true;
      } else read(child, depth + 1);
      if (invalid) return;
    }
  };
  read(node, 0);
  const text = parts.join('').trim();
  if (invalid || !/^(?:https?:\/\/|www\.)(?:[\p{L}\p{N}-]+\.)+[a-z]{2,}(?:[/:?#][^\s<>]*)?$/iu.test(text) ||
      (text.match(/https?:\/\//gi) || []).length > 1) return '';
  if (rendered) {
    const view = node.ownerDocument.defaultView;
    for (const element of [node, ...elements]) {
      const style = view.getComputedStyle(element);
      if (style.display === 'none' || style.visibility !== 'visible' || Number.parseFloat(style.opacity || '1') === 0) return '';
    }
  }
  return text;
}

function getGenericGoogleResultRecordsV658(root, rendered = false) {
  if (!root?.querySelectorAll) return { records: [], sources: [] };
  const excluded = 'script,style,template,nav,footer,[hidden],[inert],[aria-hidden="true"],g-scrolling-carousel,g-inner-card,[role="grid"],[role="listbox"],[role="tablist"],[role="dialog"],details,g-related-question';
  const heading = 'h1,h2,h3,h4,h5,h6,[role="heading"],[aria-level]';
  const hostOf = text => {
    const match = String(text || '').trim().match(/(?:^|\s)(?:https?:\/\/)?((?:[\p{L}\p{N}-]+\.)+[a-z]{2,})(?=$|[\s/:›»])/iu);
    return match?.[1].toLowerCase().replace(/^www\./, '') || '';
  };
  const sources = [];
  for (const node of root.querySelectorAll('cite,[data-dtld],span,div')) {
    if (node.closest(excluded) || node.matches(heading)) continue;
    const explicit = node.matches('cite,[data-dtld]');
    let text = (node.getAttribute('data-dtld') || node.textContent || '').trim();
    if (!text || text.length > 220 || node.querySelector(heading)) continue;
    const inlineURL = !explicit && node.childElementCount !== 0;
    if (inlineURL) text = getGenericGoogleInlineSourceTextV664(node, rendered);
    if (!text) continue;
    const host = hostOf(text);
    if (host) {
      if (rendered && (!node.getClientRects().length || root.ownerDocument.defaultView.getComputedStyle(node).visibility !== 'visible')) continue;
      sources.push({ node, host, explicitURL: /^(?:https?:\/\/|www\.)/i.test(text), inlineURL });
    }
  }
  // URL text is often nested in several spans. One source identity must not
  // become several results, nor prevent a result's wrapper from being found.
  const identities = sources.filter(source => !sources.some(other => {
    if (other === source) return false;
    // A valid joined URL owns its inline fragments, even when a suffix such as
    // "mple.com" happens to parse as another domain. Keep the narrowest complete
    // row rather than letting that fragment inflate the result's source count.
    if (other.inlineURL && !source.inlineURL && other.node.contains(source.node)) return true;
    const sameHost = other.host === source.host;
    // A displayed site name may itself be a different domain ("amazon.jp"
    // over "https://www.amazon.co.jp"). Two adjacent labels in a compact,
    // unlinked attribution row with only one explicit URL are one source.
    const label = source.node.parentElement;
    if (!source.explicitURL && other.explicitURL && !source.node.matches('cite,[data-dtld]') &&
        source.node.textContent.trim().toLowerCase() === source.host &&
        source.node.nextElementSibling?.contains(other.node) && label.childElementCount === 2 &&
        !label.querySelector('a[href],button,' + heading)) return true;
    // A source row can name the site by its base domain while displaying a
    // subdomain URL. Only the plain site-name label can yield to that URL; two
    // explicit URLs or separate source rows must keep their own identities.
    const siteNameForURL = !source.explicitURL && other.explicitURL && other.host.endsWith('.' + source.host);
    if (!sameHost && !siteNameForURL) return false;
    if (sameHost && source.node.contains(other.node)) return !source.inlineURL || other.inlineURL;
    // Some sites use their domain as the site name as well as the URL. Those
    // sibling labels are one identity when they share a source-only container.
    let common = source.node.parentElement;
    for (let depth = 0; common && common !== root && depth < 3; common = common.parentElement, depth++) {
      if (common.matches('a[href],' + heading) || common.querySelector('a[href],' + heading)) break;
      if (!common.contains(other.node)) continue;
      return other.explicitURL && !source.explicitURL || other.explicitURL === source.explicitURL && Boolean(source.node.compareDocumentPosition(other.node) & 4);
    }
    return false;
  }));
  const records = [];
  const used = new Set();
  for (const anchor of root.querySelectorAll('a[href]')) {
    if (anchor.closest(excluded)) continue;
    let url;
    try {
      url = new URL(anchor.getAttribute('href'), location.href);
      if (/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) && url.pathname === '/url') {
        url = new URL(url.searchParams.get('q') || url.searchParams.get('url') || '');
      }
    } catch { continue; }
    if (!/^https?:$/.test(url.protocol) || /^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname)) continue;
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    let title = anchor.matches(heading) ? anchor : anchor.querySelector(heading);
    if (!title) {
      // Mobile result titles can be plain text/div/span inside a link. A source
      // link alone is rejected by the source-before-title condition below.
      const candidates = [anchor, ...anchor.querySelectorAll('div,span')].filter(node => {
        const text = node.textContent.trim();
        return text.length >= 2 && text.length <= 500 && !hostOf(text) &&
          !node.closest('cite,[data-dtld]') && !node.querySelector('cite,[data-dtld]');
      });
      title = candidates[candidates.length - 1];
    }
    if (!title || title.textContent.trim().length < 2) continue;
    let source, unit = anchor;
    for (let depth = 0; unit && unit !== root && depth < 16; unit = unit.parentElement, depth++) {
      const owned = identities.filter(entry => unit.contains(entry.node) &&
        (entry.host === host || host.endsWith('.' + entry.host)) &&
        !entry.node.contains(title) && (entry.node.compareDocumentPosition(title) & 4));
      if (!owned.length) continue;
      source = owned[owned.length - 1];
      break;
    }
    if (!source) {
      const node = getGenericGoogleNamedSourceV663(anchor, title, identities, rendered);
      if (node) {
        source = { node, host, explicitURL: false };
        identities.push(source);
        unit = anchor;
      }
    }
    // A sitelink cannot borrow the source identity already owned by the main
    // result. Same-domain results with separate source rows remain separate.
    if (!source || used.has(source.node)) continue;
    used.add(source.node);
    records.push({ source: source.node, title, anchor, identity: unit });
  }
  if (rendered) {
    // A title can wrap its link, or the link can be a separate overlay in the
    // header. Flex ordering can also put the source after the title in the DOM.
    // In these cases verify a unique heading + destination in the source's own
    // header. Never search across the next result to borrow its link.
    const bySource = new Map(records.map(record => [record.source, record]));
    for (const source of identities) {
      const existing = bySource.get(source.node);
      if (existing && (existing.title.matches(heading) || existing.title.closest(heading))) continue;
      for (let unit = source.node.parentElement; unit && unit !== root; unit = unit.parentElement) {
        // A subsequent sitelink may already have borrowed this source by
        // walking up to the shared group. Only replace it with a heading/link
        // inside a *closer* source header, never a heading elsewhere in a card.
        if (existing && (existing.identity === unit || !existing.identity.contains(unit))) break;
        if (identities.some(other => other !== source && unit.contains(other.node))) break;
        const titles = [...unit.querySelectorAll(heading)].filter(title =>
          !title.closest(excluded) && title.textContent.trim().length >= 2 && title.getClientRects().length);
        if (!titles.length) continue;
        if (titles.length !== 1) break;
        const title = titles[0];
        const links = [...unit.querySelectorAll('a[href]')];
        if (unit.matches('a[href]')) links.unshift(unit);
        const matching = links.filter(anchor => {
          if (anchor.closest(excluded)) return false;
          try {
            let url = new URL(anchor.getAttribute('href'), location.href);
            if (/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) && url.pathname === '/url') {
              url = new URL(url.searchParams.get('q') || url.searchParams.get('url'));
            }
            const host = url.hostname.toLowerCase().replace(/^www\./, '');
            return /^https?:$/.test(url.protocol) && (host === source.host || host.endsWith('.' + source.host));
          } catch { return false; }
        });
        const anchor = matching.find(link => title.contains(link) || link.contains(title)) ||
          (matching.length === 1 && !matching[0].textContent.trim() ? matching[0] : null);
        if (anchor) {
          const record = { source: source.node, title, anchor, identity: unit, separateHeading: true };
          if (existing) Object.assign(existing, record);
          else records.push(record);
          used.add(source.node);
        }
        if (anchor || unit.querySelector('p,article')) break;
      }
    }
    records.sort((a, b) => a.source === b.source ? 0 : a.source.compareDocumentPosition(b.source) & 4 ? -1 : 1);
  }
  const counts = new WeakMap();
  // Count ALL source identities, including an unrecognized result. Promoting a
  // recognized card must never swallow a later result we failed to recognize.
  for (const { node } of identities) {
    for (let parent = node; parent && parent !== root; parent = parent.parentElement) {
      counts.set(parent, (counts.get(parent) || 0) + 1);
    }
  }
  for (const record of records) {
    let card = record.identity;
    while (card?.parentElement && card.parentElement !== root && counts.get(card.parentElement) === 1) card = card.parentElement;
    record.card = card;
  }
  return { records, sources: identities };
}

function hasGenericGoogleMultipleResultsV658(root) {
  const count = node => {
    if (!genericGoogleMultipleResultsV658.has(node)) {
      genericGoogleMultipleResultsV658.set(node, getGenericGoogleResultRecordsV658(node).records.length > 1);
    }
    return genericGoogleMultipleResultsV658.get(node);
  };
  if (count(root)) return true;
  // Also protect one child of a grouped organic block: otherwise rejecting the
  // shared wrapper merely makes the price heuristic rebuild its first child.
  for (let parent = root.parentElement, depth = 0; parent && depth < 8; parent = parent.parentElement, depth++) {
    if (parent.matches('#rso,#search,.generic-autopager-google-source-root,.generic-autopager-page')) break;
    if (parent.matches('.MjjYud,.g,[data-snhf]') && count(parent)) return true;
  }
  return false;
}

// Top-level mobile results can have transparent wrappers around one opaque
// result surface. Follow the known source/title ancestry, without scanning the
// subtree, so an already painted gutter is compared with the actual card face.
function getGenericGoogleResultSurfaceV660(record, root, rect, style) {
  const card = record.card, box = rect(card);
  const colored = color => color && color !== 'transparent' && !/^rgba\([^)]*,\s*0(?:\.0+)?\s*\)$/.test(color);
  for (let node = record.title; node && node !== root; node = node.parentElement) {
    const s = style(node), r = rect(node), color = s.backgroundColor;
    const alpha = /^rgba\(/.test(color) ? Number.parseFloat(color.slice(color.lastIndexOf(',') + 1)) : 1;
    if (node.contains(record.source) && colored(color) && alpha === 1 &&
        s.visibility === 'visible' && Number.parseFloat(s.opacity || '1') === 1 &&
        Math.abs(r.left - box.left) <= 1 && Math.abs(r.right - box.right) <= 1 &&
        Math.abs(r.top - box.top) <= 1 && Math.abs(r.bottom - box.bottom) <= 1) {
      return { node, color, coversCard: true };
    }
    if (node === card) break;
  }
  for (let node = card; node; node = node.parentElement) {
    const color = style(node).backgroundColor;
    if (colored(color)) return { node, color, coversCard: false };
  }
  return { node: null, color: 'rgb(255, 255, 255)', coversCard: false };
}

// This additional path only paints an existing small gap between independent
// direct children of the imported root. It neither joins grouped modules nor
// changes the box model, and refuses paint whose clipping/shadow is ambiguous.
function getGenericGoogleRootGapV660(root, previous, current, rect, style, surfaces) {
  const a = rect(previous), b = rect(current), height = b.top - a.bottom;
  const reject = reason => ({ accepted: false, reason, height });
  if (previous.parentElement !== root || current.parentElement !== root) return reject('root-branches');
  if (height < 2 || height > 16) return reject('root-gap-range');
  let sibling = previous.nextElementSibling;
  for (; sibling && sibling !== current; sibling = sibling.nextElementSibling) {
    if (sibling.matches('script,style,template')) continue;
    const r = rect(sibling), s = style(sibling);
    if (r.width > 0 && r.height > 0 && s.visibility === 'visible' && Number.parseFloat(s.opacity) !== 0) return reject('root-intervening-content');
  }
  if (sibling !== current) return reject('root-branches');
  if (!surfaces.get(previous)?.coversCard || !surfaces.get(current)?.coversCard) return reject('root-surface-unconfirmed');
  const currentStyle = style(current), previousShadow = style(previous).boxShadow;
  if (currentStyle.boxShadow && currentStyle.boxShadow !== 'none' ||
      previousShadow && previousShadow !== 'none' && !previous.hasAttribute(genericGoogleBoundaryMarkV658)) return reject('root-existing-shadow');
  if (['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].some(property => Number.parseFloat(currentStyle[property]) > 0)) return reject('root-rounded-box');
  const limit = root.closest('.generic-autopager-page') || root;
  for (let node = current; node; node = node.parentElement) {
    const s = style(node), r = rect(node);
    if ([s.transform, s.clipPath, s.maskImage, s.backgroundImage].some(value => value && value !== 'none')) return reject('root-paint-complexity');
    if (node !== current) {
      const clippedY = /^(?:hidden|clip|scroll|auto)$/.test(s.overflowY);
      const clippedX = /^(?:hidden|clip|scroll|auto)$/.test(s.overflowX);
      if (clippedY && (a.bottom < r.top + (Number.parseFloat(s.borderTopWidth) || 0) - 1 || b.top > r.bottom - (Number.parseFloat(s.borderBottomWidth) || 0) + 1) ||
          clippedX && (b.left < r.left + (Number.parseFloat(s.borderLeftWidth) || 0) - 1 || b.right > r.right - (Number.parseFloat(s.borderRightWidth) || 0) + 1)) return reject('root-ancestor-clipping');
    }
    if (node === limit) break;
  }
  return { accepted: true, reason: 'root-gap-eligible', height };
}

// The first-page ancestor backdrop is not proof that an imported gap is a
// visible separator. Use it only to retain an already contrasting gutter's
// color; weak, translucent or unrecognized colors still receive explicit paint.
function getGenericGoogleRootGapPaintV661(root, previous, current, rootGap, surfaces, style, fallbackColor, nativeColor) {
  const parse = color => {
    const match = String(color || '').match(/^rgba?\(([^)]+)\)$/i);
    if (!match) return null;
    const parts = match[1].trim().split(/[\s,/]+/);
    if (parts.length < 3 || parts.length > 4 || parts.some(value => !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value))) return null;
    const values = parts.map(Number), alpha = values.length === 4 ? values[3] : 1;
    if (values.slice(0, 3).some(value => value < 0 || value > 255) || alpha < 0 || alpha > 1) return null;
    const linear = values.slice(0, 3).map(value => {
      const channel = value / 255;
      return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    });
    return { alpha, luminance: linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722 };
  };
  const ratio = (a, b) => (Math.max(a.luminance, b.luminance) + .05) / (Math.min(a.luminance, b.luminance) + .05);
  const previousSurface = surfaces.get(previous), currentSurface = surfaces.get(current);
  const faces = [parse(previousSurface.color), parse(currentSurface.color)];
  let backgroundNode = null, backgroundColor = 'transparent', background = null;
  for (let node = root; node; node = node.parentElement) {
    const color = style(node).backgroundColor, parsed = parse(color);
    if (!color || color === 'transparent' || parsed?.alpha === 0) continue;
    backgroundNode = node; backgroundColor = color; background = parsed;
    break;
  }
  const contrast = background?.alpha === 1 && faces.every(face => face?.alpha === 1) ? faces.map(face => ratio(background, face)) : [];
  let color = fallbackColor, basis = 'theme-fallback';
  // This is a decorative-color choice, not an accessibility conformance rule
  // or an eligibility test. A failed comparison must never cancel root paint.
  // Preserve this gap's contrasting backdrop before borrowing a band color
  // from another result group in the same imported root.
  const sourceSurface = genericGoogleSourceSurfacesV668.has(backgroundNode);
  if (background?.alpha === 1 && contrast.length === 2 &&
      contrast.every(value => sourceSurface ? value > 1 : value >= 1.12)) {
    color = backgroundColor; basis = 'ancestor-background';
  }
  else if (nativeColor) { color = nativeColor; basis = 'native-band'; }
  // Keep the observed thin, hard outline of the previous opaque surface. Its
  // bottom edge already occupies part of the gap; paint the remaining space
  // without overwriting that edge or changing any existing shadow property.
  let edgeInset = 0;
  const surfaceNode = previousSurface.node;
  const outline = String(surfaceNode ? style(surfaceNode).boxShadow || '' : '').match(/^(rgba?\([^)]*\))\s+0px\s+0px\s+0px\s+(\d+(?:\.\d+)?)px$/i);
  if (outline) {
    const outlineColor = parse(outline[1]), spread = Number(outline[2]);
    let unclipped = outlineColor?.alpha === 1 && faces[0]?.alpha === 1 &&
      ratio(outlineColor, faces[0]) >= 1.12 && spread > 0 && spread <= 2 && spread < rootGap.height;
    for (let node = surfaceNode; unclipped && node && node !== root; node = node.parentElement) {
      const s = style(node);
      if (s.visibility !== 'visible' || Number.parseFloat(s.opacity || '1') !== 1 ||
          s.clipPath && s.clipPath !== 'none' || s.maskImage && s.maskImage !== 'none' ||
          s.transform && s.transform !== 'none' ||
          node !== surfaceNode && /^(?:hidden|clip|scroll|auto)$/.test(s.overflowY)) unclipped = false;
    }
    if (unclipped) edgeInset = spread;
  }
  return { color, basis, backgroundNode, backgroundColor, backgroundAlpha: background?.alpha ?? null,
    contrast, edgeInset, shadowHeight: rootGap.height - edgeInset };
}

// Some mobile result cards touch: the white separation is their own padding,
// not an external margin. Paint inside confirmed empty top padding instead of
// adding a border (which would move every following result and the scrollbar).
function getGenericGoogleTouchingPaintV664(root, previous, current, records, rect, style, surfaces, color, height) {
  const a = rect(previous), b = rect(current), gap = b.top - a.bottom;
  if (gap < -0.5 || gap > 1 || height < 2 || height > 12 ||
      previous.parentElement !== root || current.parentElement !== root ||
      !surfaces.get(previous)?.coversCard || !surfaces.get(current)?.coversCard) return null;
  let sibling = previous.nextElementSibling;
  for (; sibling && sibling !== current; sibling = sibling.nextElementSibling) {
    if (sibling.matches('script,style,template')) continue;
    const r = rect(sibling), s = style(sibling);
    if (r.width && r.height && s.visibility === 'visible' && Number.parseFloat(s.opacity || '1') !== 0) return null;
  }
  if (sibling !== current) return null;
  const record = records.find(entry => entry.card === current);
  const surface = surfaces.get(current).node;
  if (!record || !surface) return null;
  const limit = root.closest('.generic-autopager-page') || root;
  const complex = s => s.visibility !== 'visible' || Number.parseFloat(s.opacity || '1') !== 1 ||
    [s.transform, s.clipPath, s.maskImage, s.backgroundImage].some(value => value && value !== 'none') ||
    ['borderTopLeftRadius', 'borderTopRightRadius'].some(property => Number.parseFloat(s[property]) > 0);
  for (let node = surface; node; node = node.parentElement) {
    const s = style(node), box = rect(node);
    if (complex(s)) return null;
    if (/^(?:hidden|clip|scroll|auto)$/.test(s.overflowY) &&
        (b.top < box.top + (Number.parseFloat(s.borderTopWidth) || 0) - 0.5 ||
         b.top + height > box.bottom - (Number.parseFloat(s.borderBottomWidth) || 0) + 0.5) ||
        /^(?:hidden|clip|scroll|auto)$/.test(s.overflowX) &&
        (b.left < box.left + (Number.parseFloat(s.borderLeftWidth) || 0) - 0.5 ||
         b.right > box.right - (Number.parseFloat(s.borderRightWidth) || 0) + 0.5)) return null;
    if (node === limit) break;
  }
  // The background surface and a transparent inner copy can have the same
  // rectangle. Choose a box that actually owns the empty padding, never the
  // title/source row itself or a box smaller than the result.
  for (let node = record.title.parentElement; node && current.contains(node); node = node.parentElement) {
    const r = rect(node), s = style(node);
    if (Math.abs(r.left - b.left) > 0.5 || Math.abs(r.right - b.right) > 0.5 ||
        Math.abs(r.top - b.top) > 0.5 || Math.abs(r.bottom - b.bottom) > 0.5 ||
        Number.parseFloat(s.paddingTop) < height || !node.contains(record.source)) continue;
    let unsafe = false;
    for (let inner = node; inner && inner !== surface; inner = inner.parentElement) {
      if (complex(style(inner))) { unsafe = true; break; }
    }
    if (unsafe) continue;
    if ((Number.parseFloat(s.borderTopWidth) || 0) > 0 ||
        [s.transform, s.clipPath, s.maskImage, s.backgroundImage].some(value => value && value !== 'none')) continue;
    const shadow = s.boxShadow && s.boxShadow !== 'none' ? s.boxShadow : '';
    // Do not repaint a pre-existing inset divider or an arbitrary card glow.
    // The familiar thin hard outer outline can coexist without pixel changes.
    if (shadow && !/^rgba?\([^)]*\)\s+0px\s+0px\s+0px\s+(?:1(?:\.\d+)?|2)px$/i.test(shadow)) continue;
    const contentTop = b.top + height;
    if (rect(record.source).top < contentTop - 0.5 || rect(record.title).top < contentTop - 0.5) continue;
    // Whitespace is established from the box model AND rendered children.
    // Negative margins, positioned decorations and direct text invalidate it.
    if ([...node.childNodes].some(child => child.nodeType === 3 && child.textContent.trim())) continue;
    if ([...node.children].some(child => {
      if (child.matches('script,style,template')) return false;
      const box = rect(child), css = style(child);
      return box.width > 0 && box.height > 0 && css.visibility === 'visible' &&
        Number.parseFloat(css.opacity || '1') !== 0 && box.top < contentTop - 0.5;
    })) continue;
    const pseudos = ['::before', '::after'].map(pseudo => node.ownerDocument.defaultView.getComputedStyle(node, pseudo));
    if (pseudos.some(p => p && p.content && !/^(?:none|normal)$/.test(p.content) && p.display !== 'none')) continue;
    return { node, color, insetHeight: height, originalShadow: shadow };
  }
  return null;
}

// Some mobile groups alternate heading links and description blocks directly
// on a single surface. There is no per-result card: a heading-to-heading
// measurement includes the previous description and is not a boundary gap.
// Identify the start of the next independent result without moving any links,
// snippets, thumbnails, ratings or controls out of their original parents.
const genericGoogleGroupEdgeV667 = 'data-generic-google-group-edge-v667';
function getGenericGoogleGroupEdgeV667(root, previous, current, sources, rect, style, visible) {
  const protectedGroup = 'g-scrolling-carousel,g-inner-card,g-related-question,details,nav,aside,[role="grid"],[role="listbox"],[role="tablist"],[role="dialog"],[data-attrid],[itemtype*="Product"]';
  if (previous.source.closest(protectedGroup) || current.source.closest(protectedGroup)) return null;
  let group = current.source.parentElement;
  while (group && !group.contains(previous.source)) group = group.parentElement;
  if (!group || group === previous.source || group === current.source || !root.contains(group)) return null;
  const layout = style(group);
  const column = layout.display === 'flex' && layout.flexDirection === 'column' &&
    !(Number.parseFloat(layout.rowGap) > 0);
  if (!column && !['block', 'flow-root'].includes(layout.display)) return null;
  const branch = source => {
    let node = source;
    while (node.parentElement !== group) node = node.parentElement;
    return node;
  };
  const first = branch(previous.source), next = branch(current.source);
  if (first === next || current.source.closest('[' + genericGoogleBoundaryMarkV658 + ']') ||
      !first.contains(previous.title) || !next.contains(current.title) ||
      !first.contains(previous.anchor) || !next.contains(current.anchor) ||
      sources.some(({ node }) => node !== current.source && next.contains(node) ||
        node !== previous.source && first.contains(node))) return null;
  const g = rect(group), a = rect(first), b = rect(next), width = rect(root).width;
  if (g.width < width * .80 || a.width < width * .75 || b.width < width * .75 ||
      Math.abs(a.left - b.left) > 12 || Math.abs(a.right - b.right) > 12 || a.bottom > b.top + 1 ||
      b.top <= rect(previous.title).bottom || !/^(?:block|flow-root|flex|grid)$/.test(style(next).display) ||
      !/^(?:static|relative)$/.test(style(next).position)) return null;

  let tail = first, separateBody = false;
  for (let node = first.nextElementSibling; node && node !== next; node = node.nextElementSibling) {
    if (!visible(node) || node.matches('style,script,template')) continue;
    if (node.matches(protectedGroup) || node.querySelector(protectedGroup) ||
        node.matches('h1,h2,h3,h4,[role="heading"]') || node.querySelector('h1,h2,h3,h4,[role="heading"]') ||
        sources.some(source => node.contains(source.node))) return null;
    const box = rect(node);
    if (box.top < a.bottom - 1 || box.bottom > b.top + 1) return null;
    if (node.textContent.trim() || node.querySelector('img,video')) {
      separateBody = true;
      tail = node;
    }
  }
  // Independently framed results can also be missed when their native edge
  // is just a hairline. Require both real mobile attribution menus in that
  // case. Ordinary rounded cards, lists of sitelinks and rich modules keep
  // their own treatment.
  const menu = 'button[aria-haspopup],[role="button"][aria-haspopup],[aria-label*="この検索結果"],[aria-label*="この結果"],[aria-label*="このサイト"],[aria-label*="About this result" i],[aria-label*="More options" i]';
  if (separateBody && (a.bottom - Math.max(rect(previous.title).bottom, rect(previous.source).bottom) >
    24 + (Number.parseFloat(style(first).paddingBottom) || 0) || first.querySelector('p,blockquote,figure,ul,ol'))) return null;
  if (!separateBody && (b.top - a.bottom > 1 ||
      !current.separateHeading && !previous.separateHeading && !(next.querySelector(menu) && first.querySelector(menu)))) return null;
  if (b.top - rect(tail).bottom > 24 || !visible(current.source) || !visible(current.title) ||
      !visible(previous.source) || !visible(previous.title)) return null;
  // Use only actual top padding for overlap. Account for media or controls
  // positioned outside that padding (e.g. a thumbnail in the right column).
  let clear = Math.min(Number.parseFloat(style(next).paddingTop) || 0, rect(current.source).top - b.top, rect(current.title).top - b.top);
  if (clear > 0) for (const child of next.querySelectorAll('img,svg,video,canvas,button,[role="button"]')) {
    if (visible(child)) clear = Math.min(clear, rect(child).top - b.top);
  }
  return { next, group, tail, top: b.top, bottom: rect(tail).bottom, left: b.left, right: b.right, padding: clear };
}

function repairGenericGoogleResultBoundariesV658(page) {
  if (!page?.isConnected || !/^(?:www\.)?google\.[a-z.]+$/i.test(location.hostname) || location.pathname !== '/search') return;
  const root = page.querySelector('.generic-autopager-google-source-root');
  if (!root) return;
  const view = root.ownerDocument.defaultView;
  const rootRect = root.getBoundingClientRect();
  if (rootRect.width < 120 || rootRect.width > 900) return;
  const rectangles = new WeakMap(), styles = new WeakMap();
  const rect = node => {
    if (!rectangles.has(node)) rectangles.set(node, node.getBoundingClientRect());
    return rectangles.get(node);
  };
  const style = node => {
    if (!styles.has(node)) styles.set(node, view.getComputedStyle(node));
    return styles.get(node);
  };
  const colored = color => color && color !== 'transparent' && !/^rgba\([^)]*,\s*0(?:\.0+)?\s*\)$/.test(color);
  const visible = node => node && rect(node).width > 0 && rect(node).height > 0 &&
    style(node).visibility === 'visible' && Number.parseFloat(style(node).opacity) !== 0;
  const background = node => {
    for (let n = node; n; n = n.parentElement) if (colored(style(n).backgroundColor)) return style(n).backgroundColor;
    return 'rgb(255, 255, 255)';
  };
  const { records: recognized, sources } = getGenericGoogleResultRecordsV658(root, true);
  const records = recognized.filter(record =>
    record.card && record.card !== record.anchor && visible(record.card) && visible(record.title) && visible(record.source) &&
    rect(record.card).width >= rootRect.width * 0.75);
  const cards = records.map(record => record.card), surfaces = new WeakMap();
  for (const record of records) surfaces.set(record.card, getGenericGoogleResultSurfaceV660(record, root, rect, style));
  if (recognized.length < 2) return;
  const surface = cards.length ? surfaces.get(cards[0]).color : background(root);
  const bands = [];
  const inspected = new Set();
  const addBand = (top, bottom, left, right, color) => {
    const height = bottom - top;
    if (height >= 1 && height <= 16 && right - left >= rootRect.width * 0.75 && colored(color) && color !== surface) {
      bands.push({ top, bottom, left, right, height, color });
    }
  };
  const inspect = node => {
    if (!node || node === root || inspected.has(node) || node.matches('script,style,template')) return;
    inspected.add(node);
    if (!visible(node)) return;
    const r = rect(node), s = style(node);
    if (r.width < rootRect.width * 0.75) return;
    for (const edge of ['top', 'bottom']) {
      const size = Number.parseFloat(s.getPropertyValue(`border-${edge}-width`)) || 0;
      if (!/^(?:none|hidden)$/.test(s.getPropertyValue(`border-${edge}-style`))) {
        addBand(edge === 'top' ? r.top : r.bottom - size, edge === 'top' ? r.top + size : r.bottom, r.left, r.right, s.getPropertyValue(`border-${edge}-color`));
      }
    }
    if (!node.textContent.trim()) addBand(r.top, r.bottom, r.left, r.right, s.backgroundColor);
    for (const pseudo of ['::before', '::after']) {
      const p = view.getComputedStyle(node, pseudo);
      if (!/^(?:"\s*"|'\s*')$/.test(p.content) || p.display === 'none' || p.visibility !== 'visible' || Number.parseFloat(p.opacity) === 0) continue;
      const px = property => Number.parseFloat(p.getPropertyValue(property)) || 0;
      const height = Math.max(px('height'), px('min-height')) + (p.boxSizing === 'border-box' ? 0 : px('border-top-width') + px('border-bottom-width') + px('padding-top') + px('padding-bottom'));
      if (height < 1 || height > 16) continue;
      const width = /px$/.test(p.width) ? px('width') : r.width;
      const absolute = /^(?:absolute|fixed)$/.test(p.position);
      const left = r.left + (absolute ? px('left') : Number.parseFloat(s.paddingLeft) || 0) + px('margin-left');
      const top = absolute ? (p.top !== 'auto' ? r.top + px('top') : r.bottom - px('bottom') - height) :
        pseudo === '::before' ? r.top + (Number.parseFloat(s.borderTopWidth) || 0) + (Number.parseFloat(s.paddingTop) || 0) :
          r.bottom - (Number.parseFloat(s.borderBottomWidth) || 0) - (Number.parseFloat(s.paddingBottom) || 0) - height;
      if (colored(p.backgroundColor)) addBand(top, top + height, left, left + width, p.backgroundColor);
      else {
        addBand(top, top + px('border-top-width'), left, left + width, p.borderTopColor);
        addBand(top + height - px('border-bottom-width'), top + height, left, left + width, p.borderBottomColor);
      }
    }
  };
  // Only inspect result edges and adjacent decorative siblings. A large hidden
  // subtree cannot disable the repair or trigger a whole-page style walk.
  for (const card of cards) {
    if (surfaces.get(card).coversCard) inspect(surfaces.get(card).node);
    for (let node = card; node && node !== root; node = node.parentElement) {
      inspect(node); inspect(node.previousElementSibling); inspect(node.nextElementSibling);
    }
    for (const edge of ['firstElementChild', 'lastElementChild']) {
      let node = card;
      for (let depth = 0; node && depth < 6; depth++, node = node[edge]) inspect(node);
    }
  }
  const groupEdges = [];
  for (let index = 1; index < recognized.length; index++) {
    const current = recognized[index];
    if (current.source.closest('[' + genericGoogleGroupEdgeV667 + ']')) continue;
    const edge = getGenericGoogleGroupEdgeV667(root, recognized[index - 1], current, sources, rect, style, visible);
    if (edge) {
      groupEdges.push({ current, edge });
      for (const node of [edge.next, edge.next.parentElement, edge.next.previousElementSibling]) inspect(node);
    }
  }
  const thickBand = bands.find(band => band.height >= 4 && band.height <= 12);
  const native = thickBand || bands[0];
  const rgb = surface.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [255, 255, 255];
  const color = native?.color || (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722 < 128 ? 'rgb(60, 64, 67)' : 'rgb(232, 234, 237)');
  const height = native?.height || 6;
  const missing = [];
  const groupStarts = new Set();
  for (const { current, edge } of groupEdges) {
    // Look at the tail of the preceding description, not its heading. A
    // 1px video or source outline is not the full mobile result divider.
    const atEdge = bands.filter(band => band.left <= edge.left + 8 && band.right >= edge.right - 8 &&
      band.top >= edge.bottom - 12 && band.bottom <= edge.top + Math.max(12, Math.min(edge.padding, 24)));
    if (atEdge.some(band => band.height >= 4)) continue;
    groupStarts.add(current.source);
    const size = thickBand?.height || 6;
    const gap = edge.top - edge.bottom;
    if (gap >= 2) {
      // With separate heading/body siblings the tail can have a margin too.
      // A matching shadow occupies only that existing space; a contrasting
      // native gutter remains its original color and thickness.
      const faces = new WeakMap();
      for (const node of [edge.tail, edge.next]) faces.set(node, { node, color: background(node) });
      const paint = getGenericGoogleRootGapPaintV661(edge.group, edge.tail, edge.next,
        { height: Math.min(size, gap) }, faces, style, color, thickBand?.color);
      if (paint.basis !== 'ancestor-background' && (!style(edge.next).boxShadow || style(edge.next).boxShadow === 'none')) {
        missing.push({ current: edge.next, paint });
      }
      continue;
    }
    const stripe = root.ownerDocument.createElement('div');
    stripe.setAttribute('aria-hidden', 'true');
    // Existing clear space above the attribution can host the band with
    // zero change to the following content's position. If there is no room,
    // reserve its height once, synchronously before the first visible paint.
    const precedingLine = atEdge.find(band => band.height < 4 && Math.abs(band.bottom - edge.top) < .5);
    const leadingLine = atEdge.find(band => band.height < 4 && Math.abs(band.top - edge.top) < .5);
    const previousWidth = precedingLine?.height || 0;
    const overlap = Math.min(size, Math.max(0, edge.padding, previousWidth + (leadingLine?.height || 0)));
    stripe.style.cssText = 'all:initial!important;display:block!important;position:relative!important;flex:none!important;align-self:stretch!important;z-index:1!important;pointer-events:none!important;' +
      'height:' + size + 'px!important;top:-' + previousWidth + 'px!important;margin-bottom:-' + overlap + 'px!important;background-color:' + color + '!important';
    missing.push({ edge, stripe });
  }
  for (let i = 1; i < cards.length; i++) {
    const previous = cards[i - 1], current = cards[i];
    if (current.hasAttribute(genericGoogleBoundaryMarkV658) || groupStarts.has(records[i].source) ||
        records[i].source.closest('[' + genericGoogleGroupEdgeV667 + ']')) continue;
    const a = rect(previous), b = rect(current);
    if (a.bottom > b.top + 1 || b.top - a.bottom > 120 || Math.abs(a.left - b.left) > 12 || Math.abs(a.right - b.right) > 12) continue;
    let common = previous.parentElement;
    while (common && !common.contains(current)) common = common.parentElement;
    if (!common) continue;
    let rootGap = common === root ? getGenericGoogleRootGapV660(root, previous, current, rect, style, surfaces) : null;
    let touchingPaint = null;
    if (rootGap && !rootGap.accepted) {
      if (rootGap.reason === 'root-gap-range') touchingPaint = getGenericGoogleTouchingPaintV664(root, previous, current, records, rect, style, surfaces, color, height);
      if (!touchingPaint) continue;
      rootGap = null;
    }
    // The same independent white surfaces and small margins also occur inside
    // a grouped result wrapper. Background-string inequality did not establish
    // a visible separator there either. Reuse the validated gap-only paint so
    // its existing spacing/outline are preserved instead of adding a border.
    if (!rootGap && !touchingPaint && previous.parentElement === common && current.parentElement === common) {
      const groupedGap = getGenericGoogleRootGapV660(common, previous, current, rect, style, surfaces);
      if (groupedGap.accepted) rootGap = groupedGap;
    }
    const exists = bands.some(band => band.left <= Math.max(a.left, b.left) + 8 && band.right >= Math.min(a.right, b.right) - 8 &&
      band.top >= a.bottom - 24 && band.bottom <= b.top + 24);
    if (exists) continue;
    if (!rootGap && b.top - a.bottom >= 2 && background(common) !== background(previous) && background(common) !== background(current)) continue;
    // A border belongs to the existing result box, so no empty synthetic node
    // can be removed by Google cleanup and no repeated pass can append a copy.
    const currentStyle = style(current);
    if ((Number.parseFloat(currentStyle.borderTopWidth) || 0) > 0 && colored(currentStyle.borderTopColor) && currentStyle.borderTopColor !== surface) continue;
    const paint = touchingPaint || (rootGap ? getGenericGoogleRootGapPaintV661(common, previous, current, rootGap, surfaces, style, color, native?.color) : null);
    missing.push({ current, paint });
  }
  for (const { current, paint, edge, stripe } of missing) {
    if (edge) {
      edge.next.before(stripe);
      edge.next.setAttribute(genericGoogleGroupEdgeV667, '1');
      continue;
    }
    // An outer, zero-blur shadow is clipped inside the border box. Its only
    // visible portion fills this existing gap; margins and heights stay intact.
    if (paint?.insetHeight) paint.node.style.setProperty('box-shadow', `inset 0px ${paint.insetHeight}px 0px 0px ${paint.color}${paint.originalShadow ? ', ' + paint.originalShadow : ''}`, 'important');
    else if (paint) current.style.setProperty('box-shadow', `0px -${paint.shadowHeight}px 0px 0px ${paint.color}`, 'important');
    else current.style.setProperty('border-top', `${height}px solid ${color}`, 'important');
    current.setAttribute(genericGoogleBoundaryMarkV658, '1');
  }
}
// Prepare only a detached Google result page. Finished titles are published
// once; a slow/failed resolver leaves Google's original visible title intact.
const genericGoogleTitleDeadlineV663 = 2200;

function collectGenericGoogleTitlesV666(root, parseVideo) {
  const jobs = [], seen = new Set();
  for (const anchor of root.querySelectorAll('a[href]')) {
    const video = parseVideo(anchor.getAttribute('href') || anchor.href);
    if (!video) continue;
    let card = anchor;
    for (let depth = 0; card && card !== root && depth < 9 && !card.querySelector?.('h3,[role="heading"]'); depth++) card = card.parentElement;
    if (!card || card === root) continue;
    const title = card.querySelector('h3') || [...card.querySelectorAll('[role="heading"]')].find(node => {
      const level = Number(node.getAttribute('aria-level') || 0);
      return !level || level >= 2;
    });
    if (!title || seen.has(title)) continue;
    seen.add(title);
    jobs.push({ title, video });
  }
  return jobs;
}

function genericGoogleTitleIdentityV666(video) {
  if (video?.videoId) return 'id:' + video.videoId;
  if (video?.canonicalUrl) return 'url:' + video.canonicalUrl;
  return '';
}

// Start the existing cached resolver while the source frame is still being
// hydrated. This never edits the source or a subsequently displayed title.
function primeGenericGoogleTitlesV666(root, parseVideo, resolveTitle) {
  const route = genericGoogleTailRouteV663();
  if (!root?.querySelectorAll || !root.isConnected || !route) return;
  const startedAt = performance.now(), jobs = collectGenericGoogleTitlesV666(root, parseVideo);
  const preparation = { startedAt, titles: new Map() };
  if (!jobs.length) return preparation;
  let cursor = 0, closed = false;
  const timer = window.setTimeout(() => { closed = true; }, genericGoogleTitleDeadlineV663);
  const active = () => !closed && root.isConnected && genericGoogleTailRouteV663() === route &&
    performance.now() - startedAt < genericGoogleTitleDeadlineV663;
  const workers = Array.from({ length: Math.min(3, jobs.length) }, async () => {
    while (active() && cursor < jobs.length) {
      const job = jobs[cursor++];
      try {
        const text = await resolveTitle(job.video), identity = genericGoogleTitleIdentityV666(job.video);
        if (active() && identity && text) preparation.titles.set(identity, text);
      } catch (_) { /* The original Google title remains available. */ }
    }
  });
  const finish = () => { closed = true; window.clearTimeout(timer); };
  Promise.all(workers).then(finish, finish);
  return preparation;
}

async function prepareGenericGoogleTitlesV663(root, parseVideo, resolveTitle, applyTitle, options = {}) {
  if (!root?.querySelectorAll || root.isConnected || !genericGoogleTailRouteV663()) return;
  const startedAt = options.preparation?.startedAt ?? options.startedAt;
  const elapsed = Number.isFinite(startedAt) ? Math.max(0, performance.now() - startedAt) : 0;
  const remaining = Math.max(0, genericGoogleTitleDeadlineV663 - elapsed);
  const responsive = typeof options.shouldYield === 'function';
  const shouldYield = () => {
    try { return responsive && options.shouldYield(); }
    catch (_) { return false; }
  };
  const jobs = collectGenericGoogleTitlesV666(root, parseVideo).filter(job => {
    const text = options.preparation?.titles?.get(genericGoogleTitleIdentityV666(job.video));
    if (!text) return true;
    if (root.contains(job.title)) applyTitle(job.title, text);
    return false;
  });
  // Completed source-frame work is ready synchronously, even when the reader
  // needs this page now. Only unresolved titles participate in the wait below.
  if (!remaining || shouldYield()) return;
  if (!jobs.length) return;
  let cursor = 0, closed = false, timer = 0, poll = 0, releaseUrgent;
  const urgent = new Promise(resolve => { releaseUrgent = resolve; });
  const checkUrgent = () => {
    if (!closed && shouldYield()) { closed = true; releaseUrgent(); }
  };
  const pollUrgent = () => {
    if (closed) return;
    checkUrgent();
    if (!closed) poll = window.setTimeout(pollUrgent, 50);
  };
  if (responsive) {
    window.addEventListener('scroll', checkUrgent, { passive: true });
    poll = window.setTimeout(pollUrgent, 50);
  }
  const completed = [];
  const settled = Promise.all(Array.from({ length: Math.min(3, jobs.length) }, async () => {
    while (!closed && !shouldYield() && cursor < jobs.length) {
      const job = jobs[cursor++];
      try {
        const text = await resolveTitle(job.video);
        if (!closed && text) completed.push({ title: job.title, text });
      } catch (_) { /* Keep the Google title if this video's resolver fails. */ }
    }
  }));
  try {
    await Promise.race([settled, urgent, new Promise(resolve => {
      timer = window.setTimeout(resolve, remaining);
    })]);
  } finally {
    closed = true;
    window.clearTimeout(timer);
    window.clearTimeout(poll);
    if (responsive) window.removeEventListener('scroll', checkUrgent);
  }
  // Requests can settle after the shared deadline. They can still populate the
  // existing resolver cache, but no continuation may rewrite a displayed page.
  if (root.isConnected) return;
  for (const { title, text } of completed) if (root.contains(title)) applyTitle(title, text);
}

const genericGoogleTailStatesV663 = new WeakMap();
const genericGoogleActiveTailsV663 = new Set();
let genericGoogleTailLifecycleV663 = false;
const genericGoogleTailSelectorV663 = '#botstuff,#bres,#brs,#foot,#footer,footer,[role="contentinfo"]';
const genericGoogleRelatedLabelV663 = /^(?:他の人はこちらも検索|関連する検索|関連検索|People also search for|Related searches)$/i;

function genericGoogleTailRouteV663() {
  try {
    const url = new URL(location.href);
    if (!/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) || url.pathname !== '/search' || url.searchParams.get('udm') === '50') return '';
    return genericGoogleNextIdentityV663(url.href, true);
  } catch (_) { return ''; }
}

function genericGoogleNextIdentityV663(value, page = false) {
  try {
    const url = new URL(value, location.href);
    if (url.origin !== location.origin || url.pathname !== '/search') return '';
    const filters = new URLSearchParams();
    for (const [key, value] of url.searchParams) {
      if (['q', 'tbm', 'udm', 'tbs', 'lr', 'cr', 'gl', 'safe', 'filter', 'nfpr', 'num'].includes(key) ||
          key.startsWith('as_') || (page && key === 'start')) filters.append(key, value);
    }
    filters.sort();
    return JSON.stringify([url.origin, url.pathname, filters.toString()]);
  } catch (_) { return ''; }
}

function genericGoogleTailExternalV663(link) {
  try {
    if (link.getAttribute('href')?.includes('/goto') && genericGoogleGotoDestination(link, link.ownerDocument.URL)) return true;
    let url = new URL(link.getAttribute('href'), location.href);
    if (/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) && url.pathname === '/url') {
      url = new URL(url.searchParams.get('q') || url.searchParams.get('url') || '', location.href);
    }
    return /^https?:$/.test(url.protocol) && !/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname);
  } catch (_) { return false; }
}

function genericGoogleTailHasResultV663(node) {
  for (const heading of node.querySelectorAll('h3,[role="heading"],[aria-level]')) {
    const link = heading.closest('a[href]') || heading.querySelector('a[href]');
    if (!link) continue;
    if (genericGoogleTailExternalV663(link)) return true;
  }
  // Mobile results can use plain div titles. An explicit source address plus
  // an external text destination protects a shared wrapper without guessing
  // that every footer link is a search result.
  if (node.querySelector('cite,[data-dtld]') && [...node.querySelectorAll('a[href]')].some(link =>
    link.textContent.trim().length >= 2 && genericGoogleTailExternalV663(link))) return true;
  return false;
}

function genericGoogleTailScopesV663(target) {
  const scopes = [];
  const add = node => {
    if (!node.matches('.generic-autopager-page,script,style,link,template,#generic-autopager-status-v2,#generic-autopager-sentinel')) scopes.push(node);
  };
  // Imported sections grow throughout the session. Inspect the original
  // children and the following siblings of their ancestry, never their pages.
  for (const node of target.children) add(node);
  for (let node = target; node && node !== document.body; node = node.parentElement) {
    for (let sibling = node.nextElementSibling; sibling; sibling = sibling.nextElementSibling) add(sibling);
  }
  return scopes;
}

function genericGoogleTailNodesV663(scope, target, selector) {
  const roots = scope === document ? genericGoogleTailScopesV663(target) : [scope];
  const nodes = new Set();
  for (const root of roots) {
    if (root.matches?.(selector)) nodes.add(root);
    for (const node of root.querySelectorAll(selector)) nodes.add(node);
  }
  return [...nodes];
}

function genericGoogleManualNextV663(target, nextURL) {
  const expected = nextURL && genericGoogleNextIdentityV663(nextURL, true);
  if (!expected) return [];
  return genericGoogleTailNodesV663(document, target, 'a[href]').filter(link => {
    if (link.closest('.generic-autopager-page,header,form,[role="dialog"],[role="listbox"]')) return false;
    // Japanese-UI forcing and tracking parameters do not change which result
    // page a native next link opens. Query/mode/start still have to agree.
    return genericGoogleNextIdentityV663(link.getAttribute('href'), true) === expected;
  });
}

function collectGenericGoogleTailsV663(scope, target, nextURL = '') {
  const candidates = new Set();
  const live = scope === document;
  const accept = node => {
    if (!node || node === target || node.contains(target) || /^(?:HTML|BODY|MAIN)$/.test(node.tagName) ||
        node.matches('#rso,#search,[role="main"],.generic-autopager-page,.generic-autopager-google-source-root') ||
        node.closest('header,form,[role="dialog"],[role="listbox"],.generic-autopager-divider') ||
        live && node.closest('.generic-autopager-page') || genericGoogleTailHasResultV663(node)) return false;
    if (live && !target.contains(node) && !(target.compareDocumentPosition(node) & 4)) return false;
    return true;
  };
  for (const node of genericGoogleTailNodesV663(scope, target, genericGoogleTailSelectorV663)) if (accept(node)) candidates.add(node);
  for (const heading of genericGoogleTailNodesV663(scope, target, 'h2,h3,[role="heading"],[aria-level]')) {
    if (!genericGoogleRelatedLabelV663.test((heading.textContent || '').replace(/\s+/g, ' ').trim())) continue;
    for (let node = heading.parentElement, depth = 0; node && node !== target && depth < 6; node = node.parentElement, depth++) {
      if (!accept(node) || node.querySelectorAll('*').length > 240 || node.textContent.length > 3500) break;
      const links = [...node.querySelectorAll('a[href]')];
      if (links.length < 2 || links.length > 30) continue;
      const searches = links.filter(link => {
        try {
          const url = new URL(link.getAttribute('href'), location.href);
          return /^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) && url.pathname === '/search' && url.searchParams.has('q');
        } catch (_) { return false; }
      });
      if (searches.length === links.length) { candidates.add(node); break; }
    }
  }
  if (live && nextURL) for (const link of genericGoogleManualNextV663(target, nextURL)) {
    const node = link.closest('nav,[role="navigation"],.pagination,.pager') || link;
    if (accept(node)) candidates.add(node);
  }
  return [...candidates].filter(node => ![...candidates].some(other => other !== node && other.contains(node)));
}

function cleanGenericGoogleImportedTailV663(root) {
  if (!root?.querySelectorAll || root.isConnected || !genericGoogleTailRouteV663()) return;
  for (const node of collectGenericGoogleTailsV663(root, root)) node.remove();
}

function restoreGenericGoogleTailV663(state) {
  for (const [node, saved] of state.hidden) {
    if (saved.value) node.style.setProperty('display', saved.value, saved.priority);
    else node.style.removeProperty('display');
    if (!saved.hadStyle && !node.getAttribute('style')) node.removeAttribute('style');
  }
  state.hidden.clear();
}

function restoreGenericGoogleManualV663(state) {
  for (const [link, saved] of state.manual) {
    if (saved.lastHref !== null && link.getAttribute('href') === saved.lastHref) {
      if (saved.href === null) link.removeAttribute('href');
      else link.setAttribute('href', saved.href);
    }
    if (saved.lastDisplay && link.style.getPropertyValue('display') === 'none' && link.style.getPropertyPriority('display') === 'important') {
      if (saved.display) link.style.setProperty('display', saved.display, saved.priority);
      else link.style.removeProperty('display');
      if (!saved.hadStyle && !link.getAttribute('style')) link.removeAttribute('style');
    }
    saved.lastHref = null;
    saved.lastDisplay = false;
  }
}

function updateGenericGoogleManualV663(state, nextURL) {
  let href = '';
  try {
    const next = new URL(nextURL, location.href);
    if (nextURL && next.origin === location.origin && next.pathname === '/search') href = next.href;
  } catch (_) { }
  for (const [link, saved] of state.manual) {
    if (!href) {
      link.style.setProperty('display', 'none', 'important');
      saved.lastDisplay = true;
      continue;
    }
    if (saved.lastDisplay) {
      if (saved.display) link.style.setProperty('display', saved.display, saved.priority);
      else link.style.removeProperty('display');
      if (!saved.hadStyle && !link.getAttribute('style')) link.removeAttribute('style');
      saved.lastDisplay = false;
    }
    if (link.getAttribute('href') !== href) link.setAttribute('href', href);
    saved.lastHref = href;
  }
}

function installGenericGoogleTailLifecycleV663() {
  if (genericGoogleTailLifecycleV663) return;
  genericGoogleTailLifecycleV663 = true;
  const releaseChanged = () => {
    const route = genericGoogleTailRouteV663();
    for (const state of genericGoogleActiveTailsV663) {
      if (state.route === route && state.target.isConnected) continue;
      restoreGenericGoogleTailV663(state);
      restoreGenericGoogleManualV663(state);
      genericGoogleTailStatesV663.delete(state.target);
      genericGoogleActiveTailsV663.delete(state);
    }
  };
  for (const method of ['pushState', 'replaceState']) {
    const original = history[method];
    try {
      history[method] = function () {
        const result = original.apply(this, arguments);
        releaseChanged();
        return result;
      };
    } catch (_) { }
  }
  window.addEventListener('popstate', releaseChanged);
  window.addEventListener('pagehide', () => {
    for (const state of genericGoogleActiveTailsV663) {
      restoreGenericGoogleTailV663(state);
      restoreGenericGoogleManualV663(state);
    }
  });
  window.addEventListener('pageshow', () => {
    releaseChanged();
    for (const state of genericGoogleActiveTailsV663) syncGenericGoogleTailV663(state.target, state.active, state.nextURL);
  });
}

function syncGenericGoogleTailV663(target, active, nextURL = '') {
  if (!target?.querySelectorAll || target.ownerDocument !== document) return;
  let state = genericGoogleTailStatesV663.get(target);
  const route = genericGoogleTailRouteV663();
  if (state && (!route || !target.isConnected || state.route !== route)) {
    restoreGenericGoogleTailV663(state);
    restoreGenericGoogleManualV663(state);
    genericGoogleTailStatesV663.delete(target);
    genericGoogleActiveTailsV663.delete(state);
    state = null;
  }
  // A delayed status update from an older SPA query must not hide the new
  // query's footer. A fresh pager may legitimately reuse the same target node.
  if (nextURL && genericGoogleNextIdentityV663(nextURL) !== genericGoogleNextIdentityV663(location.href)) return;
  if (!route || !target.isConnected || !active && !state) return;
  if (!state) {
    state = { target, route, nextURL, active, hidden: new Map(), manual: new Map() };
    for (const link of genericGoogleManualNextV663(target, nextURL)) state.manual.set(link, {
      href: link.getAttribute('href'), display: link.style.getPropertyValue('display'), priority: link.style.getPropertyPriority('display'),
      hadStyle: link.hasAttribute('style'), lastHref: null, lastDisplay: false,
    });
    genericGoogleTailStatesV663.set(target, state);
  }
  state.nextURL = nextURL;
  state.active = active;
  genericGoogleActiveTailsV663.add(state);
  installGenericGoogleTailLifecycleV663();
  if (!active) {
    restoreGenericGoogleTailV663(state);
    updateGenericGoogleManualV663(state, nextURL);
    return;
  }
  updateGenericGoogleManualV663(state, nextURL);
  for (const node of collectGenericGoogleTailsV663(document, target, nextURL)) {
    if (!state.hidden.has(node)) state.hidden.set(node, { value: node.style.getPropertyValue('display'),
      priority: node.style.getPropertyPriority('display'), hadStyle: node.hasAttribute('style') });
    node.style.setProperty('display', 'none', 'important');
  }
}
// A mobile result can contain other searches and numbered links in any order.
// Prefer Google's explicit forward control, then the nearest later offset.
function genericGoogleForwardLink(doc, source) {
  const current = new URL(source);
  const identity = genericGoogleNextIdentityV663(current.href);
  const offset = Number(current.searchParams.get('start') || 0);
  const selectors = [
    'a#pnnext[href],a[rel~="next" i][href],a[aria-label="Next page" i][href],a[aria-label="次へ"][href],a[aria-label*="次のページ"][href]',
    'nav a[href*="start="],[role="navigation"] a[href*="start="]',
    'a[href*="/search?"][href*="start="]',
  ];
  for (const selector of selectors) {
    let nearest = Infinity, next = null;
    for (const link of doc.querySelectorAll(selector)) {
      let url;
      try { url = new URL(link.getAttribute('href'), current); } catch { continue; }
      if (!identity || genericGoogleNextIdentityV663(url.href) !== identity) continue;
      const raw = url.searchParams.get('start');
      if (!/^\d+$/.test(raw || '')) continue;
      const index = Number(raw);
      if (Number.isSafeInteger(index) && index > offset && index < nearest) {
        nearest = index;
        next = url.href;
      }
    }
    if (next) return next;
  }
  return null;
}

function genericGoogleResultOrGate(doc) {
  const path = doc.location?.pathname || '';
  if (/^\/sorry(?:\/|$)/.test(path) || doc.querySelector('form#captcha-form,form[action*="/sorry/"]')) {
    return 'Googleの確認画面が返されました';
  }
  // Search titles and snippets can quote the exact wording of a challenge.
  // Retain the text-only fallback for interstitials without organic results.
  const results = doc.querySelector('#rso,#search [role="main"],#search');
  if (results && genericGoogleTailHasResultV663(results)) return '';
  return null;
}
// Keep one Google result page ready ahead of the reader. The existing loader
// still owns requests, preparation, duplicate detection and the page limit.
function createGenericGoogleReadAheadV665(state, load) {
  const route = genericGoogleTailRouteV663();
  if (!route || !state?.target?.isConnected) return null;
  let latest = null, frame = 0, generation = 0, disposed = false, suspended = false, composing = false;
  const seenResults = new Map();
  let indexedOriginal = false;
  let lastScrollY = window.scrollY || 0, lastMotionAt = -Infinity;
  const listeners = [];
  const listen = (target, name, handler) => {
    target.addEventListener(name, handler, { passive: true });
    listeners.push([target, name, handler]);
  };
  const cancel = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
  };
  const dispose = () => {
    disposed = true;
    generation++;
    cancel();
    for (const [target, name, handler] of listeners) target.removeEventListener(name, handler);
    listeners.length = 0;
  };
  const valid = ticket => {
    if (disposed) return false;
    if (!state.target.isConnected || genericGoogleTailRouteV663() !== route) {
      dispose();
      return false;
    }
    return !suspended && (ticket === undefined || ticket === generation);
  };
  const editing = () => {
    const active = document.activeElement;
    return composing || !!active?.matches?.('input,textarea,[contenteditable]:not([contenteditable="false"])') || !!active?.isContentEditable;
  };
  const check = () => {
    frame = 0;
    if (!valid() || document.hidden || editing() || state.loading || state.paused || state.stopped || !state.nextUrl) return;
    // The first advance prepares page 2 immediately. Further pages wait until
    // the reader is within one viewport of entering the latest appended page.
    // Keep a direct reference: scrolling never walks accumulated result cards.
    if (latest && (!latest.isConnected || latest.getBoundingClientRect().top > Math.max(1, window.innerHeight) * 2)) return;
    load();
  };
  const schedule = () => {
    if (!frame && valid() && !document.hidden) frame = window.requestAnimationFrame(check);
  };
  const appended = section => {
    if (section?.parentNode === state.target) {
      const imported = section.querySelector('.generic-autopager-google-source-root');
      if (imported && valid()) {
        if (!indexedOriginal) {
          for (const child of state.target.children) {
            if (!child.matches('.generic-autopager-page,#generic-autopager-sentinel')) {
              indexGenericGoogleResultsV667(child, state.target, seenResults, false);
            }
          }
          indexedOriginal = true;
        }
        indexGenericGoogleResultsV667(imported, state.target, seenResults, true);
        // A source consisting only of removed navigation or duplicate cards can
        // leave just the divider. A zero-height wrapper can still paint children
        // (display:contents, floats or positioned media), so check those boxes too.
        const box = imported.getBoundingClientRect();
        if (!box.width || !box.height) {
          const contents = imported.ownerDocument.createRange();
          contents.selectNodeContents(imported);
          if (!Array.from(contents.getClientRects()).some(rect => rect.width > 0 && rect.height > 0)) {
            section.remove();
            schedule();
            return false;
          }
        }
      }
      latest = section;
    }
    schedule();
  };
  // Optional remote title enrichment must not hold the whole next page when
  // the reader is consuming the remaining content or already at its end.
  const urgent = () => {
    if (!valid() || state.paused || state.stopped || document.hidden) return true;
    const remaining = state.target.getBoundingClientRect().bottom - window.innerHeight;
    return remaining <= 160 || performance.now() - lastMotionAt < 350 && remaining <= window.innerHeight * 2;
  };
  listen(window, 'scroll', () => {
    const y = window.scrollY || 0;
    if (Math.abs(y - lastScrollY) > 1) lastMotionAt = performance.now();
    lastScrollY = y;
    schedule();
  });
  listen(window, 'resize', schedule);
  listen(window, 'popstate', schedule);
  listen(window, 'pagehide', () => { suspended = true; generation++; cancel(); });
  listen(window, 'pageshow', () => { suspended = false; schedule(); });
  listen(document, 'visibilitychange', () => { if (document.hidden) cancel(); else schedule(); });
  listen(document, 'focusout', schedule);
  listen(document, 'compositionstart', () => { composing = true; });
  listen(document, 'compositionend', () => { composing = false; schedule(); });
  schedule();
  return { schedule, appended, valid, urgent, ticket: () => generation, dispose };
}

// Two Google pages can return the very same organic listing. A destination
// alone does not identify it: keep different excerpts, headlines or sitelinks.
// Scan each new section once; read the rendered card only when its key collides.
function indexGenericGoogleResultsV667(scope, target, index, removeCopies) {
  indexGenericGoogleVideoTilesV669(scope, target, index, removeCopies);
  const heading = 'h3,[role="heading"]';
  const rich = 'g-scrolling-carousel,g-inner-card,g-related-question,g-section-with-header,details,nav,aside,video,iframe,table,[role="grid"],[role="tablist"],[role="listbox"],[data-attrid],[data-text-ad],[data-shopping],[itemtype*="Product"]';
  const wrapper = '.MjjYud,.Ww4FFb,.g,[data-snhf],article';
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const visible = node => node.getClientRects().length && (node.checkVisibility
    ? node.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
    : node.ownerDocument.defaultView.getComputedStyle(node).visibility === 'visible');
  const address = link => {
    try {
      let url = new URL(link.getAttribute('href'), location.href);
      if (url.origin === location.origin && url.pathname === '/url') {
        url = new URL(url.searchParams.get('q') || url.searchParams.get('url'));
      }
      return /^https?:$/.test(url.protocol) && !/^(?:www\.)?google\.[a-z.]+$/i.test(url.hostname) ? url.href : '';
    } catch (_) { return ''; }
  };
  const removals = [];
  for (const title of scope.querySelectorAll(heading)) {
    const link = title.closest('a[href]') || title.querySelector('a[href]');
    if (!link || title.closest(rich + ',[hidden],[inert],[aria-hidden="true"]')) continue;
    const url = address(link), label = clean(title.textContent);
    if (!url || !label) continue;
    let card = title.closest(wrapper);
    if (!card || !scope.contains(card) || card.matches('.generic-autopager-google-source-root') ||
        card.querySelectorAll(heading).length !== 1 || card.querySelector(rich)) continue;
    // A complete ordinary listing owns its description as well as its title.
    // Sibling header/body groups cannot be removed safely as a single node.
    let header = title;
    while (header.parentElement && header !== card && !header.nextElementSibling) header = header.parentElement;
    if (header === card) continue;
    let description = '';
    for (let node = header.nextElementSibling; node; node = node.nextElementSibling) {
      if (!node.matches('script,style,template,button,[role="button"],[aria-hidden="true"]')) description += node.textContent.trim();
    }
    const menu = 'button[aria-haspopup],[role="button"][aria-haspopup],[aria-label*="この検索結果"],[aria-label*="この結果"],[aria-label*="About this result" i]';
    if (description.length < 12 || [...card.querySelectorAll('a[href]')].some(other =>
      !other.closest(menu) && address(other) !== url)) continue;
    // Removing the inner face alone can leave the outer tile's painted margin
    // behind. Ascend only through single-child shells, never across other text
    // or controls and never remove the page's imported content root.
    while (card !== scope && card.parentElement && card.parentElement !== target &&
        !card.parentElement.matches('.generic-autopager-google-source-root,.generic-autopager-page,#rso,#search') &&
        card.parentElement.childElementCount === 1 && ![...card.parentElement.childNodes].some(node =>
          node.nodeType === 3 && node.textContent.trim())) {
      card = card.parentElement;
    }
    const key = JSON.stringify([url, label]);
    const previous = index.get(key) || [];
    const duplicates = removeCopies && previous.filter(item => !scope.contains(item) && item.isConnected && target.contains(item));
    if (duplicates?.length && visible(title) && visible(card)) {
      const text = clean(card.innerText);
      if (text && duplicates.some(item => visible(item) && clean(item.innerText) === text)) {
        removals.push(card);
        continue;
      }
    }
    previous.push(card);
    index.set(key, previous);
  }
  for (const card of removals) card.remove();
}

// A standalone TikTok tile can have separate title, thumbnail and Google player
// links. Match the post identity across pages without treating a video carousel
// or a neighboring result as part of the tile.
function indexGenericGoogleVideoTilesV669(scope, target, index, removeCopies) {
  const markers = 'a[href*="tiktok" i],[data-surl*="tiktok" i],[data-lpage*="tiktok" i],[data-video-url*="tiktok" i],a[href*="vid:"],a[href*="vid%3A" i],[data-vid]';
  const groups = 'g-scrolling-carousel,g-inner-card,g-section-with-header,g-related-question,nav,aside,details,table,[role="grid"],[role="listbox"],[role="tablist"],[data-shopping],[data-text-ad]';
  const excluded = groups + ',[hidden],[inert],[aria-hidden="true"]';
  const headings = 'h1,h2,h3,h4,[role="heading"],[aria-level],.DKV0Md,.n0jPhd,.vvjwJb';
  const menu = '[aria-haspopup],[aria-label*="この検索結果"],[aria-label*="この結果"],[aria-label*="About this result" i]';
  const media = 'img,video,g-img,[role="img"],[data-vid],[style*="background-image"]';
  const duration = /(?:^|[^\d:])(?:\d{1,2}:)?\d{1,3}:[0-5]\d(?![\d:])/;
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const visible = node => !!node.getClientRects().length && (node.checkVisibility
    ? node.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
    : node.ownerDocument.defaultView.getComputedStyle(node).visibility === 'visible');
  const parse = value => {
    try {
      let url = new URL(value, location.href);
      const google = /^(?:www\.)?google\.[a-z.]+$/i;
      if (google.test(url.hostname) && url.pathname === '/url') {
        url = new URL(url.searchParams.get('url') || url.searchParams.get('q'));
      }
      if (!/^https?:$/.test(url.protocol)) return {};
      if (/^(?:[^.]+\.)*tiktok\.com$/i.test(url.hostname)) {
        const id = url.pathname.match(/^\/(?:@[^/]+\/video\/|v\/|player\/v1\/|embed\/v2\/)(\d{8,22})(?:\.html)?\/?$/i)?.[1];
        if (id) return { post: id };
      }
      if (google.test(url.hostname) && url.pathname === '/search') {
        const hash = new URLSearchParams(url.hash.slice(1));
        const vld = hash.get('vld') || url.searchParams.get('vld') || '';
        const viewer = vld.match(/(?:^|,)vid:([^,]+)/)?.[1];
        if (viewer || hash.get('fpstate') === 'ive') return { preview: true, viewer };
      }
    } catch (_) { }
    return {};
  };
  const markerId = node => {
    for (const attr of ['data-surl', 'data-lpage', 'data-video-url', 'href']) {
      if (!node.hasAttribute(attr)) continue;
      const id = parse(node.getAttribute(attr));
      if (id.post || id.viewer) return id;
    }
    const viewer = node.getAttribute('data-vid');
    return viewer && /^[\w-]{5,100}$/.test(viewer) ? { viewer } : {};
  };
  const processed = new Set();
  for (const seed of scope.querySelectorAll(markers + ',a[href*="fpstate=ive"]')) {
    if (seed.closest(excluded)) continue;
    const id = markerId(seed);
    if (!id.post && !id.viewer && !parse(seed.getAttribute('href')).preview) continue;
    const wrapper = seed.closest('.Ww4FFb,.MjjYud,.g,[data-snhf],article');
    const start = wrapper && scope.contains(wrapper) && !wrapper.matches('.generic-autopager-google-source-root') ? wrapper : seed;
    for (let card = start; scope.contains(card) && card !== target && !card.matches('.generic-autopager-google-source-root,#rso,#search'); card = card.parentElement) {
      if (processed.has(card) || card.querySelector(groups)) break;
      if (!card.querySelector(media)) continue;
      const text = card.textContent;
      if (!/\btiktok\b/i.test(text) || !duration.test(text)) continue;
      const titles = [...card.querySelectorAll(headings)].filter(node => !node.querySelector(headings) && visible(node));
      if (titles.length > 1) break;
      const links = [...card.querySelectorAll('a[href]')];
      if (card.matches('a[href]')) links.unshift(card);
      const posts = new Set(), viewers = new Set();
      for (const marker of [seed, ...card.querySelectorAll(markers)]) {
        const value = markerId(marker);
        if (value.post) posts.add(value.post);
        if (value.viewer) viewers.add(value.viewer);
      }
      // Preserve a block with another destination, control or distinct video.
      if (posts.size > 1 || viewers.size > 1 || links.some(link => {
        if (link.closest(menu)) return false;
        const value = parse(link.getAttribute('href'));
        return !value.post && !value.preview;
      })) break;
      const title = titles[0] || links.find(link => {
        const label = clean(link.textContent);
        const id = markerId(link);
        return (id.post || id.viewer) && label.length >= 4 && !duration.test(label) && visible(link);
      });
      if (!title || !visible(card)) continue;
      const label = clean(title.textContent);
      if (!label) continue;
      // Remove empty packaging around the complete card, preserving grouped
      // results and the imported root, even when its only child is a duplicate.
      while (card !== scope && card.parentElement !== target &&
          !card.parentElement.matches('.generic-autopager-google-source-root,#rso,#search,.generic-autopager-page') &&
          card.parentElement.childElementCount === 1 &&
          ![...card.parentElement.childNodes].some(node => node.nodeType === 3 && node.data.trim())) card = card.parentElement;
      processed.add(card);
      const post = [...posts][0], viewer = [...viewers][0];
      let identity = post ? ['post', post] : ['viewer', viewer];
      if (!post && !viewer) {
        // Some player links expose no ID. Require the complete rendered text
        // AND the actual video thumbnail; a duration, favicon or title alone
        // must never identify a recording.
        const thumbnail = [...card.querySelectorAll('img,video[poster]')].find(node => {
          const rect = node.getBoundingClientRect();
          const src = node.poster || node.currentSrc || node.src;
          return rect.width >= 60 && rect.height >= 32 && visible(node) &&
            /^https?:/i.test(src) && !genericGoogleImagePlaceholderV666(src);
        });
        const text = clean(card.innerText);
        if (!thumbnail || text.length < label.length + 45) break;
        identity = ['tile', thumbnail.poster || thumbnail.currentSrc || thumbnail.src, text];
      }
      const key = JSON.stringify(['standalone-tiktok', ...identity, label]);
      const previous = index.get(key) || [];
      if (removeCopies && previous.some(other => target.contains(other) && !scope.contains(other) && visible(other))) card.remove();
      else if (!previous.includes(card)) { previous.push(card); index.set(key, previous); }
      break;
    }
  }
}
// Prepare a rendered Google frame according to its actual layout readiness.
// Only the source frame scrolls; no outer scroll position or gesture is changed.
function genericGoogleFrameConnectedV666(view, doc, root) {
  try {
    return !!root?.isConnected && root.ownerDocument === doc && doc.defaultView === view &&
      (view === window || !!view.frameElement?.isConnected);
  } catch (_) { return false; }
}

const genericGooglePreparationFrameV666 = () => new Promise(resolve => window.requestAnimationFrame(resolve));
const genericGooglePreparationYieldV666 = () => new Promise(resolve => window.setTimeout(resolve, 0));

function genericGoogleImageSlotReadyV666(image, view) {
  const rect = image.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const positiveAttribute = name => /^\d+(?:\.\d+)?$/.test(image.getAttribute(name) || '') && Number(image.getAttribute(name)) > 0;
  let width = image.style.width, height = image.style.height;
  try {
    const map = image.computedStyleMap?.();
    width = String(map?.get('width') || width);
    height = String(map?.get('height') || height);
  } catch (_) { }
  // Typed OM keeps authored auto distinct from the resolved intrinsic size.
  // Older engines conservatively use explicit attributes/inline dimensions.
  const fixed = value => !!value && !/^(?:auto|none|initial|unset|inherit|max-content|min-content|fit-content)$/i.test(value) && value !== '0px';
  const hasWidth = positiveAttribute('width') || fixed(width);
  const hasHeight = positiveAttribute('height') || fixed(height);
  if (hasWidth && hasHeight) return true;
  const ratio = view.getComputedStyle(image).aspectRatio;
  return (hasWidth || hasHeight) && !!ratio && !/\bauto\b/.test(ratio) && ratio !== 'none';
}

function genericGoogleImagePlaceholderV666(value) {
  const src = String(value || '').trim().toLowerCase();
  return !src || src === 'about:blank' || src.startsWith('data:image/gif;base64,r0lgodlhaqaba') ||
    src.startsWith('data:image/png;base64,ivborw0kgoaaaansuheugaaaaeaaaab') ||
    src.startsWith('data:image/svg+xml') && /transparent|opacity%3d.?0|fill%3d.?none/.test(src);
}

function genericGoogleImageActivationPendingV666(image, isPlaceholder) {
  const resource = value => !!String(value || '').trim() && !isPlaceholder(value);
  const picture = image.parentElement?.tagName === 'PICTURE' ? image.parentElement : null;
  const sources = picture ? [...picture.querySelectorAll('source')] : [];
  if ([image.getAttribute('src'), image.getAttribute('srcset'), ...sources.map(source => source.getAttribute('srcset'))].some(resource)) return false;
  return ['data-src', 'data-lazy-src', 'data-original', 'data-iurl', 'data-srcset'].some(name => resource(image.getAttribute(name))) ||
    sources.some(source => resource(source.getAttribute('data-srcset')));
}

function genericGoogleActivateKnownImageV666(image, isPlaceholder) {
  const usable = value => {
    if (!value || isPlaceholder(value)) return false;
    try {
      const url = new URL(value, image.ownerDocument.baseURI);
      return /^(?:https?:|blob:)$/.test(url.protocol) || url.protocol === 'data:' && /^data:image\//i.test(value);
    } catch (_) { return false; }
  };
  const promoteSet = node => {
    const value = node.getAttribute('data-srcset');
    // Preserve ordinary responsive candidates; leave unusual data-URL srcsets
    // to their own script instead of guessing where an embedded comma ends.
    if (value && value.split(',').every(candidate => usable(candidate.trim().split(/\s+/)[0]))) node.setAttribute('srcset', value);
  };
  if (image.parentElement?.tagName === 'PICTURE') for (const source of image.parentElement.querySelectorAll('source')) promoteSet(source);
  promoteSet(image);
  const value = ['data-src', 'data-lazy-src', 'data-original', 'data-iurl'].map(name => image.getAttribute(name)).find(usable);
  if (value) image.setAttribute('src', value);
  image.setAttribute('loading', 'eager');
  return !genericGoogleImageActivationPendingV666(image, isPlaceholder);
}

async function hydrateGenericGoogleFrameV666(view, doc, root, isPlaceholder = genericGoogleImagePlaceholderV666) {
  const live = () => genericGoogleFrameConnectedV666(view, doc, root);
  const requireLive = () => { if (!live()) throw new Error('Googleページの読み込みが中断されました'); };
  requireLive();
  const scrollRoot = doc.scrollingElement || doc.documentElement;
  const positions = scrollRoot.scrollHeight > view.innerHeight ? [.35, .7, 1] : [0];
  for (const fraction of positions) {
    requireLive();
    const maximum = Math.max(0, scrollRoot.scrollHeight - view.innerHeight);
    view.scrollTo(0, Math.floor(maximum * fraction));
    view.dispatchEvent(new view.Event('scroll'));
    // Let layout and IntersectionObserver-triggered lazy hydration run. These
    // are frame opportunities, not a fixed 180ms delay for every viewport.
    await genericGooglePreparationFrameV666();
    await genericGooglePreparationFrameV666();
  }
  requireLive();
  const waitingImages = async () => {
    requireLive();
    const waiting = [];
    let batchStart = performance.now(), count = 0;
    for (const image of root.querySelectorAll('img')) {
      if (++count % 64 === 0 || performance.now() - batchStart >= 6) {
        await genericGooglePreparationYieldV666(); requireLive(); batchStart = performance.now();
      }
      if (!image.getClientRects().length) continue;
      const activation = genericGoogleImageActivationPendingV666(image, isPlaceholder);
      if (activation || !image.complete && !genericGoogleImageSlotReadyV666(image, view)) waiting.push({ image, activation });
    }
    return waiting;
  };
  let waiting = await waitingImages();
  let activated = false;
  for (const item of waiting) if (item.activation && genericGoogleImageSlotReadyV666(item.image, view)) {
    activated = genericGoogleActivateKnownImageV666(item.image, isPlaceholder) || activated;
  }
  if (activated) {
    // A debounced source script may otherwise never activate an earlier
    // viewport. Safe known URLs in reserved slots need no timer-based wait.
    await genericGooglePreparationFrameV666(); requireLive();
    waiting = await waitingImages();
  }
  // Known image slots can paint their pixels later without moving any result.
  // A complete transparent placeholder is not an activated image. Deferred
  // lazy scripts get the same shared bound as unsized pending image pixels.
  if (waiting.length) await new Promise((resolve, reject) => {
    let timer = 0, frame = 0, closed = false, checking = false, again = false, expired = false;
    const observer = new view.MutationObserver(() => { void check(); });
    const finish = error => {
      if (closed) return;
      closed = true;
      window.clearTimeout(timer);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener('load', onResource, true);
      root.removeEventListener('error', onResource, true);
      if (error) reject(error); else resolve();
    };
    const check = async () => {
      if (closed) return;
      if (checking) { again = true; return; }
      checking = true;
      try {
        const pending = await waitingImages();
        if (closed) return;
        if (!pending.length) finish();
        else if (expired) {
          // A long page can have gaps between the visited viewports. At the
          // shared deadline safely activate known lazy URLs in reserved slots
          // so those pixels can load after import without changing geometry.
          const activations = pending.filter(item => item.activation);
          const unresolved = activations.some(({ image }) =>
            !genericGoogleImageSlotReadyV666(image, view) || !genericGoogleActivateKnownImageV666(image, isPlaceholder));
          if (!unresolved && activations.length) { await genericGooglePreparationFrameV666(); requireLive(); }
          finish(unresolved ? new Error('Google画像の準備が完了しませんでした。再試行してください') : undefined);
        }
      } catch (error) { finish(error); }
      finally {
        checking = false;
        if (again && !closed) { again = false; void check(); }
      }
    };
    const onResource = () => { void check(); };
    observer.observe(root, { subtree: true, childList: true, attributes: true,
      attributeFilter: ['src', 'srcset', 'data-src', 'data-lazy-src', 'data-original', 'data-iurl', 'data-srcset', 'class', 'style', 'width', 'height'] });
    root.addEventListener('load', onResource, true);
    root.addEventListener('error', onResource, true);
    timer = window.setTimeout(() => { expired = true; void check(); }, 1600);
    frame = window.requestAnimationFrame(() => { frame = 0; void check(); });
    void check();
  });
  requireLive();
}

async function hydrateGenericGoogleCapturedImagesV666(root, url, isPlaceholder, setURL) {
  const doc = root.ownerDocument, view = doc.defaultView;
  const requireLive = () => {
    if (!genericGoogleFrameConnectedV666(view, doc, root)) throw new Error('Googleページの読み込みが中断されました');
  };
  requireLive();
  const images = [...root.querySelectorAll('img')], records = [];
  let batchStart = performance.now();
  // Finish all geometry reads before the first source style/attribute write.
  for (let index = 0; index < images.length; index++) {
    if (index && (index % 64 === 0 || performance.now() - batchStart >= 6)) {
      await genericGooglePreparationYieldV666(); requireLive(); batchStart = performance.now();
    }
    const image = images[index], rect = image.getBoundingClientRect();
    records.push({ image, src: image.currentSrc || image.src || image.getAttribute('src') || '', width: rect.width, height: rect.height });
  }
  batchStart = performance.now();
  for (let index = 0; index < records.length; index++) {
    if (index && (index % 64 === 0 || performance.now() - batchStart >= 6)) {
      await genericGooglePreparationYieldV666(); requireLive(); batchStart = performance.now();
    }
    const { image, src, width, height } = records[index];
    if (!root.contains(image)) continue;
    if (src && !isPlaceholder(src)) { setURL(image, 'src', src, url); image.removeAttribute('srcset'); }
    if (width > 1 && !image.getAttribute('width')) image.setAttribute('width', String(Math.round(width)));
    if (height > 1 && !image.getAttribute('height')) image.setAttribute('height', String(Math.round(height)));
    image.setAttribute('loading', 'eager');
    image.style.setProperty('opacity', '1', 'important');
    image.style.setProperty('visibility', 'visible', 'important');
    image.style.removeProperty('display');
  }
  // The captured layout already includes every computed background-image.
  // Re-reading all descendants here would duplicate work and force layout.
}
// Mobile Google can place its attribution, destination and overflow menu in
// different DOM branches. Use their displayed positions in the imported page.
const genericGoogleFramedV668 = new WeakSet();

function repairGenericGoogleMobileFramesV668(page) {
  const root = page?.querySelector('.generic-autopager-google-source-root');
  if (!root?.isConnected || genericGoogleFramedV668.has(root) || !page.matches('.generic-autopager-page')) return;
  const view = root.ownerDocument.defaultView, doc = root.ownerDocument;
  const bounds = root.getBoundingClientRect();
  if (bounds.width < 180 || bounds.width > 900) return;
  genericGoogleFramedV668.add(root);
  const excluded = 'nav,aside,footer,form,details,table,g-scrolling-carousel,g-inner-card,g-related-question,g-section-with-header,[role="grid"],[role="tablist"],[role="listbox"],[role="dialog"],[data-text-ad],[data-shopping],[itemtype*="Product"],[inert],[hidden]';
  const headingSelector = 'h3,[role="heading"][aria-level="3"],[role="heading"]:not([aria-level])';
  const rectangles = new WeakMap(), styles = new WeakMap();
  const rect = node => {
    if (!rectangles.has(node)) rectangles.set(node, node.getBoundingClientRect());
    return rectangles.get(node);
  };
  const style = node => {
    if (!styles.has(node)) styles.set(node, view.getComputedStyle(node));
    return styles.get(node);
  };
  const visible = node => {
    const r = rect(node);
    return r.width > 0 && r.height > 0 && style(node).visibility === 'visible' &&
      (node.checkVisibility ? node.checkVisibility({ checkOpacity: true }) : Number(style(node).opacity) !== 0);
  };
  const menus = [];
  for (const node of root.querySelectorAll('button,[role="button"],[aria-haspopup],[aria-label],[title]')) {
    if (node.closest(excluded)) continue;
    const label = (node.getAttribute('aria-label') || node.getAttribute('title') || '').trim();
    const labelled = /この(?:検索)?結果|このサイトについて|about this result|more (?:options|about)|result options|詳細オプション/i.test(label);
    if (!labelled && !(node.matches('button,[role="button"],[aria-haspopup]') &&
        (node.querySelector('svg') || /^[⋮︙…•]{1,3}$/.test(node.textContent.trim())))) continue;
    if (!visible(node)) continue;
    const b = rect(node), center = (b.left + b.right) / 2;
    if (center < bounds.left + .72 * bounds.width || center > bounds.right + 5 || b.width > 80 || b.height > 72) continue;
    if (!menus.some(other => Math.abs(rect(other).top - b.top) < 6)) menus.push(node);
  }
  if (menus.length < 2) return;
  const anchors = [...root.querySelectorAll('a[href]')].filter(node => {
    if (node.closest(excluded)) return false;
    try {
      let url = new URL(node.getAttribute('href'), location.href);
      const google = /^(?:www\.)?google\.[a-z.]+$/i;
      if (google.test(url.hostname) && url.pathname === '/url') url = new URL(url.searchParams.get('q') || url.searchParams.get('url'));
      if (google.test(url.hostname) && /^\/(?:search|url|imgres|preferences|setprefs|sorry)(?:\/|$)/.test(url.pathname)) return false;
      return /^https?:$/.test(url.protocol);
    } catch { return false; }
  });
  const titles = [];
  for (const node of root.querySelectorAll(headingSelector)) {
    if (node.closest(excluded) || !visible(node) || !node.textContent.trim()) continue;
    const box = rect(node);
    if (box.width < 25 || box.height > 180) continue;
    // Some layouts use a sibling anchor stretched over the visible title.
    const link = anchors.find(a => a.contains(node) || node.contains(a)) || anchors.find(a => {
      if (!visible(a)) return false;
      const hit = rect(a);
      return hit.left <= box.left + 8 && hit.right >= box.left + Math.min(box.width * .6, 120) &&
        hit.top <= box.top + 3 && hit.bottom >= box.bottom - 3;
    });
    if (link) titles.push(node);
  }
  // Keep plain text title links too, but never promote a favicon or a linked
  // source address alone into a title.
  for (const link of anchors) {
    if (link.querySelector(headingSelector) || link.closest(headingSelector) || !visible(link)) continue;
    if (style(link).fontSize && Number.parseFloat(style(link).fontSize) >= 16 &&
        link.textContent.trim().length >= 2 && !/^https?:\/\//i.test(link.textContent.trim()) &&
        rect(link).height <= 120) titles.push(link);
  }
  if (titles.length < 2) return;
  const sites = [], icons = [];
  for (const node of root.querySelectorAll('cite,[data-dtld],[role="text"],span,div,img')) {
    if (node.tagName === 'IMG') {
      if (visible(node)) {
        const box = rect(node);
        // Decorative favicons often have an aria-hidden ancestor but are
        // visible in the result. Accessibility state is not paint state.
        if (box.width >= 10 && box.width <= 42 && box.height >= 10 && box.height <= 42 &&
            Math.abs(box.width - box.height) < 6 && box.left < bounds.left + bounds.width * .20) icons.push(node);
      }
      continue;
    }
    if (node.childElementCount > 8 || node.closest(excluded)) continue;
    // A common published Google layout contains a direct URL text node
    // followed by nested breadcrumb labels. Its combined text is not a URL.
    const urlText = node.getAttribute('data-dtld') || [...node.childNodes].find(child =>
      child.nodeType === 3 && /^(?:https?:\/\/|www\.|[\w-]+\.(?:com|net|org|jp)(?:$|[\s/›]))/i.test(child.data.trim()))?.data;
    if (urlText && visible(node) && rect(node).height <= 52) sites.push(node);
  }
  const rows = [], used = new Set();
  for (const menu of menus.sort((a, b) => rect(a).top - rect(b).top)) {
    const m = rect(menu), cy = (m.top + m.bottom) / 2;
    const near = (node, distance) => {
      const r = rect(node);
      return r.left < bounds.left + bounds.width * .44 && Math.abs((r.top + r.bottom) / 2 - cy) <= distance &&
        r.left < m.left;
    };
    const closest = nodes => nodes.reduce((best, node) =>
      !best || Math.abs((rect(node).top + rect(node).bottom) / 2 - cy) <
        Math.abs((rect(best).top + rect(best).bottom) / 2 - cy) ? node : best, null);
    const address = closest(sites.filter(node => near(node, 36)));
    const icon = closest(icons.filter(node => near(node, 30) && !node.closest(excluded)));
    if (!address && !icon) continue;
    const title = titles.filter(node => {
      const t = rect(node);
      return !used.has(node) && t.left < bounds.left + bounds.width * .35 &&
        t.top >= cy - 12 && t.top <= cy + 90 && (!address || t.top >= rect(address).top - 3);
    }).sort((a, b) => rect(a).top - rect(b).top)[0];
    if (!title) continue;
    let anchor = icon || address;
    if (icon && address) for (let p = icon.parentElement; p && p !== root; p = p.parentElement) {
      if (!p.contains(address)) continue;
      const box = rect(p);
      if (!p.contains(title) && visible(p) && box.height <= 65 && box.top >= rect(icon).top - 15) anchor = p;
      break;
    }
    const a = rect(anchor);
    const start = Math.min(a.top, m.top, address ? rect(address).top : a.top);
    if (rows.length && start <= rect(rows[rows.length - 1].title).bottom + 3) continue;
    used.add(title);
    rows.push({ anchor, menu, title, address, start });
  }
  if (rows.length < 2) return;

  // Inspect only these result edges, their adjacent boxes and their shared
  // backgrounds. A thick border, a real painted spacer or an exposed gutter
  // already separates the results. Outlines/hairlines alone do not.
  const wide = node => rect(node).width >= bounds.width * .84;
  const related = new Set();
  for (const row of rows) {
    for (const part of [row.anchor, row.menu, row.title]) for (let n = part; n && n !== page; n = n.parentElement) {
      for (const el of [n, n.previousElementSibling, n.nextElementSibling, n.firstElementChild, n.lastElementChild]) {
        if (el && el !== page && !el.matches('style,script,template') && wide(el) && visible(el)) related.add(el);
      }
    }
  }
  const rgb = color => {
    const numbers = String(color).match(/[\d.]+/g)?.map(Number);
    return numbers?.length >= 3 && (numbers.length < 4 || numbers[3] >= .98) ? numbers.slice(0, 3) : null;
  };
  const contrast = (a, b) => a && b && a.reduce((sum, x, i) => sum + Math.abs(x - b[i]), 0) >= 30;
  const background = node => {
    for (let n = node; n; n = n.parentElement) {
      const value = style(n).backgroundColor;
      if (rgb(value)) return value;
    }
    return 'rgb(255,255,255)';
  };
  const resultFace = rgb(background(rows[0].anchor));
  const bands = [], faces = [];
  const add = (top, height, color) => {
    if (height >= 1 && height <= 18 && rgb(color)) bands.push({ top, bottom: top + height, height, color });
  };
  for (const n of related) {
    const b = rect(n), css = style(n);
    if (n === root || n.contains(root)) continue;
    const face = background(n);
    if (rgb(css.backgroundColor) && b.height > 22) faces.push({ node: n, box: b, color: face });
    if (b.height <= 18 && !n.textContent.trim() && contrast(rgb(css.backgroundColor), rgb(background(n.parentElement)))) add(b.top, b.height, css.backgroundColor);
    for (const side of ['top', 'bottom']) {
      const h = parseFloat(css.getPropertyValue('border-' + side + '-width')), color = css.getPropertyValue('border-' + side + '-color');
      // A wrapper can use the same grey for its border and its exposed
      // backdrop, while its children are white opaque result surfaces.
      if (css.getPropertyValue('border-' + side + '-style') !== 'none' &&
          (contrast(rgb(color), rgb(face)) || contrast(rgb(color), resultFace))) add(side === 'top' ? b.top : b.bottom - h, h, color);
    }
    for (const shadow of (css.boxShadow || '').matchAll(/(rgba?\([^)]+\))\s+0px\s+(-?[\d.]+)px\s+0px\s+0px( inset)?/g)) {
      const y = Number(shadow[2]);
      if (contrast(rgb(shadow[1]), rgb(face)) && (y < 0 && !shadow[3] || y > 0 && shadow[3])) add(b.top + Math.min(0, y), Math.abs(y), shadow[1]);
    }
    for (const pseudo of ['::before', '::after']) {
      const p = view.getComputedStyle(n, pseudo);
      if (!/^(?:"\s*"|'\s*')$/.test(p.content) || p.display === 'none' || p.visibility !== 'visible' ||
          parseFloat(p.width) < bounds.width * .84 || !contrast(rgb(p.backgroundColor), rgb(face))) continue;
      const h = parseFloat(p.height);
      if (h >= 1 && h <= 18) add(pseudo === '::before' ? b.top + (parseFloat(p.top) || 0) : b.bottom - h - (parseFloat(p.bottom) || 0), h, p.backgroundColor);
    }
  }
  for (const a of faces) for (const b of faces) {
    const gap = b.box.top - a.box.bottom;
    if (gap < 3 || gap > 18) continue;
    let common = b.node.parentElement;
    while (common && !common.contains(a.node)) common = common.parentElement;
    if (!common) continue;
    const color = background(common);
    if (contrast(rgb(color), rgb(a.color)) && contrast(rgb(color), rgb(b.color))) add(a.box.bottom, gap, color);
  }
  const nearest = (row, prior, band) => band.top >= Math.max(rect(prior.title).bottom, row.start - 52) && band.bottom <= row.start + 10;
  const native = bands.find(b => b.height >= 4 && b.height <= 12);
  const theme = rgb(background(rows[0].anchor));
  const color = native?.color || (theme[0] + theme[1] + theme[2] < 384 ? 'rgb(60,64,67)' : 'rgb(232,234,237)');
  const height = native?.height || 8;
  const wanted = rows.slice(1).filter((row, i) =>
    !bands.some(b => b.height >= 3 && nearest(row, rows[i], b)));
  if (!wanted.length) return;

  // A wide band must not cover the preceding excerpt or thumbnail. Measure
  // actual text fragments only in the narrow strips that need new paint.
  const crowded = new Set();
  const intersects = (box, row) => box.width > 0 && box.height > 0 && box.right > bounds.left &&
    box.left < bounds.right && box.top < row.start - 2 && box.bottom > row.start - height - 2;
  const walker = doc.createTreeWalker(root, 4);
  const range = doc.createRange();
  while (walker.nextNode()) {
    const text = walker.currentNode, parent = text.parentElement;
    if (!text.data.trim() || !parent || parent.matches('script,style,template')) continue;
    const near = wanted.filter(row => !crowded.has(row) && intersects(rect(parent), row));
    if (!near.length || !visible(parent)) continue;
    range.selectNodeContents(text);
    for (const box of range.getClientRects()) for (const row of near) if (intersects(box, row)) crowded.add(row);
  }
  for (const media of root.querySelectorAll('img,svg,video,canvas,iframe,button,[role="button"]')) {
    for (const row of wanted) if (!crowded.has(row) && intersects(rect(media), row) && visible(media)) crowded.add(row);
  }

  const room = new Map();
  for (const row of crowded) {
    // Reserve space above a complete in-flow header when its previous result
    // leaves no empty strip. The attribution, title and hit target move
    // together. Unrelated branches are never reparented.
    let block = null;
    for (let n = row.anchor; n && n !== root; n = n.parentElement) {
      if (!n.contains(row.title) || !n.contains(row.menu)) continue;
      if (rows.some(other => other !== row && (n.contains(other.title) || n.contains(other.menu)))) break;
      if (rect(n).width >= bounds.width * .7 && rect(n).top >= row.start - 40 &&
          /^(?:block|flow-root)$/.test(style(n.parentElement).display) &&
          /^(?:static|relative)$/.test(style(n).position)) block = n;
    }
    if (block) {
      room.set(row, () => {
        const spacer = doc.createElement('div');
        spacer.setAttribute('aria-hidden', 'true');
        spacer.style.cssText = 'all:initial!important;display:block!important;pointer-events:none!important;height:' + (height + 2) + 'px!important;';
        block.before(spacer);
      });
      continue;
    }
    // A display:contents entry need not own a box. When its attribution
    // and menu occupy the same grid row, grow that row at both cells.
    const gridCell = part => {
      for (let n = part; n && n !== root; n = n.parentElement) {
        let parent = n.parentElement;
        while (parent && parent !== root && style(parent).display === 'contents') parent = parent.parentElement;
        if (parent && style(parent).display === 'grid' && style(n).display !== 'contents') return { node: n, parent };
      }
      return null;
    };
    const a = gridCell(row.anchor), b = gridCell(row.menu);
    if (a && b && a.parent === b.parent && Math.abs(rect(a.node).top - rect(b.node).top) <= 24) {
      const cells = [...new Set([a.node, b.node])].map(n => [n, parseFloat(style(n).marginTop) || 0]);
      room.set(row, () => {
        for (const [n, old] of cells) n.style.setProperty('margin-top', old + height + 2 + 'px', 'important');
      });
    }
  }

  // Use the actual attribution coordinates. CSS anchor positioning cannot
  // reliably resolve anchors in a sibling containing block. Keep the layer
  // outside Google's clipped link wrappers, aligned to this page's width.
  const layer = doc.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('data-generic-google-frames-v668', '');
  layer.style.cssText = 'all:initial!important;display:block!important;position:relative!important;height:0!important;pointer-events:none!important;z-index:2!important;';
  const placements = [];
  for (const row of wanted) {
    if (crowded.has(row) && !room.has(row)) continue;
    const offset = Math.round(rect(row.anchor).top - row.start) + height + 2;
    const line = doc.createElement('div');
    line.style.cssText = 'all:initial!important;position:absolute!important;display:block!important;left:0!important;right:0!important;pointer-events:none!important;height:' + height + 'px!important;background-color:' + color + '!important;';
    placements.push({ node: row.anchor, menu: row.menu, line, height, offset });
    layer.appendChild(line);
  }
  if (!placements.length) return;
  for (const reserve of room.values()) reserve();
  page.appendChild(layer);
  const update = () => {
    const origin = layer.getBoundingClientRect().top;
    const positions = placements.map(p => Math.min(p.node.getBoundingClientRect().top - p.offset,
      p.menu.getBoundingClientRect().top - p.height - 2) - origin);
    for (let i = 0; i < placements.length; i++) placements[i].line.style.setProperty('top', positions[i] + 'px', 'important');
  };
  update();
  if (view.ResizeObserver) {
    const observer = new view.ResizeObserver(update);
    observer.observe(root);
    for (const row of rows) observer.observe(row.title);
  }
}
// Result pages are cloned without Google's scripts. An empty reserved tile
// can retain its source height after navigation, modules or duplicates go away.
let genericGoogleDividerObserver;
function checkGenericGooglePageStart(section) {
  collapseGenericGoogleLeadingGap(section);
  // The initial pass runs before all host-side cleanup has finished. Check
  // once after import settles and once when an offscreen divider approaches.
  setTimeout(() => { if (section.isConnected) collapseGenericGoogleLeadingGap(section); }, 350);
  const divider = section.querySelector('.generic-autopager-divider');
  if (!divider || !window.IntersectionObserver || divider.getBoundingClientRect().top <= innerHeight) return;
  if (!genericGoogleDividerObserver) genericGoogleDividerObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      genericGoogleDividerObserver.unobserve(entry.target);
      const page = entry.target.closest('.generic-autopager-page');
      if (page) collapseGenericGoogleLeadingGap(page);
    }
  }, { rootMargin: '160px 0px' });
  genericGoogleDividerObserver.observe(divider);
}

function collapseGenericGoogleLeadingGap(section) {
  const root = section.querySelector('.generic-autopager-google-source-root');
  if (!root) return;
  const box = root.getBoundingClientRect();
  if (box.width < 100) return;
  const headings = 'h3,[role="heading"],.DKV0Md,.n0jPhd,.vvjwJb';
  let first;
  // Mobile Google also uses plain text links for some result titles.
  for (const selector of [headings, 'a[href]']) {
    for (const label of root.querySelectorAll(selector)) {
      const link = label.closest('a[href]') || label.querySelector('a[href]') || genericGoogleLeadingOverlay(label, root);
      if (link && (label.textContent.trim() || link.getAttribute('aria-label')) && genericGoogleTailExternalV663(link) &&
          label.getBoundingClientRect().height > 0 && getComputedStyle(label).visibility === 'visible') {
        first = label;
        break;
      }
    }
    if (first) break;
  }
  if (!first) return;
  const divider = section.querySelector('.generic-autopager-divider');
  if (!divider || first.getBoundingClientRect().top - divider.getBoundingClientRect().bottom < 80) return;

  const path = [];
  for (let node = first; node; node = node.parentElement) {
    path.unshift(node);
    if (node === root) break;
  }
  const blank = [];
  // Visit in reading order. A source name, image or real control before the
  // heading ends the leading band, even when it belongs to a different branch.
  for (let i = 0; i < path.length; i++) {
    const node = path[i], next = path[i + 1];
    const rect = node.getBoundingClientRect(), css = getComputedStyle(node);
    if (rect.width >= box.width * .7 && /^(static|relative)$/.test(css.position)) {
      if (parseFloat(css.marginTop) >= 80) node.style.setProperty('margin-top', '0px', 'important');
      const padding = parseFloat(css.paddingTop);
      if (next && padding >= 80 && css.backgroundImage === 'none' && (!css.maskImage || css.maskImage === 'none') &&
          !genericGoogleLeadingPaddingPaint(node, padding)) {
        node.style.setProperty('padding-top', '0px', 'important');
      }
    }
    if (!next) break;
    let foundContent = false;
    for (let sibling = node.firstChild; sibling && sibling !== next; sibling = sibling.nextSibling) {
      if (sibling.nodeType === 3 && sibling.textContent.trim()) { foundContent = true; break; }
      if (sibling.nodeType !== 1 || sibling.matches('style,script,template,noscript,link,meta')) continue;
      const r = sibling.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (genericGoogleSlotHasContent(sibling)) { foundContent = true; break; }
      if (r.width >= box.width * .7 && r.height > 0 && !/^(absolute|fixed)$/.test(getComputedStyle(sibling).position)) {
        blank.push({ node: sibling, top: r.top, bottom: r.bottom });
      }
    }
    if (foundContent) break;
  }
  // Count the union, since empty flex/grid cells may sit side by side.
  blank.sort((a, b) => a.top - b.top);
  let covered = 0, bottom = -Infinity;
  for (const slot of blank) {
    covered += Math.max(0, slot.bottom - Math.max(slot.top, bottom));
    bottom = Math.max(bottom, slot.bottom);
  }
  if (covered >= 80) for (const slot of blank) slot.node.style.setProperty('display', 'none', 'important');
}

// Some mobile titles are plain siblings of a stretched, empty result link.
function genericGoogleLeadingOverlay(label, root) {
  const title = label.getBoundingClientRect();
  if (!title.width || !title.height) return null;
  for (let p = label.parentElement, depth = 0; p && p !== root && depth < 3; p = p.parentElement, depth++) {
    for (const a of p.children) {
      if (!a.matches('a[href]') || !genericGoogleTailExternalV663(a)) continue;
      const r = a.getBoundingClientRect();
      if (r.left <= title.left + 2 && r.right >= title.left + Math.min(title.width / 2, 100) &&
          r.top <= title.top + 2 && r.bottom >= title.bottom - 2) return a;
    }
  }
  return null;
}

function genericGoogleLeadingPaddingPaint(node, padding) {
  if (node.shadowRoot || node.matches('a,button,[role="img"],[role="button"]')) return true;
  for (const pseudo of ['::before', '::after']) {
    const paint = getComputedStyle(node, pseudo);
    if (paint.content && !['none', 'normal'].includes(paint.content) && paint.display !== 'none') return true;
  }
  const top = node.getBoundingClientRect().top;
  for (const child of node.querySelectorAll('*')) {
    const r = child.getBoundingClientRect();
    if (r.width && r.height && r.top < top + padding - 1 && r.bottom > top &&
        /^(absolute|fixed|sticky)$/.test(getComputedStyle(child).position)) return true;
  }
  return false;
}

function genericGoogleSlotHasContent(slot) {
  const view = slot.ownerDocument.defaultView;
  const stack = [slot];
  // A painted color sample or CSS-made symbol can carry information without
  // text, links or an image resource. A blank card normally has a neutral face.
  const illustrated = style => {
    if (style.backgroundImage !== 'none' || style.maskImage && style.maskImage !== 'none') return true;
    const rgb = style.backgroundColor.match(/^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)/);
    return rgb ? Math.max(...rgb.slice(1)) - Math.min(...rgb.slice(1)) > 18 :
      !!style.backgroundColor && style.backgroundColor !== 'transparent';
  };
  const controls = 'a[href],button,input,select,textarea,details,iframe,object,embed,video,audio,canvas,svg,math,' +
    '[role="img"],[role="button"],[role="link"],[tabindex],[aria-label],[aria-labelledby],[title],[contenteditable="true"]';
  while (stack.length) {
    const node = stack.pop();
    if (node.matches('script,style,link,meta,template,noscript')) continue;
    const css = view.getComputedStyle(node);
    if (css.display === 'none' || Number(css.opacity) === 0) continue;
    const visible = css.visibility === 'visible';
    // A copied spinner has no producer. Keep a progress widget that also
    // contains a result, media, human-readable text or a control.
    if (node.matches('progress,[role="progressbar"],g-loading-icon') && !node.textContent.trim() &&
        !node.querySelector('a[href],button,input,img,video,canvas,iframe')) continue;
    if (node.matches('[role="status"][aria-busy="true"]') && !node.childElementCount && !node.textContent.trim() &&
        !node.matches('[tabindex],a,button') && !illustrated(css)) continue;
    // Detached blank embeds have no producer. Keep any authored source,
    // lazy-load hint, srcdoc, or frame with an actual document inside it.
    if (node.matches('iframe') && (!node.getAttribute('src') || node.getAttribute('src') === 'about:blank') &&
        !node.matches('[srcdoc],[data-src],[data-url],[data-lazy-src]') &&
        (!node.matches('[aria-label],[title]') || /^(?:広告|advertisement|ad)$/i.test((node.getAttribute('aria-label') || node.title || '').trim()))) {
      try {
        const body = node.contentDocument?.body;
        if (body && !body.childElementCount && !body.textContent.trim() && !illustrated(css)) continue;
      } catch (_) { }
    }
    const extent = node.getBoundingClientRect();
    if ((!extent.width || !extent.height) && /^(hidden|clip)$/.test(css.overflowY) &&
        /^(hidden|clip)$/.test(css.overflowX) && !node.matches(controls) &&
        !node.querySelector(controls + ',img,source')) continue;
    if (visible) {
      if (node.matches(controls) || node.shadowRoot || illustrated(css)) return true;
      if (node.matches('img') && (node.alt || node.hasAttribute('srcset') ||
          !genericGoogleImagePlaceholderV666(node.currentSrc || node.getAttribute('src')) ||
          genericGoogleImageActivationPendingV666(node, genericGoogleImagePlaceholderV666))) return true;
      if (node.matches('source[srcset],source[data-srcset]')) return true;
      if ([...node.childNodes].some(child => child.nodeType === 3 && /[^\s\u200b-\u200d\ufeff]/.test(child.data))) return true;
      for (const pseudo of ['::before', '::after']) {
        const paint = view.getComputedStyle(node, pseudo);
        if (paint.display === 'none' || paint.visibility !== 'visible' || ['none', 'normal', ''].includes(paint.content)) continue;
        if (!['""', "''"].includes(paint.content) || illustrated(paint)) return true;
      }
    }
    for (const child of node.children) stack.push(child);
  }
  return false;
}
// Imported results share one document. Resolve local HTML references inside
// their own result page before attaching controls to the live DOM.
function scopeGenericGoogleReferences(root, page, sourceURL, documentURL) {
  const attrs = ['for', 'form', 'list', 'headers', 'aria-labelledby', 'aria-describedby', 'aria-controls',
    'aria-owns', 'aria-activedescendant', 'aria-details', 'aria-errormessage', 'aria-flowto', 'popovertarget', 'commandfor'];
  const links = root.querySelectorAll(attrs.map(name => '[' + name + ']').join(',') + ',a[href*="#"],input[type="radio"][name],details[name]');
  if (!links.length) return;
  let serial = 0;
  const doc = root.ownerDocument;
  const byId = new Map();
  for (const node of root.querySelectorAll('[id]')) if (!byId.has(node.id)) byId.set(node.id, node);
  const aliases = new Map();
  const disclosureGroups = new Map();
  const usedNames = new Set(Array.from(root.querySelectorAll('details[name]'), node => node.getAttribute('name')));
  const sources = new Set([sourceURL, documentURL].filter(Boolean).map(url => url.split('#')[0]));
  const fresh = () => {
    let id;
    do { id = 'generic-autopager-local-' + page + '-' + (++serial); } while (doc.getElementById(id) || byId.has(id) || usedNames.has(id) || doc.getElementsByName(id).length);
    return id;
  };
  const local = id => {
    if (aliases.has(id)) return aliases.get(id);
    const target = byId.get(id);
    if (!target || target.namespaceURI !== 'http://www.w3.org/1999/xhtml' || !doc.getElementById(id)) return id;
    const alias = fresh();
    target.id = alias;
    aliases.set(id, alias);
    return alias;
  };
  let radioForm;
  for (const node of links) {
    for (const attr of attrs) {
      const value = node.getAttribute(attr);
      if (!value) continue;
      const updated = value.replace(/[^\t\n\f\r ]+/g, local);
      if (updated !== value) node.setAttribute(attr, updated);
    }
    if (node.matches('a[href*="#"]')) {
      const href = node.getAttribute('href');
      const hash = href.indexOf('#');
      try {
        const id = decodeURIComponent(href.slice(hash + 1));
        if (byId.has(id) && (hash === 0 || sources.has(href.slice(0, hash)))) {
          const alias = local(id);
          if (hash || alias !== id) node.setAttribute('href', '#' + (alias === id ? href.slice(hash + 1) : alias));
        }
      } catch (_) { }
    }
    if (node.matches('details[name]')) {
      const name = node.getAttribute('name');
      if (name) {
        if (!disclosureGroups.has(name)) disclosureGroups.set(name, fresh());
        node.setAttribute('name', disclosureGroups.get(name));
      }
    }
    if (node.matches('input[type="radio"]') && node.name && !node.hasAttribute('form') && !node.closest('form')) {
      if (!radioForm) {
        radioForm = doc.createElement('form');
        radioForm.id = fresh();
        radioForm.hidden = true;
        // Connect the owner ahead of checked inputs so they never join the
        // first page's unowned radio group, even briefly during insertion.
        root.insertBefore(radioForm, root.firstChild);
      }
      node.setAttribute('form', radioForm.id);
    }
  }
}

// A hidden label referenced by an accessible control contributes its text even
// when it paints nothing. Keep its original (hidden) ancestors and descendants.
function pruneGenericGoogleHiddenPanels(root) {
  const removable = root.querySelectorAll('[hidden],[inert]');
  const collapsed = root.querySelectorAll('[aria-expanded="false"][aria-controls]');
  if (!removable.length && !collapsed.length) return;
  const byId = new Map();
  for (const node of root.querySelectorAll('[id]')) if (!byId.has(node.id)) byId.set(node.id, node);
  const keep = new Set();
  const attrs = ['aria-labelledby', 'aria-describedby', 'aria-details', 'aria-errormessage'];
  for (const owner of root.querySelectorAll(attrs.map(attr => '[' + attr + ']').join(','))) {
    for (const attr of attrs) {
      const value = owner.getAttribute(attr);
      if (!value) continue;
      for (const id of value.trim().split(/\s+/)) {
        const label = byId.get(id);
        if (!label) continue;
        for (let p = label; p && p !== root && !keep.has(p); p = p.parentElement) keep.add(p);
        for (const nested of label.querySelectorAll('[hidden],[inert]')) keep.add(nested);
      }
    }
  }
  for (const node of removable) if (!keep.has(node)) node.remove();
  for (const control of collapsed) {
    const panel = byId.get(control.getAttribute('aria-controls'));
    if (panel && root.contains(control) && !keep.has(panel)) panel.remove();
  }
}
// Keep the original external destination when Google supplies a /goto link.
// Restrict unwrapping to same-origin Google result redirects and web URLs.
function genericGoogleGotoDestination(link, base) {
  const raw = link.getAttribute('href');
  if (!raw || !raw.includes('/goto')) return null;
  try {
    const from = new URL(base), wrapper = new URL(raw, from);
    if (wrapper.origin !== from.origin || !/^(?:www\.)?google\.[a-z.]+$/i.test(wrapper.hostname) || wrapper.pathname !== '/goto') return null;
    for (const value of [wrapper.searchParams.get('url'), wrapper.searchParams.get('q'),
      link.getAttribute('data-href'), link.getAttribute('data-url')]) {
      if (!value || !/^https?:\/\//i.test(value)) continue;
      const target = new URL(value);
      if (target.origin !== wrapper.origin) return target.href;
    }
    // Mobile Google also returns an opaque url token and a session id. The
    // complete Google URL is the navigable link; the token is not a URL.
    const token = wrapper.searchParams.get('url');
    if (token && wrapper.searchParams.get('gsessionid') && !/^(?:[a-z][\w+.-]*:|[/?#])|\s/i.test(token)) return wrapper.href;
  } catch (_) { }
  return null;
}

function genericGoogleGotoIdentity(link, base) {
  const href = genericGoogleGotoDestination(link, base);
  if (!href) return '';
  const text = (link.getAttribute('aria-label') || link.textContent || '').trim().replace(/\s+/g, ' ');
  const row = link.closest('article,.MjjYud,[data-snhf]') || link.parentElement;
  const title = row?.querySelector('h3,[role="heading"]')?.textContent.trim();
  const site = row?.querySelector('cite,[data-dtld]')?.textContent.trim();
  // Redirect tokens can rotate for an identical page. Preserve different
  // result lists, and only use the exact URL when no label is available.
  return text || title ? 'goto:' + JSON.stringify([text, title || '', site || '']) : href;
}

function normalizeGenericGoogleGotoLinks(root, base) {
  for (const link of root.querySelectorAll('a[href*="/goto"]')) {
    const dest = genericGoogleGotoDestination(link, base);
    if (dest) link.setAttribute('href', dest);
  }
}

function genericGoogleReadyFrameRoot(root) {
  if (!root) return false;
  for (const link of root.querySelectorAll('a[href]')) {
    if (genericGoogleTailExternalV663(link)) return true;
  }
  return false;
}

// Mobile Google can replace its initial shell after DOMContentLoaded. Bind
// the pager to the populated results rather than an empty, soon-detached node.
function startGenericPagerWithGoogleResults(start) {
  const route = genericGoogleTailRouteV663();
  const query = new URLSearchParams(location.search);
  if (window.top !== window.self || !route || !query.get('q') || query.get('tbm') === 'isch' || query.get('udm') === '2') {
    start();
    return;
  }
  const ready = () => {
    const root = document.querySelector('#rso') || document.querySelector('#search [role="main"],#search');
    return root?.querySelector('h3,[role="heading"]') || genericGoogleReadyFrameRoot(root);
  };
  if (ready()) { start(); return; }

  let frame = 0;
  const observer = new MutationObserver(() => {
    if (!frame) frame = requestAnimationFrame(check);
  });
  const stop = () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    window.removeEventListener('pagehide', leave);
  };
  const check = () => {
    frame = 0;
    if (!genericGoogleTailRouteV663()) { stop(); return; }
    if (ready()) { stop(); start(); }
  };
  // Terminal, empty search pages should not retain an observer.
  const leave = event => { if (!event.persisted) stop(); };
  const timeout = setTimeout(stop, 30000);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('pagehide', leave);
}
function e(){if(/^search\.yahoo\.co\.jp$/i.test(location.hostname)&&/^\/realtime\/search\/?$/i.test(location.pathname))return;if(isGenericFashionProductPageV646())return;if(window.__genericFashionAutoPagerV641)return;if(/^(?:www\.)?rlab-store\.jp$/i.test(location.hostname))return;const t={preloadPx:1400,maxPages:30,updateAddressBar:!1,showStatus:!0,googleUseRenderedFrame:!0,googleFrameTimeoutMs:12e3,googleRemoveImageSectionsAfterFirstPage:!0,googleRemovePeopleAlsoSearchAfterFirstPage:!0,googleFixBrokenMultiImageRichResults:!0,googleForceJapaneseUi:!0,googleRestoreYouTubeOriginalTitles:!0,excludedHosts:[/(^|\.)buzzap\.jp$/i,/(^|\.)pimeyes\.com$/i,/(^|\.)youtube\.com$/i,/(^|\.)x\.com$/i,/(^|\.)twitter\.com$/i,/(^|\.)instagram\.com$/i,/(^|\.)facebook\.com$/i,/(^|\.)tiktok\.com$/i,/^mail\.google\.com$/i,/^docs\.google\.com$/i,/^drive\.google\.com$/i],siteRules:[{host:/(^|\.)sumahodigest\.com$/i,content:"#main",next:"link[rel~=next][href],.pagination a.next[href],.pagination .next a[href],a[rel~=next][href]"},{host:/(^|\.)buzzap\.jp$/i,content:"#primary",next:"link[rel~=next][href],nav.posts-navigation .nav-previous a[href]",remove:"nav.posts-navigation"}]};if(window.top!==window.self)return;if(!/^https?:$/.test(location.protocol))return;if(!document.body)return;if(t.excludedHosts.some(t=>t.test(location.hostname)))return;let e=null;const n=[".generic-yahoo-comments-tab-hidden-v61",".generic-yahoo-thread-block-hidden-v27",".generic-yahoo-comment-topics-hidden-v37",".generic-yahoo-top-promo-hidden-v38",".generic-yahoo-aux-row-hidden-v35",".generic-yahoo-joint-project-hidden-v46",".generic-yahoo-trending-words-hidden-v47",".generic-yahoo-feature-promo-hidden-v47",".generic-yahoo-prerecommend-promo-hidden-v56",".generic-yahoo-pre-subnav-slot-hidden-v57",".generic-yahoo-economy-pre-subnav-hidden-v58",".generic-yahoo-empty-wrapper-hidden-v44"].join(",");document.querySelectorAll("#generic-autopager-status").forEach(t=>{"停止"===st(t.textContent)&&(t.textContent="",t.setAttribute("aria-hidden","true"),t.style.setProperty("display","none","important"))});const o=location.hostname;if(/(^|\.)news\.yahoo\.co\.jp$/i.test(o)&&(function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideYahooCommentsTabV61)return;document.documentElement.dataset.genericYahooHideYahooCommentsTabV61="1";const e="generic-yahoo-comments-tab-hidden-v61",n="generic-yahoo-comments-tab-style-v61";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n          width: 0 !important;\n          min-width: 0 !important;\n          max-width: 0 !important;\n          margin: 0 !important;\n          padding: 0 !important;\n          border: 0 !important;\n          overflow: hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),r=t=>{if(!(t instanceof HTMLElement))return;const n=t.closest('a[href],button,[role="tab"]')||t;let r=n.closest("li")||n;if(r===n&&n.parentElement instanceof HTMLElement){const t=n.parentElement,e=q(t);"ヤフコメ"===o(H(t))&&e.width>35&&e.width<Math.max(220,.35*window.innerWidth)&&e.height>24&&e.height<110&&(r=t)}r===document.body||r===document.documentElement||/^(HTML|BODY|MAIN|NAV)$/i.test(r.tagName)||(r.classList.add(e),r.setAttribute("aria-hidden","true"),r.dataset.genericYahooCommentsTabV61="1")};F(e=>{if(t())for(const t of L(e,'a[href],button,[role="tab"],li,span,div')){if(!(t instanceof HTMLElement))continue;if(k(t))continue;const e=H(t);if(e.length>20)continue;if("ヤフコメ"!==o(e))continue;const n=q(t);n.top>260||n.height<20||n.height>110||r(t)}},[0,250,900,1800],{incremental:!0,interest:/ヤフコメ/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideEveryoneThreadsV27)return;document.documentElement.dataset.genericYahooHideEveryoneThreadsV27="1";const e="generic-yahoo-everyone-threads-hidden",n="generic-yahoo-thread-block-hidden-v27",o="generic-yahoo-everyone-threads-style-v27";for(const l of document.querySelectorAll(`.${e}`))l.classList.remove(e),l.removeAttribute("aria-hidden"),l.style.removeProperty("display"),l.style.removeProperty("visibility"),l.style.removeProperty("max-height"),l.style.removeProperty("min-height"),l.style.removeProperty("height"),l.style.removeProperty("margin"),l.style.removeProperty("padding"),l.style.removeProperty("border"),l.style.removeProperty("overflow");if(document.getElementById("generic-yahoo-everyone-threads-style-v25")?.remove(),!document.getElementById(o)){const t=document.createElement("style");t.id=o,t.textContent=`\n        .${n} {\n          display: none !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const r=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),i=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.height,t.scrollHeight||0),o=Math.max(e.width,t.scrollWidth||0);return n<120||o<200||n>Math.max(1100,1.15*window.innerHeight)||t.querySelectorAll("a[href]").length>28||t.querySelectorAll("*").length>260},a=t=>{let e=0;return/みんなのスレッド(?:（β版）|\(β版\))?/.test(t)&&(e+=3),/今日のお題/.test(t)&&(e+=1),/みんなの投稿/.test(t)&&(e+=1),/スレッド一覧を見る/.test(t)&&(e+=2),/ニュースのこと、身近な疑問/.test(t)&&(e+=1),e>=5},s=t=>/ヤフコメで話題|Yahoo!?ニュースライブ|あなたにおすすめ/.test(t),c=t=>{const e=[];let n=t;for(let o=0;n&&o<7;o+=1,n=n.parentElement){if(!(n instanceof HTMLElement))continue;if(i(n))continue;const t=r(H(n,!0));if(!t||t.length>3500)continue;if(!a(t))continue;if(s(t))continue;const o=q(n),c=Math.max(1,o.width)*Math.max(1,o.height);e.push({node:n,area:c,textLength:t.length})}return e.sort((t,e)=>t.area-e.area||t.textLength-e.textLength),e[0]?.node||null};F(e=>{if(t())for(const t of(t=>{const e=[];for(const n of L(t,'h1,h2,h3,h4,h5,h6,[role="heading"],div,span,p')){if(k(n))continue;const t=H(n);t.length>60||/^みんなのスレッド(?:（β版）|\(β版\))?$/.test(r(t))&&e.push(n)}return e})(e)){const e=c(t);e&&!e.classList.contains(n)&&(e.classList.add(n),e.setAttribute("aria-hidden","true"),e.dataset.genericYahooThreadBlockV40="1")}},[350,1200,3e3],{incremental:!0,interest:/みんなのスレッド/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideCommentTopicsV37)return;document.documentElement.dataset.genericYahooHideCommentTopicsV37="1";const e="generic-yahoo-comment-topics-hidden-v37",n="generic-yahoo-comment-topics-style-v37";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<220||o<150||o>Math.max(2800,2.5*window.innerHeight)||t.querySelectorAll("*").length>320},i=t=>{let e=0;return/ヤフコメで話題/.test(t)&&(e+=3),/急上昇ワード/.test(t)&&(e+=2),/おすすめのヤフコメを見る/.test(t)&&(e+=1),/(?:^|\D)1(?:\D|$)/.test(t)&&/(?:^|\D)2(?:\D|$)/.test(t)&&/(?:^|\D)3(?:\D|$)/.test(t)&&(e+=1),e>=3},a=t=>/Yahoo!?ニュースライブ|みんなのスレッド|フォロー中のヤフコメを見る/.test(t),s=t=>{const e=[];let n=t;for(let s=0;n&&s<8;s+=1,n=n.parentElement){if(!(n instanceof HTMLElement)||r(n))continue;const t=o(H(n,!0));if(!t||t.length>5e3)continue;if(!i(t))continue;if(a(t))continue;const s=q(n),c=Math.max(1,s.width)*Math.max(1,s.height);e.push({node:n,score:c+t.length})}return e.sort((t,e)=>t.score-e.score),e[0]?.node||null};F(n=>{if(t())for(const t of(t=>{const e=[];for(const n of L(t,'a,button,[role="link"],h1,h2,h3,h4,h5,h6,div,span,p')){if(!(n instanceof HTMLElement))continue;if(k(n))continue;const t=H(n);t.length>80||"ヤフコメで話題"===o(t)&&e.push(n)}return e})(n)){const n=s(t);n&&!n.classList.contains(e)&&(n.classList.add(e),n.setAttribute("aria-hidden","true"),n.dataset.genericYahooCommentTopicsV40="1")}},[260,900,2200],{incremental:!0,interest:/ヤフコメで話題/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideTopPromoV38)return;document.documentElement.dataset.genericYahooHideTopPromoV38="1";const e="generic-yahoo-top-promo-hidden-v38",n="generic-yahoo-top-promo-style-v38";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`.${e}{display:none!important;}`,(document.head||document.documentElement).appendChild(t)}const o=t=>{const e=String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[›»＞>→]+$/g,"").trim();if(!e||e.length>180)return!1;const n=/LINE(?:ニュース|NEWS|スタンプ)/i.test(e),o=/無料|コラボ|もらえる|キャンペーン|スタンプ/.test(e);return n&&o},r=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE|SECTION)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<220||o<36||o>190||t.querySelectorAll("a[href]").length>4||t.querySelectorAll("*").length>70},i=t=>{const e=[];let n=t.closest('a[href],button,[role="link"]')||t;for(let i=0;n&&i<6;i+=1,n=n.parentElement){if(!(n instanceof HTMLElement)||r(n))continue;const t=H(n,!0);if(!o(t))continue;if(/ヤフコメで話題|主要ニュース|あなたにおすすめ/.test(t))continue;const i=q(n),a=Math.max(1,i.width)*Math.max(1,i.height);e.push({node:n,score:a})}return e.sort((t,e)=>t.score-e.score),e[0]?.node||null};F(n=>{if(!t())return;for(const t of L(n,'a,button,[role="link"],div,span,p')){if(!(t instanceof HTMLElement))continue;if(k(t))continue;const n=H(t);if(n.length>180||!o(n))continue;const r=i(t);r&&!r.classList.contains(e)&&(r.classList.add(e),r.setAttribute("aria-hidden","true"),r.dataset.genericYahooTopPromoV40="1")}},[200,700,1800],{incremental:!0,interest:/LINE/i})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideAuxRowsV35)return;document.documentElement.dataset.genericYahooHideAuxRowsV35="1";const e="generic-yahoo-aux-row-hidden-v35",n="generic-yahoo-aux-row-style-v35";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=[{key:"follow-comments",exact:/^フォロー中のヤフコメを見る$/},{key:"recommended-comments",exact:/^おすすめのヤフコメを見る$/},{key:"news-live",exact:/^Yahoo!?ニュースライブ$/i},{key:"news-tieup",exact:/^Yahoo!?ニュース ?タイアップ$/i}],i=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE|SECTION)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<180||o<32||o>190||t.querySelectorAll("a[href]").length>3||t.querySelectorAll("*").length>55},a=t=>/あなたにおすすめ|ヤフコメで話題|みんなのスレッド|主要ニュース|記事一覧/.test(t),s=(t,e)=>{const n=[];let r=t.closest('a[href],button,[role="link"]')||t;for(let s=0;r&&s<5;s+=1,r=r.parentElement){if(!(r instanceof HTMLElement)||i(r))continue;const s=o(H(r,!0));if(!e.exact.test(s)&&!s.startsWith(o(H(t))))continue;if(s.length>110||a(s))continue;if("news-live"===e.key&&!/^Yahoo!?ニュースライブ/.test(s))continue;if("news-tieup"===e.key&&!/^Yahoo!?ニュース?タイアップ/.test(s))continue;if("follow-comments"===e.key&&!/^フォロー中のヤフコメを見る$/.test(s))continue;if("recommended-comments"===e.key&&!/^おすすめのヤフコメを見る$/.test(s))continue;const c=q(r),l=Math.max(1,c.width)*Math.max(1,c.height),u=r.matches('a[href],button,[role="link"]')?-1e5:0;n.push({node:r,score:l+u})}return n.sort((t,e)=>t.score-e.score),n[0]?.node||null},c=(t,e)=>{const n=[];for(const r of L(e,'a,button,[role="link"],h1,h2,h3,h4,h5,h6,div,span,p')){if(!(r instanceof HTMLElement))continue;if(k(r))continue;const e=H(r);e.length>90||t.exact.test(o(e))&&n.push(r)}return n};F(n=>{if(t())for(const t of r)for(const o of c(t,n)){const n=s(o,t);n&&!n.classList.contains(e)&&(n.classList.add(e),n.setAttribute("aria-hidden","true"),n.dataset.genericYahooAuxRowV40=t.key)}},[250,900,2200],{incremental:!0,interest:/フォロー中のヤフコメを見る|おすすめのヤフコメを見る|Yahoo!?ニュース\s*(?:ライブ|タイアップ)/i})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideJointProjectV46)return;document.documentElement.dataset.genericYahooHideJointProjectV46="1";const e="generic-yahoo-joint-project-hidden-v46",n="generic-yahoo-joint-project-style-v46";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s 　]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=t=>{const e=o(t);if(!e||e.length>180)return!1;const n=/(?:\[|【)?共同.*?企画(?:\]|】)?/.test(e),r=/#|問い直す|普通|もっとみる|もっと見る/.test(e);return n&&r},i=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE|SECTION)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<200||o<32||o>160||t.querySelectorAll("a[href]").length>4||t.querySelectorAll("*").length>80},a=t=>{const e=[];let n=t.closest('a[href],button,[role="link"]')||t;for(let a=0;n&&a<6;a+=1,n=n.parentElement){if(!(n instanceof HTMLElement)||i(n))continue;const t=o(H(n,!0));if(!r(t))continue;if(/あなたにおすすめ|ヤフコメで話題|みんなのスレッド|主要ニュース|記事一覧/.test(t))continue;const a=q(n),s=Math.max(1,a.width)*Math.max(1,a.height),c=n.matches('a[href],button,[role="link"]')?-1e5:0;e.push({node:n,score:s+c})}return e.sort((t,e)=>t.score-e.score),e[0]?.node||null};F(n=>{if(!t())return;for(const t of L(n,'a,button,[role="link"],div,span,p')){if(!(t instanceof HTMLElement))continue;if(k(t))continue;const n=H(t);if(n.length>180||!r(n))continue;const o=a(t);o&&!o.classList.contains(e)&&(o.classList.add(e),o.setAttribute("aria-hidden","true"),o.dataset.genericYahooJointProjectV46="1")}},[250,900,2200],{incremental:!0,interest:/共同.*企画/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideTrendingWordsV47)return;document.documentElement.dataset.genericYahooHideTrendingWordsV47="1";const e="generic-yahoo-trending-words-hidden-v47",n="generic-yahoo-trending-words-style-v47";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`.${e}{display:none!important;}`,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s 　]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=t=>{const e=o(t);return!(!e||e.length>90)&&/^ウェブ検索の急上昇ワード(?:もっとみる|もっと見る)?$/i.test(e)},i=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE|SECTION)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<220||o<28||o>120||t.querySelectorAll("*").length>50},a=t=>{const e=[];let n=t.closest('a[href],button,[role="link"]')||t;for(let a=0;n&&a<6;a+=1,n=n.parentElement){if(!(n instanceof HTMLElement)||i(n))continue;const t=o(H(n,!0));if(!r(t))continue;const a=q(n),s=Math.max(1,a.width)*Math.max(1,a.height);e.push({node:n,score:s})}return e.sort((t,e)=>t.score-e.score),e[0]?.node||null};F(n=>{if(t())for(const t of L(n,'a,button,[role="link"],div,span,p')){if(!(t instanceof HTMLElement))continue;if(k(t))continue;const n=H(t);if(n.length>90||!r(n))continue;const o=a(t);o&&!o.classList.contains(e)&&(o.classList.add(e),o.setAttribute("aria-hidden","true"),o.dataset.genericYahooTrendingWordsV47="1")}},[200,700,1800],{incremental:!0,interest:/ウェブ検索の急上昇ワード/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHideFeaturePromoV47)return;document.documentElement.dataset.genericYahooHideFeaturePromoV47="1";const e="generic-yahoo-feature-promo-hidden-v47",n="generic-yahoo-feature-promo-style-v47";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`.${e}{display:none!important;}`,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s 　]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=t=>{const e=o(t);if(!e||e.length>160)return!1;const n=/特集/.test(e),r=/もっとみる|もっと見る|チェック|探そう|今週末行ける|エリア|日程/.test(e);return n&&r},i=t=>{if(!(t instanceof HTMLElement))return!0;if(t===document.documentElement||t===document.body)return!0;if(/^(HTML|BODY|MAIN|ARTICLE|SECTION)$/i.test(t.tagName))return!0;if(t.matches('[role="main"],#root,#app,#content,#main'))return!0;const e=q(t),n=Math.max(e.width,t.scrollWidth||0),o=Math.max(e.height,t.scrollHeight||0);return n<220||o<36||o>150||t.querySelectorAll("a[href]").length>4||t.querySelectorAll("*").length>70},a=t=>{const e=[];let n=t.closest('a[href],button,[role="link"]')||t;for(let a=0;n&&a<6;a+=1,n=n.parentElement){if(!(n instanceof HTMLElement)||i(n))continue;const t=o(H(n,!0));if(!r(t))continue;if(/あなたにおすすめ|ヤフコメで話題|みんなのスレッド|主要ニュース|記事一覧/.test(t))continue;const a=q(n),s=Math.max(1,a.width)*Math.max(1,a.height),c=n.matches('a[href],button,[role="link"]')?-1e5:0;e.push({node:n,score:s+c})}return e.sort((t,e)=>t.score-e.score),e[0]?.node||null};F(n=>{if(t())for(const t of L(n,'a,button,[role="link"],div,span,p')){if(!(t instanceof HTMLElement))continue;if(k(t))continue;const n=H(t);if(n.length>160||!r(n))continue;const o=a(t);o&&!o.classList.contains(e)&&(o.classList.add(e),o.setAttribute("aria-hidden","true"),o.dataset.genericYahooFeaturePromoV47="1")}},[250,900,2200],{incremental:!0,interest:/特集/})}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooHidePreRecommendPromoV56)return;document.documentElement.dataset.genericYahooHidePreRecommendPromoV56="1";const e="generic-yahoo-prerecommend-promo-hidden-v56",n="generic-yahoo-prerecommend-promo-style-v56";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n          height: 0 !important;\n          min-height: 0 !important;\n          max-height: 0 !important;\n          margin: 0 !important;\n          padding: 0 !important;\n          border: 0 !important;\n          overflow: hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),r=t=>{if(!(t instanceof HTMLElement))return!1;const e=P(t);if("none"===e.display||"hidden"===e.visibility)return!1;const n=q(t);return n.width>40&&n.height>2},i=t=>{t instanceof HTMLElement&&(t.classList.contains(e)||t!==document.documentElement&&t!==document.body&&(t.classList.add(e),t.setAttribute("aria-hidden","true"),t.dataset.genericYahooPreRecommendPromoV56="1"))},a=t=>{if(!(t instanceof HTMLElement&&r(t)))return!1;const e=q(t),n=o(H(t));return e.height<=24&&n.length<=4},s=(t,n)=>{if(!(t instanceof HTMLElement&&r(t)))return!1;if(t.classList.contains(e))return!1;const i=q(t);if(i.width<220||i.height<28||i.height>190)return!1;if(i.bottom>n+12)return!1;const a=H(t,!0),s=o(a);if(!s||/あなたにおすすめ/.test(s))return!1;if((t=>{const e=o(t);return!!e&&/(分前|時間前|日前|配信|更新|視聴回数|コメント|解説|号外|NEW|速報|\d+\+?解説)/.test(e)})(s))return!1;if(t.querySelectorAll("*").length>120)return!1;if(/ヤフコメで話題|みんなのスレッド|フォロー中のヤフコメを見る|おすすめのヤフコメを見る|Yahoo!?ニュース(?:ライブ|タイアップ)?|急上昇ワード|ウェブ検索の急上昇ワード|共同.*?企画|特集|花火|ポイント|キャンペーン|無料|LINE(?:NEWS|ニュース|スタンプ)/.test(s))return!0;const c=t.querySelectorAll("img,picture,video").length,l=t.querySelectorAll('a[href],button,[role="link"]').length,u=/[›»＞>→]$/.test((a||"").trim())||!!t.querySelector('[class*="arrow"],[class*="chevron"],[aria-label*="もっと"],[aria-label*="次"]');return c>=1&&l<=6&&s.length<=220||!!(u&&l<=6&&s.length<=220)};F(e=>{if(t())for(const t of(t=>{const e=[];for(const n of L(t,'h1,h2,h3,h4,h5,h6,[role="heading"],div,span,p')){if(!(n instanceof HTMLElement))continue;if("あなたにおすすめ"!==o(H(n)))continue;let t=n;for(let n=0;t&&n<7;n+=1,t=t.parentElement){if(!(t instanceof HTMLElement&&r(t)))continue;if(t===document.body||t===document.documentElement)continue;if(/^(HTML|BODY|MAIN)$/i.test(t.tagName))continue;const n=q(t);if(n.width<220||n.height<24||n.height>260)continue;if(!o(H(t,!0)).includes("あなたにおすすめ"))continue;const i=Math.max(1,n.width)*Math.max(1,n.height);e.push({node:t,score:i})}}return e.sort((t,e)=>t.score-e.score),e.map(t=>t.node)})(e)){const e=q(t).top;let n=t.previousElementSibling,o=0;for(;n&&o<6;){const t=n;if(n=t.previousElementSibling,o+=1,t instanceof HTMLElement){if(!a(t)){s(t,e)&&(i(t),t.previousElementSibling&&a(t.previousElementSibling)&&i(t.previousElementSibling),t.nextElementSibling&&a(t.nextElementSibling)&&i(t.nextElementSibling));break}i(t)}}}},[250,900,2200])}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooPreSubnavSlotV57)return;document.documentElement.dataset.genericYahooPreSubnavSlotV57="1";const e="generic-yahoo-pre-subnav-slot-hidden-v57",n="generic-yahoo-pre-subnav-slot-style-v57";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display:none !important;\n          height:0 !important;\n          min-height:0 !important;\n          max-height:0 !important;\n          margin:0 !important;\n          padding:0 !important;\n          border:0 !important;\n          overflow:hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),r=t=>{if(!(t instanceof HTMLElement))return!1;const e=P(t);if("none"===e.display||"hidden"===e.visibility)return!1;const n=q(t);return n.width>40&&n.height>4},i=t=>{t instanceof HTMLElement&&t!==document.body&&t!==document.documentElement&&(/^(HTML|BODY|MAIN)$/i.test(t.tagName)||(t.classList.add(e),t.setAttribute("aria-hidden","true"),t.dataset.genericYahooPreSubnavSlotV57="1"))},a=t=>{if(!(t instanceof HTMLElement))return!1;const e=o(H(t,!0));if(!e||e.length>180)return!1;const n=["新着","政治","社会","人","国内","国際","経済","経済総合","市況","株式","産業","スポーツ総合","野球","サッカー","モータースポーツ","競馬","ゴルフ","エンタメ総合","音楽","映画","ドラマ","アニメ","ゲーム","IT総合","製品","サービス","地域","北海道","東北","関東","甲信越","東海","北陸","近畿","中国","四国","九州","沖縄"];let i=0;for(const o of n)e.includes(o)&&(i+=1);if(i<3)return!1;if(t.querySelectorAll('a[href],button,[role="tab"],[role="link"]').length<3||!r(t))return!1;const a=q(t);return a.width>=Math.min(.65*window.innerWidth,260)&&a.height>=30&&a.height<=130},s=(t,n)=>{if(!(t instanceof HTMLElement&&r(t)))return!1;if(t.classList.contains(e))return!1;const i=q(t);if(i.width<Math.min(.65*window.innerWidth,240))return!1;if(i.height<28||i.height>170)return!1;if(i.bottom>n+12)return!1;const a=o(H(t,!0));if(/あなたにおすすめ/.test(a))return!1;if(/^(?:新着|政治|社会|人|国内|国際|経済|スポーツ|エンタメ|IT|地域)/.test(a)&&t.querySelectorAll('a[href],button,[role="tab"]').length>=3)return!1;const s=t.querySelectorAll('a[href],button,[role="link"]').length,c=t.querySelectorAll("img,picture,video").length;return!(/(分前|時間前|日前|配信|更新|コメント|解説|NEW|速報|\d+\+?解説)/.test(a)&&s>2)&&!(s>8||c>3)&&a.length<=260},c=t=>{const e=q(t).top;let n=t.previousElementSibling,i=0;for(;n&&i<4;){if(!(n instanceof HTMLElement)){n=n.previousElementSibling,i+=1;continue}if(s(n,e))return n;const t=q(n),a=o(H(n));if(!(r(n)&&t.height<=24&&a.length<=4)){if(n.children.length<=4)for(const t of Array.from(n.children))if(t instanceof HTMLElement&&s(t,e))return n;break}n=n.previousElementSibling,i+=1}return null};F(e=>{if(t())for(const t of(t=>{const e=[];for(const n of L(t,'nav,ul,ol,div,[role="tablist"]'))n instanceof HTMLElement&&a(n)&&e.push(n);return e.sort((t,e)=>{const n=q(t),o=q(e);return n.top-o.top||n.height-o.height}),e})(e)){const e=c(t);e&&i(e)}},[180,700,1800])}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooEconomyPreSubnavV58)return;document.documentElement.dataset.genericYahooEconomyPreSubnavV58="1";const e="generic-yahoo-economy-pre-subnav-hidden-v58",n="generic-yahoo-economy-pre-subnav-style-v58";if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n          height: 0 !important;\n          min-height: 0 !important;\n          max-height: 0 !important;\n          margin: 0 !important;\n          padding: 0 !important;\n          border: 0 !important;\n          overflow: hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const o=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),r=t=>{if(!(t instanceof HTMLElement))return!1;const e=P(t);if("none"===e.display||"hidden"===e.visibility)return!1;const n=q(t);return n.width>40&&n.height>2},i=t=>{t instanceof HTMLElement&&t!==document.body&&t!==document.documentElement&&(/^(HTML|BODY|MAIN)$/i.test(t.tagName)||(t.classList.add(e),t.setAttribute("aria-hidden","true"),t.dataset.genericYahooEconomyPreSubnavV58="1"))},a=t=>{if(!(t instanceof HTMLElement))return!1;const e=o(H(t,!0));if(!["新着","経済総合","市況","株式","産業"].every(t=>e.includes(t)))return!1;if(t.querySelectorAll('a[href],button,[role="tab"],[role="link"]').length<4||!r(t))return!1;const n=q(t);return n.width>=Math.min(.65*window.innerWidth,260)&&n.height>=28&&n.height<=120},s=(t,e)=>{if(!(t instanceof HTMLElement&&r(t)))return!1;const n=q(t);return!(n.width<Math.min(.72*window.innerWidth,280)||n.height<24||n.height>190||n.bottom>e+14||t.querySelectorAll("img,picture,video").length>3||t.querySelectorAll("a[href]").length>9)},c=t=>{const e=q(t).top;let n=t.previousElementSibling,i=0;for(;n&&i<5;){if(!(n instanceof HTMLElement)){n=n.previousElementSibling,i+=1;continue}const t=q(n),a=o(H(n));if(!(r(n)&&t.height<=24&&a.length<=6)){if(s(n,e))return n;if(n.children.length<=6)for(const t of Array.from(n.children))if(t instanceof HTMLElement&&s(t,e))return t;break}n=n.previousElementSibling,i+=1}return null};F(e=>{if(t())for(const t of(t=>{const e=[];for(const n of L(t,'nav,ul,ol,div,[role="tablist"]'))a(n)&&e.push(n);return e.sort((t,e)=>{const n=q(t),o=q(e);return n.height-o.height||t.querySelectorAll("*").length-e.querySelectorAll("*").length}),e})(e)){const e=c(t);e&&i(e)}},[120,450,1e3,2200])}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;if("/"!==location.pathname&&!/^\/categories(?:\/|$)/i.test(location.pathname))return;if("1"===document.documentElement.dataset.genericYahooSpaPulseV40)return;document.documentElement.dataset.genericYahooSpaPulseV40="1";const t=()=>B(0);window.addEventListener("popstate",()=>window.setTimeout(t,50)),window.addEventListener("hashchange",()=>window.setTimeout(t,50)),document.addEventListener("click",e=>{const n=e.target?.closest?.('a,button,[role="tab"]');if(!n)return;let o=n.matches('[role="tab"]')||Boolean(n.closest('[role="tablist"]'));if(!o&&n.matches("a[href]")&&n.closest("nav"))try{const t=new URL(n.getAttribute("href"),location.href);o=/(^|\.)news\.yahoo\.co\.jp$/i.test(t.hostname)&&("/"===t.pathname||/^\/categories(?:\/|$)/i.test(t.pathname))}catch{}o&&(window.setTimeout(t,120),window.setTimeout(t,600))},!0)}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooCompactLeadV45)return;document.documentElement.dataset.genericYahooCompactLeadV45="1";const e="generic-yahoo-compact-lead-v45",n="generic-yahoo-compact-lead-image-v45",o="generic-yahoo-compact-lead-style-v45";if(!document.getElementById(o)){const t=document.createElement("style");t.id=o,t.textContent=`\n        .${e} {\n          max-height: 180px !important;\n          min-height: 0 !important;\n          overflow: hidden !important;\n        }\n        .${e} .${n},\n        .${e} .${n} img,\n        .${e} img.${n} {\n          width: 100% !important;\n          max-height: 180px !important;\n          height: 180px !important;\n          object-fit: cover !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const r=t=>{if(!(t instanceof HTMLElement))return!1;const e=P(t);if("none"===e.display||"hidden"===e.visibility)return!1;const n=q(t);return n.width>20&&n.height>20},i=t=>H(t,!0).replace(/\s+/g," ").trim(),a=t=>{const e=i(t);return!(!e||e.length>180)&&/(新着|政治|社会|人|国内|国際|経済|IT|野球|サッカー|モータースポーツ|競馬|ゴルフ|スポーツ総合)/.test(e)};F(o=>{if(!t())return;for(const t of L(o,"."+e))t.classList.remove(e);for(const t of L(o,"."+n))t.classList.remove(n);const s=(t=>{const e=L(t,"img").filter(t=>{if(!(t instanceof HTMLImageElement&&r(t)))return!1;const e=q(t);if(e.top<0||e.top>Math.max(900,1.4*window.innerHeight))return!1;if(e.width<220||e.height<140)return!1;const n=i(t.closest("a,article,section,div"));return!/LINE|スタンプ|無料|広告|キャンペーン/.test(n)});for(const n of e){let t=n;for(let e=0;t&&e<7;e+=1,t=t.parentElement){if(!(t instanceof HTMLElement&&r(t)))continue;const e=q(t);if(e.width<260||e.height<180||e.height>520)continue;const o=i(t);if(o.length<8||o.length>260)continue;if(/あなたにおすすめ|ヤフコメで話題|みんなのスレッド/.test(o))continue;let s=t.nextElementSibling,c=!1;for(let t=0;s&&t<6;t+=1,s=s.nextElementSibling)if(s instanceof HTMLElement&&a(s)){c=!0;break}if(c||!(q(n).top>260))return{wrap:t,img:n}}}return null})(o);if(!s)return;s.wrap.classList.add(e),s.img instanceof HTMLElement&&s.img.classList.add(n);const c=s.img.closest("picture");c instanceof HTMLElement&&c.classList.add(n)},[350,1e3,2200])}(),function(){if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname))return;const t=()=>"/"===location.pathname||/^\/categories(?:\/|$)/i.test(location.pathname);if(!t())return;if("1"===document.documentElement.dataset.genericYahooEmptyWrapperV44)return;document.documentElement.dataset.genericYahooEmptyWrapperV44="1";const e="generic-yahoo-empty-wrapper-hidden-v44",n="generic-yahoo-empty-wrapper-style-v44",o=[".generic-yahoo-thread-block-hidden-v27",".generic-yahoo-comment-topics-hidden-v37",".generic-yahoo-top-promo-hidden-v38",".generic-yahoo-aux-row-hidden-v35"].join(",");if(!document.getElementById(n)){const t=document.createElement("style");t.id=n,t.textContent=`\n        .${e} {\n          display: none !important;\n        }\n      `,(document.head||document.documentElement).appendChild(t)}const r=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),i=t=>{if(!(t instanceof HTMLElement))return!0;if(t.classList.contains(e))return!0;if(t.matches(o))return!0;const n=P(t);return"none"===n.display||"hidden"===n.visibility},a=t=>{if(!(t instanceof HTMLElement))return!1;if(t===document.body||t===document.documentElement)return!1;if(/^(HTML|BODY|MAIN|ARTICLE)$/i.test(t.tagName))return!1;if(t.matches('[role="main"],#root,#app,#content,#main'))return!1;if(/あなたにおすすめ/.test(r(H(t))))return!1;const e=q(t),n=Math.max(e.width||0,t.scrollWidth||0),o=Math.max(e.height||0,t.scrollHeight||0);if(n<180||o<1||o>260)return!1;if(t.querySelectorAll("*").length>90)return!1;if((t=>{if(!(t instanceof HTMLElement))return!1;if(t.querySelector("img,video,iframe,canvas,picture")&&Array.from(t.querySelectorAll("img,video,iframe,canvas,picture")).some(t=>!i(t)))return!0;for(const e of t.childNodes)if(e.nodeType===Node.TEXT_NODE&&r(e.nodeValue))return!0;return!1})(t))return!1;const a=Array.from(t.children).filter(t=>t instanceof HTMLElement);return a.length?a.every(t=>i(t)):""===r(H(t))},s=t=>{let n=t.parentElement;for(let r=0;n&&r<4&&a(n);r+=1,n=n.parentElement)n.classList.add(e),n.setAttribute("aria-hidden","true"),n.dataset.genericYahooEmptyWrapperV44="1";const o=t.parentElement;for(const r of[o?.previousElementSibling,o?.nextElementSibling])a(r)&&(r.classList.add(e),r.setAttribute("aria-hidden","true"),r.dataset.genericYahooEmptyWrapperV44="1")};F(e=>{if(t())for(const t of L(e,o))s(t)},[300,1e3,2500],{incremental:!0})}(),function(){const t=Array.from(document.querySelectorAll('style[id^="generic-yahoo-"]')).filter(t=>"generic-yahoo-shared-style-v64"!==t.id);if(t.length<2)return;const e=document.createElement("style");e.id="generic-yahoo-shared-style-v64",e.textContent=t.map(t=>t.textContent||"").join("\n"),t[0].replaceWith(e);for(let n=1;n<t.length;n+=1)t[n].remove()}(),function(){const t=rt(location.href);return!!t&&!!/(^|\.)news\.yahoo\.co\.jp$/i.test(t.hostname)&&/^\/(?:pickup|articles|expert\/articles|feature)\//i.test(t.pathname)}()))return void function(){!function(){if("1"===document.documentElement.dataset.genericYahooVideoRecovery)return;document.documentElement.dataset.genericYahooVideoRecovery="1";const t=/(?:エラーコード\s*[:：]?\s*100110[01]|ご利用の環境では映像を視聴できません)/,e=Date.now();let n=null,o=null;const r=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g," ").trim(),i=t=>{if(n===t||document.getElementById("generic-yahoo-video-recovery"))return;n=t;const e=(t=>{let e=t,n=t.parentElement||t;for(let o=0;e&&o<8;o+=1,e=e.parentElement){if(!(e instanceof HTMLElement))continue;const t=e.getBoundingClientRect();if(t.width>=240&&t.height>=130&&(n=e),e.querySelector?.('video,iframe,[class*="player" i],[data-video-id]'))return e;if(t.width>=Math.min(.88*innerWidth,640)&&t.height>=180)return e}return n})(t);if(!(e instanceof HTMLElement))return;"static"===getComputedStyle(e).position&&(e.style.position="relative");const o=document.createElement("div");o.id="generic-yahoo-video-recovery",o.style.cssText=["position:absolute","left:50%","bottom:18px","transform:translateX(-50%)","z-index:2147483647","display:flex","gap:8px","align-items:center","justify-content:center","max-width:94%","font:600 13px/1.2 system-ui,sans-serif"].join(";");const i=(t,e)=>{const n=document.createElement("a");return n.textContent=t,n.href=e,n.rel="noopener noreferrer",n.style.cssText=["display:inline-flex","align-items:center","justify-content:center","min-height:38px","padding:0 14px","border:1px solid rgba(255,255,255,.45)","border-radius:999px","background:rgba(20,20,20,.72)","color:#fff","text-decoration:none","-webkit-backdrop-filter:blur(6px)","backdrop-filter:blur(6px)","white-space:nowrap"].join(";"),n},a=(()=>{const t=/(?:^|\.)(?:yahoo\.co\.jp|yahoo-net\.jp|google\.com|google\.co\.jp|x\.com|twitter\.com|facebook\.com|instagram\.com|youtube\.com)$/i,e=/(?:^|\.)(?:fnn\.jp|news\.ntv\.co\.jp|newsdig\.tbs\.co\.jp|news\.tv-asahi\.co\.jp|mbs\.jp|ktv\.jp|ytv\.co\.jp|tv-tokyo\.co\.jp)$/i,n=[];for(const o of document.querySelectorAll('main a[href],article a[href],[role="main"] a[href]')){let i;try{i=new URL(o.getAttribute("href"),location.href)}catch{continue}if(!/^https?:$/.test(i.protocol))continue;if(t.test(i.hostname))continue;if(/\.(?:jpg|jpeg|png|gif|webp|svg|pdf)(?:$|\?)/i.test(i.pathname))continue;const a=r([o.textContent,o.getAttribute("aria-label"),o.getAttribute("title"),o.querySelector("img")?.alt].filter(Boolean).join(" "));let s=0;e.test(i.hostname)&&(s+=1e3),/FNN|プライムオンライン|日テレ|TBS|テレ朝|テレビ朝日|MBS|関西テレビ|読売テレビ/i.test(a)&&(s+=500),/元記事|配信元|記事提供|提供元|公式|動画/i.test(a)&&(s+=300),i.pathname&&"/"!==i.pathname&&(s+=120),/広告|PR|シェア|コメント|ランキング|関連記事|お問い合わせ/i.test(a)&&(s-=800),o.closest('[class*="article" i],article')&&(s+=100),n.push({href:i.href,score:s})}return n.sort((t,e)=>e.score-t.score),n[0]?.score>300?n[0].href:""})();a?o.appendChild(i("元動画",a)):o.appendChild(i("元動画検索",(()=>{const t=r(document.querySelector("h1")?.textContent||document.title).replace(/\s*[-｜|].*Yahoo!ニュース.*$/i,"").slice(0,120),e=r(document.body?.innerText).slice(0,5e3);let n="";return/FNN|プライムオンライン/i.test(e)?n="fnn.jp":/日テレNEWS/i.test(e)?n="news.ntv.co.jp":/TBS NEWS DIG/i.test(e)?n="newsdig.tbs.co.jp":/テレ朝news|テレビ朝日/i.test(e)&&(n="news.tv-asahi.co.jp"),`https://www.google.com/search?q=${encodeURIComponent(`${n?`site:${n} `:""}"${t}"`)}`})())),o.appendChild(i("Chrome再生",`intent://${location.host}${location.pathname}${location.search}${location.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.href)};end`)),e.appendChild(o)},a=()=>{(()=>{for(const t of document.querySelectorAll("iframe")){const e=t.getAttribute("allow")||"",n=["autoplay","fullscreen","encrypted-media","picture-in-picture"],o=new Set(e.split(";").map(t=>t.trim()).filter(Boolean));for(const t of n)o.add(t);t.setAttribute("allow",[...o].join("; ")),t.setAttribute("allowfullscreen","")}})();const n=(()=>{const e=[];for(const n of document.querySelectorAll("div,p,span")){const o=r(n.textContent);if(!o||o.length>420||!t.test(o))continue;const i=n.getBoundingClientRect();i.width<80||i.height<14||e.push({element:n,area:i.width*i.height,length:o.length})}return e.sort((t,e)=>t.area-e.area||t.length-e.length),e[0]?.element||null})();n&&i(n),Date.now()-e<45e3&&(o=window.setTimeout(a,600))},s=new MutationObserver(a);s.observe(document.documentElement,{childList:!0,subtree:!0,characterData:!0}),a(),window.setTimeout(()=>{s.disconnect(),o&&clearTimeout(o)},46500)}();const t=["記事全文を読む","記事全文を表示","記事の全文を読む","全文を読む","記事を読む","続きを読む","記事の続きを読む"],e=Date.now();let n=!1,o=null,r=null,i=null,a=0;const s=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[›»＞>→]+$/g,"").trim(),c=()=>{n=!0,o&&o.disconnect(),o=null,r&&clearTimeout(r),r=null},l=t=>{if(!(t instanceof Element))return!1;const e=getComputedStyle(t);if("none"===e.display||"hidden"===e.visibility)return!1;if(0===Number(e.opacity))return!1;const n=t.getBoundingClientRect();return n.width>0&&n.height>0},u=()=>{const t=[document],e=[document.documentElement],n=new Set(e);for(;e.length;){const o=e.shift();if(o&&o.querySelectorAll)for(const r of o.querySelectorAll("*"))r.shadowRoot&&!n.has(r.shadowRoot)&&(n.add(r.shadowRoot),t.push(r.shadowRoot),e.push(r.shadowRoot))}return t},m=t=>s([t.getAttribute?.("aria-label"),t.getAttribute?.("title"),t.getAttribute?.("alt"),t.value,t.innerText,t.textContent].filter(Boolean).join(" ")),d=e=>e?t.map(s).includes(e)?1e3:/記事(?:の)?全文(?:を)?(?:読む|表示)/.test(e)?950:/^(?:記事の)?続きを読む/.test(e)?900:/全文を読む/.test(e)?850:-1:-1,h=t=>t instanceof Element?t.closest('a[href],button,[role="button"],input[type="button"],input[type="submit"]')||t:null,f=t=>{const e=h(t);if(!e)return"";const n=[e.getAttribute?.("href"),e.getAttribute?.("data-href"),e.getAttribute?.("data-url"),e.getAttribute?.("data-link"),e.getAttribute?.("data-redirect-url")].filter(Boolean);for(const o of n)try{const t=new URL(o,location.href);if(/^https?:$/.test(t.protocol)&&t.href!==location.href)return t.href}catch{}return""},g=t=>{const e=h(t);if(!e)return!1;const n=Date.now();if(e===i&&n-a<1500)return!1;i=e,a=n;const o=f(e);if(o)return c(),location.replace(o),!0;try{e.click()}catch{try{e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window}))}catch{return!1}}return window.setTimeout(()=>{(!document.contains(e)||d(m(e))<0)&&c()},1200),!0},p=()=>{if(n)return;const t=(()=>{const t=[],e=["a[href]","button",'[role="button"]','input[type="button"]','input[type="submit"]',"[data-href]","[data-url]"].join(",");for(const n of u())for(const o of n.querySelectorAll(e)){const e=m(o);let n=d(e);if(n<0)continue;l(o)&&(n+=100),o.closest?.('main,article,[role="main"]')&&(n+=80);const r=f(o);r&&/news\.yahoo\.co\.jp\/(?:articles|expert\/articles)\//i.test(r)&&(n+=120),t.push({element:o,score:n})}return t.sort((t,e)=>e.score-t.score),t[0]?.element||null})();if(t&&g(t))return;const o=(()=>{if(!/^\/pickup\//i.test(location.pathname))return null;const t=[];for(const e of u())for(const n of e.querySelectorAll("a[href]")){let e;try{e=new URL(n.getAttribute("href"),location.href)}catch{continue}if(!/(^|\.)news\.yahoo\.co\.jp$/i.test(e.hostname))continue;if(!/^\/(?:articles|expert\/articles)\//i.test(e.pathname))continue;let o=100;const r=m(n);o+=Math.max(0,d(r)),n.closest('main,article,[role="main"]')&&(o+=200),l(n)&&(o+=40),/コメント|ランキング|関連記事|もっと見る/.test(r)&&(o-=500),t.push({element:n,score:o})}return t.sort((t,e)=>e.score-t.score),t[0]?.element||null})();if(o&&g(o))return;const i=(()=>{if(!/^\/pickup\//i.test(location.pathname))return"";for(const t of document.querySelectorAll("script:not([src])")){const e=t.textContent||"";if(!e||e.length>5e6)continue;const n=e.match(/https?:\\?\/\\?\/news\.yahoo\.co\.jp\\?\/(?:articles|expert\\?\/articles)\\?\/[A-Za-z0-9_-]+/i);if(n)return n[0].replace(/\\\//g,"/").replace(/\\u002F/gi,"/")}return""})();if(i)return c(),void location.replace(i);Date.now()-e>=6e4?c():r=window.setTimeout(p,400)};o=new MutationObserver(()=>{n||p()}),o.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href","data-href","data-url","style","class","hidden","aria-hidden","aria-label"]}),p()}();/(^|\.)sumahodigest\.com$/i.test(o)&&function(){if(!/(^|\.)sumahodigest\.com$/i.test(location.hostname))return;if("1"===document.documentElement.dataset.genericSumahoDigestCleanup)return;document.documentElement.dataset.genericSumahoDigestCleanup="1";const t="generic-sumahodigest-hidden",e="generic-sumahodigest-cleanup-style-v29";if(!document.getElementById(e)){const n=document.createElement("style");n.id=e,n.textContent=`\n        /* Cocoon系テーマのSNSフォロー欄（記事・一覧ページ共通） */\n        .sns-follow,\n        .sns-follow-message,\n        .sns-follow-buttons,\n        .sns-buttons-follow,\n        [class*="sns-follow" i],\n        [id*="sns-follow" i],\n\n        /* 記事本文のページ番号ナビ。リンクはDOMに残し、見た目だけ消す */\n        body.single .pagination,\n        body.single .page-numbers,\n        body.single .post-page-numbers,\n        body.single .pager-links,\n        body.single .page-links,\n        body.single nav[aria-label*="pagination" i],\n        body.single nav[aria-label*="ページ"],\n        body.single [class*="pagination" i],\n        body.single [id*="pagination" i],\n        .${t} {\n          display: none !important;\n          visibility: hidden !important;\n          max-height: 0 !important;\n          min-height: 0 !important;\n          height: 0 !important;\n          margin: 0 !important;\n          padding: 0 !important;\n          border: 0 !important;\n          overflow: hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(n)}const n=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").trim(),o=e=>{e instanceof HTMLElement&&(e.classList.add(t),e.setAttribute("aria-hidden","true"))},r=t=>{const e=t.closest('.sns-follow,[class*="sns-follow" i],[id*="sns-follow" i],section,aside');if(e instanceof HTMLElement&&e!==document.body)return e;let o=t;for(let r=0;o&&r<7;r+=1,o=o.parentElement){if(!(o instanceof HTMLElement))continue;const t=n(o.innerText||o.textContent);if(!t.includes("Sumahodigestをフォローする"))continue;if(t.length>260)continue;const e=o.getBoundingClientRect();if(e.height>=45&&e.height<=420)return o}return t.parentElement},i=()=>{(()=>{const t=document.querySelectorAll("h1,h2,h3,h4,h5,h6,div,p,span,strong");for(const e of t){const t=e.textContent||"";t.length>80||"Sumahodigestをフォローする"===n(t)&&o(r(e))}})(),(()=>{const t=Array.from(document.querySelectorAll("a[href]")),e=t=>[t.getAttribute("href"),t.getAttribute("title"),t.getAttribute("aria-label"),t.className,t.textContent].filter(Boolean).join(" ").toLowerCase(),n=t=>{const n=e(t);return/(?:^|[\s/:.-])(?:x|twitter)(?:[\s/:.-]|$)/i.test(n)||/x\.com|twitter\.com/i.test(n)},r=t=>{const n=e(t);return/(?:rss|feed|フィード|購読)/i.test(n)};for(const i of t.filter(n)){let t=i.parentElement;for(let e=0;t&&e<5;e+=1,t=t.parentElement){if(!(t instanceof HTMLElement))continue;if(t===document.body||t===document.documentElement)break;if(t.closest(".generic-autopager-divider,.generic-autopager-page"))continue;const e=Array.from(t.querySelectorAll("a[href]"));if(e.length<2||e.length>5)continue;if(!e.some(n)||!e.some(r))continue;if(t.querySelector("article,h1,h2,.entry-card,.article-list"))continue;const i=`${t.className||""} ${t.id||""}`.toLowerCase(),a=/sns|follow|social|button/.test(i),s=2===e.length;if((a||s)&&!(t.getBoundingClientRect().height>260)){o(t);break}}}})(),(()=>{const t=[".pagination","nav.pagination","ul.page-numbers",".page-numbers",".post-page-numbers",".pager-links",".page-links",'nav[aria-label*="pagination" i]','nav[aria-label*="ページ"]','[class*="pagination" i]','[id*="pagination" i]'].join(",");for(const n of document.querySelectorAll(t)){if(!(n instanceof HTMLElement))continue;if(n.closest(".generic-autopager-divider,.generic-autopager-page"))continue;const t=n.matches("a,span,li")&&n.closest("nav,ul,ol,div")||n;o(t)}const e=document.querySelectorAll('a[aria-current="page"],span[aria-current="page"],.current.page-numbers');for(const r of e){const t=n(r.textContent);if(!/^\d+$/.test(t))continue;const e=r.closest('nav,ul,ol,[role="navigation"],div');if(!(e instanceof HTMLElement))continue;const i=e.querySelectorAll("a[href]"),a=n(e.textContent);i.length>=2&&/(?:…|\.\.\.|›|»|＞|次)/.test(a)&&o(e)}})()};let a=null;const s=()=>{null===a&&(a=window.setTimeout(()=>{a=null,document.hidden||i()},180))};i(),document.addEventListener("GenericAutoPagerLoaded",s,{passive:!0}),new MutationObserver(s).observe(document.documentElement,{childList:!0,subtree:!0})}(),/(^|\.)buzzap\.jp$/i.test(o)&&function(){if(!/(^|\.)buzzap\.jp$/i.test(location.hostname))return;if("1"===document.documentElement.dataset.genericBuzzapHidePostNavigationV35)return;document.documentElement.dataset.genericBuzzapHidePostNavigationV35="1";const t="generic-buzzap-post-navigation-hidden-v35",e="generic-buzzap-post-navigation-style-v35";if(!document.getElementById(e)){const n=document.createElement("style");n.id=e,n.textContent=`\n        .${t} {\n          display: none !important;\n          visibility: hidden !important;\n          max-height: 0 !important;\n          min-height: 0 !important;\n          height: 0 !important;\n          margin: 0 !important;\n          padding: 0 !important;\n          border: 0 !important;\n          overflow: hidden !important;\n        }\n      `,(document.head||document.documentElement).appendChild(n)}const n=t=>String(t||"").replace(/[\s\u00a0\u3000]+/g,"").replace(/[〈〉<>«»‹›]/g,"").trim(),o=t=>/^過去の投稿$/.test(n(t)),r=t=>/^新しい投稿$/.test(n(t)),i=t=>o(t)||r(t),a=e=>{e instanceof HTMLElement&&(e.classList.add(t),e.setAttribute("aria-hidden","true"))},s=t=>!(t instanceof HTMLElement&&t!==document.body&&t!==document.documentElement&&!/^(HTML|BODY|MAIN|ARTICLE)$/i.test(t.tagName)&&!t.matches('[role="main"],#root,#app,#content,#main')&&!t.querySelector("h1,h2,h3,article,img,video,iframe")),c=t=>{let e=t.closest('nav,.navigation,.post-navigation,.posts-navigation,.nav-links,.pager,.paging,[role="navigation"]')||t.parentElement;for(let i=0;e&&i<6;i+=1,e=e.parentElement){if(!(e instanceof HTMLElement)||s(e))continue;const t=Array.from(e.querySelectorAll("a[href]")),i=e.querySelectorAll("*"),a=e.getBoundingClientRect(),c=Math.max(a.height,e.scrollHeight||0);if(t.length<2||t.length>6)continue;if(i.length>60||c>260)continue;const l=t.some(t=>o(t.textContent||t.getAttribute("aria-label"))),u=t.some(t=>r(t.textContent||t.getAttribute("aria-label")));if(!l||!u)continue;const m=n(e.innerText||e.textContent);if(m.includes("過去の投稿")&&m.includes("新しい投稿")&&!(m.length>80))return e}return null},l=t=>{const e=[];let o=t;for(let r=0;o&&r<5;r+=1,o=o.parentElement){if(!(o instanceof HTMLElement)||s(o))continue;const t=n(o.innerText||o.textContent);if(!i(t))continue;const r=o.querySelectorAll("a[href]"),a=o.querySelectorAll("*"),c=o.getBoundingClientRect(),l=Math.max(c.width,o.scrollWidth||0),u=Math.max(c.height,o.scrollHeight||0);r.length<1||r.length>2||a.length>24||l<90||u<24||u>180||e.push({node:o,area:Math.max(1,l)*Math.max(1,u)})}return e.sort((t,e)=>e.area-t.area),e[0]?.node||t},u=()=>{const t=Array.from(document.querySelectorAll("a[href]"));for(const e of t){const t=e.textContent||e.getAttribute("aria-label")||"";if(!i(t))continue;const n=c(e);if(n){a(n);continue}const o=l(e);o&&a(o)}};let m=null;const d=()=>{null===m&&(m=window.setTimeout(()=>{m=null,document.hidden||u()},180))};u(),document.addEventListener("GenericAutoPagerLoaded",d,{passive:!0}),new MutationObserver(d).observe(document.documentElement,{childList:!0,subtree:!0})}();const r=Y(location.href),i=['nav[aria-label*="pagination" i]','nav[aria-label*="ページ"]',".pagination",".pager",".paging",".page-nav",".page-navi",".pagenation",'[class*="pagination" i]','[class*="pager" i]','[class*="paging" i]','[id*="pagination" i]','[id*="pager" i]','[id*="paging" i]'].join(","),a=["#search","#search-results","#results",".search-results",".searchResult",".results",".result-list",".product-list",".products",".post-list",".entries","main",'[role="main"]',"#main","#content",".main-content",".content",".main"],s=["script","noscript","template",'link[rel="canonical"]','link[rel~="next"]','link[rel~="prev"]',i].join(","),c=new Map,l={loading:!1,paused:!1,stopped:!1,pages:1,nextUrl:null,currentSourceUrl:location.href,loadedUrls:new Set,target:null,targetSelector:null,rule:null,lastError:"",contentSignatures:new Set,statusDetail:"",retryCount:0,retryTimer:0};var u;l.loadedUrls.add(ot(location.href)),l.rule=(u=location.hostname,t.siteRules.find(t=>t.host?.test(u))||null);let m=null,d=null;if(l.target=O(document,l.rule),l.targetSelector=r?null:l.rule?.content||function(t){if(!t||t===document.body)return"body";if(t.id)return`#${at(t.id)}`;const e=t.getAttribute("data-testid");if(e)return`[data-testid="${n=e,String(n).replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"]`;var n;const o=Array.from(t.classList).filter(t=>t.length<=40&&!/^js-|active|current|selected/i.test(t)).slice(0,2);return o.length?`${t.tagName.toLowerCase()}${o.map(t=>`.${at(t)}`).join("")}`:t.tagName.toLowerCase()}(l.target),l.nextUrl=$(document,location.href,l.rule),r&&l.target){const t=z(l.target,location.href);t&&l.contentSignatures.add(t)}if(!l.target||!l.nextUrl)return void(l.stopped=!0);m=function(){const e=document.createElement("style");if(e.textContent="\n      .generic-autopager-page {\n        display: block !important;\n        position: relative !important;\n        max-width: 100%;\n      }\n      .generic-autopager-divider {\n        box-sizing: border-box;\n        width: 100%;\n        margin: 28px 0 20px;\n        padding: 9px 12px;\n        border-top: 2px solid rgba(127,127,127,.45);\n        border-bottom: 1px solid rgba(127,127,127,.25);\n        background: rgba(127,127,127,.08);\n        text-align: center;\n        font: 600 13px/1.4 system-ui,sans-serif;\n        clear: both;\n      }\n      .generic-autopager-divider a {\n        color: inherit !important;\n        text-decoration: none !important;\n      }\n      .generic-autopager-page img,\n      .generic-autopager-page g-img {\n        opacity: 1 !important;\n        visibility: visible !important;\n      }\n      .generic-autopager-page g-img > img {\n        display: block !important;\n      }\n      .generic-autopager-page [hidden],\n      .generic-autopager-page [inert],\n      .generic-autopager-page details:not([open]) > :not(summary) {\n        display: none !important;\n      }\n      #generic-autopager-status-v2 {\n        position: fixed !important;\n        z-index: 2147483647 !important;\n        right: max(10px, env(safe-area-inset-right)) !important;\n        bottom: max(10px, env(safe-area-inset-bottom)) !important;\n        min-width: 58px !important;\n        max-width: 118px !important;\n        box-sizing: border-box !important;\n        padding: 7px 10px !important;\n        border: 1px solid rgba(255,255,255,.18) !important;\n        border-radius: 999px !important;\n        background: rgba(25,25,25,.48) !important;\n        color: #fff !important;\n        box-shadow: 0 3px 14px rgba(0,0,0,.16) !important;\n        -webkit-backdrop-filter: blur(5px) !important;\n        backdrop-filter: blur(5px) !important;\n        font: 600 11.5px/1.25 system-ui,sans-serif !important;\n        white-space: nowrap !important;\n        overflow: hidden !important;\n        text-overflow: ellipsis !important;\n        text-align: center !important;\n        user-select: none !important;\n        -webkit-user-select: none !important;\n        touch-action: manipulation !important;\n        cursor: pointer !important;\n        transition: opacity .16s ease !important;\n      }\n      #generic-autopager-status-v2.generic-autopager-status-hidden {\n        opacity: 0 !important;\n      }\n    ",document.documentElement.appendChild(e),!t.showStatus)return null;const n=document.createElement("button");return n.id="generic-autopager-status-v2",n.type="button",n.textContent="準備",document.body.appendChild(n),n}(),d=document.createElement("div"),d.id="generic-autopager-sentinel",d.setAttribute("aria-hidden","true"),d.style.cssText="height:1px;width:100%;pointer-events:none;clear:both;",(/(^|\.)buzzap\.jp$/i.test(location.hostname)&&"primary"===l.target?.id?l.target:document.body).appendChild(d),function(t){if(r)return;const e=l.nextUrl;if(e)for(const n of t.querySelectorAll("a[href]")){const t=et(n,location.href);if(t&&ot(t)===ot(e)){const t=n.closest(i);t&&(t.dataset.genericAutopagerHidden="true",t.style.setProperty("display","none","important"));break}}}(document),dt(`自動 1/${t.maxPages}`);const h=/(^|\.)buzzap\.jp$/i.test(location.hostname)&&d.parentNode===l.target?Math.max(t.preloadPx,5000):t.preloadPx;const genericGoogleReadAheadV665=r?createGenericGoogleReadAheadV665(l,f):null;async function f(){if(l.loading||l.paused||l.stopped||genericGoogleReadAheadV665&&!genericGoogleReadAheadV665.valid())return;const googleReadAheadTicketV665=genericGoogleReadAheadV665?.ticket();if(!l.nextUrl)return lt("最終ページです");if(l.pages>=t.maxPages)return lt(`上限${t.maxPages}ページ`);const e=ot(r&&t.googleForceJapaneseUi?b(l.nextUrl):l.nextUrl);if(l.loadedUrls.has(e))return lt("同じページを検出しました");const n=rt(e);if(!n||n.origin!==location.origin)return lt("別ドメインの次ページは読み込めません");l.loading=!0,dt(`読込 ${l.pages+1}`);let o=null;try{let n,i,a,googleTitleStartedV666;if(r&&t.googleUseRenderedFrame){const r=await async function(e){t.googleForceJapaneseUi&&(e=b(e));const n=document.createElement("iframe");n.id="generic-autopager-google-frame",n.setAttribute("aria-hidden","true"),n.tabIndex=-1,n.style.cssText=["position:fixed!important","left:0!important","top:0!important","width:100vw!important","height:100vh!important","border:0!important","opacity:.001!important","pointer-events:none!important","z-index:-2147483647!important"].join(";");let o=!1;const r=()=>{o||(o=!0,n.remove())};try{await g(n,e,t.googleFrameTimeoutMs);const o=n.contentWindow,i=n.contentDocument;if(!o||!i)throw new Error("Googleページを参照できません");const a=o.location.href||e,s=U(i);if(s)throw new Error(s);const c=await p(i,t.googleFrameTimeoutMs);const googleTitleStartedV666=t.googleRestoreYouTubeOriginalTitles?primeGenericGoogleTitlesV666(c,S,C):undefined;return await hydrateGenericGoogleFrameV666(o,i,c,K),await captureGenericGoogleLayoutRequiredV662(c),await hydrateGenericGoogleCapturedImagesV666(c,a,K,Z),{document:i,root:c,url:a,cleanup:r,titleStarted:googleTitleStartedV666}}catch(i){throw r(),i}}(e);n=r.document,i=r.url,a=r.root,o=r.cleanup,googleTitleStartedV666=r.titleStarted}else{const t=await fetch(e,{method:"GET",credentials:"include",redirect:"follow",headers:{Accept:"text/html,application/xhtml+xml"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);const o=t.headers.get("content-type")||"";if(o&&!/text\/html|application\/xhtml\+xml/i.test(o))throw new Error("HTMLではない応答");const r=await t.text();if(n=(new DOMParser).parseFromString(r,"text/html"),i=t.url||e,/(^|\.)supjav\.com$/i.test(location.hostname)){const t=st(n.title||""),e=st(n.body?.textContent||"").slice(0,1200);if(/404|page not found|not found/i.test(`${t} ${e}`))return l.nextUrl=null,void lt("最終ページです")}a=l.targetSelector&&it(n,l.targetSelector)||O(n,l.rule)}if(l.loadedUrls.has(ot(i)))return l.nextUrl=null,void lt("同じページを検出しました");if(r){const t=U(n);if(t)throw new Error(t)}if(!a)throw new Error("次ページの本文領域を特定できません");let c="";if(r){if(c=z(a,i),!c)throw new Error("Google検索結果を取得できません");if(l.contentSignatures.has(c))return l.nextUrl=null,void lt("同じ検索結果を検出しました")}const u=await async function(e,n,o){const i=document.createElement("section");i.className="generic-autopager-page",i.dataset.page=String(o),i.dataset.sourceUrl=n;const a=document.createElement("div");a.className="generic-autopager-divider";const c=document.createElement("a");c.href=n,c.textContent=`ページ ${o}`,c.rel="nofollow",a.appendChild(c),i.appendChild(a);const u=document.importNode(e,!0);if(r&&isGenericGoogleLayoutSourceV647(e)&&!await applyGenericGoogleLayoutV647(e,u))throw new Error("検索結果の表示が更新されました。再読み込みしてください");if(r)pruneGenericGoogleFeaturedProductsV672?.(u);for(const t of u.querySelectorAll(s))t.remove();if(r){for(const t of u.querySelectorAll('#botstuff,#bres,[role="navigation"],a#pnnext,script,noscript,template'))t.remove();o>=2&&(t.googleRemoveImageSectionsAfterFirstPage||t.googleRemovePeopleAlsoSearchAfterFirstPage)&&function(t,{removeImages:e=!0,removePeopleAlsoSearch:n=!1}={}){if(!t)return;const o=t=>String(t||"").replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g," ").trim(),r=new WeakMap,i=t=>(r.has(t)||r.set(t,o(t.textContent)),r.get(t)),a=t=>{const e=i(t);return"画像"===e||"Images"===e},s=/^(?:他の人はこちらも検索|People also search for)$/i,c=t=>s.test(i(t)),l=(e,n)=>{if(!e||e===t)return!1;if(e.matches('main,[role="main"],#search,#rso'))return!1;const r=o(e.textContent);if(!r.includes(i(n))||r.length>3500)return!1;const a=e.querySelectorAll('a[href],button,[role="button"],[role="link"],[role="listitem"]').length;return!(a<2||a>30)&&(!(e.querySelectorAll("*").length>240)&&!Array.from(e.querySelectorAll("h3")).some(t=>t!==n&&!n.contains(t)))},u=e=>{let n=e;for(let o=0;n&&n!==t&&o<8;o+=1){if(l(n,e))return n.remove(),!0;n=n.parentElement}return!1},m=e=>{if(!e||e===t)return!1;if(e.querySelectorAll("img,g-img").length<3)return!1;const n=o(e.textContent),r=/(?:その他の画像|もっと見る|Images|More images)/i.test(n),i=Array.from(e.querySelectorAll("a[href]")).some(t=>{const e=t.getAttribute("href")||"";return/(?:[?&](?:tbm=isch|udm=2)(?:&|$)|\/search\/images|images\.google\.)/i.test(e)}),a=Boolean(e.querySelector('g-scrolling-carousel,[role="list"] img:nth-of-type(3),[data-attrid*="image" i],.islrc'));return r||i||a},d=new Set,h=Array.from(t.querySelectorAll('h2,h3,[role="heading"],[aria-level],span,div')).filter(t=>e&&a(t)||n&&c(t));for(const f of h){if(!t.contains(f))continue;if(n&&c(f)){u(f);continue}if(!e||!a(f))continue;let o=f,r=null;for(;o&&o!==t;){if(m(o)){r=o;break}o=o.parentElement}r&&!d.has(r)&&(d.add(r),r.remove())}if(e)for(const f of Array.from(t.querySelectorAll("g-scrolling-carousel"))){let e=f,n=null;for(;e&&e!==t;){const t=o(e.textContent);if(/^(?:画像|Images)(?:\s|$)/i.test(t)&&m(e)){n=e;break}e=e.parentElement}n&&!d.has(n)&&(d.add(n),n.remove())}}(u,{removeImages:t.googleRemoveImageSectionsAfterFirstPage,removePeopleAlsoSearch:t.googleRemovePeopleAlsoSearchAfterFirstPage}),t.googleFixBrokenMultiImageRichResults&&o>=2&&M(u),o>=2&&function(t){if(!t)return;const e=t=>String(t||"").replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g," ").trim(),n=/(?:この動画の\s*\d+\s*件の(?:重要なパート|主要な場面)|この動画の重要なパート|動画内の重要な場面|キーモーメント|key\s+moments?(?:\s+(?:in|from)\s+(?:this|the)\s+video)?|important\s+parts?(?:\s+of\s+(?:this|the)\s+video)?)/i,o=/(?:^|[^\d])(?:\d{1,2}:)?\d{1,2}:\d{2}(?=$|[^\d])/g,r=t=>(e(t?.textContent).match(o)||[]).length,i=t=>Array.from(t?.querySelectorAll?.("a[href]")||[]).some(t=>{try{const e=new URL(t.getAttribute("href")||"",location.href);return/(^|\.)(?:youtube\.com|youtu\.be)$/i.test(e.hostname)}catch{return/(?:youtube\.com|youtu\.be)/i.test(t.getAttribute("href")||"")}}),a=n=>{if(!n||n===t)return!0;const o=Boolean(n.querySelector('h3,[role="heading"]')),r=i(n),a=e(n.textContent);return o&&r&&a.length>500},s=e=>!(!e||e===t||!t.contains(e)||a(e)||(e.remove(),0));for(const u of Array.from(t.querySelectorAll('[aria-expanded="false"][aria-controls]'))){const o=e(u.textContent);if(!n.test(o))continue;const r=u.getAttribute("aria-controls");if(!r)continue;const i=Array.from(t.querySelectorAll("[id]")).find(t=>t.id===r);i&&s(i)}const c=Array.from(t.querySelectorAll('button,[role="button"],summary,h3,h4,div,span')).filter(t=>{const o=e(t.textContent);return o.length>0&&o.length<=180&&n.test(o)});for(const u of c){let n=u,o=null,i=null;for(let s=0;n&&n!==t&&s<9;s+=1){const t=e(n.textContent),s=r(n);if(!o&&t.length<=900&&!a(n)&&(o=n),s>=2&&t.length<=3200&&!a(n)){i=n;break}n=n.parentElement}s(i||o)||s(u.closest('button,[role="button"],summary')||u)}const l=Array.from(t.querySelectorAll('a[href*="youtube.com" i],a[href*="youtu.be" i]'));for(const u of l){let o=u;for(let e=0;o&&o!==t&&e<8&&(!o.querySelector?.('h3,[role="heading"]')||!i(o));e+=1)o=o.parentElement;if(!o||o===t)continue;const a=Array.from(o.querySelectorAll("div,section,ul,ol")).filter(t=>{const n=e(t.textContent);return!(n.length<20||n.length>2600)&&!t.querySelector("h3")&&r(t)>=4});a.sort((t,e)=>t.querySelectorAll("*").length-e.querySelectorAll("*").length);for(const r of a)if(t.contains(r)&&(n.test(e(r.textContent))||r.querySelector("[aria-expanded]"))){s(r);break}}pruneGenericGoogleHiddenPanels(t)}(u)}if(l.rule?.remove)for(const t of u.querySelectorAll(l.rule.remove))t.remove();if(function(t,e){const n=["href","src","poster","action","formaction"];for(const o of t.querySelectorAll("*")){for(const r of n){const t=o.getAttribute(r);t&&!/^(data:|blob:|javascript:|mailto:|tel:|#)/i.test(t)&&Z(o,r,t,e)}const t=o.getAttribute("srcset");t&&o.setAttribute("srcset",Q(t,e))}_(t,e)}(u,n),r)u.classList.add("generic-autopager-google-source-root"),u.dataset.genericAutopagerPage=String(o),normalizeGenericGoogleGotoLinks(u,n),scopeGenericGoogleReferences(u,o,n,e.ownerDocument.URL),i.appendChild(u);else for(;u.firstChild;)i.appendChild(u.firstChild);return i}(a,i,l.pages+1);if(!u||!u.childElementCount)throw new Error("追加できる本文がありません");if(r){cleanGenericGoogleImportedTailV663(u);if(t.googleRestoreYouTubeOriginalTitles)await prepareGenericGoogleTitlesV663(u,S,C,v,{preparation:googleTitleStartedV666,shouldYield:()=>genericGoogleReadAheadV665?.urgent()})}if(genericGoogleReadAheadV665&&(!genericGoogleReadAheadV665.valid(googleReadAheadTicketV665)||l.paused||l.stopped))return;(/(^|\.)buzzap\.jp$/i.test(location.hostname)&&"primary"===l.target?.id&&d?.parentNode===l.target?l.target.insertBefore(u,d):l.target.appendChild(u));const emptyImportedGooglePage=genericGoogleReadAheadV665?.appended(u)===false;if(r&&!emptyImportedGooglePage)checkGenericGooglePageStart(u);/* generic-google-titles-prepared-v663 */const m=()=>{r&&t.googleFixBrokenMultiImageRichResults&&(y(u,i),M(u));if(r){repairGenericGoogleResultBoundariesV658(u);repairGenericGoogleMobileFramesV668(u)}},d=/(^|\.)supjav\.com$/i.test(location.hostname),h=_(u,i),f=d||h;if(d&&J(u,i),m(),r&&t.googleFixBrokenMultiImageRichResults&&(window.requestAnimationFrame(m),window.setTimeout(m,350)),f&&function(t,e,{repairSupjav:n=!1}={}){if(!t?.isConnected)return;let o=!1,r=0,i=0,a=0;const s=["src","srcset","style","class","hidden","aria-hidden","data-src","data-lazy-src","data-original","data-original-src","data-cfsrc","data-url","data-image","data-image-src","data-srcset","data-lazy-srcset","data-original-srcset","data-bg","data-background","data-background-image","data-lazy-bg"],c=()=>{!o&&t.isConnected&&m.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:s})},l=()=>{o||(o=!0,window.clearTimeout(r),window.clearTimeout(a),i&&window.cancelAnimationFrame(i),m.disconnect())},u=()=>{if(i=0,o||!t.isConnected)return l();m.disconnect(),_(t,e),n&&J(t,e),c()},m=new MutationObserver(()=>{o||(window.clearTimeout(r),r=window.setTimeout(()=>{r=0,i&&window.cancelAnimationFrame(i),i=window.requestAnimationFrame(u)},90))});c(),a=window.setTimeout(l,2800)}(u,i,{repairSupjav:d}),c&&l.contentSignatures.add(c),l.loadedUrls.add(ot(i)),l.currentSourceUrl=i,clearTimeout(l.retryTimer),l.retryTimer=0,l.pages+=1,l.retryCount=0,l.nextUrl=emptyImportedGooglePage?genericGoogleForwardLink(n,i):$(n,i,l.rule),l.nextUrl&&l.loadedUrls.has(ot(l.nextUrl))&&(l.nextUrl=null),!emptyImportedGooglePage&&t.updateAddressBar)try{history.replaceState(history.state,"",i)}catch{}emptyImportedGooglePage||document.dispatchEvent(new CustomEvent("GenericAutoPagerLoaded",{detail:{page:l.pages,url:i,container:u}})),l.nextUrl?l.paused?mt():dt(`自動 ${l.pages}/${t.maxPages}`):lt("最終ページです")}catch(i){if(genericGoogleReadAheadV665&&(!genericGoogleReadAheadV665.valid(googleReadAheadTicketV665)||l.paused))return;l.lastError=i instanceof Error?i.message:String(i),/(^|\.)buzzap\.jp$/i.test(location.hostname)&&l.retryCount<3?(l.retryCount+=1,l.stopped=!1,dt(`再試行 ${l.retryCount}/3`,l.lastError),console.warn("[Android AutoPager]",i),clearTimeout(l.retryTimer),l.retryTimer=window.setTimeout(()=>{l.retryTimer=0,!l.loading&&!l.paused&&!l.stopped&&f()},600*l.retryCount)):(l.stopped=!0,dt("失敗",l.lastError),console.warn("[Android AutoPager]",i))}finally{o&&o(),l.loading=!1;if(genericGoogleReadAheadV665)genericGoogleReadAheadV665.schedule();else setTimeout(()=>{!l.stopped&&!l.paused&&!l.retryTimer&&(/(^|\.)buzzap\.jp$/i.test(location.hostname)?d?.isConnected&&d.getBoundingClientRect().top<=window.innerHeight+h:ct()<=h)&&f()},350)}}function g(t,e,n){return new Promise((o,r)=>{let i=!1;const a=window.setTimeout(()=>{i||(i=!0,r(new Error("Google読込タイムアウト")))},n);t.addEventListener("load",()=>{i||(i=!0,clearTimeout(a),o())},{once:!0}),t.addEventListener("error",()=>{i||(i=!0,clearTimeout(a),r(new Error("Googleページを読み込めません")))},{once:!0}),t.src=e,document.documentElement.appendChild(t)})}function p(t,e){return new Promise((n,o)=>{const r=Date.now(),i=()=>{const a=it(t,"#rso")||it(t,"#search [role=main]")||it(t,"#search");if(genericGoogleReadyFrameRoot(a))return void n(a);const s=U(t);s?o(new Error(s)):Date.now()-r>=e?o(new Error("Google検索結果を取得できません")):window.setTimeout(i,120)};i()})}function y(t,e){if(!t?.querySelector||hasGenericGoogleLayoutV647(t))return!1;const n=Boolean(t.querySelector('[data-generic-autopager-commerce-safe="1"]')),o=t=>String(t||"").replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g," ").trim(),r=/(?:[¥￥$€£]\s*\d[\d,.]*(?:\s*[〜～~-]\s*[¥￥$€£]?\s*\d[\d,.]*)?|\d[\d,.]*\s*円(?:\s*[〜～~-]\s*\d[\d,.]*\s*円)?|(?:JPY|USD|EUR)\s*\d[\d,.]*)/i,i=/(?:在庫|送料無料|送料|評価|レビュー|口コミ|[★☆⭐]{3,}|\(\s*\d+\s*\))/i,a='h3,[role="heading"],[aria-level]',s=t=>{const e=t?.getAttribute?.("href")||t?.href||"";if(!e||/^(?:javascript:|#)/i.test(e))return null;let n=rt(e);if(!n||!/^https?:$/.test(n.protocol))return null;if(/^(?:www\.)?google\.[a-z.]+$/i.test(n.hostname)&&"/url"===n.pathname){const t=n.searchParams.get("q")||n.searchParams.get("url");t&&(n=rt(t))}return n&&/^https?:$/.test(n.protocol)?/^(?:www\.)?google\.[a-z.]+$/i.test(n.hostname)?null:{anchor:t,href:e,url:n}:null},c=e=>{const n=Array.from(e.querySelectorAll("a[href]")).map(s).filter(Boolean);if(!n.length)return null;let c=null;const l=Array.from(e.querySelectorAll(a));for(const t of l){if(t.closest('[hidden],[inert],[aria-hidden="true"]'))continue;const e=o(t.textContent);if(e.length<2||e.length>500||r.test(e))continue;const i=s(t.closest("a[href]")||t.querySelector("a[href]")),a=n.find(t=>{const n=o(`${t.anchor.getAttribute("aria-label")||""} ${t.anchor.getAttribute("title")||""}`);return Boolean(n)&&(n.includes(e)||e.includes(n))}),l=i||a||n.find(e=>e.anchor.contains(t)||t.contains(e.anchor))||n[0];let u=1e3+Math.min(e.length,180);t.matches("h3")&&(u+=250),i&&(u+=500),(!c||u>c.score)&&(c={title:e,titleElement:t,primaryLink:l.anchor,link:l,score:u})}if(c)return c;for(const t of n){const e=o(t.anchor.textContent);if(e.length<4||e.length>500||r.test(e))continue;if(/^(?:https?:\/\/|www\.)|^[\w.-]+\.[a-z]{2,}(?:\/|$)/i.test(e))continue;const n=700+Math.min(e.length,180);(!c||n>c.score)&&(c={title:e,titleElement:t.anchor,primaryLink:t.anchor,link:t,score:n})}if(c)return c;const u=Array.from(e.querySelectorAll("div,span"));for(const a of u){if(a.childElementCount>3)continue;const e=o(a.textContent);if(e.length<4||e.length>240||r.test(e)||i.test(e))continue;if(/^(?:https?:\/\/|www\.)|^[\w.-]+\.[a-z]{2,}(?:\/|$)/i.test(e))continue;const s=t.isConnected?window.getComputedStyle(a):null,l=Number.parseFloat(s?.fontSize||"0");if(l&&l<17)continue;const u=300+Math.min(e.length,180)+10*Math.min(l,40);(!c||u>c.score)&&(c={title:e,titleElement:a,primaryLink:n[0].anchor,link:n[0],score:u})}return c},l=[],u=new Set,m=(t.ownerDocument||document).createTreeWalker(t,4);let d=m.nextNode();for(;d;){if(d.parentElement?.closest('[data-generic-autopager-commerce-safe="1"]')){d=m.nextNode();continue}const e=o(d.nodeValue);if(/(?:[¥￥$€£]|円|JPY|USD|EUR)/i.test(e)){let e=d.parentElement;for(let n=0;e&&e!==t&&n<6&&!e.closest('[hidden],[inert],[aria-hidden="true"]');n+=1){const t=o(e.textContent);if(t.length>220)break;if(t.length>=2&&r.test(t)){u.has(e)||(u.add(e),l.push(e));break}e=e.parentElement}}d=m.nextNode()}let h=null;for(const y of l){const e=[];let n=y.parentElement;for(let l=0;n&&n!==t&&l<15;l+=1){const t=o(n.textContent);if(t.length>6200)break;if(r.test(t)){const t=c(n);if(t){const o=n.querySelectorAll(a).length,r=new Set(Array.from(n.querySelectorAll("a[href]")).map(s).filter(Boolean).map(t=>t.url.hostname));o<=3&&r.size<=4&&!hasGenericGoogleMultipleResultsV658(n)&&e.push({card:n,titleInfo:t})}}n=n.parentElement}if(!e.length)continue;const i=e.filter(({card:t})=>t.matches?.('.MjjYud,.g,[data-hveid],[data-snhf],article,[role="article"]'));h=i[i.length-1]||e[e.length-1];break}if(!h)return n;const{card:f,titleInfo:g}=h,{title:p,titleElement:b,primaryLink:w,link:v}=g,x=w?.getAttribute("href")||w?.href||v?.href||"";if(!x||/^(?:javascript:|#)/i.test(x))return!1;const E=Array.from(f.querySelectorAll('cite,p,div,span,em,strong,small,[role="text"]')).slice(0,320),A=t=>t===b||t.contains(b)||b.contains(t);let S="",C=-1;for(const y of E){if(A(y))continue;const t=o(y.textContent);if(t.length<2||t.length>240||t.includes(p))continue;if(!r.test(t))continue;let e=8;/在庫|送料無料|送料/i.test(t)&&(e+=4),/評価|レビュー|口コミ|[★☆⭐]{3,}/i.test(t)&&(e+=4),e+=Math.min(t.length,120)/120,e>C&&(C=e,S=t)}S||(S=o(f.textContent).match(r)?.[0]||"");const M=[];for(const y of E){if(A(y))continue;const t=o(y.textContent);t.length<2||t.length>150||t.includes(p)||!i.test(t)||r.test(t)||M.includes(t)||M.push(t)}const $=M.filter(t=>!M.some(e=>e!==t&&e.length>t.length&&e.includes(t)));for(const y of $.slice(0,3))S.includes(y)||(S+=`${S?" · ":""}${y}`);let T="",L=-1;for(const y of E){if(A(y))continue;const t=o(y.textContent);if(t.length<24||t.length>700||t.includes(p))continue;if(t===S||S.includes(t)||r.test(t)&&t.length<220)continue;if(/^(?:https?:\/\/|www\.)|^[\w.-]+\.[a-z]{2,}(?:\/|$)/i.test(t))continue;let e=t.length;y.matches("p")&&(e+=160),y.childElementCount>5&&(e-=120),e>L&&(L=e,T=t)}const k=t=>{const e=t.getBoundingClientRect?.(),n=Number.parseFloat(t.getAttribute("width")||"")||t.naturalWidth||e?.width||0,o=Number.parseFloat(t.getAttribute("height")||"")||t.naturalHeight||e?.height||0,r=`${t.className||""} ${t.id||""} ${t.alt||""}`,i=/(?:favicon|logo|avatar|profile|icon)/i.test(r)?.08:1;return n>=48&&o>=40?n*o*i:0},q=Array.from(f.querySelectorAll("img")).map(t=>({image:t,score:k(t)})).sort((t,e)=>e.score-t.score)[0];let P=rt(x);if(P&&/^(?:www\.)?google\.[a-z.]+$/i.test(P.hostname)){const t=P.searchParams.get("q")||P.searchParams.get("url");t&&(P=rt(t))}const H=o(f.querySelector("cite")?.textContent),N=H||P?.hostname?.replace(/^www\./i,"")||"サイトを開く",j=o(P?.hostname?.replace(/^www\./i,"")||H).toLowerCase(),I=E.filter(t=>{if(A(t))return!1;if(!(4&t.compareDocumentPosition(b)))return!1;const e=o(t.textContent);return e.length>=2&&e.length<=180&&!r.test(e)&&(!j||e.toLowerCase().includes(j))}).map(t=>o(t.textContent)).sort((t,e)=>e.length-t.length)[0]||N,R=o(I.replace(/https?:\/\/\S+/gi,"")),B=R&&!R.toLowerCase().includes(j)?`${R} · ${N}`:N,F=t.ownerDocument||document,Y=(()=>{const e=[F.body,F.documentElement,F.querySelector("#search"),t];for(const t of e){if(!t)continue;const e=window.getComputedStyle?.(t)?.backgroundColor||"",n=e.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i);if(n&&!(void 0!==n[4]&&Number(n[4])<.5))return{color:e,dark:n.slice(1,4).map(Number).reduce((t,e,n)=>{const o=e/255;return t+(o<=.04045?o/12.92:((o+.055)/1.055)**2.4)*[.2126,.7152,.0722][n]},0)<.3}}return{color:"#fff",dark:!1}})(),z=Y.dark?{background:Y.color,text:"#e8eaed",link:"#8ab4f8",muted:"#bdc1c6",divider:"#3c4043"}:{background:Y.color,text:"#202124",link:"#1967d2",muted:"#4d5156",divider:"#eef0f4"},U=F.createElement("generic-autopager-commerce");U.className="generic-autopager-google-commerce-safe",U.setAttribute("role","article"),U.setAttribute("aria-label",p),U.dataset.genericAutopagerCommerceSafe="1";const V=(t,e)=>U.style.setProperty(t,e,"important");V("display","block"),V("position","relative"),V("inset","auto"),V("transform","none"),V("float","none"),V("clear","both"),V("box-sizing","border-box"),V("width","100%"),V("height","auto"),V("min-height","0"),V("max-height","none"),V("margin","0"),V("padding","0"),V("overflow","visible"),V("border","0"),V("border-bottom",`8px solid ${z.divider}`),V("background-color",z.background),V("color",z.text),V("color-scheme",Y.dark?"dark":"light"),V("--ga-background",z.background),V("--ga-text",z.text),V("--ga-link",z.link),V("--ga-muted",z.muted);let D=U;try{D=U.attachShadow({mode:"open"})}catch{}const W=F.createElement("style");W.textContent="\n      :host{color:var(--ga-text,#202124);background:var(--ga-background,#fff);font-family:Arial,sans-serif}\n      .ga-card,.ga-card *{box-sizing:border-box}\n      .ga-card{display:block;position:relative;width:100%;height:auto;min-height:0;padding:2px 16px 20px;overflow:hidden;background:var(--ga-background,#fff)}\n      .ga-site,.ga-title,.ga-image{color:inherit;text-decoration:none}\n      .ga-site{display:block;position:static;overflow:hidden;margin:0 0 10px;font-size:14px;line-height:1.35;white-space:nowrap;text-overflow:ellipsis}\n      .ga-body{display:flex;position:static;align-items:flex-start;gap:12px;width:100%;height:auto}\n      .ga-copy{display:block;position:static;flex:1 1 auto;min-width:0;width:auto;height:auto}\n      .ga-title{display:block;position:static;margin:0 0 9px;color:var(--ga-link,#1967d2);font-size:22px;line-height:1.32}\n      .ga-card h3{display:block;position:static;margin:0;padding:0;color:inherit;font:inherit;font-weight:400;overflow-wrap:anywhere}\n      .ga-snippet{display:block;position:static;margin:0 0 9px;color:var(--ga-muted,#4d5156);font-size:14px;line-height:1.55;overflow-wrap:anywhere}\n      .ga-meta{display:block;position:static;margin:0;color:inherit;font-size:14px;font-weight:500;line-height:1.5;overflow-wrap:anywhere}\n      .ga-image{display:block;position:static;flex:0 0 min(132px,34vw);width:min(132px,34vw);height:auto;margin:2px 0 0}\n      .ga-image img{display:block;position:static;width:100%;height:auto;max-height:148px;margin:0;border-radius:10px;object-fit:contain}\n    ";const O=t=>{const e=F.createElement("a");e.className=t,e.setAttribute("href",x);for(const n of["target","rel","referrerpolicy"]){const t=w.getAttribute(n);t&&e.setAttribute(n,t)}return e},G=F.createElement("div");G.className="ga-card";const _=O("ga-site");_.textContent=B,G.appendChild(_);const J=F.createElement("div");J.className="ga-body";const X=F.createElement("div");X.className="ga-copy";const Z=O("ga-title"),Q=F.createElement("h3");if(Q.textContent=p,Z.appendChild(Q),X.appendChild(Z),T){const t=F.createElement("p");t.className="ga-snippet",t.textContent=T,X.appendChild(t)}if(S){const t=F.createElement("div");t.className="ga-meta",t.textContent=S,X.appendChild(t)}if(J.appendChild(X),q?.score>0){const t=q.image,e=t.getAttribute("src")||t.currentSrc||"";if(e&&!K(e)){const n=O("ga-image"),r=F.createElement("img");r.src=e,r.alt=o(t.alt)||p,r.loading="eager",r.decoding="async";const i=t.getAttribute("referrerpolicy");i&&r.setAttribute("referrerpolicy",i),n.appendChild(r),J.appendChild(n)}}return G.appendChild(J),D.append(W,G),f.replaceWith(U),y(t,e),!0}function b(t){const e=rt(t);return e&&Y(e.href)?(e.searchParams.set("hl","ja"),e.hash="",e.href):String(t||"")}function w(t,e){const n=x(e.textContent),o=E(n),r=[],i=["aria-label","title","data-title","data-text","alt"];for(const c of t.querySelectorAll("*"))for(const t of i){if(!c.hasAttribute(t))continue;const e=x(c.getAttribute(t));A(e)&&r.push(e)}let a="",s=-1;for(const c of new Set(r)){if(c===n)continue;const t=E(c);if(!t)continue;if(o>=3&&t<=o)continue;const e=12*t+Math.min(c.length,100);e>s&&(a=c,s=e)}return a}function v(t,e){const n=x(e);A(n)&&(t.textContent=n,t.setAttribute("title",n),t.setAttribute("aria-label",n))}function x(t){return String(t||"").normalize("NFC").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,"").replace(/[\s\u00a0]+/g," ").trim()}function E(t){return(String(t||"").match(/[\u3040-\u30ff\u3400-\u9fff]/g)||[]).length}function A(t){const e=x(t);return!(e.length<3||e.length>220||/^(?:YouTube|動画|再生|視聴回数|チャンネル|もっと見る)$/i.test(e)||/^https?:\/\//i.test(e)||/視聴回数\s*[:：]|\d+\s*(?:回視聴|年前|か月前|週間前|日前|時間前)/.test(e))}function S(t){let e=rt(t);if(!e)return null;if(/(^|\.)google\./i.test(e.hostname)&&/^(?:\/url|\/imgres)$/i.test(e.pathname)){const t=e.searchParams.get("url")||e.searchParams.get("q");t&&(e=rt(t))}if(!e)return null;let n="";if(/(^|\.)youtu\.be$/i.test(e.hostname))n=e.pathname.split("/").filter(Boolean)[0]||"";else{if(!/(^|\.)youtube\.com$/i.test(e.hostname))return null;if("/watch"===e.pathname)n=e.searchParams.get("v")||"";else{const t=e.pathname.match(/^\/(?:shorts|live|embed)\/([^/?#]+)/i);n=t?.[1]||""}}return/^[A-Za-z0-9_-]{6,20}$/.test(n)?{videoId:n,canonicalUrl:`https://www.youtube.com/watch?v=${encodeURIComponent(n)}`}:null}async function C(t){if(!t?.videoId)return"";if(c.has(t.videoId))return c.get(t.videoId)||"";const e=(async()=>{const e=`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(t.canonicalUrl)}`;try{const t=await fetch(e,{method:"GET",mode:"cors",credentials:"omit",cache:"force-cache",referrerPolicy:"no-referrer",headers:{Accept:"application/json"}});if(t.ok){const e=await t.json(),n=x(e?.title);if(A(n))return n}}catch{}try{const t=await function(t,e=9e3){const n="function"==typeof GM_xmlhttpRequest?GM_xmlhttpRequest:null,o="undefined"!=typeof GM&&"function"==typeof GM?.xmlHttpRequest?GM.xmlHttpRequest.bind(GM):null,r=n||o;return r?new Promise(n=>{let o=!1;const i=t=>{o||(o=!0,n(t||null))},a=t=>{if(!t||t.status&&t.status>=400)return null;if(t.response&&"object"==typeof t.response)return t.response;try{return JSON.parse(t.responseText||"")}catch{return null}};try{const n=r({method:"GET",url:t,timeout:e,responseType:"json",anonymous:!0,headers:{Accept:"application/json"},onload:t=>i(a(t)),onerror:()=>i(null),ontimeout:()=>i(null),onabort:()=>i(null)});n&&"function"==typeof n.then&&n.then(t=>i(a(t))).catch(()=>i(null))}catch{i(null)}}):Promise.resolve(null)}(e,9e3),n=x(t?.title);if(A(n))return n}catch{}try{const e=await async function(t){if(!t?.videoId)return"";const e=`${t.canonicalUrl}&hl=ja&persist_hl=1&bpctr=9999999999`,n=t=>{const e=String(t||"");if(!e)return"";const n=t=>{const e=document.createElement("textarea");return e.innerHTML=String(t||""),x(e.value||e.textContent||"")},o=[/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i,/<meta[^>]+name=["']title["'][^>]+content=["']([^"']+)["']/i,/<title>([^<]+)<\/title>/i,/"title"\s*:\s*\{\s*"simpleText"\s*:\s*"([^"\\]*(?:\\.[^"\\]*)*)"/i,/"videoDetails"\s*:\s*\{[^{}]*?"title"\s*:\s*"([^"\\]*(?:\\.[^"\\]*)*)"/i];for(const r of o){const t=e.match(r);if(!t?.[1])continue;let o=t[1].replace(/\u0026/g,"&");try{o=o.replace(/\\u([0-9a-fA-F]{4})/g,(t,e)=>String.fromCharCode(parseInt(e,16))),o=o.replace(/\\n/g," ").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}catch{}if(o=n(o).replace(/\s*-\s*YouTube$/i,""),A(o))return o}return""};try{const t=await fetch(e,{method:"GET",mode:"cors",credentials:"omit",cache:"force-cache",referrerPolicy:"no-referrer",headers:{Accept:"text/html,application/xhtml+xml","Accept-Language":"ja,en;q=0.8"}});if(t.ok){const e=n(await t.text());if(A(e))return e}}catch{}try{const t=n(await function(t,e=12e3){const n="function"==typeof GM_xmlhttpRequest?GM_xmlhttpRequest:null,o="undefined"!=typeof GM&&"function"==typeof GM?.xmlHttpRequest?GM.xmlHttpRequest.bind(GM):null,r=n||o;return r?new Promise(n=>{let o=!1;const i=t=>{o||(o=!0,n(String(t||"")))};try{const n=r({method:"GET",url:t,timeout:e,responseType:"text",anonymous:!0,headers:{Accept:"text/html,application/xhtml+xml","Accept-Language":"ja,en;q=0.8"},onload:t=>{if(!t||t.status&&t.status>=400)return i("");i(t.responseText||t.response||"")},onerror:()=>i(""),ontimeout:()=>i(""),onabort:()=>i("")});n&&"function"==typeof n.then&&n.then(t=>{if(!t||t.status&&t.status>=400)return i("");i(t.responseText||t.response||"")}).catch(()=>i(""))}catch{i("")}}):Promise.resolve("")}(e,12e3));if(A(t))return t}catch{}return""}(t);if(A(e))return e}catch{}try{const e=await async function(t){if(!r||!t?.videoId)return"";const e=new URL("/search",location.origin);e.searchParams.set("q",`"${t.canonicalUrl}"`),e.searchParams.set("hl","ja"),e.searchParams.set("gl","jp"),e.searchParams.set("lr","lang_ja"),e.searchParams.set("filter","0");const n=document.createElement("iframe");n.setAttribute("aria-hidden","true"),n.tabIndex=-1,n.style.cssText=["position:fixed!important","left:0!important","top:0!important","width:100vw!important","height:100vh!important","border:0!important","opacity:.001!important","pointer-events:none!important","z-index:-2147483647!important"].join(";");try{await g(n,e.href,8500);const o=n.contentDocument;if(!o)return"";const r=await p(o,5e3);for(const e of r.querySelectorAll("a[href]")){const n=S(e.getAttribute("href")||e.href);if(!n||n.videoId!==t.videoId)continue;let o=e;for(let t=0;o&&o!==r&&t<10&&!o.querySelector?.('h3,[role="heading"]');t+=1)o=o.parentElement;if(!o||o===r)continue;const i=o.querySelector('h3,[role="heading"]');if(!i)continue;const a=w(o,i),s=x(i.textContent),c=a||s;if(A(c))return c}}finally{n.remove()}return""}(t);if(A(e))return e}catch{}return""})();c.set(t.videoId,e);const n=await e;if(c.set(t.videoId,n),c.size>80)for(const[o,r]of c)if((!r||"function"!=typeof r.then)&&(c.delete(o),c.size<=80))break;return n}function M(t){if(!t||hasGenericGoogleLayoutV647(t))return;const e=new Set,n=(t,e)=>{const n=Number.parseFloat(t.getAttribute(e)||"");if(Number.isFinite(n)&&n>0)return n;const o=Number.parseFloat(t.style?.[e]||"");if(Number.isFinite(o)&&o>0)return o;const r="width"===e?t.naturalWidth:t.naturalHeight;if(Number.isFinite(r)&&r>0)return r;const i=t.getBoundingClientRect?.(),a="width"===e?i?.width:i?.height;return Number.isFinite(a)&&a>0?a:0},o=t=>{if(!t||t.closest(".generic-autopager-divider"))return!1;const e=n(t,"width"),o=n(t,"height"),r=e>=72&&o>=48,i=`${t.className||""} ${t.id||""}`,a=/(?:favicon|logo|avatar|profile|icon)/i.test(i);if(a&&!r)return!1;if(r)return!0;const s=t.getAttribute("src")||t.getAttribute("data-src")||"";return Boolean(s)&&!K(s)&&!a},r=t=>Array.from(t?.querySelectorAll?.("img")||[]).filter(o),i=e=>{let n=e.parentElement,o=null;for(let i=0;n&&n!==t&&i<10;i+=1){const t=r(n),e=n.querySelectorAll("h3").length,i=(n.textContent||"").trim().length;if(t.length>=3&&t.length<=12&&e<=1&&i<2600){o=n;break}n=n.parentElement}return o},a=(t,e)=>{if(!t||e.length<3)return null;for(const n of e){let o=n.parentElement;for(let n=0;o&&o!==t&&n<8;n+=1){const t=e.filter(t=>o.contains(t)),n=(o.textContent||"").replace(/\s+/g," ").trim().length,r=Boolean(o.querySelector("h3"));if(t.length>=3&&t.length<=12&&!r&&n<500)return o;o=o.parentElement}}return null},s=(t,n)=>{if(!t||!n||e.has(t))return;e.add(t);let o=n.closest("a[href]");o&&t.contains(o)&&!o.querySelector("h3")||(o=n);const r=o.cloneNode(!0);t.replaceChildren(r),t.dataset.genericAutopagerMediaFixed="true";const i=(t,e,n)=>t?.style?.setProperty(e,n,"important");i(t,"display","block"),i(t,"position","relative"),i(t,"inset","auto"),i(t,"transform","none"),i(t,"width","100%"),i(t,"height","auto"),i(t,"min-height","0"),i(t,"max-height","none"),i(t,"overflow","visible"),i(t,"margin","10px 0 14px"),i(t,"padding","0"),i(r,"display","inline-block"),i(r,"position","relative"),i(r,"inset","auto"),i(r,"transform","none"),i(r,"width","auto"),i(r,"height","auto"),i(r,"min-height","0"),i(r,"margin","0"),i(r,"padding","0");const a=r.matches?.("img")?r:r.querySelector?.("img");a&&(a.removeAttribute("width"),a.removeAttribute("height"),a.removeAttribute("srcset"),i(a,"display","block"),i(a,"position","static"),i(a,"inset","auto"),i(a,"transform","none"),i(a,"width","min(176px, 46vw)"),i(a,"height","auto"),i(a,"max-height","142px"),i(a,"object-fit","cover"),i(a,"margin","0"))},c=t=>Array.from(t?.querySelectorAll?.("a[href]")||[]).some(t=>/(?:youtube\.com|youtu\.be)/i.test(t.getAttribute("href")||"")),l=e=>{let n=e,o=null;for(let r=0;n&&n!==t&&r<12;r+=1){const t=n.querySelectorAll?.("h3")?.length||0,e=(n.textContent||"").replace(/\s+/g," ").trim().length;if(1===t&&e<3200&&(o=n),n.matches?.(".MjjYud,.g,[data-snhf],[data-hveid]")&&1===t&&e<3200)return n;n=n.parentElement}return o};for(const m of Array.from(t.querySelectorAll('g-scrolling-carousel,[role="list"][data-attrid*="image" i],[jscontroller][data-attrid*="image" i]'))){const t=r(m);if(t.length<3||t.length>20)continue;const e=l(m);e&&!c(e)&&s(m,t[0])}for(const m of Array.from(t.querySelectorAll("h3"))){const t=i(m)||l(m);if(!t||c(t))continue;const e=r(t);if(e.length<3||e.length>20)continue;const n=new Map;for(const r of e){let e=r;for(;e.parentElement&&e.parentElement!==t;)e=e.parentElement;e&&e!==t&&(n.has(e)||n.set(e,[]),n.get(e).push(r))}const o=Array.from(n.entries()).filter(([,t])=>t.length>=3).sort((t,e)=>e[1].length-t[1].length)[0];if(o){s(o[0],o[1][0]),t.style.setProperty("height","auto","important"),t.style.setProperty("min-height","0","important"),t.style.setProperty("max-height","none","important");continue}const a=Array.from(n.entries()).filter(([t,e])=>1===e.length&&!t.querySelector("h3")&&(t.textContent||"").replace(/\s+/g," ").trim().length<220);if(a.length>=3){const[e,n]=a[0];s(e,n[0]);for(const[t]of a.slice(1))t.remove();t.style.setProperty("height","auto","important"),t.style.setProperty("min-height","0","important"),t.style.setProperty("max-height","none","important"),t.style.setProperty("overflow","visible","important")}}for(const m of Array.from(t.querySelectorAll("h3"))){const t=i(m);if(!t)continue;if(Array.from(t.querySelectorAll("a[href]")).map(t=>t.getAttribute("href")||"").some(t=>/(?:youtube\.com|youtu\.be)/i.test(t)))continue;if(t.querySelectorAll("h3").length>1)continue;const e=r(t);if(e.length<3||e.length>12)continue;const n=a(t,e);n&&s(n,e[0])}const u=new Set;for(const m of Array.from(t.querySelectorAll("img"))){if(!o(m))continue;const t=l(m)||m.closest(".MjjYud,.g,[data-hveid],[data-ved],article,div");if(!t||u.has(t)||c(t))continue;u.add(t);const e=r(t);if(e.length<3||e.length>20)continue;const n=e.map(t=>({img:t,rect:t.getBoundingClientRect?.()})).filter(t=>t.rect&&t.rect.width>10&&t.rect.height>10);if(n.length<3)continue;const i=n.map(t=>t.rect.top).sort((t,e)=>t-e),a=i[i.length-1]-i[0],d=t.getBoundingClientRect?.(),h=Math.max(d?.height||0,t.scrollHeight||0);if(a<220&&h<520)continue;const f=[],g=new Set;for(const{img:o}of n){let e=o;for(;e.parentElement&&e.parentElement!==t;)e=e.parentElement;e&&e!==t&&!g.has(e)&&(g.add(e),f.push({child:e,img:o}))}if(!(f.length<3)){s(f[0].child,f[0].img);for(const{child:t}of f.slice(1))t.remove();t.style.setProperty("height","auto","important"),t.style.setProperty("min-height","0","important"),t.style.setProperty("max-height","none","important"),t.style.setProperty("overflow","visible","important")}}!function(t){if(!t?.isConnected)return;const e=t=>String(t||"").replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g," ").trim(),n=/(?:[¥￥$€£]\s?[\d,.]+|[\d,.]+\s*円|在庫|送料無料|評価|レビュー|[★☆⭐]{3,})/i,o=new Set;if(t.dataset.genericGoogleProductSignalV66||(t.dataset.genericGoogleProductSignalV66=n.test(e(t.textContent))?"1":"0"),"1"!==t.dataset.genericGoogleProductSignalV66)return;const r=t=>{const e=t?.getBoundingClientRect?.();return!e||e.width<8||e.height<7?null:e},i=(t,e)=>{if(!t||!e)return!1;const n=Math.min(t.right,e.right)-Math.max(t.left,e.left),o=Math.min(t.bottom,e.bottom)-Math.max(t.top,e.top);return n>.28*Math.min(t.width,e.width)&&o>.38*Math.min(t.height,e.height)},a=o=>{let r=o.parentElement,i=null;for(let a=0;r&&r!==t&&a<11;a+=1){const t=e(r.textContent);if(t.length>3600||1!==r.querySelectorAll("h3").length)r=r.parentElement;else{if(n.test(t)&&(i=r),i===r&&r.matches(".MjjYud,.g,[data-snhf],[data-hveid],[data-ved],article"))return r;r=r.parentElement}}return i},s=t=>{const e=window.getComputedStyle(t),n=["marginTop","marginRight","marginBottom","marginLeft"].some(t=>Number.parseFloat(e[t]||"0")<-1);return/^(?:absolute|fixed|sticky)$/i.test(e.position)||e.transform&&"none"!==e.transform||n},c=(t,e,n)=>t?.style?.setProperty(e,n,"important");for(const l of t.querySelectorAll("h3")){const t=a(l);if(!t||o.has(t)||"1"===t.dataset.genericGoogleOverlapFixedV66)continue;o.add(t);const n=[],u=[l,...t.querySelectorAll('p,div,span,[role="heading"],img')];for(const o of u.slice(0,180)){if(o!==l&&o.querySelector?.('h3,[role="heading"]'))continue;if("true"===o.getAttribute?.("aria-hidden"))continue;if(o.matches?.("img")){const t=r(o);t&&t.width>=48&&t.height>=38&&n.push({element:o,rect:t});continue}const t=e(o.textContent);if(t.length<2||t.length>520)continue;if(Array.from(o.children||[]).some(n=>e(n.textContent)===t))continue;const i=r(o);i&&n.push({element:o,rect:i})}let m=null;for(let e=0;e<n.length&&!m;e+=1)for(let t=e+1;t<n.length;t+=1){const o=n[e],r=n[t];if(!o.element.contains(r.element)&&!r.element.contains(o.element)&&i(o.rect,r.rect)){m=[o.element,r.element];break}}if(!m)continue;const d=new Set,h=new Set([l,l.closest("a[href]")].filter(Boolean)),f=e=>{d.add(e);let n=e,o=e;for(let r=0;n&&n!==t&&r<9;r+=1)s(n)&&d.add(n),o=n,n=n.parentElement;o&&o!==t&&h.add(o),e.matches?.("span,img")||h.add(e)};m.forEach(f);for(const o of Array.from(t.querySelectorAll("*")).slice(0,220))s(o)&&(e(o.textContent)||o.matches("img")||o.querySelector("img"))&&f(o);const g=[];for(const e of t.querySelectorAll("img")){const t=r(e);!t||t.width<48||t.height<38||n.some(n=>!n.element.contains(e)&&!e.contains(n.element)&&i(t,n.rect))&&(g.push(e),f(e))}t.dataset.genericGoogleOverlapFixedV66="1",c(t,"display","flow-root"),c(t,"position","relative"),c(t,"inset","auto"),c(t,"transform","none"),c(t,"box-sizing","border-box"),c(t,"width","100%"),c(t,"height","auto"),c(t,"min-height","0"),c(t,"max-height","none"),c(t,"overflow","visible");for(const e of d)c(e,"position","static"),c(e,"inset","auto"),c(e,"top","auto"),c(e,"right","auto"),c(e,"bottom","auto"),c(e,"left","auto"),c(e,"transform","none"),c(e,"translate","none"),c(e,"float","none"),c(e,"grid-area","auto"),c(e,"z-index","auto"),c(e,"width","auto"),c(e,"height","auto"),c(e,"min-height","0"),c(e,"max-height","none"),c(e,"margin-left","0"),c(e,"margin-right","0");for(const e of h)c(e,"display","block"),c(e,"clear","both"),c(e,"width","auto"),c(e,"height","auto"),c(e,"margin-top","5px"),c(e,"margin-bottom","5px");for(const e of g)c(e,"display","block"),c(e,"position","static"),c(e,"inset","auto"),c(e,"transform","none"),c(e,"float","none"),c(e,"width","auto"),c(e,"height","auto"),c(e,"max-width","132px"),c(e,"max-height","132px"),c(e,"object-fit","contain"),c(e,"margin","8px 0")}}(t)}function $(e,n,o){if(Y(n)){const o=function(e,n){const next=genericGoogleForwardLink(e,n);if(next)return t.googleForceJapaneseUi?b(next):next;const r=rt(n);if(!r||!Y(r.href))return null;const i=V(r.searchParams.get("start"))??0,a=V(r.searchParams.get("num")),s=a&&a>=1&&a<=100?a:10;return r.searchParams.set("start",String(i+s)),r.searchParams.delete("sei"),r.searchParams.delete("ved"),r.hash="",t.googleForceJapaneseUi?b(r.href):r.href}(e,n);if(nt(o,n))return o}const r=function(t,e){const n=rt(e);if(!n||!/(^|\.)supjav\.com$/i.test(n.hostname))return null;if(!/^\/category\/[^/?#]+(?:\/page\/\d+)?\/?$/i.test(n.pathname))return null;const o=['link[rel~="next" i][href]','a[rel~="next" i][href]',".pagination a.next[href]",".pagination .next a[href]",".nav-links a.next[href]",".page-numbers.next[href]","a.next[href]"];for(const i of o)for(const o of t.querySelectorAll(i)){const t=et(o,e);if(!nt(t,e))continue;const r=rt(t);if(r&&r.origin===n.origin&&/^\/category\/[^/?#]+\/page\/\d+\/?$/i.test(r.pathname))return r.href}const r=n.pathname.match(/\/page\/(\d+)\/?$/i),a=r?Number(r[1]):1;if(!Number.isFinite(a)||a<1)return null;const s=a+1;for(const u of t.querySelectorAll(i+",.nav-links,.page-numbers"))for(const t of u.querySelectorAll("a[href]")){const o=et(t,e),r=rt(o);if(!r||r.origin!==n.origin)continue;const i=r.pathname.match(/\/page\/(\d+)\/?$/i);if(i&&Number(i[1])===s)return r.href;if(tt(t.textContent)===s&&nt(o,e))return o}let c=n.pathname.replace(/\/page\/\d+\/?$/i,"/");c.endsWith("/")||(c+="/");const l=new URL(n.href);return l.pathname=`${c}page/${s}/`.replace(/\/{2,}/g,"/"),l.search=n.search,l.hash="",l.href}(e,n);if(nt(r,n))return r;if(o?.next){const t=et(it(e,o.next),n);if(nt(t,n))return t}const a=et(e.querySelector('link[rel~="next" i][href], a[rel~="next" i][href]'),n);if(nt(a,n))return a;const s=Array.from(e.querySelectorAll("a[href]"));let c=null;for(const t of s){const e=et(t,n);if(!nt(e,n))continue;const o=D(t,e,n);(!c||o>c.score)&&(c={href:e,score:o})}if(c&&c.score>=280)return c.href;for(const t of e.querySelectorAll(i)){const e=W(t,n);if(e)return e}return null}function T(t){const e=Math.max(0,Number(t)||0),n=[0,200,450,900,1200,2200,3e3];return n.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,n[0])}function L(t,e){return t?.query?t.query(e):Array.from(document.querySelectorAll(e))}function k(t){return Boolean(t instanceof Element&&t.closest(n))}function q(t){const n=e?.activeContext;return n&&t instanceof Element?(n.rectCache.has(t)||n.rectCache.set(t,t.getBoundingClientRect()),n.rectCache.get(t)):t.getBoundingClientRect()}function P(t){const n=e?.activeContext;return n&&t instanceof Element?(n.styleCache.has(t)||n.styleCache.set(t,window.getComputedStyle(t)),n.styleCache.get(t)):window.getComputedStyle(t)}function H(t,n=!1){if(!(t instanceof Element))return"";const o=e?.activeContext;if(!o)return String(n?t.innerText||t.textContent||"":t.textContent||"");let r=o.textCache.get(t);r||(r={},o.textCache.set(t,r));const i=n?"inner":"text";return i in r||(r[i]=String(n?t.innerText||t.textContent||"":t.textContent||"")),r[i]}function N(t,n={}){const o=e;if(!o||!t?.size)return;if(document.hidden)return void(o.pendingFull=!0);if(o.running)return void(o.pendingFull=!0);const r=function({full:t=!0,roots:e=[]}={}){const n=new Map;return{full:t,roots:Array.from(e).filter(t=>t instanceof Element&&t.isConnected),queryCache:n,rectCache:new WeakMap,styleCache:new WeakMap,textCache:new WeakMap,beginScanner(){this.rectCache=new WeakMap,this.styleCache=new WeakMap,this.textCache=new WeakMap},query(e){if(n.has(e))return n.get(e);let o;if(t)o=Array.from(document.querySelectorAll(e));else{const t=new Set,n=n=>{n instanceof Element&&n.matches(e)&&t.add(n)};for(const o of this.roots){n(o);for(const n of o.querySelectorAll(e))t.add(n);let r=o.parentElement;for(let t=0;r&&t<7&&r!==document.body&&r!==document.documentElement;t+=1)n(r),r=r.parentElement}o=Array.from(t)}return n.set(e,o),o}}}(n);o.running=!0;try{for(const e of Array.from(t))try{r.beginScanner(),o.activeContext=r,e(r)}catch(i){console.warn("[Android AutoPager] Yahoo scan failed",i)}}finally{o.activeContext=null,o.running=!1,o.pendingFull&&(o.pendingFull=!1,B(80))}}function j(t,e,n){t[e]&&window.cancelAnimationFrame(t[e]),t[e]=window.requestAnimationFrame(()=>{t[e]=0,n()})}function I(t,e){let n=e instanceof Element?e:e?.parentElement;if(!(n instanceof Element&&n.isConnected))return!1;if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/i.test(n.tagName))return!1;if(n===document.body||n===document.documentElement)return t.forceIncrementalFull=!0,t.mutationRoots.clear(),!0;if(t.forceIncrementalFull)return!0;for(const o of Array.from(t.mutationRoots)){if(o===n||o.contains(n))return!0;n.contains(o)&&t.mutationRoots.delete(o)}return t.mutationRoots.add(n),t.mutationRoots.size>48&&(t.forceIncrementalFull=!0,t.mutationRoots.clear()),!0}function R(t,e){const n=t instanceof Element?t:null;if(!n)return!1;const o='nav,[role="tablist"],img,picture';if(n.matches(o)||n.querySelector(o))return!0;if(n.querySelectorAll("*").length>80)return!0;const r=String(n.textContent||"");if(/あなたにおすすめ|新着[\s\S]{0,120}(?:政治|社会|国内|経済)|経済総合[\s\S]{0,100}(?:市況|株式|産業)/.test(r))return!0;for(const i of[n.previousElementSibling,n.nextElementSibling]){if(!(i instanceof Element))continue;if(i.matches(o)||i.querySelector(o))return!0;const t=String(i.textContent||"");if(/あなたにおすすめ|経済総合|市況|株式|産業/.test(t))return!0}return e instanceof Element&&e.children.length<=12&&Boolean(e.querySelector(o))}function B(t=180){const n=e;n&&(document.hidden?n.pendingFull=!0:(window.clearTimeout(n.fullTimer),n.fullTimer=window.setTimeout(()=>{n.fullTimer=0,j(n,"fullFrame",()=>{window.clearTimeout(n.mutationTimer),window.clearTimeout(n.structuralTimer),n.mutationTimer=0,n.structuralTimer=0,n.mutationRoots.clear(),n.forceIncrementalFull=!1,N(n.scanners,{full:!0})})},Math.max(0,Number(t)||0))))}function F(t,n=[250,900,2200],o={}){if("function"!=typeof t)return;if(!e){const t={scanners:new Set,incrementalScanners:new Set,structuralScanners:new Set,scannerInterests:new Map,bootstrapBuckets:new Map,mutationRoots:new Set,forceIncrementalFull:!1,mutationTimer:0,structuralTimer:0,fullTimer:0,mutationFrame:0,structuralFrame:0,fullFrame:0,running:!1,pendingFull:!1,activeContext:null,observer:null};e=t,t.observer=new MutationObserver(n=>{let o=!1,r=!1;for(const e of n){for(const n of e.addedNodes)(n.nodeType!==Node.TEXT_NODE||String(n.nodeValue||"").trim())&&I(t,n)&&(o=!0,R(n,e.target)&&(r=!0));e.removedNodes.length&&I(t,e.target)&&(o=!0,Array.from(e.removedNodes).some(t=>t instanceof Element)&&(r=!0))}o&&function(t=180){const n=e;n&&n.incrementalScanners.size&&(document.hidden?n.pendingFull=!0:(window.clearTimeout(n.mutationTimer),n.mutationTimer=window.setTimeout(()=>{n.mutationTimer=0;const t=function(t){const e=Array.from(t.mutationRoots);t.mutationRoots.clear();const n=t.forceIncrementalFull;return t.forceIncrementalFull=!1,{full:n,roots:e}}(n);if(!t.full&&!t.roots.length)return;const e=function(t,e,n){if(n.full||!t.scannerInterests.size)return e;const o=[],r=new Set,i=new Set(n.roots);let a=0;for(const l of n.roots){let t=l;for(let n=0;t&&n<7&&t!==document.body&&t!==document.documentElement;n+=1,t=t.parentElement){if(r.has(t))continue;r.add(t);const n=String(t.textContent||"");if(n.length>6e3){if(i.has(t))return e}else{if(a+=n.length,a>18e3)return e;o.push(n)}}}const s=o.join("\n"),c=new Set;for(const l of e){const e=t.scannerInterests.get(l);if(e)try{e.lastIndex=0,e.test(s)&&c.add(l)}catch{c.add(l)}else c.add(l)}return c}(n,n.incrementalScanners,t);e.size&&j(n,"mutationFrame",()=>{N(e,t)})},Math.max(0,Number(t)||0))))}(180),r&&function(t=700){const n=e;n&&n.structuralScanners.size&&(document.hidden?n.pendingFull=!0:(window.clearTimeout(n.structuralTimer),n.structuralTimer=window.setTimeout(()=>{n.structuralTimer=0,j(n,"structuralFrame",()=>{N(n.structuralScanners,{full:!0})})},Math.max(0,Number(t)||0))))}(700)}),t.observer.observe(document.body||document.documentElement,{childList:!0,subtree:!0}),document.addEventListener("visibilitychange",()=>{!document.hidden&&t.pendingFull&&(t.pendingFull=!1,B(0))},{passive:!0})}const r=e;r.scanners.add(t),o.incremental?r.incrementalScanners.add(t):r.structuralScanners.add(t),o.interest instanceof RegExp&&r.scannerInterests.set(t,o.interest);for(const e of new Set(/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)&&"/"===location.pathname?[0,...n]:n)){const n=T(e);let o=r.bootstrapBuckets.get(n);o||(o={scanners:new Set,timer:0,run:()=>{r.bootstrapBuckets.delete(n),N(o.scanners,{full:!0}),0===n&&/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)&&"/"===location.pathname&&document.dispatchEvent(new Event("generic-yahoo-initial-ready-v619"))}},r.bootstrapBuckets.set(n,o),o.timer=0===n&&/(^|\.)news\.yahoo\.co\.jp$/i.test(location.hostname)&&"/"===location.pathname&&!document.hidden?window.requestAnimationFrame(()=>{o.timer=window.setTimeout(o.run,0)}):window.setTimeout(o.run,n)),o.scanners.add(t)}}function Y(t){const e=rt(t);if(!e)return!1;if(!/^(?:www\.)?google\.[a-z.]+$/i.test(e.hostname))return!1;if("/search"!==e.pathname)return!1;if(!e.searchParams.get("q"))return!1;const n=(e.searchParams.get("tbm")||"").toLowerCase(),o=(e.searchParams.get("udm")||"").toLowerCase();return"isch"!==n&&"2"!==o}function z(t,e){if(!t)return"";const n=[],o=new Set;for(const r of t.querySelectorAll("a[href]")){let t=genericGoogleGotoDestination(r,e)||et(r,e);if(!t)continue;const i=rt(t);if(!i)continue;if(/^(?:www\.)?google\.[a-z.]+$/i.test(i.hostname)&&"/url"===i.pathname){const e=i.searchParams.get("q")||i.searchParams.get("url");e&&(t=e)}const a=rt(t);if(!a||!/^https?:$/.test(a.protocol))continue;a.hash="";const s=/^(?:www\.)?google\.[a-z.]+$/i.test(a.hostname)?(a.pathname==="/goto"?genericGoogleGotoIdentity(r,e):""):a.href;if(!s)continue;if(!o.has(s)){o.add(s);n.push(s)}}return n.length?n.join("\n"):""}function U(t){const result=genericGoogleResultOrGate(t);if(result!==null)return result;const e=`${st(t.title)}\n${st(t.body?.textContent).slice(0,5e3)}`;return/unusual traffic|通常と異なるトラフィック|自動化されたクエリ/i.test(e)?"Google側で自動取得が制限されました":/before you continue|続行する前に|consent\.google/i.test(e)?"Googleの同意画面が返されました":/recaptcha|ロボットではありません/i.test(e)?"Googleの確認画面が返されました":""}function V(t){if(null===t||""===t)return null;if(!/^\d+$/.test(String(t)))return null;const e=Number(t);return Number.isSafeInteger(e)&&e>=0?e:null}function D(t,e,n){const o=st(t.textContent),r=st([t.getAttribute("aria-label"),t.getAttribute("title")].filter(Boolean).join(" ")),a=`${t.className||""} ${t.id||""}`.toLowerCase(),s=Boolean(t.closest(i)),c=Boolean(t.closest('.carousel,.slider,.swiper,.gallery,[class*="carousel" i],[class*="slider" i],[class*="swiper" i]'));if("true"===t.getAttribute("aria-disabled")||/(^|\s)(disabled|is-disabled)(\s|$)/i.test(t.className||""))return-1e3;let l=0;s&&(l+=330),c&&(l-=600),/^(次へ|次のページ|次ページ|つぎへ|next|next page|older|more|›|»|→)$/i.test(o)&&(l+=300),/(次へ|次のページ|次ページ|next|older)/i.test(r)&&(l+=260),/(^|[-_\s])(next|older)([-_\s]|$)/i.test(a)&&(l+=170),/pagination|pager|paging/i.test(a)&&(l+=80),function(t,e){const n=rt(e),o=rt(t);if(!n||!o)return!1;const r=["page","paged","p","pg","start","offset","pageNo","pageNum"];for(const i of r)if(n.searchParams.get(i)!==o.searchParams.get(i)&&o.searchParams.has(i))return!0;return!!/\/(page|paged|p)\/\d+\/?$/i.test(o.pathname)||!(!/[-_/](\d+)\/?$/i.test(o.pathname)||o.pathname===n.pathname)}(e,n)&&(l+=230);const u=rt(n),m=rt(e);return u&&m&&u.origin===m.origin&&(l+=30),!s&&t.closest("article,.article,.post,.entry")&&(l-=160),l}function W(t,e){const n=t.querySelector('[aria-current="page"],.current,.active,.selected,[class*="current" i],[class*="active" i]');let o=tt(n?.textContent);if(Number.isFinite(o)||(o=function(t){const e=rt(t);if(!e)return NaN;for(const o of["page","paged","p","pg","pageNo","pageNum"]){const t=Number(e.searchParams.get(o));if(Number.isFinite(t)&&t>=1)return t}const n=e.pathname.match(/\/(?:page|paged|p)\/(\d+)\/?$/i);return n?Number(n[1]):NaN}(e)),!Number.isFinite(o))return null;const r=Array.from(t.querySelectorAll("a[href]")).map(t=>({number:tt(t.textContent),href:et(t,e)})).filter(t=>Number.isFinite(t.number)&&t.number>o&&nt(t.href,e)).sort((t,e)=>t.number-e.number);return r[0]?.href||null}function O(t,e){if(r)return it(t,"#rso")||it(t,"#search [role=main]")||it(t,"#search")||null;if(e?.content){const n=it(t,e.content);if(n)return n}const n=[],o=new Set;for(const r of a)for(const e of t.querySelectorAll(r))o.has(e)||(o.add(e),n.push(e));if(!n.length)return t.body||null;let i=null;for(const r of n){const t=G(r);(!i||t>i.score)&&(i={element:r,score:t})}return i?.element||t.body||null}function G(t){const e=(t.textContent||"").trim().length,n=t.querySelectorAll('article,li,.item,.result,.product,.post,.entry,[class*="result" i],[class*="product" i]').length,o=t.querySelectorAll("a[href]").length,r=Boolean(t.querySelector(i));let a=Math.min(e,2e4)/20;return a+=18*Math.min(n,100),a+=2*Math.min(o,200),r&&(a+=300),t.matches('main,[role="main"]')&&(a+=180),/search|result|product|post|entry|content|main/i.test(`${t.id} ${t.className}`)&&(a+=140),t.matches("header,footer,nav,aside")&&(a-=1e3),a}function _(t,e){if(!t||hasGenericGoogleLayoutV647(t))return!1;const c=useGenericCommerceLazyImagesV646(t);let n=!1;const o=["img","source","[data-bg]","[data-background]","[data-background-image]","[data-lazy-bg]"].join(","),r=[];t.matches?.(o)&&r.push(t),r.push(...t.querySelectorAll(o));for(const i of r){if(!i.matches("img"))continue;const t=X(i,["data-src","data-lazy-src","data-original","data-original-src","data-image-src","data-image-url","data-thumbnail-src","data-thumbnail-url","data-iurl","data-ou"]),o=i.getAttribute("src")||"";(!o||/^data:image\//i.test(o)||t||i.hasAttribute("data-cfsrc")||i.hasAttribute("data-url")||i.hasAttribute("data-image"))&&(n=!0),!t||o&&!K(o)||Z(i,"src",t,e);const r=X(i,["data-srcset","data-lazy-srcset","data-original-srcset"]);r&&(n=!0,i.setAttribute("srcset",Q(r,e))),i.setAttribute("loading",/(^|\.)buzzap\.jp$/i.test(location.hostname)||c?"lazy":"eager"),i.setAttribute("decoding","async"),/(^|\.)buzzap\.jp$/i.test(location.hostname)&&i.setAttribute("fetchpriority","low"),i.removeAttribute("hidden"),i.removeAttribute("data-deferred"),i.removeAttribute("aria-hidden"),i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),i.closest("g-img")&&"none"===i.style.display&&i.style.setProperty("display","block","important")}for(const i of r){if(!i.matches("source"))continue;const t=X(i,["data-srcset","data-lazy-srcset","data-original-srcset"]);t&&(n=!0,i.setAttribute("srcset",Q(t,e)))}for(const i of r){if(i.matches("img,source"))continue;const t=X(i,["data-bg","data-background","data-background-image","data-lazy-bg"]);if(!t)continue;n=!0;const o=t.match(/^url\((['"]?)(.*?)\1\)$/i),r=o?o[2]:t;try{i.style.setProperty("background-image",`url("${new URL(r,e).href.replace(/"/g,"%22")}")`,"important")}catch{}}return n}function J(t,e){if(!/(^|\.)supjav\.com$/i.test(location.hostname))return;if(!t)return;const n=t=>{const n=String(t||"").trim();if(!n||/^(?:data:|blob:|javascript:|#)/i.test(n))return n;try{return new URL(n,e||location.href).href}catch{return n}},o=(t,e)=>{for(const n of e){const e=t.getAttribute(n);if(!e||!e.trim())continue;const o=e.trim();if(!/^(?:data:image\/svg\+xml|data:image\/gif;base64)/i.test(o))return o}return""},r=t=>{const e=String(t||"").trim().toLowerCase();return!(e&&!K(e)&&!/placeholder|blank\.(?:gif|png|jpg|webp)|lazy(?:load|loader)?|transparent|spacer/i.test(e)&&!/^data:image\//i.test(e))},i=[];t.matches?.("img")&&i.push(t),i.push(...t.querySelectorAll("img"));for(const a of i){const t=o(a,["data-src","data-lazy-src","data-original","data-original-src","data-cfsrc","data-url","data-image","data-image-src","data-lazy","data-echo","data-orig-file","data-large-file","data-medium-file","data-thumbnail-src","data-thumb","data-poster"]),i=a.getAttribute("src")||"";t&&(r(i)||i!==n(t))&&a.setAttribute("src",n(t));const s=o(a,["data-srcset","data-lazy-srcset","data-original-srcset","data-cfsrcset"]);if(s&&a.setAttribute("srcset",Q(s,e)),(!a.getAttribute("src")||r(a.getAttribute("src")))&&a.getAttribute("srcset")){const t=a.getAttribute("srcset").split(",")[0]?.trim().split(/\s+/)[0];t&&a.setAttribute("src",n(t))}a.setAttribute("loading","eager"),a.setAttribute("decoding","async"),a.removeAttribute("hidden"),a.removeAttribute("aria-hidden"),a.removeAttribute("data-deferred"),a.classList.remove("lazy","lazyload","lazy-load","lazy-loading","lozad","unveil"),a.classList.add("lazyloaded"),a.style.setProperty("display","block","important"),a.style.setProperty("opacity","1","important"),a.style.setProperty("visibility","visible","important"),a.style.removeProperty("filter")}for(const a of t.querySelectorAll("picture source, source[data-srcset], source[data-lazy-srcset]")){const t=o(a,["data-srcset","data-lazy-srcset","data-original-srcset","data-cfsrcset"]);t&&a.setAttribute("srcset",Q(t,e))}for(const a of t.querySelectorAll("noscript")){const t=a.textContent||a.innerHTML||"";if(!/<img\b/i.test(t))continue;const o=(new DOMParser).parseFromString(t,"text/html").querySelector("img");if(!o)continue;const i=a.parentElement;if(!i)continue;const s=i.querySelector("img"),c=o.getAttribute("src")||o.getAttribute("data-src")||"";if(s&&c&&r(s.getAttribute("src")||"")){s.setAttribute("src",n(c));const t=o.getAttribute("srcset");t&&s.setAttribute("srcset",Q(t,e)),s.style.setProperty("display","block","important"),s.style.setProperty("opacity","1","important"),s.style.setProperty("visibility","visible","important")}}for(const a of t.querySelectorAll("[data-src]:not(img),[data-bg],[data-background],[data-lazy-bg],[data-background-image]")){const t=o(a,["data-bg","data-background","data-lazy-bg","data-background-image"]);if(!t)continue;const e=t.match(/^url\((['"]?)(.*?)\1\)$/i),r=n(e?e[2]:t);r&&a.style.setProperty("background-image",`url("${r.replace(/"/g,"%22")}")`,"important"),a.style.setProperty("opacity","1","important"),a.style.setProperty("visibility","visible","important")}}function X(t,e){for(const n of e){const e=t.getAttribute(n);if(e&&e.trim())return e.trim()}return""}function K(t){const e=String(t||"").trim().toLowerCase();return!(e&&"about:blank"!==e&&!e.startsWith("data:image/gif;base64,r0lgodlhaqaba")&&!e.startsWith("data:image/png;base64,ivborw0kgoaaaansuheugaaaaeaaaab")&&(!e.startsWith("data:image/svg+xml")||!/transparent|opacity%3d.?0|fill%3d.?none/.test(e)))}function Z(t,e,n,o){try{t.setAttribute(e,new URL(n,o).href)}catch{t.setAttribute(e,n)}}function Q(t,e){return t.split(",").map(t=>{const n=t.trim(),o=n.match(/^(\S+)(\s+.+)?$/);if(!o)return n;try{return`${new URL(o[1],e).href}${o[2]||""}`}catch{return n}}).join(", ")}function tt(t){const e=st(t);return/^\d+$/.test(e)?Number(e):NaN}function et(t,e){if(!t)return null;const n=t.getAttribute?.("href");if(!n)return null;try{return new URL(n,e).href}catch{return null}}function nt(t,e){if(!t)return!1;const n=rt(t),o=rt(e);return!(!n||!o||!/^https?:$/.test(n.protocol)||n.origin!==location.origin||ot(n.href)===ot(o.href))}function ot(t){const e=rt(t);return e?(e.hash="",e.href):String(t||"")}function rt(t){try{return new URL(t,location.href)}catch{return null}}function it(t,e){try{return t.querySelector(e)}catch(n){return console.warn("[Generic AutoPager] CSS selector error:",e,n),null}}function at(t){return window.CSS?.escape?CSS.escape(t):String(t).replace(/[^a-zA-Z0-9_-]/g,t=>`\\${t}`)}function st(t){return String(t||"").replace(/[\s\u00a0]+/g," ").trim()}function ct(){const t=document.scrollingElement||document.documentElement;return t.scrollHeight-(t.scrollTop+window.innerHeight)}function lt(t){l.stopped=!0,/最終ページ|上限|同じページ|同じ検索結果|次ページを検出できません/.test(t)?ut():/失敗|エラー|制限|確認|同意|取得|読み込|HTTP/.test(t)?dt("失敗",t):ut()}function ut(){if(r)syncGenericGoogleTailV663(l.target,false,l.nextUrl);m&&(m.textContent="",m.title="",m.removeAttribute("aria-label"),m.classList.add("generic-autopager-status-hidden"),m.style.setProperty("display","none","important"))}function mt(){if(r)syncGenericGoogleTailV663(l.target,false,l.nextUrl);m&&(m.textContent="",m.title="タップで再開",m.setAttribute("aria-label","一時中断中。タップで再開"),m.classList.add("generic-autopager-status-hidden"),m.style.setProperty("opacity","0","important"),m.style.setProperty("color","transparent","important"),m.style.setProperty("background","transparent","important"),m.style.setProperty("border-color","transparent","important"),m.style.setProperty("box-shadow","none","important"),m.style.setProperty("-webkit-backdrop-filter","none","important"),m.style.setProperty("backdrop-filter","none","important"))}function dt(t,e=""){if(r)syncGenericGoogleTailV663(l.target,!l.paused&&!l.stopped&&!!l.nextUrl,l.nextUrl);l.statusDetail=e||t,m&&(m.classList.remove("generic-autopager-status-hidden"),m.style.removeProperty("display"),m.style.removeProperty("opacity"),m.style.removeProperty("color"),m.style.removeProperty("background"),m.style.removeProperty("border-color"),m.style.removeProperty("box-shadow"),m.style.removeProperty("-webkit-backdrop-filter"),m.style.removeProperty("backdrop-filter"),m.textContent=t,m.title=l.statusDetail,m.setAttribute("aria-label",l.statusDetail))}(()=>{if(genericGoogleReadAheadV665)return;const t=/(^|\.)buzzap\.jp$/i.test(location.hostname),e="IntersectionObserver"in window;e&&new IntersectionObserver(t=>{t.some(t=>t.isIntersecting)&&f()},{root:null,rootMargin:`${h}px 0px`,threshold:0}).observe(d),!e&&!t&&window.addEventListener("scroll",function(){let t=0;return(...e)=>{clearTimeout(t),t=window.setTimeout(()=>(()=>{ct()<=h&&f()})(...e),220)}}(),{passive:!0});if(t){const t=()=>{!l.stopped&&!l.paused&&d?.isConnected&&d.getBoundingClientRect().top<=window.innerHeight+h&&f()},e=function(){let e=0;return()=>{clearTimeout(e),e=window.setTimeout(t,180)}}();window.addEventListener("scroll",e,{passive:!0}),window.addEventListener("resize",e,{passive:!0}),window.addEventListener("pageshow",e,{passive:!0}),window.setTimeout(t,0)}})(),m?.addEventListener("click",()=>{if(l.stopped&&l.nextUrl)return l.stopped=!1,l.lastError="",l.retryCount=0,clearTimeout(l.retryTimer),l.retryTimer=0,dt("再試行"),void f();l.paused=!l.paused,l.paused?mt():(dt(`自動 ${l.pages}/${t.maxPages}`),genericGoogleReadAheadV665?genericGoogleReadAheadV665.schedule():ct()<=h&&f())})};(()=>{let t=0,n=!1;const o=()=>{if(n)return;if(document.body&&"loading"!==document.readyState)return n=!0,void startGenericPagerWithGoogleResults(e);t+=1,t<80&&window.setTimeout(o,50)};document.addEventListener("DOMContentLoaded",o,{once:!0}),o()})()})();
