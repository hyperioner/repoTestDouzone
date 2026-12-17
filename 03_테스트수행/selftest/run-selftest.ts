/**
 * 프레임워크 셀프테스트 (npm run selftest)
 * 모의 전자결재 화면(selftest/site)으로 회차 운영 전 과정을 3회차 실행하고 기대 결과를 자동 판정한다.
 * 산출물은 selftest/out/artifacts 에만 생긴다 (실제 산출물 폴더는 건드리지 않음).
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'selftest', 'out', 'artifacts');
const env = { ...process.env, ARTIFACT_ROOT: OUT, SCENARIO_DIR: path.join(ROOT, 'selftest', 'scenarios'), SEL_EA_FRAME: '', EA_URL: '', RUN_BY: '셀프테스트' };

fs.rmSync(OUT, { recursive: true, force: true });
fs.rmSync(path.join(ROOT, 'selftest', 'baseline'), { recursive: true, force: true });

function round(args: string[]) {
  console.log(`\n=== npm run round -- ${args.join(' ')} ===`);
  const r = spawnSync('npx', ['tsx', 'src/round.ts', '--config', 'playwright.selftest.config.ts', ...args], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32', encoding: 'utf8' });
  const out = (r.stdout ?? '') + (r.stderr ?? '');
  console.log(out.split('\n').filter((l) => /대상 선정|▶|·|⚠️|완료:|실행할 케이스/.test(l)).join('\n'));
  return out;
}
const state = () => JSON.parse(fs.readFileSync(path.join(OUT, '03_테스트수행', '수행이력', '_state.json'), 'utf8'));
const checks: [string, boolean][] = [];
const ok = (name: string, cond: boolean) => checks.push([name, cond]);
const exists = (...p: string[]) => fs.existsSync(path.join(OUT, ...p));
const caseDir = (n: string) => fs.readdirSync(path.join(OUT, '04_테스트결과', '케이스별')).find((d) => d.startsWith(n)) ?? '';

// 최소 06_통합관리 (회차 동기화·위키·내보내기 검증용)
const HUBT = path.join(OUT, '06_통합관리');
const fm = (t: string, ty: string) => `---\ntitle: ${t}\ntype: ${ty}\nupdated: 2026-01-01\n---\n# ${t}\n\n\`\`\`mermaid\nflowchart LR\n  A --> B\n\`\`\`\n\n`;
fs.mkdirSync(path.join(HUBT, '1_통합관리'), { recursive: true });
fs.mkdirSync(path.join(HUBT, '4_테스트수행관리'), { recursive: true });
fs.writeFileSync(path.join(HUBT, '1_통합관리', '1.1_테스트전체현황.md'), fm('테스트 전체 현황', '보고서') + '<!-- AUTO:STATUS -->\n<!-- /AUTO:STATUS -->\n');
fs.writeFileSync(path.join(HUBT, '4_테스트수행관리', '4.1_회차목록.md'), fm('회차 목록', '보고서') + '<!-- AUTO:ROUNDS -->\n<!-- /AUTO:ROUNDS -->\n');

// 1회차: 신규 전체
const o1 = round(['--label', '셀프테스트 1회차']);
let s = state();
ok('R001: 901/902/905 FAIL (심어둔 결함)', ['TS-EA-901', 'TS-EA-902', 'TS-EA-905'].every((id) => s.cases[id]?.lastResult === 'FAIL'));
ok('R001: 906 PASS', s.cases['TS-EA-906']?.lastResult === 'PASS');
ok('R001: 수동(907)·draft(908)·데이터변경(904) 제외', !s.cases['TS-EA-907'] && !s.cases['TS-EA-908'] && !s.cases['TS-EA-904'] && /수동 평가 대상/.test(o1) && /셀렉터 미확정/.test(o1) && /데이터 변경/.test(o1));
ok('R001: 형식오류(903) 경고', /파싱 오류/.test(o1));
ok('UC단위테스트: 기본 회차에서 자동 제외', /UC-EA-909[^\n]*UC단위테스트/.test(o1) && !s.cases['UC-EA-909']);
ok('확장테스트: 기본 회차에서 자동 제외', /EX-EA-909[^\n]*확장테스트 \(기본 테스트 완료 후/.test(o1) && !s.cases['EX-EA-909']);
const r1 = s.rounds[0]?.folder;
ok('R001: 회차 문서 3종', ['테스트결과서.md', '성공분석보고서.md', '결함내역서.md'].every((f) => exists('04_테스트결과', '회차별', r1, f)));
ok('R001: 수행기록', exists('03_테스트수행', '수행이력', r1, '수행기록.md'));
const hr = path.join(HUBT, '4_테스트수행관리', '회차', r1 ?? '-');
const hubShots = (id: string) => { const d = path.join(HUBT, 'IMG', 'UIUX', 'R001', id); return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.png')).length : 0; };
ok('통합관리: 회차 총괄보고서·UI/UX·업무테스트 결과', ['00_R001_총괄보고서.md', '01_UIUX테스트결과.md', '02_업무테스트결과.md'].every((f) => fs.existsSync(path.join(hr, f))));
ok('통합관리: 시나리오별 결과 + IMG 증적 복사', fs.existsSync(path.join(hr, '시나리오')) && fs.readdirSync(path.join(hr, '시나리오')).some((f) => f.startsWith('TS-EA-901')) && hubShots('TS-EA-901') > 0 && hubShots('TS-EA-906') > 0);
const st11 = fs.readFileSync(path.join(HUBT, '1_통합관리', '1.1_테스트전체현황.md'), 'utf8');
ok('통합관리: 전체 현황·회차 목록 자동 갱신', /\| 1 \| R001/.test(st11) && /R001/.test(fs.readFileSync(path.join(HUBT, '4_테스트수행관리', '4.1_회차목록.md'), 'utf8')));
const wikiHtml = fs.existsSync(path.join(HUBT, '통합관리_WIKI.html')) ? fs.readFileSync(path.join(HUBT, '통합관리_WIKI.html'), 'utf8') : '';
ok('통합관리: 위키 HTML(도식 SVG · IMG 상대경로)', /<svg/.test(wikiHtml) && /src="IMG\/UIUX\/R001\//.test(wikiHtml));
ok('R001: 케이스별 결함보고서(901)', exists('04_테스트결과', '케이스별', caseDir('TS-EA-901'), 'R001_결함보고서.md'));
ok('R001: 케이스별 성공분석(906)', exists('04_테스트결과', '케이스별', caseDir('TS-EA-906'), 'R001_성공분석.md'));
const rep = fs.readFileSync(path.join(OUT, '04_테스트결과', '케이스별', caseDir('TS-EA-901'), 'R001_결함보고서.md'), 'utf8');
ok('결함보고서: 흐름도·재현절차·조치요청 포함', /```mermaid/.test(rep) && /재현 절차/.test(rep) && /개발자 조치 요청/.test(rep) && /color-contrast/.test(rep));
ok('전체테스트목록 생성', exists('02_테스트시나리오', '00_전체테스트목록.md'));
// 05_출력: 회차별 테스트보고서 + 케이스별 성공/결함 문서
const outRep = exists('05_출력', r1, '테스트보고서.md') ? fs.readFileSync(path.join(OUT, '05_출력', r1, '테스트보고서.md'), 'utf8') : '';
ok('05_출력: 테스트보고서(수행목록·결함건수·결함목록·관련문서)', /전체 테스트 수행 목록/.test(outRep) && /결함 목록/.test(outRep) && /TS-EA-901_결함\.md/.test(outRep) && /TS-EA-906_성공\.md/.test(outRep) && /수동 평가 대상/.test(outRep));
const outDef = exists('05_출력', r1, '케이스', 'TS-EA-901_결함.md') ? fs.readFileSync(path.join(OUT, '05_출력', r1, '케이스', 'TS-EA-901_결함.md'), 'utf8') : '';
const outLinks = [...outDef.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((t) => !/^(https?:|#)/.test(t));
ok('05_출력: 케이스 결함/성공 문서 + 링크 유효', exists('05_출력', r1, '케이스', 'TS-EA-906_성공.md') && outLinks.length > 0 && outLinks.every((t) => fs.existsSync(path.resolve(OUT, '05_출력', r1, '케이스', decodeURI(t)))));
ok('05_출력: README 회차 목록', exists('05_출력', 'README.md'));

// 2회차: 기본 → 실패만 재수행, 성공(906) 제외
const o2 = round(['--label', '셀프테스트 2회차']);
s = state();
ok('R002: 906 성공 유지로 제외', /TS-EA-906.*성공 유지/.test(o2) && s.cases['TS-EA-906'].history.length === 1);
ok('R002: 실패 케이스 재수행', s.cases['TS-EA-901'].history.length === 2 && /재수행 \(R001 실패\)/.test(o2));

// 3회차: 전수 → 906 포함
const o3 = round(['--all', '--label', '전수 테스트']);
s = state();
ok('R003: 전수에 906 포함', s.cases['TS-EA-906'].history.length === 2 && /TS-EA-906.*전수/.test(o3));
ok('수행이력 README 회차 3건', (fs.readFileSync(path.join(OUT, '03_테스트수행', '수행이력', 'README.md'), 'utf8').match(/^\| R00\d/gm) ?? []).length === 3);
ok('케이스 이력.md 누적', /R003/.test(fs.readFileSync(path.join(OUT, '04_테스트결과', '케이스별', caseDir('TS-EA-901'), '이력.md'), 'utf8')));

// 시나리오 변경 감지: 단계 수정 + version 미갱신 → '변경' 선정 + 경고 (실행 없이 --dry)
const f906 = path.join(ROOT, 'selftest', 'scenarios', 'TS-EA-906_문서열람.md');
const orig = fs.readFileSync(f906, 'utf8');
try {
  fs.writeFileSync(f906, orig.replace('desc: 문서 제목을 확인한다', 'desc: 문서 제목을 다시 확인한다'));
  const o4 = round(['--dry']);
  ok('변경 감지: 수정한 906 이 "변경" 으로 선정', /TS-EA-906.*변경/.test(o4));
  ok('변경 감지: version 미갱신 경고', /version\(1\.0\)·변경이력이 갱신되지 않았습니다/.test(o4));
} finally { fs.writeFileSync(f906, orig); }

// 탐색기 → 화면 스모크 시나리오 생성 → 형식 검증
const EXP = path.join(ROOT, 'selftest', 'out', 'explore');
fs.rmSync(EXP, { recursive: true, force: true });
const eaUrl = new URL('file:///' + path.join(ROOT, 'selftest', 'site', 'ea.html').replace(/\\/g, '/')).href;
spawnSync('npx', ['tsx', 'src/explore.ts'], { cwd: ROOT, env: { ...env, ARTIFACT_ROOT: EXP, EA_URL: eaUrl, SKIP_AUTH: 'true', SEL_EA_MENU: 'aside a' }, stdio: 'ignore', shell: process.platform === 'win32' });
const smokeDir = path.join(EXP, '02_테스트시나리오', 'S_화면스모크');
const smokes = fs.existsSync(smokeDir) ? fs.readdirSync(smokeDir) : [];
ok('탐색: 화면 스모크 시나리오 3건 생성(홈·결재대기·기안작성)', smokes.length === 3);
const v = spawnSync('npx', ['tsx', 'src/validate-scenarios.ts', path.join(EXP, '02_테스트시나리오')], { cwd: ROOT, env, encoding: 'utf8', shell: process.platform === 'win32' });
ok('탐색: 생성 시나리오 형식 오류 0건', v.status === 0 && /오류 0건/.test(v.stdout ?? ''));
ok('탐색: 업무정의서 생성', fs.existsSync(path.join(EXP, '01_테스트계획', '03_업무정의서', 'SCR-EA-001_결재대기.md')));

// 확장테스트: 진입 조건 미충족 → 제외, --force-extended + 테스트 계정 → 역할 랜덤 배정 기록
const ox1 = round(['--cases', 'EX-EA-909', '--label', '확장 진입 조건']);
ok('확장테스트: 진입 조건 미충족 시 제외·경고', /진입 조건 미충족/.test(ox1) && !state().cases['EX-EA-909']);
const exEnv = { ...env, TEST_ACCOUNTS: 'acc1:가나다,acc2:라마바,acc3:사아자', ROLE_SEED: 'selftest' };
const rx = spawnSync('npx', ['tsx', 'src/round.ts', '--config', 'playwright.selftest.config.ts', '--cases', 'EX-EA-909', '--force-extended', '--label', '확장 강제'], { cwd: ROOT, env: exEnv, encoding: 'utf8', shell: process.platform === 'win32' });
const sx = state();
const rxFolder = sx.rounds.at(-1)?.folder ?? '';
const exPage = (() => { const d = path.join(HUBT, '4_테스트수행관리', '회차', rxFolder, '시나리오'); const f = fs.existsSync(d) ? fs.readdirSync(d).find((x) => x.startsWith('EX-EA-909')) : ''; return f ? fs.readFileSync(path.join(d, f), 'utf8') : ''; })();
const roleLine = exPage.match(/테스트 계정 \(랜덤 배정\) \| ([^|]+)\|/)?.[1] ?? '';
const ids = [...roleLine.matchAll(/=(acc\d)/g)].map((m) => m[1]);
ok('확장테스트: 강제 실행 PASS + 역할 랜덤 배정 기록(서로 다른 계정)', rx.status === 0 && sx.cases['EX-EA-909']?.lastResult === 'PASS' && ids.length === 2 && ids[0] !== ids[1]);

// UC단위테스트: --plan 은 계획만, --uc --area --owner 는 계획 → 실행 → UC 결과(시트 열 순서 + CSV)
const op = round(['--uc', '--area', '결재수신함', '--owner', '셀프담당', '--plan']);
const planDir = path.join(HUBT, '4_테스트수행관리', '회차계획');
const planOnly = fs.existsSync(planDir) ? fs.readdirSync(planDir).find((f) => f.endsWith('_수행계획.md')) ?? '' : '';
ok('UC단위테스트: --plan 은 계획 문서만(실행 안 함)', !!planOnly && /UC-EA-909/.test(fs.readFileSync(path.join(planDir, planOnly), 'utf8')) && !state().cases['UC-EA-909'] && op.length > 0);
const oa = round(['--uc', '--area', '없는영역', '--dry']);
ok('UC단위테스트: 영역이 안 맞으면 대상 없음', !/UC-EA-909[^\n]*(신규|전수|지정)/.test(oa));
round(['--uc', '--area', '결재수신함', '--owner', '셀프담당', '--label', 'UC단위테스트']);
const su = state();
const ru = su.rounds.at(-1);
const ud = path.join(HUBT, '4_테스트수행관리', '회차', ru?.folder ?? '-');
const sumU = fs.existsSync(path.join(ud, `00_${ru?.id}_총괄보고서.md`)) ? fs.readFileSync(path.join(ud, `00_${ru?.id}_총괄보고서.md`), 'utf8') : '';
ok('UC단위테스트: 실행 PASS + 회차에 구분·영역·담당자 기록', su.cases['UC-EA-909']?.lastResult === 'PASS' && ru?.kind === 'UC단위테스트' && ru?.owner === '셀프담당');
ok('UC단위테스트: 수행계획 + 계획 대비 결과 + UC 결과(MD·CSV)', fs.existsSync(path.join(ud, `00_${ru?.id}_수행계획.md`)) && /수행계획 대비/.test(sumU) && fs.existsSync(path.join(ud, '03_UC단위테스트결과.md')) && fs.existsSync(path.join(ud, '03_UC단위테스트결과.csv')));

// 회차내보내기
const ex = spawnSync('npx', ['tsx', 'src/hub.ts', '--export', 'R001'], { cwd: ROOT, env, encoding: 'utf8', shell: process.platform === 'win32' });
const exDir = fs.readdirSync(path.join(OUT, '05_출력')).find((d) => /^\d{10}$/.test(d)) ?? '';
const exHtml = exDir ? path.join(OUT, '05_출력', exDir, '통합관리_WIKI_R001.html') : '';
ok('회차내보내기: 05_출력/<년월일시>/ 위키 HTML + IMG', ex.status === 0 && !!exHtml && fs.existsSync(exHtml) && fs.existsSync(path.join(OUT, '05_출력', exDir, 'IMG', 'UIUX', 'R001', 'TS-EA-901')));

console.log('\n=== 셀프테스트 판정 ===');
for (const [n, c] of checks) console.log(`${c ? '✅' : '❌'} ${n}`);
const bad = checks.filter(([, c]) => !c).length;
console.log(bad ? `\n실패 ${bad}건 — 프레임워크 이상` : `\n전체 ${checks.length}건 통과 — 프레임워크 정상 (산출물: ${OUT})`);
process.exit(bad ? 1 : 0);
