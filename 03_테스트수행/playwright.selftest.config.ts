/** 프레임워크 셀프테스트: 로컬 모의 전자결재 화면으로 실행기/리포트 동작 검증 */
import { defineConfig } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.EA_URL ||= pathToFileURL(path.resolve('selftest/site/ea.html')).href;
process.env.DOC_URL ||= pathToFileURL(path.resolve('selftest/site/doc.html')).href;
process.env.FOCUS_URL ||= pathToFileURL(path.resolve('selftest/site/focus.html')).href;
process.env.SCENARIO_DIR ||= path.resolve('selftest/scenarios');
process.env.SEL_EA_FRAME = '';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  workers: 1,
  outputDir: './selftest/test-results',
  snapshotPathTemplate: './selftest/baseline/{arg}{ext}',
  reporter: [['list'], ['json', { outputFile: process.env.PW_JSON_OUT || 'selftest/out/results.json' }]],
  use: { headless: true, viewport: { width: 1280, height: 800 }, locale: 'ko-KR' },
});
