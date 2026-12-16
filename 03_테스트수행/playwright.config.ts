import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { ENV, PATHS } from './src/env.js';

const hasAuth = fs.existsSync(PATHS.authState);
// 회차 실행(npm run round)은 PW_JSON_OUT/PW_HTML_OUT 으로 회차 폴더에 저장. 단독 실행은 04_테스트결과/_단독실행
const evidence = path.join(PATHS.results, '_단독실행');

export default defineConfig({
  testDir: './tests',
  testIgnore: /selftest/,
  timeout: 180_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,       // ERP 세션 1개 공유 → 순차 실행
  workers: 1,
  retries: 0,
  outputDir: './test-results',
  snapshotPathTemplate: '{testDir}/../baseline/{projectName}/{arg}{ext}',
  reporter: [
    ['list'],
    ['html', { outputFolder: process.env.PW_HTML_OUT || path.join(evidence, 'html-report'), open: 'never' }],
    ['json', { outputFile: process.env.PW_JSON_OUT || path.join(evidence, 'results.json') }],
  ],
  use: {
    baseURL: ENV.baseUrl || undefined,
    storageState: hasAuth ? PATHS.authState : undefined,
    headless: ENV.headless,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    viewport: { width: 1920, height: 1080 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    { name: 'chromium-1920', use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } } },
    // UX-C-01/02: 필요 시 주석 해제
    // { name: 'edge-1920', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1920, height: 1080 } } },
    // { name: 'chromium-1366', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 768 } } },
  ],
});
