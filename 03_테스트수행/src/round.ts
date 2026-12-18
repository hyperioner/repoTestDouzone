/**
 * 회차 실행기 — 테스트 수행의 표준 진입점
 *
 *   npm run round                         기본: 신규·직전 실패·시나리오 변경 케이스만 (성공 케이스 제외)
 *   npm run round -- --all                전수 테스트 (성공 케이스 포함)
 *   npm run round -- --cases TS-EA-101,TS-EA-202   지정 케이스만
 *   npm run round -- --pending            미수행: 한 번도 수행하지 않은 케이스만
 *   npm run round -- --retest             재결함테스트: 직전 회차에서 실패(결함)한 케이스만
 *   npm run round -- --extended           확장테스트(EX-EA) 포함 — 기본 결재 프로세스 검증(진입 조건) 후
 *   npm run round -- --kind 확장테스트 --force-extended   진입 조건 미충족이어도 강제
 *   npm run round -- --kind 업무테스트     유형 한정 (UIUX | 업무테스트 | 확장테스트 | UC단위테스트)
 *   npm run round -- --uc                 UC단위테스트(보고용 시나리오)만 — 사용자가 UC단위테스트로 지시할 때
 *   npm run round -- --area "결재 지원"     영역 지정 (UI/UX 영역 · BPnn · UC 업무구분/Level · 양식 그룹, 쉼표로 여러 개)
 *   npm run round -- --owner 홍길동        담당자 지정 (계획·보고서에 기록) / --owner-only: 시나리오 owner 가 같은 것만
 *   npm run round -- --plan               회차 수행계획만 작성 (06_통합관리/4_테스트수행관리/회차계획/) — 실행 안 함
 *   npm run round -- --data-change        데이터 변경 시나리오 포함 (테스트 계정에서만)
 *   npm run round -- --label "결함 조치 재테스트"   회차 사유 기록
 *   npm run round -- --dry                대상 선정 결과만 보기 (실행 안 함)
 *   npm run round -- --config playwright.selftest.config.ts   (셀프테스트용)
 *
 * 수행 후 생성: 수행이력/<회차>/수행기록.md, 04_테스트결과/회차별/<회차>/*, 04_테스트결과/케이스별/<케이스>/*, 00_전체테스트목록.md,
 *              05_출력/<회차>/*, 06_통합관리(회차 문서·IMG 증적·현황 갱신 → 통합관리_WIKI.html 재생성)
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ROOT, ensureDir } from './env.js';
import { listScenarioFiles, parseScenario, syncScenarioDoc, KINDS, type Kind } from './scenario.js';
import { parseResults, type CaseResult } from './results.js';
import { loadState, saveState, nextRoundId, selectCases, type Selection, type State } from './state.js';
import {
  writeDefectReport, writePassReport, writeCaseHistory, writeRoundDocs, writeRunRecord, writeRunIndex, writeCatalog,
  severity, prevPerf, readStdNames, caseDir, type RoundCtx, type DefectRow,
} from './docs.js';
import type { Scenario } from './types.js';
import { writeOutputPackage } from './output.js';
import { syncHub, writeRoundPlan } from './hub.js';

const argv = process.argv.slice(2);
const flag = (k: string) => argv.includes(k);
const opt = (k: string) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };

export function loadScenarios(): { list: Scenario[]; broken: string[] } {
  const list: Scenario[] = [], broken: string[] = [];
  for (const f of listScenarioFiles(PATHS.scenarios)) {
    try { syncScenarioDoc(f); list.push(parseScenario(f)); } catch (e) { broken.push((e as Error).message); }
  }
  return { list, broken };
}

/** 실행 결과(results.json)로 문서·상태를 만든다. 회차 실행과 문서 재생성(report.ts)이 함께 쓴다 */
export async function finalizeRound(rc: RoundCtx, sel: Selection, list: Scenario[], jsonPath: string, st: State, updateState: boolean, cmd: string) {
  const parsed = parseResults(jsonPath);
  rc.durationMs = parsed.durationMs; rc.pwVersion = parsed.pwVersion;
  const byId = new Map(list.map((s) => [s.meta.id, s]));
  const results: { sc: Scenario; cr: CaseResult; doc: string }[] = [];
  const defects: DefectRow[] = [];
  let seq = 0;
  for (const cr of parsed.cases.sort((a, b) => a.id.localeCompare(b.id))) {
    const sc = byId.get(cr.id);
    if (!sc) continue;
    let doc = '';
    if (cr.status === 'FAIL') {
      const ids = cr.defects.map(() => `DEF-${rc.id}-${String(++seq).padStart(3, '0')}`);
      if (!cr.defects.length) { // 단계 밖에서 실패 (타임아웃 등)
        cr.defects.push({ std: '-', step: Math.max(1, cr.steps.length), action: 'error', desc: '시나리오 실행 오류', message: cr.errors.join(' / ') || '알 수 없는 오류' });
        ids.push(`DEF-${rc.id}-${String(++seq).padStart(3, '0')}`);
      }
      doc = writeDefectReport(rc, sc, cr, ids);
      cr.defects.forEach((d, k) => defects.push({ id: ids[k], sev: severity(d), d, sc, cr, doc }));
    } else if (cr.status === 'PASS') {
      doc = writePassReport(rc, sc, cr, prevPerf(st, cr.id, rc.id));
    }
    results.push({ sc, cr, doc });
    if (updateState) {
      const cs = st.cases[cr.id] ?? { title: sc.meta.title, file: '', history: [] };
      cs.title = sc.meta.title;
      cs.file = path.relative(PATHS.scenarios, sc.file).replace(/\\/g, '/');
      cs.lastResult = cr.status; cs.lastRound = rc.id; cs.version = cr.version; cs.hash = cr.hash;
      if (cr.status === 'PASS') cs.passedHash = cr.hash;
      cs.history.push({ round: rc.id, at: rc.at, version: cr.version, hash: cr.hash, result: cr.status, defects: cr.defects.length, doc: doc ? path.basename(doc) : '', perf: cr.perf.map((p) => ({ target: p.target, ms: p.ms })) });
      st.cases[cr.id] = cs;
    }
  }
  if (updateState) {
    st.rounds = st.rounds.filter((r) => r.id !== rc.id);
    st.rounds.push({ id: rc.id, folder: rc.folder, at: rc.at, mode: rc.mode, label: rc.label, kind: rc.kind, area: rc.area, owner: rc.owner, selected: sel.run.length,
      pass: results.filter((r) => r.cr.status === 'PASS').length, fail: results.filter((r) => r.cr.status === 'FAIL').length,
      skip: results.filter((r) => r.cr.status === 'SKIP').length, defects: defects.length });
    saveState(st);
  }
  writeRoundDocs(rc, sel, results, defects, st, readStdNames());
  writeRunRecord(rc, sel, results, cmd, defects.length);
  writeRunIndex(st);
  for (const r of results) writeCaseHistory(r.sc, st);
  writeCatalog(list, st);
  const outDir = writeOutputPackage(rc, sel, results, defects, st);
  // 06_통합관리: 회차 문서(총괄·UI/UX·업무테스트·시나리오별) + IMG 증적 복사 + 현황 갱신 → 위키 재생성
  const hub = await syncHub({ round: { rc, sel, results, defects }, list, st });
  return { results, defects, outDir, hub };
}

function stamp(d: Date) { const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`; }

async function main() {
  const { list, broken } = loadScenarios();
  const st = loadState();
  const cases = (opt('--cases') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const kindArg = flag('--uc') ? 'UC단위테스트' : opt('--kind');
  const kind = (KINDS as string[]).includes(kindArg ?? '') ? (kindArg as Kind) : undefined;
  if (kindArg && !kind) { console.error('--kind 는 UIUX | 업무테스트 | 확장테스트 | UC단위테스트'); process.exit(1); }
  const sel = selectCases(list, st, { all: flag('--all'), cases, allowDataChange: flag('--data-change'), pending: flag('--pending'), retest: flag('--retest'), kind, extended: flag('--extended'), forceExtended: flag('--force-extended'), area: opt('--area'), owner: opt('--owner'), ownerOnly: flag('--owner-only') });
  sel.warnings.push(...broken.map((b) => `파싱 오류: ${b}`));

  console.log(`\n[대상 선정] 실행 ${sel.run.length}건 / 제외 ${sel.excluded.length}건`);
  for (const p of sel.run) console.log(`  ▶ ${p.sc.meta.id} ${p.sc.meta.title} — ${p.reason}`);
  for (const p of sel.excluded) console.log(`  · ${p.sc.meta.id} ${p.sc.meta.title} — ${p.reason}`);
  for (const w of sel.warnings) console.log(`  ⚠️ ${w}`);
  if (flag('--dry')) return;

  const now = new Date();
  const id = nextRoundId(st);
  const cmd = `npm run round -- ${argv.join(' ')}`.trim();
  const rc: RoundCtx = { id, folder: `${id}_${stamp(now)}`, at: now.toISOString(), mode: flag('--all') ? '전수' : cases.length ? '지정' : flag('--retest') ? '재결함테스트' : flag('--pending') ? '미수행' : '재수행', label: opt('--label') ?? '', durationMs: 0, pwVersion: '', kind, area: opt('--area'), owner: opt('--owner'), cmd };
  if (opt('--plan-name')) rc.planName = opt('--plan-name');
  if (flag('--plan')) { const f = writeRoundPlan(rc, sel, true); console.log(`\n[${id}] 수행계획 작성: ${f}`); await syncHub({ list, st }); return; }
  if (!sel.run.length) { console.log('\n실행할 케이스가 없습니다. (모두 성공 유지 상태이면 --all 로 전수 테스트)'); writeCatalog(list, st); return; }
  const planFile = writeRoundPlan(rc, sel);
  console.log(`  수행계획: ${planFile}`);
  const evidence = path.join(PATHS.roundResults, rc.folder, '증적');
  ensureDir(evidence);
  const jsonPath = path.join(evidence, 'results.json');
  fs.writeFileSync(path.join(evidence, 'selection.json'), JSON.stringify({ rc, run: sel.run.map((p) => ({ id: p.sc.meta.id, reason: p.reason })), excluded: sel.excluded.map((p) => ({ id: p.sc.meta.id, reason: p.reason })), warnings: sel.warnings }, null, 2));

  const config = opt('--config') ?? 'playwright.config.ts';
  console.log(`\n[${rc.id}] 실행 시작 (${rc.mode})\n`);
  spawnSync('npx', ['playwright', 'test', '--config', config], {
    cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32',
    env: { ...process.env, RUN_CASES: sel.run.map((p) => p.sc.meta.id).join(','), PW_JSON_OUT: jsonPath, PW_HTML_OUT: path.join(evidence, 'html-report'), ALLOW_DATA_CHANGE: flag('--data-change') ? 'true' : process.env.ALLOW_DATA_CHANGE ?? '' },
  });
  if (!fs.existsSync(jsonPath)) { console.error('실행 결과(results.json)가 없습니다. Playwright 실행 오류를 확인하세요.'); process.exit(1); }

  const { results, defects, outDir, hub } = await finalizeRound(rc, sel, list, jsonPath, st, true, cmd);
  const pass = results.filter((r) => r.cr.status === 'PASS').length, fail = results.filter((r) => r.cr.status === 'FAIL').length;
  console.log(`\n[${rc.id}] 완료: 통과 ${pass} / 실패 ${fail} / 결함 ${defects.length}건`);
  console.log(`  출력보고서: ${path.join(outDir, '테스트보고서.md')}`);
  console.log(`  통합관리 : ${hub.wiki} (회차 문서 ${hub.roundDir})`);
  console.log(`  결과서   : ${path.join(PATHS.roundResults, rc.folder, '테스트결과서.md')}`);
  console.log(`  수행기록 : ${path.join(PATHS.runHistory, rc.folder, '수행기록.md')}`);
  for (const r of results.filter((x) => x.cr.status === 'FAIL')) console.log(`  결함보고서: ${path.join(caseDir(r.sc), `${rc.id}_결함보고서.md`)}`);
}

const isMain = process.argv[1] && /round\.ts$/.test(process.argv[1].replace(/\\/g, '/'));
if (isMain) main().catch((e) => { console.error(e); process.exit(1); });
