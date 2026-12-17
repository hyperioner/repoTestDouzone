/** Playwright JSON 결과 → 케이스별 결과 구조 */
import fs from 'node:fs';
import type { Defect } from './runner.js';

export type StepStatus = 'PASS' | 'FAIL' | 'MANUAL' | 'OPTIONAL_FAIL' | 'NOT_RUN';
export interface StepResult { no: number; status: StepStatus; ms: number; msg: string }
export interface CaseResult {
  id: string; title: string; file: string; project: string;
  status: 'PASS' | 'FAIL' | 'SKIP'; skipReason: string; durationMs: number;
  version: string; hash: string; screen: string; priority: string; stdItems: string[];
  steps: StepResult[]; defects: Defect[];
  perf: { target: string; ms: number; budget: number }[];
  a11yMinor: string; focusChain: string; focusObscured: string; infos: string[]; errors: string[];
  stdResults: { id: string; pass: boolean; step: number }[];
  /** 화면 증적 이미지 (screenshot 단계·결함 캡처·종료 화면). 경로는 test-results 아래 → 회차 마감 시 복사해야 한다 */
  shots: { name: string; path: string }[];
  /** 랜덤 배정된 테스트 계정 역할 (예: "기안자=hailey, 결재자1=jsp") */
  roles: string;
  /** 결함은 아니지만 판정 단계에서 관찰한 내용 (단계 번호 · 내용) — 콘솔 브라우저 알림·백그라운드 4xx 등 */
  observations: { step: number; msg: string }[];
}

type Ann = { type: string; description?: string };

export function parseResults(jsonPath: string): { cases: CaseResult[]; startTime: string; durationMs: number; pwVersion: string } {
  const json = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const cases: CaseResult[] = [];
  (function walk(suites: any[]) {
    for (const s of suites ?? []) {
      for (const spec of s.specs ?? []) for (const t of spec.tests ?? []) {
        const r = t.results?.[t.results.length - 1] ?? {};
        const seen = new Set<string>();
        const anns: Ann[] = [...(t.annotations ?? []), ...(r.annotations ?? [])]
          .filter((a: Ann) => { const k = `${a.type}|${a.description}`; if (seen.has(k)) return false; seen.add(k); return true; });
        const get = (k: string) => anns.find((a) => a.type === k)?.description ?? '';
        const all = (k: string) => anns.filter((a) => a.type === k).map((a) => a.description ?? '');
        const skipped = t.status === 'skipped' || r.status === 'skipped';
        const steps: StepResult[] = all('step').map((d) => {
          const [no, status, ms, ...msg] = d.split('|');
          return { no: Number(no), status: status as StepStatus, ms: Number(ms), msg: msg.join('|') };
        });
        cases.push({
          id: get('case') || spec.title.split(' ')[0], title: spec.title, file: get('file') || spec.file, project: t.projectName ?? '',
          status: skipped ? 'SKIP' : (t.status === 'expected' || t.status === 'flaky') ? 'PASS' : 'FAIL',
          skipReason: all('skip').join('; '),
          durationMs: r.duration ?? 0, version: get('version') || '1.0', hash: get('hash'),
          screen: get('screen'), priority: get('priority') || 'Medium', stdItems: get('std_items').split(',').filter(Boolean),
          steps, defects: all('defect').map((d) => JSON.parse(d) as Defect),
          perf: all('perf').map((d) => { const [target, ms, b] = d.split('|'); return { target, ms: parseInt(ms, 10), budget: parseInt(b.replace(/\D/g, ''), 10) }; }),
          a11yMinor: all('a11y-minor').join(', '), focusChain: all('focus-chain').join(' / '), focusObscured: all('focus-obscured').join(', '),
          infos: all('info'),
          errors: (r.errors ?? []).map((e: any) => String(e.message ?? '').replace(/\u001b\[\d+m/g, '').split('\n')[0]),
          stdResults: all('std').map((d) => { const [id, res, step] = d.split('|'); return { id, pass: res === 'PASS', step: Number(step) }; }),
          roles: get('roles'),
          observations: all('observe').map((d) => { const [no, ...m] = d.split('|'); return { step: Number(no), msg: m.join('|') }; }),
          shots: (r.attachments ?? []).filter((a: any) => a.contentType === 'image/png' && a.path && fs.existsSync(a.path))
            .map((a: any) => ({ name: String(a.name).replace(/\.png$/i, ''), path: String(a.path) })),
        });
      }
      walk(s.suites);
    }
  })(json.suites);
  return { cases, startTime: json.stats?.startTime ?? new Date().toISOString(), durationMs: json.stats?.duration ?? 0, pwVersion: json.config?.version ?? '' };
}
