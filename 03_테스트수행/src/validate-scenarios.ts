/** 실행 시나리오 MD 정적 검증 (npm run validate [폴더]) */
import path from 'node:path';
import { PATHS } from './env.js';
import { listScenarioFiles, parseScenario, validateScenario } from './scenario.js';

const dir = process.argv[2] ? path.resolve(process.argv[2]) : (process.env.SCENARIO_DIR || PATHS.execScenarios);
const files = listScenarioFiles(dir);
const ids = new Map<string, string>();
let bad = 0;
for (const f of files) {
  try {
    const sc = parseScenario(f);
    const errs = validateScenario(sc);
    if (ids.has(sc.meta.id)) errs.push(`${path.basename(f)}: id ${sc.meta.id} 중복 (${ids.get(sc.meta.id)})`);
    ids.set(sc.meta.id, path.basename(f));
    if (errs.length) { bad++; errs.forEach((e) => console.log(`  ✗ ${e}`)); }
    else console.log(`  ✓ ${path.basename(f)} (${sc.steps.length} steps)`);
  } catch (e) { bad++; console.log(`  ✗ ${(e as Error).message}`); }
}
console.log(`\n검증: ${files.length}건 중 오류 ${bad}건 (${dir})`);
process.exit(bad ? 1 : 0);
