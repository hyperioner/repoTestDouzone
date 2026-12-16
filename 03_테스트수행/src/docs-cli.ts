/**
 * 시나리오 문서 동기화 + 전체 테스트 목록 갱신 (npm run docs)
 *  - 각 시나리오 MD 의 AUTO:STEPS(단계표) / AUTO:FLOW(흐름도) 를 yaml 단계로부터 다시 생성
 *  - 02_테스트시나리오/00_전체테스트목록.md 재생성
 */
import path from 'node:path';
import { listScenarioFiles, parseScenario, syncScenarioDoc, validateScenario } from './scenario.js';
import { PATHS } from './env.js';
import { loadState } from './state.js';
import { writeCatalog } from './docs.js';
import type { Scenario } from './types.js';

const list: Scenario[] = [];
let changed = 0, bad = 0;
for (const f of listScenarioFiles(PATHS.scenarios)) {
  try {
    if (syncScenarioDoc(f)) changed++;
    const s = parseScenario(f);
    const errs = validateScenario(s);
    if (errs.length) { bad++; errs.forEach((e) => console.log(`  ✗ ${e}`)); }
    list.push(s);
  } catch (e) { bad++; console.log(`  ✗ ${path.basename(f)}: ${(e as Error).message}`); }
}
writeCatalog(list, loadState());
console.log(`시나리오 ${list.length}건 (문서 갱신 ${changed}건, 형식 오류 ${bad}건) → 00_전체테스트목록.md 갱신`);
process.exit(bad ? 1 : 0);
