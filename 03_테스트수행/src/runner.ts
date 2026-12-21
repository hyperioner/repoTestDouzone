/**
 * 실행 시나리오 단계 실행기
 *  - action 단계: 실패 시 시나리오 중단 (이후 단계 의미 없음)
 *  - check 단계 : 실패해도 계속 진행하고 결함으로 기록 (한 번에 여러 결함 수집) → 마지막에 일괄 실패 처리
 *  - 모든 단계는 test.step 으로 기록되고, 표준항목(std) 결과는 annotation(type=std/defect)으로 남는다 → report.ts 가 결과서/결함내역서 생성
 */
import { expect, test, type Page, type Locator, type FrameLocator, type BrowserContext, type TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';
import { ENV, interpolate, ROOT, assignRoles, roleLabel } from './env.js';
import { ACTIONS } from './scenario.js';
import type { Scenario, Step } from './types.js';

export interface Defect { std: string; step: number; action: string; desc: string; message: string; screenshot?: string; url?: string }

/** 브라우저 자체 알림(앱 오류 문구 아님) — 콘솔 판정에서 관찰로 분류 */
const BROWSER_NOTICE = /^(\[Violation\]|Permissions policy violation|Failed to load resource)/i;
/** 추가로 관찰로 돌릴 콘솔 문구 (정규식, 쉼표 구분) */
// 결함에서 제외하는 알려진 스크립트 예외 — refreshCount: 사용자 결정 20261217_006 (개발 중 알려진 오류, 관찰로만 기록)
const CONSOLE_IGNORE = (process.env.CONSOLE_IGNORE ?? 'refreshCount').split(',').map((x) => x.trim()).filter(Boolean).map((x) => new RegExp(x, 'i'));
/** true 면 백그라운드 4xx 도 결함으로 판정 (기본: 관찰) */
const RESPONSE_STRICT = /^(1|true|yes)$/i.test(process.env.RESPONSE_STRICT ?? '');

export class ScenarioRunner {
  private pages: Page[] = [];
  private consoleErrors: string[] = [];
  private failedResponses: string[] = [];
  private markTime = Date.now();
  defects: Defect[] = [];

  constructor(private context: BrowserContext, page: Page, private sc: Scenario, private info: TestInfo) {
    this.watch(page);
    this.pages.push(page);
  }

  private get page() { return this.pages[this.pages.length - 1]; }
  private curStep = 0;
  private observe(msg: string) { this.info.annotations.push({ type: 'observe', description: `${this.curStep}|${msg.slice(0, 400)}` }); }

  /** 콘솔·서버 응답 판정 근거를 표 이미지로 남긴다 (화면 캡처에는 콘솔이 보이지 않으므로) */
  private async logEvidence(kind: 'console' | 'network', title: string, rows: [string, string][]) {
    const name = `evidence-step${this.curStep}-${kind}.png`;
    const file = this.info.outputPath(name);
    const esc = (t: string) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
    const html = `<html><body style="font-family:'Malgun Gothic',sans-serif;margin:16px;font-size:13px"><h3 style="margin:0 0 8px">${esc(title)} — ${esc(this.sc.meta.id)} ${this.curStep}단계</h3>
<div style="color:#555;margin-bottom:8px">URL: ${esc(this.page.url().replace(/\?.*/, ''))} · ${new Date().toLocaleString('ko-KR')}</div>
${rows.length ? `<table style="border-collapse:collapse;width:100%">${rows.map(([c, t]) => `<tr><td style="border:1px solid #ccc;padding:4px 6px;white-space:nowrap;background:${c.startsWith('결함') ? '#ffd6d6' : '#fff7e6'}">${esc(c)}</td><td style="border:1px solid #ccc;padding:4px 6px;word-break:break-all">${esc(t)}</td></tr>`).join('')}</table>` : '<div style="padding:12px;background:#e8f7ec;border:1px solid #9c9">수집된 오류 없음 — 통과</div>'}</body></html>`;
    const pg = await this.page.context().newPage().catch(() => undefined);
    if (!pg) return;
    try { await pg.setViewportSize({ width: 1100, height: 200 }); await pg.setContent(html); await pg.screenshot({ path: file, fullPage: true }); await this.info.attach(name, { path: file, contentType: 'image/png' }); } catch { /* 증적 실패는 판정에 영향 없음 */ } finally { await pg.close().catch(() => {}); }
  }

  private watch(p: Page) {
    p.on('console', (m) => { if (m.type() === 'error') this.consoleErrors.push(m.text().slice(0, 300)); });
    p.on('pageerror', (e) => this.consoleErrors.push(`pageerror: ${e.message.slice(0, 300)}`));
    p.on('response', (r) => { if (r.status() >= 400) this.failedResponses.push(`${r.status()} ${r.request().method()} ${r.request().resourceType()} ${r.url().replace(/([?&](userid|_)=)[^&]*/g, '$1…').slice(0, 200)}`); });
  }

  /** frame 지정: step.frame > SEL_EA_FRAME(기본). frame: none 이면 최상위 문서 */
  private root(st: Step): Page | FrameLocator {
    const fr = st.frame ?? (ENV.sel.eaFrame || undefined);
    if (!fr || fr === 'none') return this.page;
    return fr.split('>>>').reduce<Page | FrameLocator>((acc, sel) => acc.frameLocator(sel.trim()), this.page);
  }

  /** frame 대안 'A || B': 대상 요소가 있는 첫 프레임을 골라 그 프레임으로 실행 (같은 양식이라도 결재창 표가 에디터 안/밖에 그려지는 경우 대응) */
  private async pickFrame(st: Step): Promise<Step> {
    if (!st.frame || !st.frame.includes('||') || !st.target) return st;
    const alts = st.frame.split('||').map((x) => x.trim());
    const end = Date.now() + Number(st.timeout ?? 15000);
    do {
      for (const fr of alts) {
        const cand = { ...st, frame: fr };
        if ((await this.root(cand).locator(interpolate(String(st.target))).count().catch(() => 0)) > 0) return cand;
      }
      await this.page.waitForTimeout(500);
    } while (Date.now() < end);
    return { ...st, frame: alts[0] };
  }

  private async loc2(st: Step): Promise<Locator> {
    // clickText: 정확히 일치하는 텍스트 우선, 없으면 부분 일치 (메뉴 옆 건수 배지 대응)
    const t = interpolate(String(st.target));
    const r = this.root(st);
    // 같은 텍스트가 숨김 요소(접힌 메뉴 사본 등)에 있으면 보이는 요소를 우선한다
    const exact = r.getByText(t, { exact: true }).filter({ visible: true });
    return (await exact.count()) > 0 ? exact.first() : r.getByText(t).filter({ visible: true }).first();
  }

  private loc(st: Step): Locator {
    return this.root(st).locator(interpolate(String(st.target))).first();
  }

  private label(st: Step, i: number) {
    return `${String(i + 1).padStart(2, '0')}. ${st.std ? `[${st.std}] ` : ''}${st.action}${st.target ? ` ${st.target}` : ''}${st.desc ? ` — ${st.desc}` : ''}`;
  }

  async run() {
    // 역할 변수(${DRAFTER}, ${APPROVER1} …)를 쓰는 시나리오는 테스트 계정을 랜덤 배정하고 결과에 기록
    const roles = assignRoles(this.sc.meta.id, JSON.stringify(this.sc.steps));
    if (roles.length) this.info.annotations.push({ type: 'roles', description: roles.map((r) => `${roleLabel(r.role)}=${r.id}`).join(', ') });
    for (const [i, st] of this.sc.steps.entries()) {
      const def = ACTIONS[st.action];
      await test.step(this.label(st, i), async () => {
        const t0 = Date.now(); this.curStep = i + 1;
        // 단계 결과 기록: step|번호|결과|소요ms|메시지 → 결과서의 '단계별 상세'·결함 서술에 사용
        const mark = (res: string, msg = '') => this.info.annotations.push({ type: 'step', description: `${i + 1}|${res}|${Date.now() - t0}|${msg}` });
        if (def?.kind === 'manual') { mark('MANUAL'); return; }
        // skipIf: 지정 요소가 이미 보이면 이 단계를 건너뜀 (예: 메뉴가 펼쳐져 있으면 펼치기 클릭 생략 — 클릭하면 접히는 메뉴 대응)
        if (st.skipIf && (await this.root(st).locator(interpolate(String(st.skipIf))).first().isVisible().catch(() => false))) { mark('PASS', `조건 충족으로 건너뜀: ${st.skipIf}`); return; }
        try {
          await this.exec(await this.pickFrame(st));
          mark('PASS');
          if (st.std) this.info.annotations.push({ type: 'std', description: `${st.std}|PASS|${i + 1}` });
        } catch (e) {
          const message = (e as Error).message.replace(/\u001b\[\d+m/g, '').split('\n').slice(0, 6).join(' ').slice(0, 500);
          if (st.optional) { mark('OPTIONAL_FAIL', message.slice(0, 200)); this.info.annotations.push({ type: 'info', description: `선택 단계 실패(무시): ${i + 1} ${message}` }); return; }
          mark('FAIL', message.slice(0, 300));
          const shotName = `defect-step${i + 1}.png`;
          const shotPath = this.info.outputPath(shotName);
          await this.page.screenshot({ path: shotPath, fullPage: true }).catch(() => {});
          await this.info.attach(shotName, { path: shotPath, contentType: 'image/png' }).catch(() => {});
          const d: Defect = { std: st.std ?? '-', step: i + 1, action: st.action, desc: st.desc ?? '', message, screenshot: shotPath, url: this.page.url() };
          this.info.annotations.push({ type: 'std', description: `${d.std}|FAIL|${i + 1}` });
          this.info.annotations.push({ type: 'defect', description: JSON.stringify(d) });
          this.defects.push(d);
          if (def?.kind === 'action') throw e; // 동작 실패는 중단
        }
      });
    }
    // 증적: 케이스 종료 시점 화면 (통과 케이스도 06_통합관리 에서 화면만으로 결과를 볼 수 있도록)
    const finalShot = this.info.outputPath('evidence-final.png');
    await this.page.screenshot({ path: finalShot, fullPage: false }).catch(() => {});
    if (fs.existsSync(finalShot)) await this.info.attach('evidence-final.png', { path: finalShot, contentType: 'image/png' }).catch(() => {});
    while (this.pages.length > 1) await this.pages.pop()!.close().catch(() => {});
    expect(this.defects.map((d) => `[${d.std}] step ${d.step} ${d.action}: ${d.message.slice(0, 120)}`), `결함 ${this.defects.length}건`).toEqual([]);
  }

  private async exec(st: Step) {
    const timeout = st.timeout ?? 15_000;
    const v = st.value !== undefined ? interpolate(String(st.value)) : '';
    switch (st.action) {
      case 'goto':
        this.markTime = Date.now();
        await this.page.goto(interpolate(String(st.target)), { waitUntil: 'domcontentloaded', timeout: 30_000 });
        await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
        if (/\/login|signin/i.test(this.page.url()) && !/login/i.test(String(st.target))) throw new Error(`세션 만료로 로그인 화면으로 이동: ${this.page.url()} (npm run auth 재실행)`);
        return;
      case 'goBack': this.markTime = Date.now(); await this.page.goBack(); return;
      case 'loginAs': {
        // 다른 테스트 계정으로 재로그인 → 전자결재 진입 (테스트 계정 비밀번호: TEST_ACCOUNT_PW, 없으면 LOGIN_PW)
        if (!ENV.loginUrl || !ENV.sel.id || !ENV.sel.pw || !ENV.sel.submit) throw new Error('loginAs: LOGIN_URL / SEL_LOGIN_ID / SEL_LOGIN_PW / SEL_LOGIN_SUBMIT 설정이 필요합니다');
        while (this.pages.length > 1) await this.pages.pop()!.close().catch(() => {});
        await this.context.clearCookies();
        await this.page.goto(ENV.loginUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
        await this.page.evaluate(() => { try { sessionStorage.clear(); localStorage.clear(); } catch { /* 무시 */ } });
        await this.page.goto(ENV.loginUrl, { waitUntil: 'networkidle', timeout: 30_000 }).catch(() => {});
        await this.page.locator(ENV.sel.id).fill(v, { timeout });
        await this.page.locator(ENV.sel.pw).fill(process.env.TEST_ACCOUNT_PW || ENV.pw, { timeout });
        await this.page.locator(ENV.sel.submit).click({ timeout });
        await expect(this.page.locator(ENV.sel.submit)).toBeHidden({ timeout: 30_000 });
        // 로그인 직후 첫 이동이 다른 업무 화면으로 열리는 경우가 있어 최대 3회 재이동
        for (let k = 0; k < 3; k++) {
          await this.page.goto(ENV.eaUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
          await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
          if (this.page.url().startsWith(ENV.eaUrl)) break;
        }
        this.markTime = Date.now();
        return;
      }
      case 'click': { this.markTime = Date.now(); const at = st.at ? String(st.at).split(',').map(Number) : null; await this.loc(st).click({ timeout, ...(at ? { position: { x: at[0], y: at[1] } } : {}) }); return; }   // at: 'x,y' — 캔버스 그리드(결재라인 지정 사용자 목록) 체크칸
      case 'clickText': {
        await this.root(st).getByText(interpolate(String(st.target))).filter({ visible: true }).first().waitFor({ timeout });
        this.markTime = Date.now(); await (await this.loc2(st)).click({ timeout }); return;
      }
      case 'dblclick': this.markTime = Date.now(); await this.loc(st).dblclick({ timeout }); return;
      case 'fill': await this.loc(st).fill(v, { timeout }); return;
      // 입력 확정은 Tab 이 아닌 blur — Tab 으로 다음 드롭다운에 포커스가 가면 목록이 열려 다음 클릭을 가림(R006), Escape 로도 닫히지 않음(R007)
      // type: 사용자 키 입력과 같은 경로(keydown/input)로 입력 — 숫자 전용·글자수 제한·마스킹 규칙이 실제로 적용되는지 검증
      case 'type': { const l = this.loc(st); await l.click({ timeout }); await l.fill('', { timeout }); await l.pressSequentially(v, { timeout: Math.max(timeout, v.length * 120) }); if (!(await l.evaluate((e) => (e as HTMLElement).isContentEditable).catch(() => false))) await l.evaluate((e) => (e as HTMLElement).blur()).catch(() => {}); return; }
      case 'append': { const l = this.loc(st); await l.click({ timeout }); await this.page.keyboard.press('Control+End'); await this.page.keyboard.type(v, { delay: 10 }); return; }   // 기존 내용(에디터 기본 양식) 뒤에 이어서 입력 — 지우지 않음
      case 'clear': { const l = this.loc(st); await l.fill('', { timeout }); await l.evaluate((e) => (e as HTMLElement).blur()).catch(() => {}); return; }
      case 'press': st.target ? await this.loc(st).press(v, { timeout }) : await this.page.keyboard.press(v); return;
      case 'select': await this.loc(st).selectOption(v, { timeout }); return;
      case 'check': await this.loc(st).check({ timeout }); return;
      case 'hover': await this.loc(st).hover({ timeout }); return;
      case 'upload': await this.loc(st).setInputFiles(v.split('|').map((x) => path.resolve(ROOT, x.trim()))); return;   // 여러 파일은 '|' 로 구분
      case 'wait': await this.page.waitForTimeout(Number(v)); return;
      case 'waitFor': await this.loc(st).waitFor({ state: 'visible', timeout }); return;
      case 'setViewport': {
        const [w, h] = v.split(/[x×,]/).map(Number);
        await this.page.setViewportSize({ width: w, height: h }); return;
      }
      case 'popup': {
        this.markTime = Date.now();
        const [p] = await Promise.all([this.context.waitForEvent('page', { timeout }), this.loc(st).click({ timeout })]);
        this.watch(p); await p.waitForLoadState('domcontentloaded'); this.pages.push(p); return;
      }
      case 'closePopup': if (this.pages.length > 1) await this.pages.pop()!.close(); return;
      case 'screenshot': {
        const p = this.info.outputPath(`${st.name}.png`);
        await this.page.screenshot({ path: p, fullPage: true });
        await this.info.attach(String(st.name), { path: p, contentType: 'image/png' }); return;
      }
      // ===== checks =====
      case 'expectVisible': await expect(this.loc(st)).toBeVisible({ timeout }); return;
      case 'expectHidden': await expect(this.loc(st)).toBeHidden({ timeout }); return;
      case 'expectText': await expect(this.loc(st)).toContainText(v, { timeout }); return;
      case 'expectValue': await expect(this.loc(st)).toHaveValue(v, { timeout }); return;
      case 'expectTitle': await expect(this.page).toHaveTitle(new RegExp(v), { timeout }); return;
      case 'expectUrl': await expect(this.page).toHaveURL(new RegExp(v), { timeout }); return;
      case 'expectCount': {
        const m = v.match(/^(>=|<=|>|<)?\s*(\d+)$/);
        if (!m) throw new Error(`expectCount value 형식 오류: ${v}`);
        const n = await this.root(st).locator(interpolate(String(st.target))).count();
        const [op, num] = [m[1] ?? '=', Number(m[2])];
        const ok = { '=': n === num, '>=': n >= num, '<=': n <= num, '>': n > num, '<': n < num }[op];
        if (!ok) throw new Error(`요소 수 ${n} 가 기대값 ${op}${num} 과 다름`);
        return;
      }
      case 'expectReadonly': await expect(this.loc(st)).not.toBeEditable({ timeout }); return;
      // expectNoPopup: 버튼을 눌러도 새 창(결재문서 작성 창)이 열리지 않아야 한다 — '상신이 중지된다' 판정
      case 'expectNoPopup': {
        const wait = Number(st.value ?? 4000);
        const pp = this.page.context().waitForEvent('page', { timeout: wait }).catch(() => null);
        await this.loc(st).click({ timeout });
        const p = await pp;
        if (p) { await p.close().catch(() => {}); throw new Error('새 창(결재문서 작성 창)이 열림 — 상신이 중지되지 않음'); }
        return;
      }
      case 'expectValueMatch': await expect(this.loc(st)).toHaveValue(new RegExp(v), { timeout }); return;
      case 'expectExactText': await expect(this.loc(st)).toHaveText(v, { timeout }); return;   // 칸 전체가 값과 같음(공백 정규화) — 잘림·덧붙음 검출
      case 'expectTextMatch': await expect(this.loc(st)).toContainText(new RegExp(v), { timeout }); return;
      case 'expectNotText': await expect(this.loc(st)).not.toContainText(v, { timeout }); return;
      case 'expectEnabled': await expect(this.loc(st)).toBeEnabled({ timeout }); return;
      case 'expectDisabled': await expect(this.loc(st)).toBeDisabled({ timeout }); return;
      case 'expectChecked': await expect(this.loc(st)).toBeChecked({ timeout }); return;
      case 'expectNotChecked': await expect(this.loc(st)).not.toBeChecked({ timeout }); return;
      case 'expectValueLength': {
        const m = v.match(/^(>=|<=|>|<)?\s*(\d+)$/);
        if (!m) throw new Error(`expectValueLength value 형식 오류: ${v}`);
        const [op, num] = [m[1] ?? '=', Number(m[2])];
        const loc = this.loc(st); await loc.waitFor({ state: 'attached', timeout });
        const n = [...(await loc.inputValue({ timeout }))].length;
        const ok = { '=': n === num, '>=': n >= num, '<=': n <= num, '>': n > num, '<': n < num }[op];
        if (!ok) throw new Error(`값 길이 ${n} 자가 기대값 ${op}${num} 과 다름`);
        this.info.annotations.push({ type: 'info', description: `값 길이: ${n}자` });
        return;
      }
      case 'expectDialog': {
        // alert 가 열려 있는 동안 click 이 끝나지 않으므로: 대화상자 처리 후 click 완료를 기다린다
        const dlgP = this.page.waitForEvent('dialog', { timeout });
        const clickP = this.loc(st).click({ timeout });
        const dlg = await dlgP;
        const msg = dlg.message();
        v === 'accept' ? await dlg.accept() : await dlg.dismiss();
        await clickP;
        if (st.text && !msg.includes(String(st.text))) throw new Error(`대화상자 메시지 "${msg}" 에 "${st.text}" 없음`);
        this.info.annotations.push({ type: 'info', description: `dialog: ${msg}` });
        return;
      }
      case 'visual': {
        const mask = ((st.mask as string[] | undefined) ?? []).map((m) => this.page.locator(m));
        const target = st.target ? this.loc(st) : this.page;
        const file = `${st.name}.png`;
        const snap = (this.info.snapshotPath as (n: string, o?: object) => string)(file, { kind: 'screenshot' });
        if (!fs.existsSync(snap)) {
          // 기준 이미지가 없으면 생성만 하고 통과 처리 (다음 실행부터 비교)
          fs.mkdirSync(path.dirname(snap), { recursive: true });
          const opt = { path: snap, mask, animations: 'disabled' as const };
          st.target ? await this.loc(st).screenshot(opt) : await this.page.screenshot({ ...opt, fullPage: true });
          this.info.annotations.push({ type: 'info', description: `시각 회귀 기준 이미지 신규 생성: ${file}` });
          return;
        }
        await expect(target).toHaveScreenshot(file, { maxDiffPixelRatio: ENV.visualMaxDiff, mask, animations: 'disabled', fullPage: !st.target } as never);
        return;
      }
      case 'a11y': {
        let b = new AxeBuilder({ page: this.page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']);
        if (st.target) b = b.include(String(st.target));
        if (st.disable) b = b.disableRules(st.disable as string[]);
        const r = await b.analyze();
        await this.info.attach(`axe-${st.name ?? 'page'}.json`, { body: JSON.stringify(r.violations, null, 2), contentType: 'application/json' });
        const minors = r.violations.filter((x) => x.impact === 'moderate' || x.impact === 'minor');
        if (minors.length) this.info.annotations.push({ type: 'a11y-minor', description: minors.map((x) => `${x.id}(${x.impact},${x.nodes.length})`).join(', ') });
        const bad = r.violations.filter((x) => x.impact === 'critical' || x.impact === 'serious');
        if (bad.length) throw new Error(`접근성 위반(critical/serious) ${bad.length}건: ${bad.map((x) => `${x.id}(${x.impact},${x.nodes.length}): ${x.help}`).join('; ')}`);
        return;
      }
      case 'perf': {
        const budget = Number(st.budget ?? ENV.perfBudgetMs);
        await this.loc(st).waitFor({ state: 'visible', timeout: Math.max(budget * 3, 10_000) });
        const ms = Date.now() - this.markTime;
        this.info.annotations.push({ type: 'perf', description: `${st.desc ?? st.target}|${ms}ms|budget ${budget}ms` });
        if (ms > budget) throw new Error(`로딩 ${ms}ms > 허용 ${budget}ms`);
        return;
      }
      case 'noConsoleErrors': {
        // 결함: 화면 스크립트(앱) 오류 — pageerror·앱 console.error / 관찰: 브라우저가 내는 정책 위반·리소스 로드 실패 알림(서버 응답 단계에서 따로 판정)
        const ignore = (st.ignore as string[] | undefined) ?? [];
        const all = this.consoleErrors.filter((x) => !ignore.some((g) => x.includes(g)));
        this.consoleErrors = [];
        const obs = all.filter((x) => BROWSER_NOTICE.test(x) || CONSOLE_IGNORE.some((r) => r.test(x)));
        const errs = all.filter((x) => !obs.includes(x));
        await this.logEvidence('console', '화면 스크립트 오류 확인 (콘솔 로그)', [...errs.map((x) => ['결함 · 스크립트 오류', x]), ...obs.map((x) => ['관찰 · 브라우저 알림(오류 문구 아님)', x])] as [string, string][]);
        if (obs.length) this.observe(`콘솔 관찰 ${obs.length}건 (브라우저 알림·리소스 로드 실패 — 화면 오류 표시 없음): ${[...new Set(obs)].slice(0, 3).join(' | ')}`);
        if (errs.length) throw new Error(`화면 스크립트 오류 ${errs.length}건: ${errs.slice(0, 5).join(' | ')}`);
        return;
      }
      case 'noFailedResponses': {
        // 결함: 서버 오류(5xx) · 화면 문서 자체의 4xx / 관찰: 백그라운드 호출(xhr·fetch·리소스)의 4xx — 화면에 오류 표시 없음
        const all = this.failedResponses; this.failedResponses = [];
        const isErr = (x: string) => { const [code, , type] = x.split(' '); return Number(code) >= 500 || type === 'document' || RESPONSE_STRICT; };
        const errs = all.filter(isErr), obs = all.filter((x) => !isErr(x));
        await this.logEvidence('network', '서버 응답 오류 확인 (HTTP 4xx/5xx)', [...errs.map((x) => ['결함 · 서버 오류', x]), ...obs.map((x) => ['관찰 · 백그라운드 4xx(화면 오류 표시 없음)', x])] as [string, string][]);
        if (obs.length) this.observe(`서버 응답 관찰 ${obs.length}건 (백그라운드 4xx — 화면 오류 표시 없음): ${[...new Set(obs)].slice(0, 3).join(' | ')}`);
        if (errs.length) throw new Error(`서버 오류 응답 ${errs.length}건: ${errs.slice(0, 5).join(' | ')}`);
        return;
      }
      case 'noOverflow': {
        const sel = st.target ? String(st.target) : 'button, button *, [role=button], [class*="btn" i], label, th, a';
        const loc = this.root(st).locator(sel);
        const cut = await loc.evaluateAll((els) => els.filter((el) => {
          const h = el as HTMLElement; const s = getComputedStyle(h);
          return h.offsetWidth > 0 && h.scrollWidth > h.clientWidth + 1 && (s.overflow === 'hidden' || s.textOverflow === 'ellipsis');
        }).map((el) => (el as HTMLElement).innerText.trim().slice(0, 30)));
        if (cut.length) throw new Error(`텍스트 잘림 ${cut.length}건: ${cut.slice(0, 10).join(', ')}`);
        return;
      }
      case 'noHScroll': {
        const has = await this.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        if (has) throw new Error('가로 스크롤 발생');
        return;
      }
      case 'keyboardTab': {
        const n = Number(v); const chain: string[] = []; let invisible = 0; const obscured: string[] = [];
        for (let k = 0; k < n; k++) {
          await this.page.keyboard.press('Tab');
          const f = await this.page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body) return null;
            const s = getComputedStyle(el);
            const visible = s.outlineStyle !== 'none' && s.outlineWidth !== '0px' || s.boxShadow !== 'none';
            // UX-A-18: 초점 요소 중심점의 최상위 요소가 자신(또는 자손)이 아니면 다른 레이어에 가려진 것
            const r = el.getBoundingClientRect();
            const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            const inView = r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
            const hidden = inView && !!top && top !== el && !el.contains(top);
            return { name: (el.innerText || el.getAttribute('aria-label') || el.getAttribute('name') || el.tagName).trim().slice(0, 30), visible, hidden };
          });
          if (f) { chain.push(f.name); if (!f.visible) invisible++; if (f.hidden) obscured.push(f.name); }
        }
        this.info.annotations.push({ type: 'focus-chain', description: chain.join(' → ') });
        const must = (st.reach as string[] | undefined) ?? [];
        const miss = must.filter((m) => !chain.some((c) => c.includes(m)));
        if (miss.length) throw new Error(`Tab 키로 도달 불가: ${miss.join(', ')} (순회: ${chain.join(' → ')})`);
        if (st.requireFocusVisible && invisible) throw new Error(`초점 표시 없는 요소 ${invisible}건 (순회: ${chain.join(' → ')})`);
        if (obscured.length) this.info.annotations.push({ type: 'focus-obscured', description: obscured.join(', ') });
        if (st.requireNotObscured && obscured.length) throw new Error(`초점이 다른 요소에 가려짐 ${obscured.length}건: ${obscured.join(', ')}`);
        return;
      }
      case 'manual': return;
      default: throw new Error(`알 수 없는 action: ${st.action}`);
    }
  }
}
