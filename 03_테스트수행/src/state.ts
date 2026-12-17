/**
 * 회차 상태 관리 (03_테스트수행/수행이력/_state.json, git 등록)
 *  - 케이스별 최근 결과·버전·해시·회차 이력
 *  - 회차 대상 선정: 신규 / 직전 실패 / 시나리오 변경(해시) 케이스만. --all 이면 전수
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ensureDir } from './env.js';
import { scenarioHash, validateScenario, hasTbd, ver, kindOf, areaText, type Kind } from './scenario.js';
import type { Scenario } from './types.js';

export interface CaseHistory { round: string; at: string; version: string; hash: string; result: 'PASS' | 'FAIL' | 'SKIP'; defects: number; doc: string; perf?: { target: string; ms: number }[] }
export interface CaseState { title: string; file: string; lastResult?: 'PASS' | 'FAIL' | 'SKIP'; lastRound?: string; version?: string; hash?: string; passedHash?: string; history: CaseHistory[] }
export interface RoundInfo { id: string; folder: string; at: string; mode: '재수행' | '전수' | '지정' | '미수행' | '재결함테스트'; label: string; kind?: string; area?: string; owner?: string; planned?: number; selected: number; pass: number; fail: number; skip: number; defects: number }
export interface State { rounds: RoundInfo[]; cases: Record<string, CaseState> }

const file = () => path.join(PATHS.runHistory, '_state.json');

export function loadState(): State {
  try { return JSON.parse(fs.readFileSync(file(), 'utf8')); } catch { return { rounds: [], cases: {} }; }
}
export function saveState(s: State) { ensureDir(PATHS.runHistory); fs.writeFileSync(file(), JSON.stringify(s, null, 2)); }

export function nextRoundId(s: State): string {
  const n = s.rounds.reduce((m, r) => Math.max(m, Number(r.id.slice(1))), 0) + 1;
  return `R${String(n).padStart(3, '0')}`;
}

export interface Pick { sc: Scenario; reason: string }
export interface Selection { run: Pick[]; excluded: Pick[]; warnings: string[] }

/** 확장테스트 진입 조건: 기본 결재 프로세스(EXT_GATE_BP, 기본 BP02·BP05) 업무테스트 중 실행 가능한 시나리오가 모두 최근 통과 */
export function extendedGate(list: Scenario[], st: State): { ok: boolean; total: number; passed: number; bps: string[] } {
  const bps = (process.env.EXT_GATE_BP ?? 'BP02,BP05').split(',').map((s) => s.trim()).filter(Boolean);
  const base = list.filter((s) => s.meta.id.startsWith('BT-') && bps.includes(s.meta.process ?? '') && s.meta.type !== '수동' && s.meta.status !== 'draft' && !hasTbd(s));
  const passed = base.filter((s) => st.cases[s.meta.id]?.lastResult === 'PASS').length;
  return { ok: base.length > 0 && passed === base.length, total: base.length, passed, bps };
}

/** 테스터를 지정하지 않은 UC단위테스트 회차에서 제외하는 문의처(외부 테스터) */
export const EXT_TESTERS = (process.env.UC_EXCLUDE_CONTACT ?? '더존').split(',').map((x) => x.trim()).filter(Boolean);

export function selectCases(list: Scenario[], st: State, opt: { all: boolean; cases: string[]; allowDataChange: boolean; pending?: boolean; retest?: boolean; kind?: Kind; extended?: boolean; forceExtended?: boolean; area?: string; owner?: string; ownerOnly?: boolean }): Selection {
  const run: Pick[] = [], excluded: Pick[] = [], warnings: string[] = [];
  const gate = extendedGate(list, st);
  const wantUC = !!(opt.kind === 'UC단위테스트' || opt.cases.some((c) => c.startsWith('UC-')));
  const areas = (opt.area ?? '').split(',').map((a) => a.trim()).filter(Boolean);
  const wantExt = !!(opt.extended || opt.kind === '확장테스트' || opt.cases.some((c) => c.startsWith('EX-')));
  if (wantExt && !gate.ok) warnings.push(`확장테스트 진입 조건 미충족: 기본 결재 프로세스(${gate.bps.join('·')}) 실행 가능 업무테스트 ${gate.total}건 중 최근 통과 ${gate.passed}건${opt.forceExtended ? ' — --force-extended 로 강제 실행' : ''}`);
  for (const sc of list) {
    const id = sc.meta.id;
    const cs = st.cases[id];
    const hash = scenarioHash(sc);
    const v = ver(sc.meta.version);
    if (cs?.hash && cs.hash !== hash && cs.version === v) warnings.push(`${id}: 시나리오 내용이 바뀌었는데 version(${v})·변경이력이 갱신되지 않았습니다`);
    const errs = validateScenario(sc);
    if (errs.length) { excluded.push({ sc, reason: `형식 오류: ${errs[0]}` }); continue; }
    if (opt.cases.length && !opt.cases.includes(id)) continue;
    if (opt.kind && kindOf(id) !== opt.kind) continue;
    if (areas.length && !areas.some((a) => areaText(sc.meta).includes(a))) continue; // 영역 지정: 범위 밖은 대상 아님
    if (opt.ownerOnly && opt.owner && sc.meta.owner !== opt.owner && sc.meta.uc?.contact !== opt.owner) continue;       // 그 테스터(담당·문의처) 시나리오만
    if (kindOf(id) === 'UC단위테스트' && !wantUC) { excluded.push({ sc, reason: 'UC단위테스트 (사용자가 UC단위테스트로 지시할 때 --uc 로 실행)' }); continue; }
    // 테스터(수행자) 미지정이면 문의처가 외부 테스터(더존)인 영역은 제외 — 테스터 이름은 계정이 아니라 수행하는 사람 (20261217_004)
    if (kindOf(id) === 'UC단위테스트' && !opt.owner && EXT_TESTERS.includes(sc.meta.uc?.contact ?? '')) { excluded.push({ sc, reason: `${sc.meta.uc?.contact} 테스터 영역 — 테스터 미지정 시 제외 (--owner <테스터 이름> 으로 지정하면 포함)` }); continue; }
    if (kindOf(id) === '확장테스트') {
      if (!wantExt) { excluded.push({ sc, reason: '확장테스트 (기본 테스트 완료 후 --extended 로 실행)' }); continue; }
      if (!gate.ok && !opt.forceExtended) { excluded.push({ sc, reason: `확장테스트 진입 조건 미충족 (기본 결재 ${gate.passed}/${gate.total} 통과, --force-extended 로 강제)` }); continue; }
    }
    if (opt.retest && cs?.lastResult !== 'FAIL') continue;   // 재결함테스트: 직전 실패 케이스만
    if (opt.pending && cs?.lastResult && cs.lastResult !== 'SKIP') continue; // 미수행: 한 번도 수행되지 않은 케이스만
    if (sc.meta.type === '수동') { excluded.push({ sc, reason: '수동 평가 대상 (평가자 수행)' }); continue; }
    if (sc.meta.status === 'draft' || hasTbd(sc)) { excluded.push({ sc, reason: '셀렉터 미확정 (draft)' }); continue; }
    if (sc.meta.data_change && !opt.allowDataChange) { excluded.push({ sc, reason: '데이터 변경 시나리오 (--data-change 로 실행)' }); continue; }
    if (opt.cases.length) { run.push({ sc, reason: '지정 실행' }); continue; }
    if (opt.retest) { run.push({ sc, reason: `재결함테스트 (${cs?.lastRound} 실패)` }); continue; }
    if (opt.pending) { run.push({ sc, reason: '미수행 케이스' }); continue; }
    if (opt.all) { run.push({ sc, reason: cs ? '전수' : '전수(신규)' }); continue; }
    if (!cs || !cs.lastResult || cs.lastResult === 'SKIP') run.push({ sc, reason: '신규' });
    else if (cs.lastResult === 'FAIL') run.push({ sc, reason: `재수행 (${cs.lastRound} 실패)` });
    else if (cs.passedHash !== hash) run.push({ sc, reason: `변경 (v${cs.version} → v${v})` });
    else excluded.push({ sc, reason: `성공 유지 (${cs.lastRound} PASS, v${v})` });
  }
  return { run, excluded, warnings };
}
