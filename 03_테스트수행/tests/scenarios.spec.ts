/**
 * 실행 시나리오(MD) → Playwright 테스트 자동 생성
 * 대상 폴더: SCENARIO_DIR 환경변수 (기본: 02_테스트시나리오/02_실행시나리오)
 */
import { test } from '@playwright/test';
import path from 'node:path';
import { PATHS } from '../src/env.js';
import { listScenarioFiles, parseScenario, validateScenario } from '../src/scenario.js';
import { ScenarioRunner } from '../src/runner.js';

const dir = process.env.SCENARIO_DIR || PATHS.execScenarios;
const allowDataChange = process.env.ALLOW_DATA_CHANGE === 'true';

for (const file of listScenarioFiles(dir)) {
  let sc: ReturnType<typeof parseScenario>;
  try { sc = parseScenario(file); }
  catch (e) {
    // 파싱 불가 파일은 전체 실행을 막지 않고 SKIP 으로 표시
    test(`[파싱오류] ${path.basename(file)}`, { annotation: [{ type: 'file', description: file }] }, () => {
      test.skip(true, `시나리오 파싱 오류: ${(e as Error).message}`);
    });
    continue;
  }
  const errs = validateScenario(sc);
  const tags = (sc.meta.tags ?? []).map((t) => `@${t}`);
  test(`${sc.meta.id} ${sc.meta.title}`, { tag: tags, annotation: [
    { type: 'screen', description: sc.meta.screen ?? '-' },
    { type: 'priority', description: sc.meta.priority ?? 'Medium' },
    { type: 'std_items', description: (sc.meta.std_items ?? []).join(',') },
    { type: 'file', description: file },
  ] }, async ({ page, context }, testInfo) => {
    test.skip(errs.length > 0, `시나리오 형식 오류: ${errs.join(' / ')}`);
    test.skip(!!sc.meta.data_change && !allowDataChange, '데이터 변경 시나리오 (ALLOW_DATA_CHANGE=true 일 때만 실행)');
    if (sc.meta.viewport) await page.setViewportSize(sc.meta.viewport);
    await new ScenarioRunner(context, page, sc, testInfo).run();
  });
}
