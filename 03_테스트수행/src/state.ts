/**
 * 회차 상태 관리 (03_테스트수행/수행이력/_state.json, git 등록)
 *  - 케이스별 최근 결과·버전·해시·회차 이력
 *  - 회차 대상 선정: 신규 / 직전 실패 / 시나리오 변경(해시) 케이스만. --all 이면 전수
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ensureDir } from './env.js';
import { scenarioHash, validateScenario, hasTbd, ver } from './scenario.js';
import type { Scenario } from './types.js';

export interface CaseHistory { round: string; at: string; version: string; hash: string; result: 'PASS' | 'FAIL' | 'SKIP'; defects: number; doc: string; perf?: { target: string; ms: number }[] }
export interface CaseState { title: string; file: string; lastResult?: 'PASS' | 'FAIL' | 'SKIP'; lastRound?: string; version?: string; hash?: string; passedHash?: string; history: CaseHistory[] }
export interface RoundInfo { id: string; folder: string; at: string; mode: '재수행' | '전수' | '지정' | '미수행' | '재결함테스트'; label: string; selected: number; pass: number; fail: number; skip: number; defects: number }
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

export function selectCases(list: Scenario[], st: State, opt: { all: boolean; cases: string[]; allowDataChange: boolean; pending?: boolean; retest?: boolean; kind?: 'UIUX' | '업무테스트' }): Selection {
  const run: Pick[] = [], excluded: Pick[] = [], warnings: string[] = [];
  for (const sc of list) {
    const id = sc.meta.id;
    const cs = st.cases[id];
    const hash = scenarioHash(sc);
    const v = ver(sc.meta.version);
    if (cs?.hash && cs.hash !== hash && cs.version === v) warnings.push(`${id}: 시나리오 내용이 바뀌었는데 version(${v})·변경이력이 갱신되지 않았습니다`);
    const errs = validateScenario(sc);
    if (errs.length) { excluded.push({ sc, reason: `형식 오류: ${errs[0]}` }); continue; }
    if (opt.cases.length && !opt.cases.includes(id)) continue;
    if (opt.kind && (id.startsWith('BT-') ? '업무테스트' : 'UIUX') !== opt.kind) continue;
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
