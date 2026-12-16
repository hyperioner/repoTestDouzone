/**
 * 출력물 패키지 (05_출력/<회차폴더>/)
 *  - 테스트보고서.md : 사용자·결함조치자용 단일 보고서 (전체 수행 목록, 결함 건수·요약, 관련문서)
 *  - 케이스/<케이스ID>_성공.md | <케이스ID>_결함.md : 케이스별 성공/결함 문서 (케이스별 문서를 복사, 링크 재작성)
 *  - 케이스/증적/ : 결함 캡처 이미지
 *  - 05_출력/README.md : 회차 목록
 * 04_테스트결과(작업용 원본)와 달리, 이 폴더만 전달하면 결과를 확인·조치할 수 있도록 구성한다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ensureDir } from './env.js';
import { describeStep } from './scenario.js';
import type { Scenario } from './types.js';
import type { CaseResult } from './results.js';
import type { Selection, State } from './state.js';
import type { RoundCtx, DefectRow, Sev } from './docs.js';

const esc = (s: string) => (s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const rel = (from: string, to: string) => path.relative(from, to).replace(/\\/g, '/');
const fmt = (iso: string) => { const d = new Date(iso); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };

/**
 * md 문서를 다른 폴더로 복사하면서 상대 링크를 새 위치 기준으로 바꾼다.
 * 이미지(png/jpg 등)는 함께 복사해 <dstDir>/증적/ 아래에 둔다.
 */
export function exportDoc(src: string, dstDir: string, dstName: string): string {
  const srcDir = path.dirname(src);
  ensureDir(dstDir);
  const text = fs.readFileSync(src, 'utf8').replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (m, bang, label, target) => {
    if (/^(https?:|mailto:|#)/.test(target)) return m;
    const abs = path.resolve(srcDir, decodeURI(target));
    if (/\.(png|jpe?g|gif|webp)$/i.test(abs)) {
      if (!fs.existsSync(abs)) return m;
      const ev = path.join(dstDir, '증적');
      ensureDir(ev);
      fs.copyFileSync(abs, path.join(ev, path.basename(abs)));
      return `${bang}[${label}](증적/${path.basename(abs)})`;
    }
    return `${bang}[${label}](${rel(dstDir, abs)})`;
  });
  const out = path.join(dstDir, dstName);
  fs.writeFileSync(out, text);
  return out;
}

type Row = { sc: Scenario; cr: CaseResult; doc: string };

export function writeOutputPackage(rc: RoundCtx, sel: Selection, results: Row[], defects: DefectRow[], st: State) {
  const dir = path.join(PATHS.output, rc.folder);
  const caseOut = path.join(dir, '케이스');
  fs.rmSync(dir, { recursive: true, force: true }); // 재생성 시 이전 산출물 정리
  ensureDir(caseOut);

  // 1) 케이스별 성공/결함 문서 복사
  const outDoc = new Map<string, string>();
  for (const r of results) {
    if (!r.doc || !fs.existsSync(r.doc)) continue;
    const name = `${r.sc.meta.id}_${r.cr.status === 'PASS' ? '성공' : '결함'}.md`;
    outDoc.set(r.sc.meta.id, exportDoc(r.doc, caseOut, name));
  }
  const link = (id: string) => { const p = outDoc.get(id); return p ? `[${path.basename(p)}](${rel(dir, p)})` : '-'; };

  const pass = results.filter((r) => r.cr.status === 'PASS');
  const fail = results.filter((r) => r.cr.status === 'FAIL');
  const skip = results.filter((r) => r.cr.status === 'SKIP');
  const executed = pass.length + fail.length;
  const rate = executed ? ((pass.length / executed) * 100).toFixed(1) : '0.0';
  const sevN = (s: Sev) => defects.filter((d) => d.sev === s).length;
  const exitOk = skip.length === 0 && Number(rate) >= 95 && sevN('상') === 0;
  const reasonOf = (id: string) => sel.run.find((x) => x.sc.meta.id === id)?.reason ?? '-';
  const mark = (s: string) => (s === 'PASS' ? '✅ 성공' : s === 'FAIL' ? '❌ 결함' : '⏭ 미실행');

  // 2) 전체 수행 목록 (실행 + 제외)
  const runRows = results.map((r, i) => `| ${i + 1} | ${r.sc.meta.id} | ${esc(r.sc.meta.title)} | ${esc(r.sc.meta.screen ?? '-')} | ${esc(reasonOf(r.sc.meta.id))} | ${mark(r.cr.status)}${r.cr.status === 'SKIP' ? ` (${esc(r.cr.skipReason.slice(0, 40))})` : ''} | ${r.cr.defects.length || '-'} | ${link(r.sc.meta.id)} |`);
  const exRows = sel.excluded.map((e, i) => {
    const cs = st.cases[e.sc.meta.id];
    const prev = cs?.lastRound ? `${cs.lastRound} ${cs.lastResult}` : '-';
    return `| ${i + 1} | ${e.sc.meta.id} | ${esc(e.sc.meta.title)} | ${esc(e.reason)} | ${prev} |`;
  });

  // 3) 결함 요약 (결함조치자용)
  const defRows = defects.map((d) => {
    const t = describeStep(d.sc.steps[d.d.step - 1], d.d.step - 1);
    return `| ${d.id} | ${d.sev} | ${d.sc.meta.id} ${esc(d.sc.meta.title)} | ${d.d.step}단계: ${esc(t.act)} | ${esc(t.expect || t.judge)} | ${esc(d.d.message.slice(0, 100))} | ${link(d.sc.meta.id)} | 신규 | |`;
  });

  const fixed = pass.filter((r) => { const h = st.cases[r.sc.meta.id]?.history ?? []; return h.length >= 2 && h[h.length - 2].result === 'FAIL'; });

  fs.writeFileSync(path.join(dir, '테스트보고서.md'), `# 전자결재 UI/UX 테스트 보고서 — ${rc.id}

| 항목 | 내용 |
|---|---|
| 회차 | **${rc.id}** (${rc.mode}${rc.label ? ` · ${esc(rc.label)}` : ''}) |
| 수행 일시 | ${fmt(rc.at)} · 소요 ${(rc.durationMs / 1000).toFixed(1)}초 |
| 대상 | 실행 ${sel.run.length}건 / 제외 ${sel.excluded.length}건 (전체 ${sel.run.length + sel.excluded.length}건) |
| 판정 | **${exitOk ? '종료기준 충족' : '종료기준 미충족'}** — 기준: 미실행 0건, 통과율 95% 이상, 심각도 '상' 결함 0건 |

## 1. 결과 요약
| 실행 | ✅ 성공 | ❌ 결함 케이스 | ⏭ 미실행 | 통과율 | 결함 건수 | 상 | 중 | 하 |
|---|---|---|---|---|---|---|---|---|
| ${results.length} | ${pass.length} | ${fail.length} | ${skip.length} | ${rate}% | **${defects.length}** | ${sevN('상')} | ${sevN('중')} | ${sevN('하')} |

${fixed.length ? `**이전 회차 결함 조치 확인**: ${fixed.map((r) => r.sc.meta.id).join(', ')} (재테스트 성공)\n` : ''}
## 2. 결함 목록 (결함조치자 확인용)
> 결함마다 **케이스 결함 문서**에 사용자가 화면을 시작해 결함을 만나기까지의 흐름, 재현 절차, 캡처, 조치 요청이 있습니다.
> 조치 후 결함 문서의 "처리 이력"에 조치완료를 기록하면 다음 회차에서 자동 재테스트됩니다.

| 결함ID | 심각도 | 케이스 | 발생 위치 | 기대 결과 | 실제 결과(요약) | 관련문서 | 상태 | 담당 |
|---|---|---|---|---|---|---|---|---|
${defRows.join('\n') || '| - | | | | | 결함 없음 | | | |'}

> 심각도 — **상**: 화면 진입·동작 불가, 접근성 critical / **중**: 기대 결과 불일치, 성능·오류, 접근성 serious / **하**: 외관·잘림·시각 차이

## 3. 전체 테스트 수행 목록
### 3.1 이번 회차 실행 (${results.length}건)
| No | 케이스 | 제목 | 화면 | 선정 사유 | 결과 | 결함 | 관련문서 |
|---|---|---|---|---|---|---|---|
${runRows.join('\n') || '| - | | | | | | | |'}

### 3.2 이번 회차 제외 (${sel.excluded.length}건)
| No | 케이스 | 제목 | 제외 사유 | 직전 결과 |
|---|---|---|---|---|
${exRows.join('\n') || '| - | | | | |'}

## 4. 관련문서
| 구분 | 문서 |
|---|---|
| 케이스별 성공 문서 | ${pass.map((r) => link(r.sc.meta.id)).join(', ') || '-'} |
| 케이스별 결함 문서 | ${fail.map((r) => link(r.sc.meta.id)).join(', ') || '-'} |
| 회차 상세(작업 원본) | [테스트결과서](${rel(dir, path.join(PATHS.roundResults, rc.folder, '테스트결과서.md'))}) · [결함내역서](${rel(dir, path.join(PATHS.roundResults, rc.folder, '결함내역서.md'))}) · [성공분석보고서](${rel(dir, path.join(PATHS.roundResults, rc.folder, '성공분석보고서.md'))}) |
| 수행 기록 | [수행기록.md](${rel(dir, path.join(PATHS.runHistory, rc.folder, '수행기록.md'))}) |
| 전체 테스트 목록 | [00_전체테스트목록.md](${rel(dir, path.join(PATHS.catalogDir, '00_전체테스트목록.md'))}) |

## 5. 확인 방법
- **사용자**: 1장 요약 → 3장 수행 목록에서 케이스별 결과와 관련문서를 확인합니다.
- **결함조치자**: 2장 결함 목록의 관련문서(결함 문서)를 열어 재현 절차대로 확인 → 조치 → 처리 이력 기록.
- **재테스트**: \`npm run round\` (직전 결함 케이스는 자동 포함) 또는 \`npm run round -- --cases <케이스ID>\`
`);

  writeOutputIndex();
  return dir;
}

export function writeOutputIndex() {
  ensureDir(PATHS.output);
  const rounds = fs.readdirSync(PATHS.output, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^R\d{3}_/.test(d.name)).map((d) => d.name).sort().reverse();
  fs.writeFileSync(path.join(PATHS.output, 'README.md'), `# 05_출력 — 회차별 테스트 출력물

테스트 회차(\`npm run round\`)가 끝나면 회차마다 폴더가 생성됩니다. 이 폴더만 전달하면 결과 확인과 결함 조치가 가능합니다.

| 파일 | 내용 |
|---|---|
| \`<회차>/테스트보고서.md\` | 전체 수행 목록, 결함 건수, 결함 요약, 관련문서 |
| \`<회차>/케이스/<케이스ID>_성공.md\` | 케이스별 성공 문서 (검증 범위, 단계 내역, 측정값) |
| \`<회차>/케이스/<케이스ID>_결함.md\` | 케이스별 결함 문서 (사용자 수행 흐름, 재현 절차, 조치 요청) |
| \`<회차>/케이스/증적/\` | 결함 캡처 |

## 회차 목록
| 회차 폴더 | 보고서 |
|---|---|
${rounds.map((r) => `| ${r} | [테스트보고서](${r}/테스트보고서.md) |`).join('\n') || '| - | 아직 수행된 회차가 없습니다 |'}
`);
}
