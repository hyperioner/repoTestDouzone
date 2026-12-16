/**
 * Playwright JSON 결과 → 테스트결과서 / 결함내역서 (MD)
 *  입력 : 04_테스트결과/03_증적/results.json (또는 인자로 경로 지정)
 *  출력 : 04_테스트결과/01_결과서/테스트결과서_YYYYMMDD_HHmm.md
 *         04_테스트결과/02_결함내역/결함내역서_YYYYMMDD_HHmm.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, ROOT, ensureDir } from './env.js';

type Ann = { type: string; description?: string };
interface Row {
  title: string; file: string; status: 'PASS' | 'FAIL' | 'SKIP'; durationMs: number;
  screen: string; priority: string; stdItems: string[]; anns: Ann[]; errors: string[]; project: string;
}

const input = process.argv[2] ? path.resolve(process.argv[2]) : path.join(PATHS.results, '03_증적', 'results.json');
const outRoot = process.env.REPORT_OUT ? path.resolve(process.env.REPORT_OUT) : PATHS.results;
if (!fs.existsSync(input)) { console.error(`결과 파일이 없습니다: ${input} (먼저 npm test 실행)`); process.exit(1); }
const json = JSON.parse(fs.readFileSync(input, 'utf8'));

const rows: Row[] = [];
(function walk(suites: any[]) {
  for (const s of suites ?? []) {
    for (const spec of s.specs ?? []) for (const t of spec.tests ?? []) {
      const r = t.results?.[t.results.length - 1] ?? {};
      const anns: Ann[] = [...(t.annotations ?? []), ...(r.annotations ?? [])];
      const seen = new Set<string>();
      const uniq = anns.filter((a) => { const k = `${a.type}|${a.description}`; if (seen.has(k)) return false; seen.add(k); return true; });
      const get = (k: string) => uniq.find((a) => a.type === k)?.description ?? '';
      rows.push({
        title: spec.title, file: get('file') || spec.file, project: t.projectName ?? '',
        status: t.status === 'skipped' || r.status === 'skipped' ? 'SKIP' : (t.status === 'expected' || t.status === 'flaky') ? 'PASS' : 'FAIL',
        durationMs: r.duration ?? 0, screen: get('screen'), priority: get('priority') || 'Medium',
        stdItems: get('std_items').split(',').filter(Boolean), anns: uniq,
        errors: (r.errors ?? []).map((e: any) => String(e.message ?? '').replace(/\u001b\[\d+m/g, '').split('\n')[0]),
      });
    }
    walk(s.suites);
  }
})(json.suites);

const now = new Date();
const pad = (n: number) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
const day = stamp.slice(0, 8);
const esc = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const rel = (p: string) => path.relative(path.join(outRoot, '02_결함내역'), p).replace(/\\/g, '/');

// 결함 캡처를 test-results(실행 시 초기화됨)에서 03_증적/defects/<stamp>/ 로 복사해 보존
const evDir = path.join(outRoot, '03_증적', 'defects', stamp);
let evSeq = 0;
function keepEvidence(src?: string): string {
  if (!src || !fs.existsSync(src)) return '-';
  ensureDir(evDir);
  const dst = path.join(evDir, `${String(++evSeq).padStart(3, '0')}_${path.basename(src)}`);
  fs.copyFileSync(src, dst);
  return rel(dst);
}

// ===== 결함 =====
interface Def { id: string; sev: '상' | '중' | '하'; screen: string; scenario: string; std: string; step: string; summary: string; detail: string; evidence: string }
const defects: Def[] = [];
const severity = (std: string, action: string, msg: string): Def['sev'] => {
  if (/critical/.test(msg) || ['goto', 'click', 'clickText', 'popup', 'fill'].includes(action)) return '상';
  if (/^UX-(P|N|F|E)/.test(std) || /serious/.test(msg)) return '중';
  return '하';
};
for (const r of rows) {
  for (const a of r.anns.filter((x) => x.type === 'defect')) {
    const d = JSON.parse(a.description!);
    defects.push({
      id: '', sev: severity(d.std, d.action, d.message), screen: r.screen, scenario: r.title, std: d.std,
      step: `${d.step} ${d.action}`, summary: `${d.desc || d.action} 실패`, detail: d.message,
      evidence: keepEvidence(d.screenshot),
    });
  }
  for (const a of r.anns.filter((x) => x.type === 'a11y-minor')) {
    defects.push({ id: '', sev: '하', screen: r.screen, scenario: r.title, std: 'UX-A-15', step: 'a11y', summary: '접근성 경미 위반(moderate/minor)', detail: a.description!, evidence: '-' });
  }
  if (r.status === 'FAIL' && !r.anns.some((x) => x.type === 'defect')) {
    defects.push({ id: '', sev: '상', screen: r.screen, scenario: r.title, std: '-', step: '-', summary: '시나리오 실행 오류', detail: r.errors.join(' / '), evidence: '-' });
  }
}
const order = { 상: 0, 중: 1, 하: 2 };
defects.sort((a, b) => order[a.sev] - order[b.sev]).forEach((d, i) => (d.id = `DEF-${day}-${String(i + 1).padStart(3, '0')}`));

// ===== 표준항목별 집계 =====
const std = new Map<string, { pass: number; fail: number }>();
for (const r of rows) for (const a of r.anns.filter((x) => x.type === 'std')) {
  const [id, res] = a.description!.split('|');
  const v = std.get(id) ?? { pass: 0, fail: 0 };
  res === 'PASS' ? v.pass++ : v.fail++;
  std.set(id, v);
}

const total = rows.length, pass = rows.filter((r) => r.status === 'PASS').length;
const fail = rows.filter((r) => r.status === 'FAIL').length, skip = rows.filter((r) => r.status === 'SKIP').length;
const rate = total - skip ? ((pass / (total - skip)) * 100).toFixed(1) : '0.0';
const sevCount = (s: string) => defects.filter((d) => d.sev === s).length;
// 종료기준: 01_계획서 5.3 — 실행률 100%, 통과율 ≥ 95%, '상' 결함 0건
// data_change 시나리오의 의도적 제외는 실행률 계산에서 뺀다 (형식 오류·기타 SKIP 만 미실행으로 본다)
const intendedSkip = rows.filter((r) => r.status === 'SKIP' && r.anns.some((a) => a.type === 'skip' && /데이터 변경/.test(a.description ?? ''))).length;
const unexpectedSkip = skip - intendedSkip;
const exitOk = unexpectedSkip === 0 && Number(rate) >= 95 && sevCount('상') === 0;

const result = `# 테스트결과서 — 더존ERP 전자결재 UI/UX

| 항목 | 내용 |
|---|---|
| 문서ID | TR-EA-${stamp} |
| 실행일시 | ${json.stats?.startTime ?? now.toISOString()} |
| 소요시간 | ${((json.stats?.duration ?? 0) / 1000).toFixed(1)}초 |
| 실행 환경 | Playwright ${json.config?.version ?? ''} / ${[...new Set(rows.map((r) => r.project))].join(', ')} |
| 원본 결과 | 03_증적/results.json, 03_증적/html-report/index.html |

## 1. 요약
| 전체 | 통과 | 실패 | 제외(의도/기타) | 통과율 | 결함(상/중/하) | 종료기준 충족 |
|---|---|---|---|---|---|---|
| ${total} | ${pass} | ${fail} | ${skip} (${intendedSkip}/${unexpectedSkip}) | ${rate}% | ${sevCount('상')} / ${sevCount('중')} / ${sevCount('하')} | ${exitOk ? '충족' : '미충족'} |

> 종료기준: 실행률 100%(data_change 의도 제외 외 SKIP 0건), 통과율 95% 이상, 심각도 '상' 결함 0건 (테스트계획서 5.3)

## 2. 시나리오별 결과
| No | 시나리오 | 화면 | 우선순위 | 결과 | 소요(초) | 비고 |
|---|---|---|---|---|---|---|
${rows.map((r, i) => `| ${i + 1} | ${esc(r.title)} | ${r.screen} | ${r.priority} | ${r.status === 'PASS' ? '✅ PASS' : r.status === 'FAIL' ? '❌ FAIL' : '⏭ SKIP'} | ${(r.durationMs / 1000).toFixed(1)} | ${esc(r.anns.filter((a) => a.type === 'skip' || a.type === 'info').map((a) => a.description ?? '').join('; ').slice(0, 120))} |`).join('\n')}

## 3. 표준항목별 결과
| 표준항목 | 통과 | 실패 | 판정 |
|---|---|---|---|
${[...std.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, v]) => `| ${id} | ${v.pass} | ${v.fail} | ${v.fail ? 'FAIL' : 'PASS'} |`).join('\n') || '| - | | | |'}

## 4. 성능 측정 (UX-P-01)
| 시나리오 | 측정 대상 | 소요 | 허용 |
|---|---|---|---|
${rows.flatMap((r) => r.anns.filter((a) => a.type === 'perf').map((a) => { const [t, ms, b] = a.description!.split('|'); return `| ${esc(r.title)} | ${esc(t)} | ${ms} | ${b.replace('budget ', '')} |`; })).join('\n') || '| - | | | |'}

## 5. 키보드 초점 순회 (UX-A-05/06, 반자동 — 검토자 판정)
${rows.flatMap((r) => r.anns.filter((a) => a.type === 'focus-chain').map((a) => `- **${esc(r.title)}**: ${a.description}`)).join('\n') || '- 해당 없음'}

## 6. 수동 평가 항목 (자동화 대상 외)
UX-H-01~10(휴리스틱), UX-A-04/07/12, UX-L-06, UX-F-06 은 \`01_테스트계획/04_템플릿/T05_휴리스틱평가표.md\` 로 별도 평가 후 본 결과서에 첨부합니다.

## 7. 결함 요약
결함 ${defects.length}건 → [결함내역서](../02_결함내역/결함내역서_${stamp}.md)
`;

const defectDoc = `# 결함내역서 — 더존ERP 전자결재 UI/UX

| 항목 | 내용 |
|---|---|
| 문서ID | DR-EA-${stamp} |
| 관련 결과서 | [TR-EA-${stamp}](../01_결과서/테스트결과서_${stamp}.md) |
| 결함 수 | ${defects.length}건 (상 ${sevCount('상')} / 중 ${sevCount('중')} / 하 ${sevCount('하')}) |

> 심각도: **상** 업무 진행 불가·화면 진입 실패·접근성 critical / **중** 성능·오류·기능 이상·접근성 serious / **하** 외관·잘림·경미한 접근성
> 상태: 신규 → 확인 → 조치중 → 조치완료 → 재테스트 완료 (재테스트 시 상태 열 갱신)

| 결함ID | 심각도 | 화면 | 시나리오 | 표준항목 | 단계 | 결함 요약 | 상세 | 증적 | 상태 | 담당 |
|---|---|---|---|---|---|---|---|---|---|---|
${defects.map((d) => `| ${d.id} | ${d.sev} | ${d.screen} | ${esc(d.scenario)} | ${d.std} | ${esc(d.step)} | ${esc(d.summary)} | ${esc(d.detail.slice(0, 300))} | ${d.evidence === '-' ? '-' : `[캡처](${d.evidence})`} | 신규 | |`).join('\n') || '| - | | | | | | 결함 없음 | | | | |'}
`;

ensureDir(path.join(outRoot, '01_결과서')); ensureDir(path.join(outRoot, '02_결함내역'));
fs.writeFileSync(path.join(outRoot, '01_결과서', `테스트결과서_${stamp}.md`), result);
fs.writeFileSync(path.join(outRoot, '02_결함내역', `결함내역서_${stamp}.md`), defectDoc);
console.log(`결과서/결함내역서 생성: ${stamp} (전체 ${total}, 통과 ${pass}, 실패 ${fail}, 제외 ${skip}, 결함 ${defects.length})`);
void ROOT;
