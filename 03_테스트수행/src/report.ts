/**
 * 회차 결과 문서 재생성 (템플릿·서술 로직이 바뀌었을 때)
 *   npm run report -- R003      → 회차 R003 의 results.json 으로 결과서·결함보고서·성공분석·수행기록을 다시 만든다
 * 상태(_state.json)의 회차 이력은 바꾸지 않는다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS } from './env.js';
import { loadState, type Selection } from './state.js';
import { finalizeRound, loadScenarios } from './round.js';
import type { RoundCtx } from './docs.js';

const want = process.argv[2];
const st = loadState();
const round = st.rounds.find((r) => r.id === want) ?? (want ? undefined : st.rounds[st.rounds.length - 1]);
if (!round) { console.error(`회차를 찾을 수 없습니다: ${want ?? '(회차 없음)'} — 등록된 회차: ${st.rounds.map((r) => r.id).join(', ') || '없음'}`); process.exit(1); }
const ev = path.join(PATHS.roundResults, round.folder, '증적');
const saved = JSON.parse(fs.readFileSync(path.join(ev, 'selection.json'), 'utf8'));
const { list } = loadScenarios();
const byId = new Map(list.map((s) => [s.meta.id, s]));
const sel: Selection = {
  run: saved.run.filter((x: any) => byId.has(x.id)).map((x: any) => ({ sc: byId.get(x.id)!, reason: x.reason })),
  excluded: saved.excluded.filter((x: any) => byId.has(x.id)).map((x: any) => ({ sc: byId.get(x.id)!, reason: x.reason })),
  warnings: saved.warnings ?? [],
};
const rc: RoundCtx = { ...(saved.rc as RoundCtx) };
const { results, defects } = await finalizeRound(rc, sel, list, path.join(ev, 'results.json'), st, false, `(재생성) npm run report -- ${round.id}`);
console.log(`${round.id} 문서 재생성: 케이스 ${results.length}건, 결함 ${defects.length}건`);
