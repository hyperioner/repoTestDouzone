/**
 * 테스트 통합관리 (06_통합관리) 동기화 · 위키 생성 · 회차내보내기
 *
 *   npm run hub                       MD 의 AUTO 구간(현황·회차·결함·시나리오 목록·추적성)을 갱신하고 통합관리_WIKI.html 을 다시 만든다
 *   npm run hub -- --export R001      회차내보내기: 05_출력/<YYYYMMDDHH>/ 에 해당 회차 위키 HTML + IMG 저장
 *   npm run hub -- --export latest    가장 최근 회차 내보내기
 *   npm run hub -- --check            갱신 후 점검 경고(도식 우선 배치·이미지 누락·도식 오류)가 있으면 실패 코드로 끝낸다
 *
 * 회차 실행(npm run round)·결과 재생성(npm run report)이 끝나면 자동으로 호출된다:
 *   4_테스트수행관리/회차/<회차폴더>/  총괄보고서 · UI/UX 결과 · 업무테스트 결과 · 시나리오별 결과(+IMG 증적)
 *
 * 문서 갱신 원칙: MD 를 먼저 고치고 → npm run hub 로 HTML 변환. HTML 은 직접 고치지 않는다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ensureDir } from './env.js';
import { listScenarioFiles, parseScenario, describeStep, stepsFlow, kindOf, isBiz, hasTbd, ver } from './scenario.js';
import { loadState, type Selection, type State } from './state.js';
import { buildWiki, listHubDocs, readFrontMatter } from './wiki.js';
import type { Scenario } from './types.js';
import type { CaseResult } from './results.js';
import type { RoundCtx, DefectRow } from './docs.js';

export interface HubRound { rc: RoundCtx; sel: Selection; results: { sc: Scenario; cr: CaseResult; doc: string }[]; defects: DefectRow[] }

const HUB = () => PATHS.hub;
const WIKI_NAME = '통합관리_WIKI.html';
const esc = (s: unknown) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const rel = (fromDir: string, to: string) => encodeURI(path.relative(fromDir, to).replace(/\\/g, '/'));
const fmt = (iso: string) => { const d = new Date(iso); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const today = () => fmt(new Date().toISOString()).slice(0, 10);
const safe = (s: string) => s.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '').slice(0, 40);
const RESULT_ICON: Record<string, string> = { PASS: '✅ 통과', FAIL: '❌ 결함', SKIP: '⏭ 제외' };
const STEP_ICON: Record<string, string> = { PASS: '✅', FAIL: '❌', MANUAL: '🧑 수동', OPTIONAL_FAIL: '⚪ 선택단계 실패(무시)', NOT_RUN: '⬜ 미수행' };

function loadList(): Scenario[] {
  const out: Scenario[] = [];
  for (const f of listScenarioFiles(PATHS.scenarios)) { try { out.push(parseScenario(f)); } catch { /* 형식 오류는 npm run validate 에서 */ } }
  return out;
}

/** 업무프로세스 문서(bp 프런트매터) 목록 */
function processes(): { bp: string; title: string; file: string; screens: string[]; uiux: string[] }[] {
  return listHubDocs(HUB()).map((f) => ({ f, ...readFrontMatter(fs.readFileSync(f, 'utf8')) }))
    .filter((x) => x.fm.bp)
    .map((x) => ({ bp: String(x.fm.bp), title: String(x.fm.title ?? x.fm.bp), file: x.f, screens: (x.fm.screen ?? []).map(String), uiux: (x.fm.uiux ?? []).map(String) }))
    .sort((a, b) => a.bp.localeCompare(b.bp));
}
function screenPages(): Map<string, { title: string; file: string }> {
  const m = new Map<string, { title: string; file: string }>();
  for (const f of listHubDocs(HUB())) { const { fm } = readFrontMatter(fs.readFileSync(f, 'utf8')); if (fm.scr) m.set(String(fm.scr), { title: String(fm.title ?? fm.scr), file: f }); }
  return m;
}

// ===================== 회차 문서 (4_테스트수행관리/회차/<폴더>) =====================
export function roundDirOf(folder: string) { return path.join(HUB(), '4_테스트수행관리', '회차', folder); }
const imgDirOf = (kind: string, round: string, id: string) => path.join(HUB(), 'IMG', kind, round, id);

function pie(title: string, parts: [string, number][]): string {
  const nz = parts.filter(([, n]) => n > 0);
  if (!nz.length) return '```mermaid\nflowchart LR\n  A["' + title + ' : 대상 없음"]\n```';
  return '```mermaid\npie showData title ' + title + '\n' + nz.map(([k, n]) => `  "${k}" : ${n}`).join('\n') + '\n```';
}

function writeScenarioResult(dir: string, rc: RoundCtx, r: HubRound['results'][number], defects: DefectRow[], bpTitle: (bp?: string) => string): string {
  const { sc, cr } = r;
  const kind = kindOf(sc.meta.id);
  const file = path.join(dir, '시나리오', `${sc.meta.id}_${safe(sc.meta.title)}.md`);
  ensureDir(path.dirname(file));
  // 증적 이미지 복사 → IMG/<유형>/<회차>/<시나리오>/
  const imgDir = imgDirOf(kind, rc.id, sc.meta.id);
  const shots: { name: string; file: string }[] = [];
  for (const s of cr.shots ?? []) {
    if (!fs.existsSync(s.path)) continue;
    ensureDir(imgDir);
    const dst = path.join(imgDir, `${safe(s.name)}.png`);
    fs.copyFileSync(s.path, dst);
    shots.push({ name: s.name, file: dst });
  }
  if (!shots.length && fs.existsSync(imgDir)) for (const f of fs.readdirSync(imgDir).filter((x) => x.endsWith('.png'))) shots.push({ name: f.replace(/\.png$/, ''), file: path.join(imgDir, f) }); // 재생성 시 기존 증적 유지
  const shotLabel = (n: string) => (n === 'evidence-final' ? '종료 시점 화면' : /^defect-step(\d+)/.test(n) ? `결함 발생 화면 (${n.match(/\d+/)![0]}단계)` : /^evidence-step(\d+)-console/.test(n) ? `콘솔 로그 증적 (${n.match(/\d+/)![0]}단계 · 화면 스크립트 오류 판정)` : /^evidence-step(\d+)-network/.test(n) ? `서버 응답 증적 (${n.match(/\d+/)![0]}단계 · HTTP 4xx/5xx 판정)` : n.replace(/^(TS|BT|UC)-EA-\d{3}_?/, '') || '화면');
  const fail = cr.steps.filter((s) => s.status === 'FAIL').map((s) => s.no);
  const stopAt = cr.status === 'FAIL' && cr.steps.length < sc.steps.length ? cr.steps.length : undefined;
  const flow = stepsFlow(sc, { failAt: fail, stopAt });
  const mine = defects.filter((d) => d.sc.meta.id === sc.meta.id);
  const stepRows = sc.steps.map((st, i) => {
    const d = describeStep(st, i);
    const res = cr.steps.find((x) => x.no === i + 1);
    const ob = (cr.observations ?? []).filter((o) => o.step === i + 1);
    return `| ${i + 1} | ${esc(d.kind === 'check' ? '확인' : d.kind === 'manual' ? '수동' : '동작')} | ${esc(d.act)} | ${esc(d.input) || '-'} | ${esc(d.expect) || '-'} | ${res ? STEP_ICON[res.status] ?? res.status : STEP_ICON.NOT_RUN}${ob.length ? ' · 👁 관찰' : ''} |`;
  });
  const first = shots.find((s) => /^defect-step/.test(s.name)) ?? shots.find((s) => s.name === 'evidence-final') ?? shots[0];
  const fm = ['---', `title: ${rc.id} · ${sc.meta.title}`, `type: 시나리오결과`, `round: ${rc.id}`, sc.meta.process ? `process: [${sc.meta.process}]` : '', `scenario: [${sc.meta.id}]`,
    sc.meta.screen ? `screen: [${(sc.meta.screen.match(/SCR-\d+/g) ?? []).join(', ')}]` : '', `related: [../00_${rc.id}_총괄보고서.md, ../${kind === 'UIUX' ? '01_UIUX테스트결과' : kind === 'UC단위테스트' ? '03_UC단위테스트결과' : '02_업무테스트결과'}.md]`, `updated: ${today()}`, '---'].filter(Boolean).join('\n');
  const body = `${fm}
# ${rc.id} · ${sc.meta.title}

## 수행 흐름
${flow}

${first ? `![${shotLabel(first.name)}](${rel(path.dirname(file), first.file)})\n` : '> 화면 증적이 없습니다 (실행 전 제외 또는 캡처 실패).\n'}
## 결과 요약
| 항목 | 내용 |
|---|---|
| 결과 | **${RESULT_ICON[cr.status] ?? cr.status}**${cr.skipReason ? ` — ${esc(cr.skipReason)}` : ''} |
| 테스트 유형 | ${kind !== 'UIUX' ? `${kind} · ${sc.meta.case_type ?? '-'} · ${esc(bpTitle(sc.meta.process))}${sc.meta.form ? ` · 양식 ${esc(sc.meta.form)}` : ''}${sc.meta.flow ? ` · 흐름 ${esc(sc.meta.flow)}` : ''}` : `UI/UX · ${esc(sc.meta.area?.replace(/^[A-Z]_/, '') ?? '-')}`} |
| 테스트 계정 (랜덤 배정) | ${esc(cr.roles || '-')} |
| 대상 화면 | ${esc(sc.meta.screen?.replace(/SCR-\d+\s*/g, '') ?? '-')} |
| 사용자 | ${esc(sc.meta.actor ?? '-')} |
| 수행 일시 | ${fmt(rc.at)} (소요 ${(cr.durationMs / 1000).toFixed(1)}초) |
| 결함 | ${mine.length}건 |

${mine.length ? `## 결함 내용
| 심각도 | 단계 | 무엇이 잘못되었나 | 기대 결과 |
|---|---|---|---|
${mine.map((d) => { const st = sc.steps[d.d.step - 1]; const t = st ? describeStep(st, d.d.step - 1) : undefined; return `| ${d.sev} | ${d.d.step} | ${esc(t?.act || d.d.desc || d.d.action)} 단계에서 기대와 다르게 동작 | ${esc(t?.expect || '-')} |`; }).join('\n')}

` : ''}${(cr.observations ?? []).length ? `## 관찰 사항 (결함 아님)
| 단계 | 내용 |
|---|---|
${cr.observations.map((o) => `| ${o.step} | ${esc(o.msg)} |`).join('\n')}

> 화면 스크립트 오류·서버 오류 판정: 앱 스크립트 오류(pageerror·앱 console.error)와 서버 5xx·화면 문서 4xx 만 결함입니다. 브라우저 알림(정책 위반·리소스 로드 실패)과 화면에 오류가 표시되지 않는 백그라운드 4xx 는 관찰로 기록하고, 근거는 아래 '콘솔 로그 증적'·'서버 응답 증적' 이미지에 있습니다.

` : ''}## 수행한 시나리오 (단계별 결과)
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 | 결과 |
|---|---|---|---|---|---|
${stepRows.join('\n')}

${shots.length ? `## 화면 증적
${shots.map((s) => `![${shotLabel(s.name)}](${rel(path.dirname(file), s.file)})`).join('\n\n')}
` : ''}
<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 시나리오 ID | ${sc.meta.id} (v${ver(sc.meta.version)}, hash ${cr.hash || '-'}) |
| 시나리오 파일 | [${path.basename(sc.file)}](${rel(path.dirname(file), sc.file)}) |
| 케이스별 문서 | ${r.doc ? `[${path.basename(r.doc)}](${rel(path.dirname(file), r.doc)})` : '-'} |
| 증적 폴더 | IMG/${kind}/${rc.id}/${sc.meta.id}/ |
${mine.map((d) => `| ${d.id} | [${d.d.std}] step ${d.d.step} ${d.d.action} — ${esc(d.d.message).slice(0, 300)}${d.d.url ? ` (URL: ${esc(d.d.url)})` : ''} |`).join('\n')}
<!-- /MD-ONLY -->
`;
  fs.writeFileSync(file, body);
  return file;
}

export function writeRoundPages(h: HubRound, st: State): string {
  const { rc, sel, results, defects } = h;
  const dir = roundDirOf(rc.folder);
  fs.rmSync(path.join(dir, '시나리오'), { recursive: true, force: true });
  ensureDir(dir);
  const bps = processes();
  const bpTitle = (bp?: string) => bps.find((b) => b.bp === bp)?.title ?? bp ?? '-';
  const pages = new Map<string, string>();
  for (const r of results) pages.set(r.sc.meta.id, writeScenarioResult(dir, rc, r, defects, bpTitle));
  const link = (id: string, label: string) => pages.get(id) ? `[${esc(label)}](${rel(dir, pages.get(id)!)})` : esc(label);
  const kindIs = (id: string, k: string) => (k === 'BIZ' ? isBiz(id) : kindOf(id) === k);
  const cnt = (k: string, f: (r: HubRound['results'][number]) => boolean) => results.filter((r) => kindIs(r.sc.meta.id, k) && f(r)).length;
  const byKind = (k: string) => results.filter((r) => kindOf(r.sc.meta.id) === k);
  const pass = results.filter((r) => r.cr.status === 'PASS').length, fail = results.filter((r) => r.cr.status === 'FAIL').length, skip = results.filter((r) => r.cr.status === 'SKIP').length;
  const sevCnt = (s: string) => defects.filter((d) => d.sev === s).length;
  const defRows = defects.map((d) => {
    const st0 = d.sc.steps[d.d.step - 1];
    const t = st0 ? describeStep(st0, d.d.step - 1) : undefined;
    return `| ${d.sev} | ${link(d.sc.meta.id, d.sc.meta.title)} | ${kindOf(d.sc.meta.id)} | ${d.d.step} | ${esc(t?.act || d.d.desc || d.d.action)} | ${esc(t?.expect || '-')} |`;
  });
  const fmHead = (title: string, type: string, extra = '') => `---\ntitle: ${title}\ntype: ${type}\nround: ${rc.id}\n${extra}updated: ${today()}\n---\n`;

  // 수행계획 대비
  const planF = path.join(dir, 'plan.json');
  const plan = fs.existsSync(planF) ? (JSON.parse(fs.readFileSync(planF, 'utf8')) as { run: string[]; scope: string }) : undefined;
  const doneIds = new Set(results.map((r) => r.sc.meta.id));
  const notDone = plan ? plan.run.filter((i) => !doneIds.has(i)) : [];
  const ucs = byKind('UC단위테스트');
  if (ucs.length) writeUcResult(dir, rc, ucs, link);
  const planSection = plan ? `## 0. 수행계획 대비 결과
| 항목 | 계획 | 실제 |
|---|---|---|
| 구분 | ${esc(plan.scope)} | ${esc(roundScope(rc))} |
| 대상 | ${plan.run.length}건 | 수행 ${results.length}건 (통과 ${pass} · 결함 ${fail} · 제외 ${skip}) |
| 계획 대비 미수행 | - | ${notDone.length ? `**${notDone.length}건** — ${notDone.join(', ')}` : '없음'} |

수행계획: [${rc.id} 수행계획](00_${rc.id}_수행계획.md)

` : '';
  // 총괄보고서
  fs.writeFileSync(path.join(dir, `00_${rc.id}_총괄보고서.md`), `${fmHead(`${rc.id} 총괄보고서`, '회차보고서', `related: [${plan ? `00_${rc.id}_수행계획.md, ` : ''}01_UIUX테스트결과.md, 02_업무테스트결과.md${ucs.length ? ', 03_UC단위테스트결과.md' : ''}, ../../4.1_회차목록.md]\n`)}
# ${rc.id} 총괄보고서

## 회차 결과 한눈에 보기
${pie(`${rc.id} 결과 (${results.length}건)`, [['통과', pass], ['결함', fail], ['제외', skip]])}

\`\`\`mermaid
flowchart LR
  A["대상 선정<br/>실행 ${sel.run.length} · 제외 ${sel.excluded.length}"] --> B["UI/UX 테스트<br/>${cnt('UIUX', () => true)}건"]
  A --> C["업무테스트${cnt('확장테스트', () => true) ? ' · 확장' : ''}<br/>${cnt('BIZ', () => true)}건"]${ucs.length ? `
  A --> U["UC단위테스트<br/>${ucs.length}건"] --> F` : ''}
  B --> D["통과 ${cnt('UIUX', (r) => r.cr.status === 'PASS')} · 결함 ${cnt('UIUX', (r) => r.cr.status === 'FAIL')}"]
  C --> E["통과 ${cnt('BIZ', (r) => r.cr.status === 'PASS')} · 결함 ${cnt('BIZ', (r) => r.cr.status === 'FAIL')}"]
  D --> F["결함 ${defects.length}건<br/>상 ${sevCnt('상')} · 중 ${sevCnt('중')} · 하 ${sevCnt('하')}"]
  E --> F
  classDef bad fill:#ffd6d6,stroke:#c00;
  ${defects.length ? 'class F bad;' : ''}
\`\`\`

${planSection}## 1. 요약
| 항목 | 내용 |
|---|---|
| 회차 | ${rc.id} (${rc.mode}${rc.label ? ` · ${esc(rc.label)}` : ''}) |
| 구분 · 담당자 | ${esc(roundScope(rc))} · 담당자 ${esc(rc.owner ?? '지정 안 함')} |
| 수행 일시 | ${fmt(rc.at)} (소요 ${(rc.durationMs / 1000).toFixed(0)}초) |
| 수행 | ${results.length}건 — ✅ 통과 ${pass} · ❌ 결함 ${fail} · ⏭ 제외 ${skip} |
| 결함 | **${defects.length}건** (상 ${sevCnt('상')} · 중 ${sevCnt('중')} · 하 ${sevCnt('하')}) |
| 미수행(대상 제외) | ${sel.excluded.length}건 — 수동 ${sel.excluded.filter((p) => /수동/.test(p.reason)).length} · 셀렉터 미확정 ${sel.excluded.filter((p) => /draft/.test(p.reason)).length} · 데이터 변경 ${sel.excluded.filter((p) => /데이터 변경/.test(p.reason)).length} · 성공 유지 ${sel.excluded.filter((p) => /성공 유지/.test(p.reason)).length} |
| 세부 결과 | [UI/UX 테스트 결과](01_UIUX테스트결과.md) · [업무테스트 결과](02_업무테스트결과.md)${ucs.length ? ' · [UC단위테스트 결과](03_UC단위테스트결과.md)' : ''} |

## 2. 결함 목록 (조치 대상)
${defects.length ? `| 심각도 | 테스트 | 유형 | 단계 | 결함이 난 동작 | 기대 결과 |\n|---|---|---|---|---|---|\n${defRows.join('\n')}` : '이번 회차에서 발견된 결함이 없습니다.'}

## 3. 수행 목록
| 결과 | 테스트 | 유형 | 수행 사유 |
|---|---|---|---|
${results.map((r) => `| ${RESULT_ICON[r.cr.status]} | ${link(r.sc.meta.id, r.sc.meta.title)} | ${kindOf(r.sc.meta.id)}${r.sc.meta.case_type ? `·${r.sc.meta.case_type}` : ''} | ${esc(sel.run.find((p) => p.sc.meta.id === r.sc.meta.id)?.reason ?? '-')} |`).join('\n') || '| - | - | - | - |'}

## 4. 이번 회차에서 제외한 테스트
| 테스트 | 유형 | 제외 사유 |
|---|---|---|
${sel.excluded.map((p) => `| ${esc(p.sc.meta.title)} | ${kindOf(p.sc.meta.id)} | ${esc(p.reason)} |`).join('\n') || '| - | - | - |'}

<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 회차 폴더 | ${rc.folder} |
| 05_출력 보고서 | [테스트보고서.md](${rel(dir, path.join(PATHS.output, rc.folder, '테스트보고서.md'))}) |
| 04 테스트결과서 | [테스트결과서.md](${rel(dir, path.join(PATHS.roundResults, rc.folder, '테스트결과서.md'))}) |
| 결함 ID | ${defects.map((d) => `${d.id}(${d.sc.meta.id})`).join(', ') || '-'} |
| 실행 대상 ID | ${sel.run.map((p) => p.sc.meta.id).join(', ') || '-'} |
<!-- /MD-ONLY -->
`);

  // UI/UX 결과
  const ui = byKind('UIUX');
  const areas = [...new Set(ui.map((r) => r.sc.meta.area ?? '-'))].sort();
  fs.writeFileSync(path.join(dir, '01_UIUX테스트결과.md'), `${fmHead(`${rc.id} UI/UX 테스트 결과`, '회차보고서', `related: [00_${rc.id}_총괄보고서.md]\n`)}
# ${rc.id} UI/UX 테스트 결과

## 결과 분포
${pie(`UI/UX ${ui.length}건`, [['통과', ui.filter((r) => r.cr.status === 'PASS').length], ['결함', ui.filter((r) => r.cr.status === 'FAIL').length], ['제외', ui.filter((r) => r.cr.status === 'SKIP').length]])}

## 영역별 결과
${areas.map((a) => `### ${a.replace(/^[A-Z]_/, '')}
| 결과 | 테스트 | 결함 | 소요 |
|---|---|---|---|
${ui.filter((r) => (r.sc.meta.area ?? '-') === a).map((r) => `| ${RESULT_ICON[r.cr.status]} | ${link(r.sc.meta.id, r.sc.meta.title)} | ${r.cr.defects.length} | ${(r.cr.durationMs / 1000).toFixed(1)}초 |`).join('\n')}`).join('\n\n') || '이번 회차에 수행한 UI/UX 테스트가 없습니다.'}
`);

  // 업무테스트 결과
  const bt = results.filter((r) => isBiz(r.sc.meta.id));
  const bpUsed = [...new Set(bt.map((r) => r.sc.meta.process ?? '-'))].sort();
  const flow = ['```mermaid', 'flowchart LR'];
  bpUsed.forEach((bp, i) => {
    flow.push(`  P${i}["${bpTitle(bp)}"]`);
    bt.filter((r) => r.sc.meta.process === bp).forEach((r, k) => {
      const n = `P${i}C${k}`;
      flow.push(`  P${i} --> ${n}["${r.sc.meta.case_type ?? ''} · ${r.sc.meta.title.replace(/["[\]()]/g, ' ').slice(0, 26)}"]`);
      flow.push(`  class ${n} ${r.cr.status === 'PASS' ? 'ok' : r.cr.status === 'FAIL' ? 'bad' : 'skip'};`);
    });
  });
  flow.push('  classDef ok fill:#dafbe1,stroke:#1a7f37;', '  classDef bad fill:#ffd6d6,stroke:#c00;', '  classDef skip fill:#eee,stroke:#999;', '```');
  fs.writeFileSync(path.join(dir, '02_업무테스트결과.md'), `${fmHead(`${rc.id} 업무테스트 결과`, '회차보고서', `related: [00_${rc.id}_총괄보고서.md]\n${bpUsed.filter((b) => b !== '-').length ? `process: [${bpUsed.filter((b) => b !== '-').join(', ')}]\n` : ''}`)}
# ${rc.id} 업무테스트 결과

## 업무프로세스별 결과 흐름
${bt.length ? flow.join('\n') : '```mermaid\nflowchart LR\n  A["이번 회차 업무테스트 없음"]\n```'}

## 업무프로세스별 결과
${bpUsed.map((bp) => `### ${bpTitle(bp)}
| 결과 | 구분 | 테스트 | 결함 |
|---|---|---|---|
${bt.filter((r) => (r.sc.meta.process ?? '-') === bp).map((r) => `| ${RESULT_ICON[r.cr.status]} | ${r.sc.meta.case_type ?? '-'} | ${link(r.sc.meta.id, r.sc.meta.title)} | ${r.cr.defects.length} |`).join('\n')}`).join('\n\n') || '이번 회차에 수행한 업무테스트가 없습니다.'}
`);
  void st;
  return dir;
}

// ===================== 회차 수행계획 =====================
/** 회차 구분 이름: UC단위테스트 · 확장테스트 · 업무테스트 · UI/UX · 전체 */
export const roundScope = (rc: Pick<RoundCtx, 'kind' | 'area' | 'owner' | 'mode'>) =>
  [rc.kind ?? (rc.mode === '전수' ? '전체테스트' : '기본(UI/UX + 업무테스트)'), rc.area ? `영역 ${rc.area}` : '', rc.owner ? `담당자 ${rc.owner}` : ''].filter(Boolean).join(' · ');
const planGroup = (sc: Scenario) => sc.meta.uc ? `${sc.meta.uc.l1 ?? '-'}${sc.meta.uc.l2 && sc.meta.uc.l2 !== '공통' ? ` › ${sc.meta.uc.l2}` : ''}` : sc.meta.form_group ? `${sc.meta.process ?? ''} › ${sc.meta.form_group}` : (sc.meta.process ?? sc.meta.area?.replace(/^[A-Z]_/, '') ?? '-');
export function planFileOf(rc: Pick<RoundCtx, 'id' | 'folder' | 'planName'>, planOnly = false) {
  return planOnly ? path.join(HUB(), '4_테스트수행관리', '회차계획', `${rc.planName ? rc.planName.replace(/[\\/:*?"<>|\s]/g, '') : rc.id}_수행계획.md`) : path.join(roundDirOf(rc.folder), `00_${rc.id}_수행계획.md`);
}
/** 회차 실행 전에 수행계획(대상·담당자·영역·제외·보고서 구성)을 만든다. --plan 이면 계획만 */
export function writeRoundPlan(rc: RoundCtx, sel: Selection, planOnly = false): string {
  const file = planFileOf(rc, planOnly);
  ensureDir(path.dirname(file));
  const byKind = new Map<string, Scenario[]>();
  for (const p of sel.run) { const k = kindOf(p.sc.meta.id); byKind.set(k, [...(byKind.get(k) ?? []), p.sc]); }
  const groups = new Map<string, Scenario[]>();
  for (const p of sel.run) { const g = `${kindOf(p.sc.meta.id)} | ${planGroup(p.sc)}`; groups.set(g, [...(groups.get(g) ?? []), p.sc]); }
  const reasons = new Map<string, number>();
  for (const p of sel.excluded) { const r = p.reason.replace(/\s*\(.*$/, ''); reasons.set(r, (reasons.get(r) ?? 0) + 1); }
  const flow = ['```mermaid', 'flowchart LR', `  I(["지시: ${roundScope(rc).replace(/"/g, "'")}"]) --> S["대상 선정<br/>실행 ${sel.run.length} · 제외 ${sel.excluded.length}"]`];
  [...byKind.entries()].forEach(([k, l], i) => flow.push(`  S --> K${i}["${k}<br/>${l.length}건"]`, `  K${i} --> R["회차 보고서<br/>계획 대비 결과"]`));
  if (!byKind.size) flow.push('  S --> R["실행 대상 없음"]');
  flow.push('```');
  const reports = ['총괄보고서 (계획 대비 결과 포함)', byKind.has('UIUX') ? 'UI/UX 테스트 결과' : '', (byKind.has('업무테스트') || byKind.has('확장테스트')) ? '업무테스트 결과 (확장테스트 포함)' : '', byKind.has('UC단위테스트') ? 'UC단위테스트 결과 (보고용 시트 형식 + CSV)' : '', '시나리오별 결과 (실제 화면 증적)'].filter(Boolean);
  const nm = planOnly && rc.planName ? rc.planName : rc.id;   // --plan-name: 회차 번호(R###)는 실행 시 부여 — 계획은 이름으로 관리
  const md = `---
title: ${nm} 수행계획
type: 회차계획
round: ${planOnly && rc.planName ? '미부여' : rc.id}
related: [${planOnly ? '../4.1_회차목록.md' : `00_${rc.id}_총괄보고서.md`}]
updated: ${today()}
---
# ${nm} 수행계획

## 수행 흐름
${flow.join('\n')}

## 1. 회차 개요
| 항목 | 내용 |
|---|---|
| 회차 | ${planOnly && rc.planName ? `${esc(rc.planName)} (계획 — 회차 번호 R### 는 실행 시 부여)` : `${rc.id}${planOnly ? ' (계획 — 아직 수행 전)' : ''}`} |
| 구분 | ${esc(roundScope(rc))} |
| 수행 방식 | ${rc.mode}${rc.label ? ` · ${esc(rc.label)}` : ''} |
| 담당자 | ${esc(rc.owner ?? '지정 안 함 (사용자가 지정할 때만 기록)')} |
| 영역 | ${esc(rc.area ?? '전체')} |
| 계획 일시 | ${fmt(rc.at)} |
| 실행 대상 | **${sel.run.length}건** — ${[...byKind.entries()].map(([k, l]) => `${k} ${l.length}`).join(' · ') || '없음'} |
| 제외 | ${sel.excluded.length}건 — ${[...reasons.entries()].map(([r, n]) => `${esc(r)} ${n}`).join(' · ') || '없음'} |
| 데이터 변경 | ${sel.run.filter((p) => p.sc.meta.data_change).length}건 포함 |
| 수동 확인 단계가 있는 대상 | ${sel.run.filter((p) => p.sc.steps.some((s) => s.action === 'manual')).length}건 (담당자가 판정해 결과에 기록) |

## 2. 실행 대상
${[...groups.entries()].map(([g, l]) => `### ${esc(g.replace(' | ', ' — '))} (${l.length}건)
| 테스트 | 수행방식 | 담당자 | 선정 사유 |
|---|---|---|---|
${l.map((sc) => `| ${esc(sc.meta.uc ? `No.${sc.meta.uc.no} ` : '')}${esc(sc.meta.title)} | ${sc.meta.type ?? '자동'}${sc.meta.data_change ? ' · 데이터 변경' : ''} | ${esc(rc.owner ?? sc.meta.owner ?? '-')} | ${esc(sel.run.find((p) => p.sc === sc)?.reason ?? '-')} |`).join('\n')}`).join('\n\n') || '실행할 대상이 없습니다.'}

## 3. 주의 · 진입 조건
${sel.warnings.length ? sel.warnings.map((w) => `- ${esc(w)}`).join('\n') : '- 특이 사항 없음'}

## 4. 회차 보고서 구성 (이 계획에 따라 작성)
${reports.map((r) => `- ${r}`).join('\n')}

<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 명령 | \`${rc.cmd ?? '-'}\` |
| 실행 대상 ID | ${sel.run.map((p) => p.sc.meta.id).join(', ') || '-'} |
<!-- /MD-ONLY -->
`;
  fs.writeFileSync(file, md);
  if (!planOnly) fs.writeFileSync(path.join(path.dirname(file), 'plan.json'), JSON.stringify({ id: rc.id, at: rc.at, scope: roundScope(rc), run: sel.run.map((p) => p.sc.meta.id) }, null, 1));
  return file;
}

/** UC단위테스트 결과: 보고용 시트(UC 단위테스트) 열 순서 그대로 — CSV 는 시트의 1차/2차 테스트 칸에 붙여 넣기 */
function writeUcResult(dir: string, rc: RoundCtx, ucs: HubRound['results'], link: (id: string, label: string) => string) {
  const rows = [...ucs].sort((a, b) => (a.sc.meta.uc?.no ?? 0) - (b.sc.meta.uc?.no ?? 0));
  const status = (s: string) => (s === 'PASS' ? 'Pass' : s === 'FAIL' ? 'Fail' : 'Skip');
  const errText = (r: HubRound['results'][number]) => [...r.cr.defects.map((d) => `${d.step}단계 ${d.desc || d.action}: ${d.message}`), ...(r.cr.observations ?? []).map((o) => `[관찰·결함 아님] ${o.step}단계 ${o.msg.slice(0, 120)}`)].join(' / ');
  const manual = (r: HubRound['results'][number]) => r.cr.steps.filter((s) => s.status === 'MANUAL').length;
  const day = fmt(rc.at).slice(0, 10);
  const l1s = [...new Set(rows.map((r) => r.sc.meta.uc?.l1 ?? '-'))];
  fs.writeFileSync(path.join(dir, '03_UC단위테스트결과.md'), `---
title: ${rc.id} UC단위테스트 결과
type: 회차보고서
round: ${rc.id}
related: [00_${rc.id}_총괄보고서.md]
updated: ${today()}
---
# ${rc.id} UC단위테스트 결과

## 결과 분포
${pie(`UC단위테스트 ${rows.length}건`, [['Pass', rows.filter((r) => r.cr.status === 'PASS').length], ['Fail', rows.filter((r) => r.cr.status === 'FAIL').length], ['Skip', rows.filter((r) => r.cr.status === 'SKIP').length]])}

## 업무구분별 결과
| Level1 | 대상 | Pass | Fail | Skip |
|---|---|---|---|---|
${l1s.map((l) => { const g = rows.filter((r) => (r.sc.meta.uc?.l1 ?? '-') === l); return `| ${esc(l)} | ${g.length} | ${g.filter((r) => r.cr.status === 'PASS').length} | ${g.filter((r) => r.cr.status === 'FAIL').length} | ${g.filter((r) => r.cr.status === 'SKIP').length} |`; }).join('\n')}

## 보고용 시트 형식 결과
> 열 순서는 보고용 시트(UC 단위테스트)와 같습니다. 같은 폴더의 \`03_UC단위테스트결과.csv\` 를 시트의 테스트 칸(일자·담당자·상태·오류내용)에 붙여 넣을 수 있습니다.

| No | 업무구분 | Level1 | Level2 | Level3 | 시나리오 명 | 일자 | 담당자 | 상태 | 오류내용 · 수동 확인 |
|---|---|---|---|---|---|---|---|---|---|
${rows.map((r) => { const u = r.sc.meta.uc ?? { no: 0 }; return `| ${u.no} | ${esc(u.biz)} | ${esc(u.l1)} | ${esc(u.l2)} | ${esc(u.l3)} | ${link(r.sc.meta.id, r.sc.meta.title)} | ${day} | ${esc(rc.owner ?? r.sc.meta.owner ?? '-')} | ${status(r.cr.status)} | ${esc(errText(r) || (manual(r) ? '수동 확인 ' + manual(r) + '단계 — 담당자 판정' : '-'))} |`; }).join('\n') || '| - | - | - | - | - | - | - | - | - | - |'}
`);
  const csvq = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`;
  fs.writeFileSync(path.join(dir, '03_UC단위테스트결과.csv'), '\uFEFF' + ['No,업무구분,Level1,Level2,Level3,Level4,시나리오 명,일자,담당자,상태,오류내용',
    ...rows.map((r) => { const u = r.sc.meta.uc ?? { no: 0 }; return [u.no, u.biz, u.l1, u.l2, u.l3, u.l4, r.sc.meta.title, day, rc.owner ?? r.sc.meta.owner ?? '', status(r.cr.status), errText(r)].map(csvq).join(','); })].join('\r\n'));
}

// ===================== AUTO 구간 =====================
type Ctx = { list: Scenario[]; st: State; file: string };
function roundFolderFile(folder: string, id: string) { return path.join(roundDirOf(folder), `00_${id}_총괄보고서.md`); }

const AUTO: Record<string, (c: Ctx, arg?: string) => string> = {
  STATUS({ list, st }) {
    const bt = list.filter((s) => s.meta.id.startsWith('BT-')), ex = list.filter((s) => s.meta.id.startsWith('EX-')), uc = list.filter((s) => s.meta.id.startsWith('UC-')), ui = list.filter((s) => kindOf(s.meta.id) === 'UIUX');
    const res = (s: Scenario) => st.cases[s.meta.id]?.lastResult;
    const row = (name: string, l: Scenario[]) => `| ${name} | ${l.length} | ${l.filter((s) => (s.meta.status ?? 'ready') === 'ready' && !hasTbd(s) && s.meta.type !== '수동').length} | ${l.filter((s) => s.meta.status === 'draft').length} | ${l.filter((s) => s.meta.type === '수동').length} | ${l.filter((s) => s.meta.data_change).length} | ${l.filter((s) => res(s) === 'PASS').length} | ${l.filter((s) => res(s) === 'FAIL').length} | ${l.filter((s) => !res(s) || res(s) === 'SKIP').length} |`;
    const openDef = Object.values(st.cases).filter((c) => c.lastResult === 'FAIL').reduce((n, c) => n + (c.history.at(-1)?.defects ?? 0), 0);
    const found = st.rounds.reduce((n, r) => n + r.defects, 0);
    const last = st.rounds.at(-1);
    return `| 구분 | 시나리오 | 자동 실행 가능 | 요소 미확정 | 수동 평가 | 데이터 변경 | ✅ 검증 완료(최근 통과) | ❌ 결함(최근 실패) | ⬜ 미수행 |
|---|---|---|---|---|---|---|---|---|
${row('UI/UX 테스트', ui)}
${row('업무테스트', bt)}
${ex.length ? `${row('확장테스트 (기본 수행 이후)', ex)}
` : ''}${uc.length ? `${row('UC단위테스트 (보고용 · 명시 지시 시)', uc)}
` : ''}${row('**합계**', list)}

| 회차 수 | 최근 회차 | 누적 발견 결함 | 미해결 결함 | 갱신 |
|---|---|---|---|---|
| ${st.rounds.length} | ${last ? `${last.id} (${fmt(last.at)}, ${last.mode})` : '아직 없음'} | ${found}건 | **${openDef}건** | ${fmt(new Date().toISOString())} |`;
  },
  STATUS_CHART({ list, st }) {
    const res = (s: Scenario) => st.cases[s.meta.id]?.lastResult;
    const bt = list.filter((s) => s.meta.id.startsWith('BT-'));
    return `${pie(`검증 현황 (전체 ${list.length}건)`, [['검증 완료', list.filter((s) => res(s) === 'PASS').length], ['결함', list.filter((s) => res(s) === 'FAIL').length], ['미수행', list.filter((s) => !res(s) || res(s) === 'SKIP').length]])}

${pie(`업무테스트 구성 (${bt.length}건)`, [['정상', bt.filter((s) => s.meta.case_type === '정상').length], ['예외', bt.filter((s) => s.meta.case_type === '예외').length], ['고의오류', bt.filter((s) => s.meta.case_type === '고의오류').length]])}`;
  },
  RISKS({ file }) {
    const reg = path.join(HUB(), '1_통합관리', '1.5_리스크관리대장.md');
    if (!fs.existsSync(reg)) return '리스크관리대장이 없습니다.';
    const lines = fs.readFileSync(reg, 'utf8').split(/\r?\n/).filter((l) => /^\|/.test(l));
    const head = lines[0]?.split('|').map((x) => x.trim()) ?? [];
    const iState = head.indexOf('상태'), iName = head.indexOf('리스크'), iLv = head.indexOf('등급'), iAct = head.indexOf('대응');
    const open = lines.slice(2).map((l) => l.split('|').map((x) => x.trim())).filter((c) => /열림|대응중|확인필요/.test(c[iState] ?? ''));
    if (!open.length) return '열린 리스크가 없습니다.';
    const order = (lv: string) => (/상|High/i.test(lv) ? 0 : /중|Med/i.test(lv) ? 1 : 2);
    open.sort((a, b) => order(a[iLv]) - order(b[iLv]));
    return `| 등급 | 잠재적 리스크 | 대응 | 상태 |\n|---|---|---|---|\n${open.map((c) => `| ${c[iLv]} | ${c[iName]} | ${c[iAct]} | ${c[iState]} |`).join('\n')}\n\n전체 목록: [리스크관리대장](${rel(path.dirname(file), reg)})`;
  },
  ROUNDS({ st, file }) {
    if (!st.rounds.length) return '아직 수행한 회차가 없습니다. 사용자 지시에 따라 회차를 수행하면 여기에 자동으로 추가됩니다.';
    return `| 회차 | 일시 | 방식 | 사유 | 실행 | ✅ 통과 | ❌ 결함 케이스 | 결함 | 총괄보고서 |\n|---|---|---|---|---|---|---|---|---|\n${[...st.rounds].reverse().map((r) => {
      const f = roundFolderFile(r.folder, r.id);
      return `| ${r.id} | ${fmt(r.at)} | ${r.mode}${r.kind || r.area || r.owner ? ` · ${esc(roundScope({ ...r, mode: r.mode }))}` : ''} | ${esc(r.label) || '-'} | ${r.selected} | ${r.pass} | ${r.fail} | ${r.defects} | ${fs.existsSync(f) ? `[보기](${rel(path.dirname(file), f)})` : '-'} |`;
    }).join('\n')}`;
  },
  DEFECTS({ st, list, file }) {
    const open = Object.entries(st.cases).filter(([, c]) => c.lastResult === 'FAIL');
    if (!open.length) return '미해결 결함이 없습니다.';
    return `| 테스트 | 유형 | 발견 회차 | 결함 수 | 결과 문서 |\n|---|---|---|---|---|\n${open.map(([id, c]) => {
      const sc = list.find((s) => s.meta.id === id);
      const r = st.rounds.find((x) => x.id === c.lastRound);
      const f = r ? path.join(roundDirOf(r.folder), '시나리오', `${id}_${safe(sc?.meta.title ?? c.title)}.md`) : '';
      return `| ${esc(c.title)} | ${kindOf(id)} | ${c.lastRound} | ${c.history.at(-1)?.defects ?? 0} | ${f && fs.existsSync(f) ? `[보기](${rel(path.dirname(file), f)})` : '-'} |`;
    }).join('\n')}`;
  },
  BT_LIST({ list, st, file }, bp) {
    const l = list.filter((s) => isBiz(s.meta.id) && (!bp || s.meta.process === bp));
    if (!l.length) return '업무테스트 시나리오가 없습니다.';
    const bps = processes();
    const res = (id: string) => { const c = st.cases[id]; return c?.lastResult ? `${RESULT_ICON[c.lastResult]} (${c.lastRound})` : '⬜ 미수행'; };
    const rows = l.map((s) => `| ${s.meta.case_type} | [${esc(s.meta.title)}](${rel(path.dirname(file), s.file)}) | ${s.meta.type ?? '자동'}${s.meta.data_change ? ' · ⚠️데이터변경' : ''} | ${s.meta.status === 'draft' || hasTbd(s) ? '요소 미확정' : s.meta.type === '수동' ? '수동 평가' : '실행 가능'} | ${res(s.meta.id)} |`);
    const head = bp ? '' : '';
    void head; void bps;
    return `| 구분 | 테스트 시나리오 | 수행 방식 | 준비 상태 | 최근 결과 |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n<!-- MD-ONLY -->\n| ID | 시나리오 | 프로세스 | 버전 | 관련 UI/UX |\n|---|---|---|---|---|\n${l.map((s) => `| ${s.meta.id} | ${esc(s.meta.title)} | ${s.meta.process} | v${ver(s.meta.version)} | ${(s.meta.related ?? []).join(', ') || '-'} |`).join('\n')}\n<!-- /MD-ONLY -->`;
  },
  UC_LIST({ list, st, file }) {
    const uc = list.filter((s) => s.meta.id.startsWith('UC-')).sort((a, b) => (a.meta.uc?.no ?? 0) - (b.meta.uc?.no ?? 0));
    if (!uc.length) return 'UC단위테스트 시나리오가 없습니다.';
    const res = (id: string) => { const c = st.cases[id]; return c?.lastResult ? `${RESULT_ICON[c.lastResult]} (${c.lastRound})` : '⬜ 미수행'; };
    const l1s = [...new Set(uc.map((s) => s.meta.uc?.l1 ?? '-'))];
    return l1s.map((l) => `### ${l}\n| No | 시나리오 | 구분 | 문의처 | 수행 방식 | 준비 상태 | 최근 결과 |\n|---|---|---|---|---|---|---|\n${uc.filter((s) => (s.meta.uc?.l1 ?? '-') === l).map((s) => `| ${s.meta.uc?.no} | [${esc(s.meta.title)}](${rel(path.dirname(file), s.file)}) | ${esc([s.meta.uc?.l2, s.meta.uc?.l3].filter((x) => x && x !== '공통').join(' › ') || '공통')} | ${esc(s.meta.uc?.contact || '-')} | ${s.meta.type ?? '자동'}${s.meta.data_change ? ' · ⚠️데이터변경' : ''} | ${s.meta.status === 'draft' || hasTbd(s) ? '요소 미확정' : s.meta.type === '수동' ? '수동 평가' : '실행 가능'} | ${res(s.meta.id)} |`).join('\n')}`).join('\n\n');
  },
  UIUX_LIST({ list, st, file }) {
    const ui = list.filter((s) => kindOf(s.meta.id) === 'UIUX');
    const areas = [...new Set(ui.map((s) => s.meta.area ?? '-'))].sort();
    const res = (id: string) => { const c = st.cases[id]; return c?.lastResult ? `${RESULT_ICON[c.lastResult]} (${c.lastRound})` : '⬜ 미수행'; };
    return areas.map((a) => `### ${a.replace(/^[A-Z]_/, '')}\n| 테스트 시나리오 | 수행 방식 | 준비 상태 | 최근 결과 |\n|---|---|---|---|\n${ui.filter((s) => (s.meta.area ?? '-') === a).map((s) => `| [${esc(s.meta.title)}](${rel(path.dirname(file), s.file)}) | ${s.meta.type ?? '자동'}${s.meta.data_change ? ' · ⚠️데이터변경' : ''} | ${s.meta.status === 'draft' || hasTbd(s) ? '요소 미확정' : s.meta.type === '수동' ? '수동 평가' : '실행 가능'} | ${res(s.meta.id)} |`).join('\n')}`).join('\n\n');
  },
  BP_COVERAGE({ list, st, file }) {
    const bps = processes();
    const res = (id: string) => st.cases[id]?.lastResult;
    return `| 업무프로세스 | 정상 | 예외 | 고의오류 | 실행 가능 | ✅ 검증 | ❌ 결함 | ⬜ 미수행 |\n|---|---|---|---|---|---|---|---|\n${bps.map((b) => {
      const l = list.filter((s) => s.meta.process === b.bp && isBiz(s.meta.id));
      const n = (t: string) => l.filter((s) => s.meta.case_type === t).length;
      return `| [${esc(b.title)}](${rel(path.dirname(file), b.file)}) | ${n('정상')} | ${n('예외')} | ${n('고의오류')} | ${l.filter((s) => (s.meta.status ?? 'ready') === 'ready' && !hasTbd(s) && s.meta.type !== '수동').length} | ${l.filter((s) => res(s.meta.id) === 'PASS').length} | ${l.filter((s) => res(s.meta.id) === 'FAIL').length} | ${l.filter((s) => !res(s.meta.id) || res(s.meta.id) === 'SKIP').length} |`;
    }).join('\n')}`;
  },
  TRACE({ list, st, file }) {
    const bps = processes();
    const scr = screenPages();
    const res = (id: string) => { const c = st.cases[id]?.lastResult; return c === 'PASS' ? '✅' : c === 'FAIL' ? '❌' : '⬜'; };
    const d = path.dirname(file);
    const rows: string[] = [];
    for (const b of bps) {
      const bt = list.filter((s) => s.meta.process === b.bp && isBiz(s.meta.id));
      const ui = list.filter((s) => b.uiux.includes(s.meta.id));
      const n = (c: string) => bt.filter((s) => res(s.meta.id) === c).length;
      const btCell = bt.length > 12 ? `확장테스트 ${bt.length}건 — ✅ ${n('✅')} · ❌ ${n('❌')} · ⬜ ${n('⬜')} ([업무프로세스 문서](${rel(d, b.file)})에서 목록 확인)` : bt.map((s) => `${res(s.meta.id)} [${esc(s.meta.case_type)}] ${esc(s.meta.title)}`).join('<br>') || '-';
      rows.push(`| [${esc(b.title)}](${rel(d, b.file)}) | ${b.screens.map((x) => scr.get(x) ? `[${esc(scr.get(x)!.title.replace(/^SCR-\d+\s*/, ''))}](${rel(d, scr.get(x)!.file)})` : x).join('<br>') || '-'} | ${btCell} | ${ui.map((s) => `${res(s.meta.id)} ${esc(s.meta.title)}`).join('<br>') || '-'} |`);
    }
    return `| 업무프로세스 | 대상 화면 | 업무테스트 (최근 결과) | 함께 보는 UI/UX 테스트 |\n|---|---|---|---|\n${rows.join('\n')}\n\n✅ 검증 완료 · ❌ 결함 · ⬜ 미수행`;
  },
};

function fillAuto(file: string, c: Omit<Ctx, 'file'>): boolean {
  const raw = fs.readFileSync(file, 'utf8');
  // AUTO 표시는 줄 단독으로 있어야 한다 (템플릿의 예시 표기는 건드리지 않음)
  const out = raw.replace(/^<!-- AUTO:([A-Z_]+)(?::([\w-]+))? -->[ \t]*$[\s\S]*?^<!-- \/AUTO:\1(?::\2)? -->[ \t]*$/gm, (m, tag: string, arg?: string) => {
    const gen = AUTO[tag];
    if (!gen) return m;
    const open = `<!-- AUTO:${tag}${arg ? `:${arg}` : ''} -->`, close = `<!-- /AUTO:${tag}${arg ? `:${arg}` : ''} -->`;
    return `${open}\n${gen({ ...c, file }, arg)}\n${close}`;
  });
  if (out !== raw) { fs.writeFileSync(file, out); return true; }
  return false;
}

// ===================== 진입점 =====================
export async function syncHub(o: { round?: HubRound; list?: Scenario[]; st?: State; build?: boolean } = {}) {
  const hub = HUB();
  if (!fs.existsSync(hub)) return { wiki: '', roundDir: '', warnings: ['06_통합관리 폴더가 없습니다'], changed: 0 };
  const st = o.st ?? loadState();
  const list = o.list ?? loadList();
  const roundDir = o.round ? writeRoundPages(o.round, st) : '';
  let changed = 0;
  for (const f of listHubDocs(hub)) if (fillAuto(f, { list, st })) changed++;
  if (o.build === false) return { wiki: '', roundDir, warnings: [], changed };
  const titles = Object.fromEntries(list.map((s) => [s.meta.id, s.meta.title]));
  const r = await buildWiki({ hubDir: hub, outFile: path.join(hub, WIKI_NAME), siteTitle: '전자결재 테스트 통합관리', scenarioTitles: titles });
  return { wiki: r.file, roundDir, warnings: r.warnings, changed, pages: r.pages };
}

/** 회차내보내기: 05_출력/<YYYYMMDDHH>/ 에 해당 회차 위키(현황 + 회차 문서 + 연결 문서) + IMG */
export async function exportRound(roundId: string) {
  const st = loadState();
  const r = roundId === 'latest' ? st.rounds.at(-1) : st.rounds.find((x) => x.id === roundId);
  if (!r) throw new Error(`회차를 찾을 수 없습니다: ${roundId} (등록된 회차: ${st.rounds.map((x) => x.id).join(', ') || '없음'})`);
  const list = loadList();
  await syncHub({ list, st, build: false });
  const d = new Date(); const p = (n: number) => String(n).padStart(2, '0');
  const outDir = path.join(PATHS.output, `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}`);
  ensureDir(outDir);
  const roundPrefix = `4_테스트수행관리/회차/${r.folder}/`;
  // 포함: 1. 통합관리(현황) · 4. 수행관리 개요·회차목록 · 해당 회차 문서 · 해당 회차 시나리오의 업무프로세스 문서
  const used = new Set(list.filter((s) => st.cases[s.meta.id]?.history.some((h) => h.round === r.id)).map((s) => s.meta.process).filter(Boolean) as string[]);
  const filter = (id: string, fm: Record<string, any>) =>
    id.startsWith('1_통합관리/') || id.startsWith(roundPrefix) || /^4_테스트수행관리\/4\.[01]_/.test(id) || (!!fm.bp && used.has(String(fm.bp)));
  const titles = Object.fromEntries(list.map((s) => [s.meta.id, s.meta.title]));
  const file = path.join(outDir, `통합관리_WIKI_${r.id}.html`);
  const res = await buildWiki({ hubDir: HUB(), outFile: file, filter, siteTitle: `전자결재 테스트 통합관리 — ${r.id} 결과`, scenarioTitles: titles, copyImagesTo: outDir, note: `${r.id} 회차내보내기` });
  fs.writeFileSync(path.join(outDir, 'README.md'), `# 회차내보내기 — ${r.id}

- 생성: ${fmt(new Date().toISOString())}
- 열기: \`통합관리_WIKI_${r.id}.html\` (브라우저로 열기. 인터넷 연결 불필요)
- 공유: 이 폴더 전체(HTML + IMG)를 압축해 전달합니다. 이미지는 IMG 폴더를 상대경로로 참조합니다.
- 포함: 테스트 전체 현황 · ${r.id} 총괄보고서 · UI/UX/업무테스트 결과 · 시나리오별 결과(화면 증적) · 관련 업무프로세스
- 원본: 06_통합관리 (MD). 내용을 고칠 때는 원본 MD 를 고친 뒤 다시 내보냅니다.
`);
  return { file, outDir, pages: res.pages, images: res.images.length, warnings: res.warnings };
}

const isMain = process.argv[1] && /hub\.ts$/.test(process.argv[1].replace(/\\/g, '/'));
if (isMain) {
  const argv = process.argv.slice(2);
  const i = argv.indexOf('--export');
  (async () => {
    if (i >= 0) {
      const r = await exportRound(argv[i + 1] ?? 'latest');
      console.log(`회차내보내기 완료: ${r.file}\n  문서 ${r.pages}건 · 이미지 ${r.images}개`);
      for (const w of r.warnings) console.log(`  ⚠️ ${w}`);
      return;
    }
    const r = await syncHub({ build: true });
    console.log(`통합관리 갱신: AUTO 구간 변경 문서 ${r.changed}건 · 위키 문서 ${(r as any).pages ?? 0}건\n  ${r.wiki}`);
    for (const w of r.warnings) console.log(`  ⚠️ ${w}`);
    if (argv.includes('--check') && r.warnings.length) process.exitCode = 1;
  })().catch((e) => { console.error(e); process.exit(1); });
}
