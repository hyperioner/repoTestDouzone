/**
 * 로그인 세션 생성 (환경구축 단계: 로그인 -> 메인화면 -> 전자결재)
 *  - npm run auth         : config/.env 의 셀렉터로 자동 로그인
 *  - npm run auth:manual  : 브라우저를 띄워 사용자가 직접 로그인 후 전자결재 화면까지 이동, 터미널에서 Enter
 * 결과: config/.auth/state.json (세션), config/.auth/meta.json (전자결재 URL)
 */
import { chromium, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { ENV, PATHS, ensureDir } from './env.js';

const manual = process.argv.includes('--manual');

async function autoLogin(page: Page) {
  const { sel } = ENV;
  if (!sel.id || !sel.pw || !sel.submit) throw new Error('SEL_LOGIN_ID / SEL_LOGIN_PW / SEL_LOGIN_SUBMIT 가 비어 있습니다. npm run auth:manual 을 사용하세요.');
  if (!ENV.id || !ENV.pw) throw new Error('LOGIN_ID / LOGIN_PW 가 비어 있습니다.');
  await page.goto(ENV.loginUrl, { waitUntil: 'domcontentloaded' });
  if (sel.company && ENV.company) await page.fill(sel.company, ENV.company);
  await page.fill(sel.id, ENV.id);
  await page.fill(sel.pw, ENV.pw);
  await page.click(sel.submit);
  if (sel.success) await page.waitForSelector(sel.success, { timeout: 30_000 });
  else await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {});
  if (ENV.eaUrl) await page.goto(ENV.eaUrl, { waitUntil: 'domcontentloaded' });
}

async function main() {
  if (!ENV.loginUrl) throw new Error('config/.env 의 LOGIN_URL(또는 BASE_URL)을 입력하세요.');
  const browser = await chromium.launch({ headless: manual ? false : ENV.headless });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'ko-KR' });
  let page = await context.newPage();

  if (manual) {
    await page.goto(ENV.loginUrl, { waitUntil: 'domcontentloaded' });
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    await rl.question('\n[수동 로그인] 브라우저에서 로그인 -> 메인화면 -> 전자결재 화면까지 이동한 뒤, 여기서 Enter 를 누르세요...');
    rl.close();
    const pages = context.pages();
    page = pages[pages.length - 1]; // 전자결재가 새 창으로 열린 경우 대비: 마지막 창
  } else {
    await autoLogin(page);
  }

  ensureDir(path.dirname(PATHS.authState));
  await context.storageState({ path: PATHS.authState });
  const eaUrl = page.url();
  fs.writeFileSync(PATHS.authMeta, JSON.stringify({ eaUrl, savedAt: new Date().toISOString() }, null, 2));
  console.log(`세션 저장 완료: ${PATHS.authState}\n전자결재 URL: ${eaUrl}`);
  await browser.close();
}

main().catch((e) => { console.error(e.message ?? e); process.exit(1); });
