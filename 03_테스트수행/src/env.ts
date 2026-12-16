import { config as loadEnv } from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // 03_테스트수행
loadEnv({ path: path.join(ROOT, 'config', '.env'), quiet: true } as never);

// ARTIFACT_ROOT: 산출물 출력 루트 재지정 (셀프테스트용). 기본은 프로젝트 루트(TestDouzone)
export const PROJECT_ROOT = process.env.ARTIFACT_ROOT ? path.resolve(process.env.ARTIFACT_ROOT) : path.resolve(ROOT, '..');

export const PATHS = {
  authState: path.join(ROOT, 'config', '.auth', 'state.json'),
  authMeta: path.join(ROOT, 'config', '.auth', 'meta.json'),
  captures: process.env.ARTIFACT_ROOT ? path.join(PROJECT_ROOT, 'captures') : path.join(ROOT, 'captures'),
  inventory: path.join(PROJECT_ROOT, '01_테스트계획', '03_업무정의서', '_탐색결과'),
  bizDefs: path.join(PROJECT_ROOT, '01_테스트계획', '03_업무정의서'),
  bizScenarios: path.join(PROJECT_ROOT, '02_테스트시나리오', '01_업무시나리오'),
  execScenarios: path.join(PROJECT_ROOT, '02_테스트시나리오', '02_실행시나리오'),
  results: path.join(PROJECT_ROOT, '04_테스트결과'),
};

const e = process.env;
export const ENV = {
  baseUrl: e.BASE_URL ?? '',
  loginUrl: e.LOGIN_URL ?? e.BASE_URL ?? '',
  eaUrl: e.EA_URL || readMeta().eaUrl || '',
  id: e.LOGIN_ID ?? '',
  pw: e.LOGIN_PW ?? '',
  company: e.LOGIN_COMPANY ?? '',
  sel: {
    company: e.SEL_LOGIN_COMPANY ?? '',
    id: e.SEL_LOGIN_ID ?? '',
    pw: e.SEL_LOGIN_PW ?? '',
    submit: e.SEL_LOGIN_SUBMIT ?? '',
    success: e.SEL_LOGIN_SUCCESS ?? '',
    eaMenu: e.SEL_EA_MENU ?? '',
    eaFrame: e.SEL_EA_FRAME ?? '',
  },
  // 탐색 시 클릭 금지: 정확히 일치(버튼명) / 포함(위험 단어)
  exploreDeny: (e.EXPLORE_DENY ?? '상신,승인,반려,결재,회수,보류,전결,결재하기,반려하기,저장,임시저장,확인')
    .split(',').map((s) => s.trim()).filter(Boolean),
  exploreDenyContains: (e.EXPLORE_DENY_CONTAINS ?? '삭제,로그아웃,Logout,일괄,폐기,탈퇴')
    .split(',').map((s) => s.trim()).filter(Boolean),
  headless: (e.HEADLESS ?? 'true') !== 'false',
  perfBudgetMs: Number(e.PERF_BUDGET_MS ?? 3000),
  visualMaxDiff: Number(e.VISUAL_MAX_DIFF ?? 0.01),
};

export function readMeta(): { eaUrl?: string; savedAt?: string } {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'config', '.auth', 'meta.json'), 'utf8')); }
  catch { return {}; }
}

/** "${EA_URL}" 같은 환경변수 치환 */
export function interpolate(v: string): string {
  return v.replace(/\$\{(\w+)\}/g, (_, k) => (k === 'EA_URL' ? ENV.eaUrl : process.env[k] ?? ''));
}

export function ensureDir(p: string) { fs.mkdirSync(p, { recursive: true }); }
