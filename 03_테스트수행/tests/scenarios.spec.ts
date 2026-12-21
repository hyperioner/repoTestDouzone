/**
 * 테스트 시나리오(MD) → Playwright 테스트 자동 생성
 *  대상 폴더 : SCENARIO_DIR (기본 02_테스트시나리오, 하위 영역 폴더 전체)
 *  대상 케이스: RUN_CASES=TS-EA-001,TS-EA-101 (회차 실행기 npm run round 가 지정). 비우면 전체
 *  제외      : type=수동, status=draft(셀렉터 미확정), data_change(ALLOW_DATA_CHANGE=true 아닐 때)
 */
import { test, chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { ENV, PATHS, applySession } from '../src/env.js';
import { listScenarioFiles, parseScenario, validateScenario, scenarioHash, ver } from '../src/scenario.js';
import { ScenarioRunner } from '../src/runner.js';

const dir = PATHS.scenarios;
const allowDataChange = process.env.ALLOW_DATA_CHANGE === 'true';
const only = (process.env.RUN_CASES ?? '').split(',').map((s) => s.trim()).filter(Boolean);

for (const file of listScenarioFiles(dir)) {
  let sc: ReturnType<typeof parseScenario>;
  try { sc = parseScenario(file); }
  catch (e) {
    if (only.length) continue;
    // 파싱 불가 파일은 전체 실행을 막지 않고 SKIP 으로 표시
    test(`[파싱오류] ${path.basename(file)}`, { annotation: [{ type: 'file', description: file }] }, () => {
      test.skip(true, `시나리오 파싱 오류: ${(e as Error).message}`);
    });
    continue;
  }
  if (only.length && !only.includes(sc.meta.id)) continue;
  const errs = validateScenario(sc);
  const tags = (sc.meta.tags ?? []).map((t) => `@${t}`);
  test(`${sc.meta.id} ${sc.meta.title}`, { tag: tags, annotation: [
    { type: 'case', description: sc.meta.id },
    { type: 'screen', description: sc.meta.screen ?? '-' },
    { type: 'priority', description: sc.meta.priority ?? 'Medium' },
    { type: 'std_items', description: (sc.meta.std_items ?? []).join(',') },
    { type: 'version', description: ver(sc.meta.version) },
    { type: 'hash', description: scenarioHash(sc) },
    { type: 'file', description: file },
  ] }, async ({ page, context }, testInfo) => {
    test.skip(errs.length > 0, `시나리오 형식 오류: ${errs.join(' / ')}`);
    test.skip(sc.meta.type === '수동', '수동 평가 시나리오 (평가자가 수행)');
    test.skip(sc.meta.status === 'draft', '셀렉터 미확정 (status: draft)');
    test.skip(!!sc.meta.data_change && !allowDataChange, '데이터 변경 시나리오 (ALLOW_DATA_CHANGE=true 일 때만 실행)');
    test.setTimeout(Math.max(180_000, sc.steps.length * 3_000));   // 단계가 많은 입력값 시나리오(HPS 100~200단계)는 단계 수에 비례해 제한 시간 확대
    if (sc.meta.browser === 'msedge') {
      // UX-C-01: 시나리오 단위로 Edge 브라우저에서 실행 (PC 에 Microsoft Edge 설치 필요)
      const browser = await chromium.launch({ channel: 'msedge', headless: ENV.headless });
      const ctx = await browser.newContext({ storageState: fs.existsSync(PATHS.authState) ? PATHS.authState : undefined, viewport: sc.meta.viewport ?? { width: 1920, height: 1080 }, locale: 'ko-KR' });
      await applySession(ctx);
      try { await new ScenarioRunner(ctx, await ctx.newPage(), sc, testInfo).run(); } finally { await browser.close(); }
      return;
    }
    await applySession(context); // 다음 탐색(goto)부터 적용
    if (sc.meta.viewport) await page.setViewportSize(sc.meta.viewport);
    await new ScenarioRunner(context, page, sc, testInfo).run();
  });
}
