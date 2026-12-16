/**
 * 전자결재 영역 순차 탐색기
 *  - 저장된 세션(config/.auth/state.json)으로 전자결재 화면에 진입
 *  - 메뉴를 순서대로 클릭하며 화면 캡처 + UI 인벤토리(버튼/입력/그리드/탭/iframe) + 품질 신호(콘솔오류/실패응답/로딩시간/axe) 수집
 *  - 결과: 01_테스트계획/03_업무정의서/_탐색결과/*.json, 03_테스트수행/captures/explore/*.png
 *  - 이어서 업무정의서 초안 / 실행시나리오 초안(MD)을 생성 (gen-drafts.ts)
 *
 * 안전장치: EXPLORE_DENY 에 해당하는 텍스트(상신/승인/삭제 등)는 클릭하지 않습니다. 입력·저장은 하지 않습니다.
 */
import { chromium, type Frame, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';
import { ENV, PATHS, ensureDir, applySession } from './env.js';
import { generateDrafts } from './gen-drafts.js';
import type { ScreenInventory, FrameInventory } from './types.js';

const MAX_SCREENS = Number(process.env.EXPLORE_MAX ?? 60);
const shotDir = path.join(PATHS.captures, 'explore');

/** 브라우저 안에서 실행: 한 문서(frame)의 UI 인벤토리 수집 */
function collectInventory(): Omit<FrameInventory, 'frameUrl' | 'frameName'> {
  const vis = (el: Element) => {
    const r = (el as HTMLElement).getBoundingClientRect();
    const s = getComputedStyle(el as HTMLElement);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const txt = (el: Element) => ((el as HTMLElement).innerText || el.getAttribute('aria-label') || el.getAttribute('title') || (el as HTMLInputElement).value || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const labelOf = (el: Element) => {
    const id = el.getAttribute('id');
    const byFor = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : null;
    const wrap = el.closest('label');
    const th = el.closest('td')?.previousElementSibling;
    return (byFor?.textContent || wrap?.textContent || el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.getAttribute('title') || (th && /^(TH|TD)$/.test(th.tagName) ? th.textContent : '') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  };
  const uniq = <T,>(a: T[]) => [...new Set(a)];

  const buttons = uniq([...document.querySelectorAll('button, input[type=button], input[type=submit], a[role=button], [role=button], .btn, [class*="btn"]')]
    .filter(vis).map(txt).filter((t) => t && t.length <= 30));
  const inputs = [...document.querySelectorAll('input:not([type=hidden]):not([type=button]):not([type=submit]), textarea, select')]
    .filter(vis).map((el) => ({
      tag: el.tagName.toLowerCase(),
      type: (el as HTMLInputElement).type || el.tagName.toLowerCase(),
      name: el.getAttribute('name') || el.getAttribute('id') || '',
      label: labelOf(el),
      required: (el as HTMLInputElement).required || el.getAttribute('aria-required') === 'true',
      readonly: (el as HTMLInputElement).readOnly || (el as HTMLInputElement).disabled,
    }));
  const grids = [...document.querySelectorAll('table, [role=grid], [class*="grid" i]')]
    .filter(vis)
    .map((el) => {
      const headers = [...el.querySelectorAll('th, [role=columnheader], [class*="header" i] [class*="cell" i]')]
        .map((h) => (h.textContent || '').trim().replace(/\s+/g, ' ')).filter(Boolean);
      const rows = el.querySelectorAll('tbody tr, [role=row]').length;
      return { headers: uniq(headers).slice(0, 30), rows };
    })
    .filter((g) => g.headers.length >= 2)
    .slice(0, 10);
  const tabs = uniq([...document.querySelectorAll('[role=tab], .tab li, [class*="tab" i] > li')].filter(vis).map(txt).filter(Boolean)).slice(0, 20);
  const headings = uniq([...document.querySelectorAll('h1,h2,h3,h4,[class*="title" i]')].filter(vis).map(txt).filter((t) => t && t.length <= 40)).slice(0, 15);
  const overflow = [...document.querySelectorAll('button, label, th, td, span, a')]
    .filter((el) => vis(el) && (el as HTMLElement).scrollWidth > (el as HTMLElement).clientWidth + 1 && getComputedStyle(el).overflow === 'hidden')
    .map(txt).filter(Boolean).slice(0, 20);
  return {
    title: document.title,
    lang: document.documentElement.lang || '',
    headings, buttons, inputs, grids, tabs, overflowTexts: overflow,
    iframes: [...document.querySelectorAll('iframe')].map((f) => f.id || f.getAttribute('name') || f.getAttribute('src') || ''),
    hScroll: document.documentElement.scrollWidth > window.innerWidth + 1,
  };
}

/** 메뉴 후보 수집: SEL_EA_MENU 지정 시 그 셀렉터, 아니면 화면 좌측/상단 내비게이션 추정 */
async function collectMenus(page: Page): Promise<string[]> {
  const deny = ENV.exploreDeny;
  const texts: string[] = await page.evaluate(({ sel }) => {
    const vis = (el: Element) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    let els: Element[];
    if (sel) els = [...document.querySelectorAll(sel)];
    else {
      els = [...document.querySelectorAll('nav a, aside a, [role=menuitem], [role=treeitem], .lnb a, .snb a, [class*="menu" i] a, [class*="menu" i] li > span, [class*="tree" i] a')]
        .filter((el) => { const r = el.getBoundingClientRect(); return r.left < 420 || r.top < 160; });
    }
    return els.filter(vis).map((el) => (el as HTMLElement).innerText.trim().replace(/\s+/g, ' ').replace(/\s*\d+$/, ''))
      .filter((t) => t.length >= 2 && t.length <= 25);
  }, { sel: ENV.sel.eaMenu });
  return [...new Set(texts)].filter((t) => !deny.includes(t) && !ENV.exploreDenyContains.some((d) => t.includes(d)));
}

async function clickMenu(page: Page, text: string) {
  const scope = ENV.sel.eaMenu ? page.locator(ENV.sel.eaMenu) : page.locator('body');
  const loc = scope.getByText(text, { exact: false }).first();
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  await loc.click({ timeout: 10_000 });
}

async function analyze(page: Page, idx: number, menu: string, loadMs: number, signals: { console: string[]; failed: string[] }): Promise<ScreenInventory> {
  const id = `SCR-EA-${String(idx).padStart(3, '0')}`;
  const safe = menu.replace(/[\\/:*?"<>|\s]+/g, '_');
  const shot = path.join(shotDir, `${id}_${safe}.png`);
  await page.screenshot({ path: shot, fullPage: true }).catch(() => page.screenshot({ path: shot }));

  const frames: FrameInventory[] = [];
  const targets: Frame[] = ENV.sel.eaFrame
    ? [await (await page.$(ENV.sel.eaFrame))?.contentFrame()].filter(Boolean) as Frame[]
    : page.frames();
  for (const f of targets) {
    try {
      const inv = await f.evaluate(collectInventory);
      frames.push({ frameUrl: f.url(), frameName: f.name(), ...inv });
    } catch { /* cross-origin 또는 detached frame */ }
  }

  let a11y: ScreenInventory['a11y'] = { critical: 0, serious: 0, moderate: 0, minor: 0, rules: [] };
  try {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    for (const v of r.violations) {
      const k = (v.impact ?? 'minor') as keyof typeof a11y;
      if (typeof a11y[k] === 'number') (a11y[k] as number)++;
      a11y.rules.push(`${v.id}(${v.impact}, ${v.nodes.length})`);
    }
  } catch (e) { a11y.rules.push(`axe 실행 실패: ${(e as Error).message.slice(0, 80)}`); }

  return {
    id, menu, url: page.url(), capturedAt: new Date().toISOString(), loadMs,
    screenshot: path.relative(PATHS.bizDefs, shot).replace(/\\/g, '/'),
    frames, consoleErrors: [...signals.console], failedResponses: [...signals.failed], a11y,
  };
}

async function main() {
  const noAuth = process.env.SKIP_AUTH === 'true'; // 셀프테스트(로그인 없는 모의화면)용
  if (!noAuth && !fs.existsSync(PATHS.authState)) throw new Error('세션이 없습니다. 먼저 npm run auth (또는 auth:manual) 를 실행하세요.');
  if (!ENV.eaUrl) throw new Error('EA_URL 이 없습니다. config/.env 에 입력하거나 auth:manual 로 기록하세요.');
  ensureDir(shotDir); ensureDir(PATHS.inventory);

  const browser = await chromium.launch({ headless: ENV.headless });
  const context = await browser.newContext({ storageState: noAuth ? undefined : PATHS.authState, viewport: { width: 1920, height: 1080 }, locale: 'ko-KR' });
  // tsx(esbuild keepNames)가 주입하는 __name 헬퍼를 브라우저 쪽에 정의 (evaluate 직렬화 대비)
  await context.addInitScript('window.__name = window.__name || ((f) => f);');
  if (!noAuth) await applySession(context);
  const page = await context.newPage();
  const signals = { console: [] as string[], failed: [] as string[] };
  page.on('console', (m) => { if (m.type() === 'error') signals.console.push(m.text().slice(0, 200)); });
  page.on('pageerror', (e) => signals.console.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on('response', (r) => { if (r.status() >= 400) signals.failed.push(`${r.status()} ${r.url().slice(0, 150)}`); });
  // 탐색 중 발생하는 alert/confirm 은 취소(데이터 변경 방지)
  page.on('dialog', (d) => d.dismiss().catch(() => {}));

  let t0 = Date.now();
  await page.goto(ENV.eaUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  if (/login/i.test(page.url())) throw new Error(`로그인 화면으로 이동했습니다(세션 만료). npm run auth 를 다시 실행하세요. url=${page.url()}`);

  const results: ScreenInventory[] = [];
  results.push(await analyze(page, 0, '전자결재_홈', Date.now() - t0, signals));

  const queue = await collectMenus(page);
  const visited = new Set<string>();
  console.log(`메뉴 후보 ${queue.length}개: ${queue.join(' | ')}`);

  while (queue.length && results.length < MAX_SCREENS) {
    const menu = queue.shift()!;
    if (visited.has(menu)) continue;
    visited.add(menu);
    signals.console.length = 0; signals.failed.length = 0;
    try {
      t0 = Date.now();
      const popup = context.waitForEvent('page', { timeout: 3000 }).catch(() => null);
      await clickMenu(page, menu);
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
      const loadMs = Date.now() - t0;
      const newPage = await popup;
      if (newPage) { await newPage.close(); console.log(`  (팝업 열림 - 닫음) ${menu}`); }
      const inv = await analyze(page, results.length, menu, loadMs, signals);
      results.push(inv);
      fs.writeFileSync(path.join(PATHS.inventory, `${inv.id}.json`), JSON.stringify(inv, null, 2));
      console.log(`  [${inv.id}] ${menu} (${loadMs}ms, axe critical/serious ${inv.a11y.critical}/${inv.a11y.serious})`);
      // 트리 메뉴 펼침으로 새로 생긴 하위 메뉴를 큐 뒤에 추가
      for (const m of await collectMenus(page)) if (!visited.has(m) && !queue.includes(m)) queue.push(m);
    } catch (e) {
      console.warn(`  [건너뜀] ${menu}: ${(e as Error).message.split('\n')[0]}`);
    }
  }
  fs.writeFileSync(path.join(PATHS.inventory, 'SCR-EA-000.json'), JSON.stringify(results[0], null, 2));
  fs.writeFileSync(path.join(PATHS.inventory, '_index.json'), JSON.stringify(results.map((r) => ({ id: r.id, menu: r.menu, url: r.url })), null, 2));
  await browser.close();

  const n = generateDrafts(results);
  console.log(`\n탐색 완료: ${results.length}개 화면. 업무정의서/실행시나리오 초안 ${n}건 생성.`);
}

main().catch((e) => { console.error(e.message ?? e); process.exit(1); });
