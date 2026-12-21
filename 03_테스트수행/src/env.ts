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
  /** sessionStorage 백업 (origin 별). 토큰을 sessionStorage 에 두는 시스템(아마란스10 등)용 */
  authSession: path.join(ROOT, 'config', '.auth', 'session.json'),
  captures: process.env.ARTIFACT_ROOT ? path.join(PROJECT_ROOT, 'captures') : path.join(ROOT, 'captures'),
  inventory: path.join(PROJECT_ROOT, '01_테스트계획', '03_업무정의서', '_탐색결과'),
  bizDefs: path.join(PROJECT_ROOT, '01_테스트계획', '03_업무정의서'),
  /** 테스트 시나리오 루트 (영역 폴더 A_~H_, S_화면스모크) */
  scenarios: process.env.SCENARIO_DIR ? path.resolve(process.env.SCENARIO_DIR) : path.join(PROJECT_ROOT, '02_테스트시나리오'),
  /** 탐색기가 만드는 화면별 스모크 시나리오 폴더 */
  smokeScenarios: path.join(PROJECT_ROOT, '02_테스트시나리오', 'S_화면스모크'),
  /** 전체 테스트 목록(00_전체테스트목록.md) 위치 — 셀프테스트는 산출물 폴더에 쓴다 */
  catalogDir: process.env.ARTIFACT_ROOT ? path.join(PROJECT_ROOT, '02_테스트시나리오') : (process.env.SCENARIO_DIR ? path.resolve(process.env.SCENARIO_DIR) : path.join(PROJECT_ROOT, '02_테스트시나리오')),
  /** 수행이력: 회차별 수행기록 + 상태(_state.json) */
  runHistory: path.join(PROJECT_ROOT, '03_테스트수행', '수행이력'),
  results: path.join(PROJECT_ROOT, '04_테스트결과'),
  roundResults: path.join(PROJECT_ROOT, '04_테스트결과', '회차별'),
  caseResults: path.join(PROJECT_ROOT, '04_테스트결과', '케이스별'),
  /** 출력물: 회차별 테스트보고서 + 케이스별 성공/결함 문서 (전달용) */
  output: path.join(PROJECT_ROOT, '05_출력'),
  /** 테스트 통합관리 (MD 원본 + 단일 위키 HTML + IMG 증적) */
  hub: path.join(PROJECT_ROOT, '06_통합관리'),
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
/** ${NOW}: 실행 시각(yyyyMMddHHmm). 업무테스트 문서 제목을 회차마다 구분하는 데 쓴다 */
const RUN_TAG = (() => { const d = new Date(); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}`; })();
/** ${TODAY}: 실행일(yyyy-MM-dd, 양식 작성일 기본값 비교) · ${LOGIN_NAME}: 기본 로그인 계정의 표시이름(TEST_ACCOUNTS 의 ID:이름, 없으면 ID) */
const TODAY = RUN_TAG.replace(/^(\d{4})(\d{2})(\d{2}).*$/, '$1-$2-$3');
const loginName = () => { const id = process.env.LOGIN_ID ?? ''; const hit = (process.env.TEST_ACCOUNTS ?? '').split(',').map((s) => s.trim().split(':')).find(([a]) => a?.trim() === id); return (hit?.[1] ?? id).trim(); };
export function interpolate(v: string): string {
  return v.replace(/\$\{(\w+)\}/g, (_, k) => (k === 'EA_URL' ? ENV.eaUrl : k === 'NOW' ? RUN_TAG : k === 'TODAY' ? TODAY : k === 'LOGIN_NAME' ? loginName() : k in ROLES ? ROLES[k] : process.env[k] ?? ''));
}

// ===================== 테스트 계정 · 역할 랜덤 배정 =====================
/**
 * TEST_ACCOUNTS=jwjung,hailey:홍길동,… (ID 또는 ID:표시이름). 모든 계정은 상신·결재·수신·회람 권한이 있으므로
 * 역할을 고정하지 않고 시나리오마다 랜덤 표본으로 배정한다 (같은 시나리오 안에서는 서로 다른 계정).
 * 역할 변수: ${DRAFTER} ${APPROVER1..} ${AGREE1..} ${PARALLEL1..} ${REF1..} ${CC1..} ${RECV1..} ${CIRC1..} ${PERSON1..}(신청서 [선택] 사용자 칸)
 *            ${<역할>_NAME} = 조직도 검색어(표시이름, 없으면 ID)
 * 재현: ROLE_SEED 를 지정하면 같은 배정이 나온다 (기본: 회차 시각 + 시나리오 ID). 배정은 회차 결과에 기록된다.
 */
export const ROLE_RE = /^(DRAFTER|APPROVER\d|AGREE\d|PARALLEL\d|REF\d|CC\d|RECV\d|CIRC\d|PROXY\d|PERSON\d)$/;
export const ROLE_LABEL: Record<string, string> = { DRAFTER: '기안자', APPROVER: '결재자', AGREE: '합의자', PARALLEL: '병렬 결재자', REF: '참조자', CC: '수신참조자', RECV: '수신자', CIRC: '회람자', PROXY: '대결자', PERSON: '선택 대상자(신청서 사용자 칸)' };
export const roleLabel = (r: string) => { const m = r.match(/^([A-Z]+)(\d*)$/); return m ? `${ROLE_LABEL[m[1]] ?? m[1]}${m[2]}` : r; };
export function testAccounts(): { id: string; name: string }[] {
  return (process.env.TEST_ACCOUNTS ?? '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => { const [id, name] = s.split(':').map((x) => x.trim()); return { id, name: name || id }; });
}
let ROLES: Record<string, string> = {};
let ROLE_ASSIGN: { role: string; id: string; name: string }[] = [];
function seeded(seed: string) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
/** 시나리오가 쓰는 역할 변수를 찾아 계정을 랜덤 배정 (DRAFTER 를 먼저, 이후 등장 순) */
export function assignRoles(scenarioId: string, text: string): { role: string; id: string; name: string }[] {
  ROLES = {}; ROLE_ASSIGN = [];
  const roles = [...new Set([...text.matchAll(/\$\{([A-Z]+\d?)(?:_NAME)?\}/g)].map((m) => m[1]).filter((r) => ROLE_RE.test(r)))];
  if (!roles.length) return [];
  roles.sort((a, b) => (a === 'DRAFTER' ? -1 : b === 'DRAFTER' ? 1 : 0));
  const acc = testAccounts();
  if (!acc.length) throw new Error('TEST_ACCOUNTS 가 비어 있습니다 (config/.env) — 역할 변수를 쓰는 시나리오를 실행할 수 없습니다');
  const rnd = seeded(`${process.env.ROLE_SEED ?? RUN_TAG}|${scenarioId}`);
  // 기안자는 로그인 계정(LOGIN_ID) 고정 — DRAFTER 역할을 쓰지 않는 시나리오(UC단위테스트)에서는 결재선 후보에서 제외 (20261218_001)
  const pool = roles.includes('DRAFTER') ? [...acc] : acc.filter((a) => a.id !== process.env.LOGIN_ID);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  roles.forEach((r, i) => { const a = pool[i % pool.length]; ROLES[r] = a.id; ROLES[`${r}_NAME`] = a.name; ROLE_ASSIGN.push({ role: r, id: a.id, name: a.name }); });
  if (roles.length > pool.length) console.warn(`  ⚠️ ${scenarioId}: 역할 ${roles.length}개 > 테스트 계정 ${pool.length}개 — 일부 계정이 두 역할을 맡습니다`);
  return ROLE_ASSIGN;
}
export const currentRoles = () => ROLE_ASSIGN;

export function ensureDir(p: string) { fs.mkdirSync(p, { recursive: true }); }

/**
 * 저장된 sessionStorage(origin 별)를 새 컨텍스트에 복원한다.
 * storageState 는 쿠키·localStorage 만 저장하므로, sessionStorage 에 인증 토큰을 두는 시스템은 이것이 필요하다.
 */
export async function applySession(context: { addInitScript: (s: { content: string }) => Promise<unknown> }) {
  if (!fs.existsSync(PATHS.authSession)) return;
  const data = fs.readFileSync(PATHS.authSession, 'utf8');
  await context.addInitScript({ content: `(() => { try { const all = ${data}; const s = all[location.origin]; if (!s) return;
    for (const [k, v] of Object.entries(s)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v); } catch (e) {} })();` });
}
