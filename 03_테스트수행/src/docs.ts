/**
 * 결과 문서 생성기 (표준 템플릿 T04, T06~T08 구조)
 *  - 케이스별: 04_테스트결과/케이스별/<시나리오파일명>/  Rxxx_결함보고서.md | Rxxx_성공분석.md, 이력.md
 *  - 회차별  : 04_테스트결과/회차별/<회차폴더>/       테스트결과서.md, 성공분석보고서.md, 결함내역서.md, 증적/
 *  - 수행이력: 03_테스트수행/수행이력/<회차폴더>/수행기록.md, 수행이력/README.md
 *  - 전체목록: 02_테스트시나리오/00_전체테스트목록.md
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ENV, PATHS, PROJECT_ROOT, ensureDir } from './env.js';
import { describeStep, stepsFlow, scenarioHash, ver } from './scenario.js';
import type { Scenario } from './types.js';
import type { CaseResult, StepResult } from './results.js';
import type { Selection, State, RoundInfo } from './state.js';
import type { Defect } from './runner.js';

const esc = (s: string) => (s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const rel = (from: string, to: string) => path.relative(from, to).replace(/\\/g, '/');
const fmt = (iso: string) => { const d = new Date(iso); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
export const caseFolderName = (sc: { file: string }) => path.basename(sc.file, '.md');
export const caseDir = (sc: { file: string }) => path.join(PATHS.caseResults, caseFolderName(sc));

// ===================== 결함 분류·조치 가이드 =====================
export type Sev = '상' | '중' | '하';
export function severity(d: Defect): Sev {
  if (/critical/.test(d.message) || ['goto', 'click', 'clickText', 'popup', 'fill', 'select', 'dblclick'].includes(d.action)) return '상';
  if (/^UX-(P|N|F|E)/.test(d.std) || /serious/.test(d.message) || d.action.startsWith('expect')) return '중';
  return '하';
}

const A11Y_GUIDE: Record<string, string> = {
  'color-contrast': '글자색과 배경색의 명도 대비를 4.5:1 이상(18pt 이상 큰 글자는 3:1)으로 조정',
  'image-alt': '의미 있는 이미지에 alt 속성으로 대체 텍스트 제공, 장식용은 alt=""',
  label: '입력 필드에 <label for> 또는 aria-label 연결',
  'button-name': '아이콘 버튼에 보이는 텍스트 또는 aria-label 제공',
  'link-name': '링크에 목적을 알 수 있는 텍스트 제공',
  'frame-title': 'iframe 에 title 속성 제공',
  'html-has-lang': '<html lang="ko"> 지정',
  'target-size': '클릭 대상 크기를 24×24px 이상으로 확대하거나 간격 확보',
  bypass: '본문 바로가기(skip link) 또는 landmark(main, nav) 제공',
  'th-has-data-cells': '표 머리글(th)과 데이터 셀의 관계를 올바르게 구성',
  'aria-valid-attr': '잘못된 aria 속성 수정',
  'duplicate-id-aria': 'aria 가 참조하는 id 중복 제거',
};

export function devGuide(d: Defect): string {
  const m = d.message;
  switch (d.action) {
    case 'a11y': {
      const rules = [...m.matchAll(/([a-z-]+)\((critical|serious)/g)].map((x) => x[1]);
      return rules.map((r) => `- \`${r}\`: ${A11Y_GUIDE[r] ?? '규칙 설명(https://dequeuniversity.com/rules/axe/) 참고해 수정'}`).join('\n') || '- axe 위반 목록(증적 JSON)을 확인해 수정';
    }
    case 'perf': return '- 화면 조회 API·쿼리 응답시간과 렌더링 시간을 확인해 허용 시간 이내로 개선\n- 1초 이상 걸리면 로딩 표시(스피너) 제공 (UX-P-02)';
    case 'noConsoleErrors': return '- 아래 오류 원문의 스크립트 예외를 수정\n- 외부 리소스(이미지·스크립트) 누락이면 경로 수정';
    case 'noFailedResponses': return '- 실패한 요청 URL 의 서버 로그를 확인해 4xx(권한·경로)/5xx(서버 오류) 원인 수정';
    case 'noOverflow': return '- 잘린 텍스트의 영역 폭을 넓히거나 줄바꿈 허용\n- 말줄임(…)이 의도라면 title 툴팁으로 전체 문구 제공';
    case 'noHScroll': return '- 화면 최소 폭·고정 폭 요소를 점검해 기준 해상도에서 가로 스크롤 제거';
    case 'visual': return '- 기준 화면 대비 변경이 **의도된 변경**이면 테스트팀에 기준 이미지 갱신 요청\n- 의도하지 않은 변경이면 레이아웃·스타일 원복';
    case 'keyboardTab': return '- 키보드로 도달하지 못하는 요소에 tabindex/네이티브 버튼 사용\n- :focus 스타일(outline) 제공, 고정 헤더가 초점을 가리지 않도록 scroll-padding 적용';
    case 'expectDialog': return '- 해당 동작 시 안내 메시지(알림창)가 표시되도록 입력 검증 로직 확인';
    default:
      if (d.action.startsWith('expect')) return '- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인\n- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신';
      if (/Timeout|waiting for/i.test(m)) return '- 화면 요소를 찾지 못함 → 해당 버튼/메뉴가 사라졌거나 이름·위치가 바뀌었는지 확인\n- 의도된 화면 변경이면 테스트팀에 알려 시나리오 수정 (결함 아님)';
      if (/세션 만료|login/i.test(m)) return '- 세션이 끊겨 로그인 화면으로 이동 → 세션 유지 정책 확인 (테스트 환경 문제일 수 있음)';
      return '- 오류 원문과 캡처를 확인해 원인 분석';
  }
}

// ===================== 단계 내역 표 =====================
function stepRows(sc: Scenario, cr: CaseResult): string {
  const byNo = new Map(cr.steps.map((s) => [s.no, s]));
  const rows = sc.steps.map((st, i) => {
    const d = describeStep(st, i, ENV.perfBudgetMs);
    const r: StepResult = byNo.get(i + 1) ?? { no: i + 1, status: 'NOT_RUN', ms: 0, msg: '' };
    const actual = r.status === 'PASS' ? '기대대로 동작' : r.status === 'FAIL' ? `**${esc(r.msg.slice(0, 160))}**` : r.status === 'MANUAL' ? '평가자 확인 필요' : r.status === 'OPTIONAL_FAIL' ? `선택 단계 실패(무시): ${esc(r.msg.slice(0, 80))}` : '미수행 (앞 단계 결함으로 중단)';
    const mark = { PASS: '✅', FAIL: '❌', MANUAL: '🧑', OPTIONAL_FAIL: '⚠️', NOT_RUN: '⏸' }[r.status];
    return `| ${d.no} | ${esc(d.act)} | ${esc(d.input) || '-'} | ${esc(d.expect) || '-'} | ${actual} | ${mark} | ${r.ms ? `${(r.ms / 1000).toFixed(1)}s` : '-'} |`;
  });
  return `| No | 사용자 행동 | 입력 데이터 | 기대 결과 | 실제 결과 | 판정 | 소요 |\n|---|---|---|---|---|---|---|\n${rows.join('\n')}`;
}

function copyEvidence(src: string | undefined, dstDir: string, name: string): string | null {
  if (!src || !fs.existsSync(src)) return null;
  ensureDir(dstDir);
  const dst = path.join(dstDir, name);
  fs.copyFileSync(src, dst);
  return dst;
}

export interface RoundCtx { id: string; folder: string; at: string; mode: RoundInfo['mode']; label: string; durationMs: number; pwVersion: string; kind?: string; area?: string; owner?: string; cmd?: string; planName?: string }
export interface DefectRow { id: string; sev: Sev; d: Defect; sc: Scenario; cr: CaseResult; doc: string }

// ===================== 케이스별: 결함보고서 =====================
export function writeDefectReport(rc: RoundCtx, sc: Scenario, cr: CaseResult, ids: string[]): string {
  const dir = caseDir(sc);
  ensureDir(dir);
  const out = path.join(dir, `${rc.id}_결함보고서.md`);
  const failNos = cr.steps.filter((s) => s.status === 'FAIL').map((s) => s.no);
  // 기록된 마지막 단계 이후가 비어 있으면 동작 실패로 중단된 것
  const maxRecorded = cr.steps.reduce((m, s) => Math.max(m, s.no), 0);
  const stopAt = maxRecorded < sc.steps.length ? maxRecorded : undefined;
  const sevs = cr.defects.map(severity);
  const count = (s: Sev) => sevs.filter((x) => x === s).length;
  const stepText = (n: number) => describeStep(sc.steps[n - 1], n - 1, ENV.perfBudgetMs);

  // '무엇을 하다가': 결함 단계 직전의 동작을 함께 보여 맥락을 준다
  const context = (n: number) => {
    const t = stepText(n);
    if (t.kind !== 'check') return t.act;
    for (let i = n - 1; i >= 1; i--) { const p = stepText(i); if (p.kind === 'action') return `${p.act} → ${t.act}`; }
    return t.act;
  };
  const summary = cr.defects.map((d, k) => {
    const t = stepText(d.step);
    return `| ${ids[k]} | ${sevs[k]} | ${d.step}단계 | ${esc(context(d.step))} | ${esc(t.expect || t.judge)} | ${esc(d.message.slice(0, 140))} |`;
  }).join('\n');

  const details = cr.defects.map((d, k) => {
    const t = stepText(d.step);
    const shot = copyEvidence(d.screenshot, path.join(dir, '증적'), `${rc.id}_${ids[k]}_step${d.step}.png`);
    const repro = sc.steps.slice(0, d.step).map((st, i) => {
      const x = describeStep(st, i, ENV.perfBudgetMs);
      return `${i + 1}. ${x.act}${x.input ? ` — 입력: \`${x.input}\`` : ''}${i + 1 === d.step ? '  ← **결함 발생**' : ''}`;
    }).join('\n');
    return `### ${ids[k]} [${sevs[k]}] ${t.act}

| 구분 | 내용 |
|---|---|
| 표준항목 | ${d.std} |
| 발생 단계 | ${d.step}단계 (${d.action}) |
| 발생 화면 | \`${d.url ?? '-'}\` |
| **기대 결과** | ${esc(t.expect || t.judge)} |
| **실제 결과** | ${esc(d.message.slice(0, 300))} |

**재현 절차 (사용자 관점)**
${repro}

<details><summary>오류 원문</summary>

\`\`\`text
${d.message}
\`\`\`
</details>

${shot ? `**증적 캡처**\n\n![${ids[k]}](${rel(dir, shot)})\n` : ''}
**개발자 조치 요청**
${devGuide(d)}
`;
  }).join('\n---\n\n');

  const doc = `# 🐞 결함보고서 — ${sc.meta.id} ${sc.meta.title}

> **회차 ${rc.id}** · ${fmt(rc.at)} · 시나리오 v${cr.version} · 결함 **${cr.defects.length}건** (상 ${count('상')} / 중 ${count('중')} / 하 ${count('하')}) · 상태 **신규**

## 1. 한눈에 보기
| 결함ID | 심각도 | 단계 | 무엇을 하다가 | 기대 결과 | 실제 결과 |
|---|---|---|---|---|---|
${summary}

## 2. 재현 환경
| 항목 | 내용 |
|---|---|
| 시나리오 | [${sc.meta.id} ${sc.meta.title}](${rel(dir, sc.file)}) (v${cr.version}) |
| 화면 | ${sc.meta.screen ?? '-'} |
| 사용자 역할 | ${sc.meta.actor ?? '사용자'} |
| 브라우저 | ${cr.project || 'chromium'} (Playwright ${rc.pwVersion}) |
| 해상도 | ${sc.meta.viewport ? `${sc.meta.viewport.width}×${sc.meta.viewport.height}` : '1920×1080'} |
| 수행 일시 | ${fmt(rc.at)} |
| 수행 기록 | [${rc.folder}/수행기록.md](${rel(dir, path.join(PATHS.runHistory, rc.folder, '수행기록.md'))}) |

## 3. 사용자 수행 흐름 (시작 → 결함 발생)
빨간 단계에서 결함이 발생했습니다.${stopAt ? ` ${stopAt}단계에서 화면 동작이 실패해 이후 단계는 수행하지 못했습니다.` : ''}

${stepsFlow(sc, { failAt: failNos, stopAt })}

## 4. 단계별 수행 내역
${stepRows(sc, cr)}

## 5. 결함 상세 및 조치 요청

${details}

## 6. 조치 후 확인 방법
1. 개발자가 조치하고 아래 처리 이력에 "조치완료" 를 기록합니다.
2. 테스트 담당(에이전트)이 재테스트합니다: \`npm run round -- --cases ${sc.meta.id}\`
   (기본 회차 실행에도 직전 실패 케이스라 자동 포함됩니다)
3. 판정 기준: 위 기대 결과가 모두 충족되면 PASS → 케이스 이력에 "조치 확인" 으로 남습니다.
4. 결함이 아니라 **시나리오 기대값 오류**로 판단되면 시나리오를 수정하고 version·변경이력을 갱신한 뒤 재수행합니다.

## 7. 처리 이력
| 일자 | 상태 | 담당 | 내용 |
|---|---|---|---|
| ${fmt(rc.at).slice(0, 10)} | 신규 | 테스트(에이전트) | ${rc.id} 회차에서 발견 |
| | 확인 | | |
| | 조치완료 | | |
| | 재테스트 완료 | | |
`;
  fs.writeFileSync(out, doc);
  return out;
}

// ===================== 케이스별: 성공 분석 =====================
export function analyze(cr: CaseResult, prev?: { target: string; ms: number }[]): string[] {
  const notes: string[] = [];
  for (const p of cr.perf) {
    const pct = Math.round((p.ms / p.budget) * 100);
    const before = prev?.find((x) => x.target === p.target);
    if (pct >= 80) notes.push(`⚠️ 성능 여유 부족: ${p.target} ${p.ms}ms (허용 ${p.budget}ms 의 ${pct}%) — 다음 회차 모니터링`);
    if (before && p.ms > before.ms * 1.5 && p.ms - before.ms > 300) notes.push(`⚠️ 성능 저하 추세: ${p.target} ${before.ms}ms → ${p.ms}ms`);
  }
  if (cr.a11yMinor) notes.push(`ℹ️ 접근성 경미 위반(개선 권고): ${cr.a11yMinor}`);
  if (cr.focusObscured) notes.push(`ℹ️ 초점 가림 요소: ${cr.focusObscured}`);
  const manual = cr.steps.filter((s) => s.status === 'MANUAL').length;
  if (manual) notes.push(`🧑 수동 확인 단계 ${manual}개 — 평가자 판정을 결과서에 기록`);
  for (const i of cr.infos) if (/기준 이미지 신규/.test(i)) notes.push(`ℹ️ ${i} — 다음 회차부터 시각 비교`);
  for (const s of cr.steps.filter((x) => x.status === 'OPTIONAL_FAIL')) notes.push(`ℹ️ 선택 단계 ${s.no} 실패(무시): ${s.msg.slice(0, 80)}`);
  return notes;
}

export function writePassReport(rc: RoundCtx, sc: Scenario, cr: CaseResult, prev?: { target: string; ms: number }[]): string {
  const dir = caseDir(sc);
  ensureDir(dir);
  const out = path.join(dir, `${rc.id}_성공분석.md`);
  const notes = analyze(cr, prev);
  const stdRows = [...new Map(cr.stdResults.map((s) => [s.id, s])).values()].sort((a, b) => a.id.localeCompare(b.id))
    .map((s) => `| ${s.id} | ${cr.stdResults.filter((x) => x.id === s.id).map((x) => x.step).join(', ')} | ✅ 충족 |`).join('\n');
  const perfRows = cr.perf.map((p) => {
    const b = prev?.find((x) => x.target === p.target);
    return `| ${esc(p.target)} | ${p.ms}ms | ${p.budget}ms | ${Math.round((p.ms / p.budget) * 100)}% | ${b ? `${b.ms}ms` : '-'} |`;
  }).join('\n');
  const doc = `# ✅ 성공 분석 — ${sc.meta.id} ${sc.meta.title}

> **회차 ${rc.id}** · ${fmt(rc.at)} · 시나리오 v${cr.version} · 결과 **PASS** · 소요 ${(cr.durationMs / 1000).toFixed(1)}초

## 1. 요약
- 시작부터 종료까지 ${sc.steps.length}단계를 수행했고 모든 판정 기준을 충족했습니다.
- 검증한 표준항목: ${[...new Set(cr.stdResults.map((s) => s.id))].sort().join(', ') || '-'}
- 다음 회차: **성공 유지 → 재수행 제외** (시나리오가 바뀌거나 전수 테스트 요청 시 다시 수행)

## 2. 검증 범위 (표준항목)
| 표준항목 | 검증 단계 | 결과 |
|---|---|---|
${stdRows || '| - | - | - |'}

## 3. 단계별 수행 내역
${stepRows(sc, cr)}

## 4. 측정값
### 4.1 화면 로딩 (UX-P-01)
| 측정 대상 | 소요 | 허용 | 사용률 | 이전 회차 |
|---|---|---|---|---|
${perfRows || '| - | | | | |'}

### 4.2 키보드 초점 순회 (UX-A-05/06)
${cr.focusChain ? cr.focusChain : '- 해당 없음'}

## 5. 분석 및 권고
${notes.length ? notes.map((n) => `- ${n}`).join('\n') : '- 특이사항 없음. 현재 수준 유지.'}

## 6. 시나리오
[${sc.meta.id}](${rel(dir, sc.file)}) · 수행기록 [${rc.folder}](${rel(dir, path.join(PATHS.runHistory, rc.folder, '수행기록.md'))})
`;
  fs.writeFileSync(out, doc);
  return out;
}

// ===================== 케이스별: 이력 =====================
export function writeCaseHistory(sc: Scenario, st: State) {
  const dir = caseDir(sc);
  const cs = st.cases[sc.meta.id];
  if (!cs) return;
  ensureDir(dir);
  const rows = cs.history.map((h) => `| ${h.round} | ${fmt(h.at)} | v${h.version} | ${h.result === 'PASS' ? '✅ PASS' : h.result === 'FAIL' ? '❌ FAIL' : '⏭ SKIP'} | ${h.defects || '-'} | ${h.doc ? `[보기](${h.doc})` : '-'} |`).join('\n');
  let fixedNote = '';
  for (let i = 1; i < cs.history.length; i++) if (cs.history[i - 1].result === 'FAIL' && cs.history[i].result === 'PASS') fixedNote += `- ${cs.history[i].round}: ${cs.history[i - 1].round} 결함 **조치 확인** (재테스트 PASS)\n`;
  fs.writeFileSync(path.join(dir, '이력.md'), `# 케이스 이력 — ${sc.meta.id} ${sc.meta.title}

| 항목 | 내용 |
|---|---|
| 시나리오 | [${path.basename(sc.file)}](${rel(dir, sc.file)}) |
| 현재 버전 | v${ver(sc.meta.version)} |
| 최근 결과 | ${cs.lastResult ?? '-'} (${cs.lastRound ?? '-'}) |

## 회차별 결과
| 회차 | 일시 | 시나리오 버전 | 결과 | 결함 | 문서 |
|---|---|---|---|---|---|
${rows}

## 조치 확인
${fixedNote || '- 없음'}
`);
}

// ===================== 회차별 문서 =====================
export function writeRoundDocs(rc: RoundCtx, sel: Selection, results: { sc: Scenario; cr: CaseResult; doc: string }[], defects: DefectRow[], st: State, stdNames: Map<string, string>) {
  const dir = path.join(PATHS.roundResults, rc.folder);
  ensureDir(dir);
  const pass = results.filter((r) => r.cr.status === 'PASS');
  const fail = results.filter((r) => r.cr.status === 'FAIL');
  const skip = results.filter((r) => r.cr.status === 'SKIP');
  const executed = pass.length + fail.length;
  const rate = executed ? ((pass.length / executed) * 100).toFixed(1) : '0.0';
  const sevN = (s: Sev) => defects.filter((d) => d.sev === s).length;
  const exitOk = skip.length === 0 && Number(rate) >= 95 && sevN('상') === 0;
  const link = (p: string) => rel(dir, p);

  // 이전 회차 실패 → 이번 PASS (조치 확인)
  const fixed = pass.filter((r) => { const h = st.cases[r.sc.meta.id]?.history ?? []; return h.length >= 2 && h[h.length - 2].result === 'FAIL'; });
  const excludedBy = new Map<string, number>();
  for (const e of sel.excluded) { const k = e.reason.replace(/\s*\(.*$/, ''); excludedBy.set(k, (excludedBy.get(k) ?? 0) + 1); }

  const std = new Map<string, { p: number; f: number }>();
  for (const r of results) for (const s of r.cr.stdResults) { const v = std.get(s.id) ?? { p: 0, f: 0 }; s.pass ? v.p++ : v.f++; std.set(s.id, v); }

  fs.writeFileSync(path.join(dir, '테스트결과서.md'), `# 테스트결과서 — ${rc.id} (${fmt(rc.at)})

| 항목 | 내용 |
|---|---|
| 회차 | **${rc.id}** (${rc.mode}${rc.label ? ` · ${esc(rc.label)}` : ''}) |
| 수행 일시 | ${fmt(rc.at)} · 소요 ${(rc.durationMs / 1000).toFixed(1)}초 |
| 수행 기록 | [수행기록.md](${link(path.join(PATHS.runHistory, rc.folder, '수행기록.md'))}) |
| 원본 결과 | [증적/results.json](증적/results.json), 증적/html-report/index.html |

## 1. 요약
| 실행 | ✅ 통과 | ❌ 실패 | ⏭ 실행 중 제외 | 통과율 | 결함 (상/중/하) | 종료기준 |
|---|---|---|---|---|---|---|
| ${results.length} | ${pass.length} | ${fail.length} | ${skip.length} | ${rate}% | ${defects.length} (${sevN('상')}/${sevN('중')}/${sevN('하')}) | ${exitOk ? '충족' : '미충족'} |

> 종료기준: 실행 대상 SKIP 0건, 통과율 95% 이상, 심각도 '상' 결함 0건 (테스트계획서 5.3)

## 2. 대상 선정
- 실행 ${sel.run.length}건: ${[...new Set(sel.run.map((r) => r.reason.replace(/\s*\(.*$/, '')))].map((k) => `${k} ${sel.run.filter((r) => r.reason.startsWith(k)).length}`).join(', ') || '-'}
- 제외 ${sel.excluded.length}건: ${[...excludedBy.entries()].map(([k, n]) => `${k} ${n}`).join(', ') || '-'}

## 3. 케이스별 결과
| 케이스 | 시나리오 버전 | 선정 사유 | 결과 | 결함 | 소요 | 결과 문서 |
|---|---|---|---|---|---|---|
${results.map((r) => `| ${r.sc.meta.id} ${esc(r.sc.meta.title)} | v${r.cr.version} | ${sel.run.find((x) => x.sc.meta.id === r.sc.meta.id)?.reason ?? '-'} | ${r.cr.status === 'PASS' ? '✅ PASS' : r.cr.status === 'FAIL' ? '❌ FAIL' : `⏭ ${esc(r.cr.skipReason.slice(0, 40))}`} | ${r.cr.defects.length || '-'} | ${(r.cr.durationMs / 1000).toFixed(1)}s | ${r.doc ? `[보기](${link(r.doc)})` : '-'} |`).join('\n') || '| - | | | | | | |'}

## 4. 이전 회차 결함 조치 확인
${fixed.length ? fixed.map((r) => `- ✅ ${r.sc.meta.id} ${r.sc.meta.title}: 재테스트 PASS`).join('\n') : '- 해당 없음'}

## 5. 표준항목별 결과
| 표준항목 | 항목명 | 통과 | 실패 |
|---|---|---|---|
${[...std.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, v]) => `| ${id} | ${esc(stdNames.get(id) ?? '')} | ${v.p} | ${v.f ? `**${v.f}**` : 0} |`).join('\n') || '| - | | | |'}

## 6. 하위 문서
- [성공분석보고서](성공분석보고서.md) — 통과 케이스 분석·권고
- [결함내역서](결함내역서.md) — 결함 목록과 케이스별 결함보고서
`);

  // 성공분석보고서 (회차)
  const advice = pass.flatMap((r) => analyze(r.cr, prevPerf(st, r.sc.meta.id, rc.id)).map((n) => `| ${r.sc.meta.id} | ${esc(n)} |`));
  const perfAll = pass.flatMap((r) => r.cr.perf.map((p) => `| ${r.sc.meta.id} | ${esc(p.target)} | ${p.ms}ms | ${p.budget}ms | ${Math.round((p.ms / p.budget) * 100)}% |`));
  fs.writeFileSync(path.join(dir, '성공분석보고서.md'), `# 성공분석보고서 — ${rc.id}

> 통과 케이스 ${pass.length}건의 검증 범위, 측정값, 개선 권고를 정리합니다. 통과 케이스는 다음 회차에서 재수행하지 않습니다 (전수 테스트 요청 시 제외).

## 1. 통과 케이스
| 케이스 | 검증 표준항목 | 단계 | 소요 | 분석 문서 |
|---|---|---|---|---|
${pass.map((r) => `| ${r.sc.meta.id} ${esc(r.sc.meta.title)} | ${[...new Set(r.cr.stdResults.map((s) => s.id))].sort().join(', ')} | ${r.sc.steps.length} | ${(r.cr.durationMs / 1000).toFixed(1)}s | [보기](${link(r.doc)}) |`).join('\n') || '| - | | | | |'}

## 2. 화면 로딩 측정
| 케이스 | 측정 대상 | 소요 | 허용 | 사용률 |
|---|---|---|---|---|
${perfAll.join('\n') || '| - | | | | |'}

## 3. 분석 및 개선 권고
| 케이스 | 내용 |
|---|---|
${advice.join('\n') || '| - | 특이사항 없음 |'}

## 4. 이번 회차로 충족이 확인된 표준항목
${[...std.entries()].filter(([, v]) => v.f === 0).map(([id]) => id).sort().join(', ') || '-'}
`);

  // 결함내역서 (회차)
  fs.writeFileSync(path.join(dir, '결함내역서.md'), `# 결함내역서 — ${rc.id}

| 항목 | 내용 |
|---|---|
| 결함 수 | ${defects.length}건 (상 ${sevN('상')} / 중 ${sevN('중')} / 하 ${sevN('하')}) |
| 상태 흐름 | 신규 → 확인 → 조치중 → 조치완료 → 재테스트 완료 |

> 심각도 — **상**: 화면 진입·동작 불가, 접근성 critical / **중**: 기대 결과 불일치, 성능·오류, 접근성 serious / **하**: 외관·잘림·시각 차이
> 결함마다 **케이스별 결함보고서**에 사용자 수행 흐름, 재현 절차, 조치 요청이 있습니다.

| 결함ID | 심각도 | 케이스 | 단계 | 표준항목 | 결함 요약 | 결함보고서 | 상태 | 담당 |
|---|---|---|---|---|---|---|---|---|
${defects.map((d) => { const t = describeStep(d.sc.steps[d.d.step - 1], d.d.step - 1); return `| ${d.id} | ${d.sev} | ${d.sc.meta.id} | ${d.d.step} | ${d.d.std} | ${esc(t.act)} → ${esc(d.d.message.slice(0, 80))} | [보기](${link(d.doc)}) | 신규 | |`; }).join('\n') || '| - | | | | | 결함 없음 | | | |'}
`);
  return dir;
}

export function prevPerf(st: State, id: string, currentRound: string) {
  const h = (st.cases[id]?.history ?? []).filter((x) => x.round !== currentRound && x.perf?.length);
  return h.length ? h[h.length - 1].perf : undefined;
}

// ===================== 수행이력 =====================
export function writeRunRecord(rc: RoundCtx, sel: Selection, results: { sc: Scenario; cr: CaseResult }[], cmd: string, defects: number) {
  const dir = path.join(PATHS.runHistory, rc.folder);
  ensureDir(dir);
  const resDir = path.join(PATHS.roundResults, rc.folder);
  fs.writeFileSync(path.join(dir, '수행기록.md'), `# 수행기록 — ${rc.id}

| 항목 | 내용 |
|---|---|
| 회차 | ${rc.id} |
| 수행 일시 | ${fmt(rc.at)} (소요 ${(rc.durationMs / 1000).toFixed(1)}초) |
| 수행 방식 | ${rc.mode} ${MODE_DESC[rc.mode] ?? ''} |
| 수행 사유 | ${esc(rc.label) || '-'} |
| 수행자 | ${process.env.RUN_BY || '에이전트'} |
| 명령 | \`${cmd}\` |
| 실행 환경 | ${os.type()} ${os.release()} · Node ${process.version} · Playwright ${rc.pwVersion} |
| 대상 시스템 | ${ENV.eaUrl ? new URL(ENV.eaUrl).origin : '-'} |
| 결과 | [테스트결과서](${rel(dir, path.join(resDir, '테스트결과서.md'))}) |

## 1. 실행 대상 (${sel.run.length}건)
| 케이스 | 시나리오 버전 | 해시 | 선정 사유 | 결과 | 결함 |
|---|---|---|---|---|---|
${sel.run.map((p) => { const r = results.find((x) => x.sc.meta.id === p.sc.meta.id); return `| ${p.sc.meta.id} ${esc(p.sc.meta.title)} | v${ver(p.sc.meta.version)} | ${scenarioHash(p.sc)} | ${p.reason} | ${r ? r.cr.status : '-'} | ${r?.cr.defects.length || '-'} |`; }).join('\n') || '| - | | | | | |'}

## 2. 제외 (${sel.excluded.length}건)
| 케이스 | 사유 |
|---|---|
${sel.excluded.map((p) => `| ${p.sc.meta.id} ${esc(p.sc.meta.title)} | ${esc(p.reason)} |`).join('\n') || '| - | |'}

## 3. 경고
${sel.warnings.length ? sel.warnings.map((w) => `- ⚠️ ${w}`).join('\n') : '- 없음'}

## 4. 결과 요약
- 통과 ${results.filter((r) => r.cr.status === 'PASS').length} / 실패 ${results.filter((r) => r.cr.status === 'FAIL').length} / 실행 중 제외 ${results.filter((r) => r.cr.status === 'SKIP').length} · 결함 ${defects}건

## 5. 특이사항 (수행자 기록)
-
`);
}

export const MODE_DESC: Record<string, string> = { 재수행: '(신규·실패·변경 케이스만)', 전수: '(성공 케이스 포함 전체)', 지정: '(지정 케이스)', 미수행: '(한 번도 수행하지 않은 케이스만)', 재결함테스트: '(직전 실패 케이스만 — 결함 조치 확인)' };

export function writeRunIndex(st: State) {
  ensureDir(PATHS.runHistory);
  fs.writeFileSync(path.join(PATHS.runHistory, 'README.md'), `# 수행이력

회차별 수행 기록입니다. \`npm run round\` 가 회차마다 자동으로 추가합니다. 상태 파일: \`_state.json\` (케이스별 최근 결과·버전·해시)

| 회차 | 일시 | 방식 | 사유 | 실행 | 통과 | 실패 | 제외 | 결함 | 수행기록 | 결과서 |
|---|---|---|---|---|---|---|---|---|---|---|
${[...st.rounds].reverse().map((r) => `| ${r.id} | ${fmt(r.at)} | ${r.mode} | ${esc(r.label) || '-'} | ${r.selected} | ${r.pass} | ${r.fail} | ${r.skip} | ${r.defects} | [보기](${r.folder}/수행기록.md) | [보기](${rel(PATHS.runHistory, path.join(PATHS.roundResults, r.folder, '테스트결과서.md'))}) |`).join('\n') || '| - | | | | | | | | | | |'}
`);
}

// ===================== 전체 테스트 목록 =====================
/** 영역 이름은 시나리오 area(예: C_상신보관함)의 '_' 뒤 이름을 쓴다. area 가 없을 때만 아래 기본값 */
const AREA_NAMES: Record<string, string> = { S: '화면 스모크(탐색 생성)' };
export function readStdNames(): Map<string, string> {
  const f = path.join(PROJECT_ROOT, '01_테스트계획', '02_표준테스트항목', 'UIUX_표준테스트항목.md');
  const m = new Map<string, string>();
  if (fs.existsSync(f)) for (const x of fs.readFileSync(f, 'utf8').matchAll(/^\| (UX-[A-Z]-\d\d) \| ([^|]+) \|/gm)) m.set(x[1], x[2].trim());
  return m;
}

export function writeCatalog(list: Scenario[], st: State) {
  const root = PATHS.catalogDir;
  ensureDir(root);
  // UI/UX 시나리오는 영역 문자(A~H), 업무테스트(BT-EA)는 업무프로세스(BP01~)로 묶는다
  const areaOf = (s: Scenario) => (s.meta.id.startsWith('UC-') ? 'UC' : /^(BT|EX)-/.test(s.meta.id) ? (s.meta.process ?? 'BP') : (s.meta.area ?? path.basename(path.dirname(s.file))).charAt(0));
  const rank = (a: string) => (a === 'UC' ? 2 : a.startsWith('BP') ? 1 : 0);
  const areas = [...new Set(list.map(areaOf))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  AREA_NAMES.UC = 'UC단위테스트 · 보고용 (사용자가 UC단위테스트로 지시할 때 수행)';
  for (const s of list) {
    if (s.meta.id.startsWith('UC-')) continue;
    const a = s.meta.area ?? path.basename(path.dirname(s.file));
    const bp = a.match(/^(BP\d{2})_(.+)$/);
    if (bp) { if (!AREA_NAMES[bp[1]]) AREA_NAMES[bp[1]] = `${s.meta.id.startsWith('EX-') ? '확장테스트 · 기본 수행 이후' : '업무테스트'} · ${bp[2].replace(/_/g, ' ')}`; continue; }
    const m = a.match(/^[A-Z]_(.+)$/); if (m && !AREA_NAMES[a.charAt(0)]) AREA_NAMES[a.charAt(0)] = m[1].replace(/_/g, ' ');
  }
  const stdNames = readStdNames();
  const res = (id: string) => { const c = st.cases[id]; return c?.lastResult ? `${c.lastResult === 'PASS' ? '✅' : c.lastResult === 'FAIL' ? '❌' : '⏭'} ${c.lastRound}` : '미수행'; };
  const cnt = (f: (s: Scenario) => boolean) => list.filter(f).length;

  const mind = ['```mermaid', 'mindmap', '  root((전자결재 테스트))'];
  for (const a of areas) {
    mind.push(`    ${a}[${a} ${AREA_NAMES[a] ?? ''}]`);
    const inArea = list.filter((x) => areaOf(x) === a);
    if (inArea.some((x) => x.meta.id.startsWith('EX-'))) { mind.push(`      ${a}EX(확장테스트 ${inArea.length}건)`); continue; }
    if (a === 'UC') { for (const l of [...new Set(inArea.map((x) => x.meta.uc?.l1 ?? '-'))]) mind.push(`      UC${[...l].map((c) => c.charCodeAt(0).toString(36)).join('')}(${l.replace(/[()[\]{}/]/g, ' ')} ${inArea.filter((x) => (x.meta.uc?.l1 ?? '-') === l).length}건)`); continue; }
    for (const s of inArea) mind.push(`      ${s.meta.id.replace(/-/g, '')}(${s.meta.id.slice(0, 2)}${s.meta.id.slice(-3)} ${s.meta.title.replace(/[()[\]{}]/g, ' ').slice(0, 22)})`);
  }
  mind.push('```');

  const tables = areas.map((a) => `### ${a}. ${AREA_NAMES[a] ?? ''}
| ID | 케이스 | 사용자 | 유형 | 우선순위 | 표준항목 | 상태 | 버전 | 최근 결과 |
|---|---|---|---|---|---|---|---|---|
${list.filter((x) => areaOf(x) === a).map((s) => `| [${s.meta.id}](${rel(root, s.file)}) | ${s.meta.case_type ? `[${s.meta.case_type}] ` : ''}${esc(s.meta.title)} | ${s.meta.actor ?? '-'} | ${s.meta.type ?? '자동'}${s.meta.data_change ? ' ⚠️데이터변경' : ''} | ${s.meta.priority ?? '-'} | ${(s.meta.std_items ?? []).join(', ')} | ${s.meta.status ?? 'ready'} | v${ver(s.meta.version)} | ${res(s.meta.id)} |`).join('\n')}`).join('\n\n');

  const cover = [...stdNames.entries()].map(([id, name]) => {
    const cs = list.filter((s) => (s.meta.std_items ?? []).includes(id)).map((s) => s.meta.id);
    return `| ${id} | ${esc(name)} | ${cs.join(', ') || '**미대응**'} |`;
  });
  const uncovered = [...stdNames.keys()].filter((id) => !list.some((s) => (s.meta.std_items ?? []).includes(id)));

  fs.writeFileSync(path.join(root, '00_전체테스트목록.md'), `# 전체 테스트 목록

> 이 문서는 \`npm run docs\` 로 시나리오 파일에서 자동 생성됩니다. 직접 고치지 말고 시나리오 파일을 고칩니다.
> 업무 흐름과 도식은 [01_업무플로우.md](01_업무플로우.md) 를 봅니다.

## 1. 요약
| 전체 | 자동 | 반자동 | 수동 | 실행 가능(ready) | 셀렉터 미확정(draft) | 데이터 변경 | ✅ 최근 통과 | ❌ 최근 실패 | 미수행 |
|---|---|---|---|---|---|---|---|---|---|
| ${list.length} | ${cnt((s) => (s.meta.type ?? '자동') === '자동')} | ${cnt((s) => s.meta.type === '반자동')} | ${cnt((s) => s.meta.type === '수동')} | ${cnt((s) => (s.meta.status ?? 'ready') === 'ready')} | ${cnt((s) => s.meta.status === 'draft')} | ${cnt((s) => !!s.meta.data_change)} | ${cnt((s) => st.cases[s.meta.id]?.lastResult === 'PASS')} | ${cnt((s) => st.cases[s.meta.id]?.lastResult === 'FAIL')} | ${cnt((s) => !st.cases[s.meta.id]?.lastResult)} |

## 2. 구성도
${mind.join('\n')}

## 3. 영역별 케이스
${tables}

## 4. 표준항목 대응표 (${stdNames.size - uncovered.length}/${stdNames.size} 대응)
${uncovered.length ? `미대응: ${uncovered.join(', ')}\n\n` : ''}| 표준항목 | 항목명 | 대응 케이스 |
|---|---|---|
${cover.join('\n')}
`);
}
