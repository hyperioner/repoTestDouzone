/**
 * 테스트 시나리오 MD 파서 · 검증 · 문서 동기화
 * 형식: YAML front matter(---) + 사람용 본문 + ```yaml steps 블록
 *  - 본문의 <!-- AUTO:STEPS --> / <!-- AUTO:FLOW --> 구간은 steps 로부터 자동 생성 (npm run docs)
 * 형식 상세: 01_테스트계획/04_템플릿/T02_테스트시나리오_템플릿.md, T03_실행단계_레퍼런스.md
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { load } from 'js-yaml';
import type { Scenario, Step } from './types.js';

export const ACTIONS: Record<string, { kind: 'action' | 'check' | 'manual'; needs?: (keyof Step)[] }> = {
  goto: { kind: 'action', needs: ['target'] },
  goBack: { kind: 'action' },
  click: { kind: 'action', needs: ['target'] },
  clickText: { kind: 'action', needs: ['target'] },
  dblclick: { kind: 'action', needs: ['target'] },
  fill: { kind: 'action', needs: ['target', 'value'] },
  press: { kind: 'action', needs: ['value'] },
  select: { kind: 'action', needs: ['target', 'value'] },
  check: { kind: 'action', needs: ['target'] },
  hover: { kind: 'action', needs: ['target'] },
  upload: { kind: 'action', needs: ['target', 'value'] },
  append: { kind: 'action', needs: ['target', 'value'] },
  wait: { kind: 'action', needs: ['value'] },
  waitFor: { kind: 'action', needs: ['target'] },
  setViewport: { kind: 'action', needs: ['value'] },
  popup: { kind: 'action', needs: ['target'] },
  closePopup: { kind: 'action' },
  screenshot: { kind: 'action', needs: ['name'] },
  expectVisible: { kind: 'check', needs: ['target'] },
  expectHidden: { kind: 'check', needs: ['target'] },
  expectText: { kind: 'check', needs: ['target', 'value'] },
  expectValue: { kind: 'check', needs: ['target', 'value'] },
  expectTitle: { kind: 'check', needs: ['value'] },
  expectUrl: { kind: 'check', needs: ['value'] },
  expectCount: { kind: 'check', needs: ['target', 'value'] },
  expectDialog: { kind: 'check', needs: ['target'] },
  /** 입력란이 읽기 전용(수정 불가)인지 — 자동 입력 항목(작성부서·작성자·작성일 등) 확인 */
  expectReadonly: { kind: 'check', needs: ['target'] },
  // 입력값 설계 기반 검증 (20261217_006 테스트 시나리오 계획 개선 — 01_테스트계획/02_표준테스트항목 '입력값 설계 기준')
  type: { kind: 'action', needs: ['target', 'value'] },
  clear: { kind: 'action', needs: ['target'] },
  expectNoPopup: { kind: 'check', needs: ['target'] },
  expectValueMatch: { kind: 'check', needs: ['target', 'value'] },
  expectValueLength: { kind: 'check', needs: ['target', 'value'] },
  expectTextMatch: { kind: 'check', needs: ['target', 'value'] },
  expectExactText: { kind: 'check', needs: ['target', 'value'] },
  expectNotText: { kind: 'check', needs: ['target', 'value'] },
  expectEnabled: { kind: 'check', needs: ['target'] },
  expectDisabled: { kind: 'check', needs: ['target'] },
  expectChecked: { kind: 'check', needs: ['target'] },
  expectNotChecked: { kind: 'check', needs: ['target'] },
  visual: { kind: 'check', needs: ['name'] },
  a11y: { kind: 'check' },
  perf: { kind: 'check', needs: ['target'] },
  noConsoleErrors: { kind: 'check' },
  noFailedResponses: { kind: 'check' },
  noOverflow: { kind: 'check' },
  noHScroll: { kind: 'check' },
  keyboardTab: { kind: 'check', needs: ['value'] },
  /** 사람이 수행·판정하는 단계 (수동/반자동 시나리오) — 실행기는 건너뛰고 '수동 확인' 으로 기록 */
  manual: { kind: 'manual', needs: ['desc'] },
  /** 다른 테스트 계정으로 다시 로그인 (value: 계정 ID 또는 ${APPROVER1} 같은 역할 변수) — 다중 사용자 결재 흐름용 */
  loginAs: { kind: 'action', needs: ['value'] },
};

/** version 표기 통일: YAML 이 1.0 을 숫자 1 로 읽으므로 "1.0" 으로 맞춘다 */
export const ver = (v: unknown) => (v === undefined || v === null || v === '' ? '1.0' : typeof v === 'number' && Number.isInteger(v) ? v.toFixed(1) : String(v));

export const STD_RE = /^UX-(L|N|F|P|A|C|H|E)-\d{2}$/;
/** 시나리오 ID: TS-EA-NNN = UI/UX 테스트, BT-EA-NNN = 업무(프로세스) 테스트, EX-EA-NNN = 확장 테스트(기본 수행 이후), UC-EA-NNN = UC단위테스트(보고용, 명시 지시 시) */
export const ID_RE = /^(TS|BT|EX|UC)-EA-\d{3}$/;
export type Kind = 'UIUX' | '업무테스트' | '확장테스트' | 'UC단위테스트';
export const KINDS: Kind[] = ['UIUX', '업무테스트', '확장테스트', 'UC단위테스트'];
/** 시나리오 유형: UI/UX | 업무테스트 | 확장테스트 | UC단위테스트 */
export const kindOf = (id: string): Kind => (id.startsWith('BT-') ? '업무테스트' : id.startsWith('EX-') ? '확장테스트' : id.startsWith('UC-') ? 'UC단위테스트' : 'UIUX');
/** 회차 영역 지정(--area) 매칭 대상 문자열: UI/UX 영역 · 업무프로세스 · UC 업무구분/Level · 양식 그룹 · 대상 화면 */
export const areaText = (m: Scenario['meta']) => [m.area, m.process, m.uc?.biz, m.uc?.l1, m.uc?.l2, m.uc?.l3, m.form_group, m.form, m.screen].filter(Boolean).join(' ');
/** 업무프로세스(BPnn)에 묶인 시나리오 (업무테스트 + 확장테스트) */
export const isBiz = (id: string) => /^(BT|EX)-/.test(id);
const TBD_RE = /^TBD/i;

export function parseScenario(file: string): Scenario {
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(`${path.basename(file)}: front matter(---) 가 없습니다`);
  const meta = load(fm[1]) as Scenario['meta'];
  const block = raw.slice(fm[0].length).match(/```ya?ml\n([\s\S]*?)\n```/);
  if (!block) throw new Error(`${path.basename(file)}: \`\`\`yaml steps 블록이 없습니다`);
  const body = load(block[1]) as { steps?: Step[] };
  return { file, meta, steps: body?.steps ?? [] };
}

/** 단계에 TBD(미확정) 셀렉터가 남아 있는지 */
export const hasTbd = (s: Scenario) => s.steps.some((st) => TBD_RE.test(String(st.target ?? '')) || TBD_RE.test(String(st.frame ?? '')));

/** 정적 검증: 실행 전에 형식 오류를 잡는다 (npm run validate) */
export function validateScenario(s: Scenario): string[] {
  const errs: string[] = [];
  const f = path.basename(s.file);
  const m = s.meta ?? ({} as Scenario['meta']);
  if (!m.id || !ID_RE.test(m.id)) errs.push(`${f}: id 는 TS-EA-NNN(UI/UX) · BT-EA-NNN(업무테스트) · EX-EA-NNN(확장테스트) · UC-EA-NNN(UC단위테스트) 형식이어야 합니다 (현재: ${m.id})`);
  if (!m.title) errs.push(`${f}: title 누락`);
  if (m.priority && !['High', 'Medium', 'Low'].includes(m.priority)) errs.push(`${f}: priority 는 High|Medium|Low`);
  if (m.type && !['자동', '반자동', '수동'].includes(m.type)) errs.push(`${f}: type 은 자동|반자동|수동`);
  if (m.status && !['draft', 'ready'].includes(m.status)) errs.push(`${f}: status 는 draft|ready`);
  if (m.id && isBiz(m.id)) {
    if (!m.process || !/^BP\d{2}$/.test(m.process)) errs.push(`${f}: 업무테스트는 process(BPNN) 가 필요합니다`);
    if (!m.case_type || !['정상', '예외', '고의오류'].includes(m.case_type)) errs.push(`${f}: 업무테스트는 case_type(정상|예외|고의오류) 이 필요합니다`);
  }
  for (const id of m.std_items ?? []) if (!STD_RE.test(id)) errs.push(`${f}: std_items 의 ${id} 가 표준항목 ID 형식이 아닙니다`);
  if (!s.steps.length) errs.push(`${f}: steps 가 비어 있습니다`);
  s.steps.forEach((st, i) => {
    const def = ACTIONS[st.action];
    if (!def) { errs.push(`${f}: step ${i + 1} 알 수 없는 action "${st.action}"`); return; }
    for (const k of def.needs ?? []) if (st[k] === undefined || st[k] === null || (k !== 'value' && st[k] === '')) errs.push(`${f}: step ${i + 1} (${st.action}) 에 ${k} 필요`);
    if (st.std && !STD_RE.test(st.std)) errs.push(`${f}: step ${i + 1} std "${st.std}" 형식 오류`);
  });
  if ((m.status ?? 'ready') === 'ready' && hasTbd(s)) errs.push(`${f}: status=ready 인데 TBD 셀렉터가 남아 있습니다 (확정 전에는 status: draft)`);
  if (m.type !== '수동' && s.steps.length && s.steps.every((x) => x.action === 'manual')) errs.push(`${f}: 모든 단계가 manual 이면 type: 수동 이어야 합니다`);
  const popups = s.steps.filter((x) => x.action === 'popup').length;
  const closes = s.steps.filter((x) => x.action === 'closePopup').length;
  if (popups < closes) errs.push(`${f}: closePopup 이 popup 보다 많습니다`);
  return errs;
}

export function listScenarioFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!e.name.startsWith('_')) out.push(...listScenarioFiles(p)); }
    else if (/^(TS|BT|EX|UC)-EA-\d{3}.*\.md$/.test(e.name)) out.push(p);
  }
  return out.sort();
}

/** 실행 의미가 있는 내용(메타·단계)의 해시. 사람용 서술·버전·변경이력만 바뀌면 해시는 그대로 */
export function scenarioHash(s: Scenario): string {
  const { version: _v, ...meta } = s.meta;
  return crypto.createHash('sha1').update(JSON.stringify({ meta, steps: s.steps })).digest('hex').slice(0, 12);
}

// ===================== 사람이 읽는 단계 서술 =====================
const q = (v: unknown) => `'${String(v ?? '').replace(/^TBD:?\s*/i, '')}'`;
const tgt = (st: Step) => (TBD_RE.test(String(st.target ?? '')) ? `${q(st.target)}(셀렉터 미확정)` : q(st.target));

const countText = (v: string) => {
  const m = v.match(/^(>=|<=|>|<)?\s*(\d+)$/);
  if (!m) return v;
  return `${m[2]}건${{ '>=': ' 이상', '<=': ' 이하', '>': ' 초과', '<': ' 미만' }[m[1] ?? ''] ?? ''}`;
};

/** 확인 단계의 기본 '사용자 행동' 문구 (desc 가 없을 때) */
const CHECK_ACT: Record<string, string> = {
  expectVisible: '화면 요소가 보이는지 확인한다', expectHidden: '화면 요소가 사라졌는지 확인한다', expectText: '표시 문구를 확인한다',
  expectValue: '입력값을 확인한다', expectTitle: '화면 제목을 확인한다', expectUrl: '화면 주소를 확인한다', expectCount: '목록 건수를 확인한다',
  visual: '기준 화면과 비교한다', a11y: '화면 접근성을 점검한다', perf: '화면 표시 시간을 잰다', noConsoleErrors: '화면 스크립트 오류를 확인한다',
  noFailedResponses: '서버 응답 오류를 확인한다', noOverflow: '글자 잘림을 확인한다', noHScroll: '가로 스크롤을 확인한다',
};

export interface StepText { no: number; kind: string; act: string; input: string; expect: string; judge: string; std: string }

export function describeStep(st: Step, i: number, budgetMs = 3000): StepText {
  const v = st.value === undefined || st.value === null ? '' : String(st.value);
  let act = '', expect = '', judge = '';
  switch (st.action) {
    case 'goto': act = /EA_URL/.test(String(st.target)) ? '전자결재 화면에 접속한다' : `${q(st.target)} 주소로 이동한다`; expect = '화면이 열린다 (로그인 화면으로 돌아가지 않음)'; break;
    case 'goBack': act = '브라우저 뒤로가기를 누른다'; expect = '이전 화면으로 돌아간다'; break;
    case 'loginAs': act = `다른 테스트 계정(${v})으로 다시 로그인한다`; expect = '해당 계정으로 전자결재 화면이 열린다'; break;
    case 'click': act = `${tgt(st)} 을(를) 클릭한다`; expect = '클릭한 기능이 동작한다'; break;
    case 'clickText': act = `${q(st.target)} 메뉴(버튼)를 클릭한다`; expect = '해당 화면으로 이동한다'; break;
    case 'dblclick': act = `${tgt(st)} 을(를) 더블클릭한다`; expect = '상세 화면이 열린다'; break;
    case 'fill': act = `${tgt(st)} 입력란에 값을 입력한다`; expect = '입력한 값이 입력란에 표시된다'; break;
    case 'type': act = `${tgt(st)} 입력란을 비우고 키보드로 한 글자씩 입력한다`; expect = '입력 규칙(형식·길이)에 따라 입력란에 반영된다'; break;
    case 'clear': act = `${tgt(st)} 입력란을 비운다`; expect = '입력란이 빈 값이 된다'; break;
    case 'press': act = `키보드 ${q(v)} 키를 누른다`; expect = '키 동작이 수행된다'; break;
    case 'select': act = `${tgt(st)} 목록에서 ${q(v)} 를 선택한다`; expect = '선택한 값이 표시된다'; break;
    case 'check': act = `${tgt(st)} 을(를) 체크한다`; expect = '체크 상태가 된다'; break;
    case 'hover': act = `${tgt(st)} 위에 마우스를 올린다`; expect = '툴팁·하위메뉴가 표시된다'; break;
    case 'upload': act = `${tgt(st)} 로 파일을 첨부한다`; expect = '첨부 목록에 파일이 표시된다'; break;
    case 'append': act = `${tgt(st)} 의 기존 내용 끝에 이어서 입력한다`; expect = '기존 내용은 유지되고 입력한 문구가 끝에 추가된다'; break;
    case 'wait': act = `${v}ms 기다린다`; break;
    case 'waitFor': act = `${tgt(st)} 이(가) 나타날 때까지 기다린다`; expect = '요소가 표시된다'; break;
    case 'setViewport': act = `화면 해상도를 ${v} 로 바꾼다`; expect = '화면이 해당 해상도로 다시 그려진다'; break;
    case 'popup': act = `${tgt(st)} 을(를) 클릭해 새 창을 연다`; expect = '새 창(팝업)이 열린다'; break;
    case 'closePopup': act = '새 창을 닫는다'; expect = '원래 화면으로 돌아간다'; break;
    case 'screenshot': act = '화면을 캡처한다 (증적)'; break;
    case 'expectVisible': judge = `${tgt(st)} 이(가) 화면에 보인다`; break;
    case 'expectHidden': judge = `${tgt(st)} 이(가) 보이지 않는다`; break;
    case 'expectText': judge = `${tgt(st)} 에 ${q(v)} 문구가 표시된다`; break;
    case 'expectValue': judge = `${tgt(st)} 의 값이 ${q(v)} 이다`; break;
    case 'expectTitle': judge = `화면 제목에 ${q(v)} 가 포함된다`; break;
    case 'expectUrl': judge = `주소(URL)가 ${q(v)} 와 일치한다`; break;
    case 'expectCount': judge = `${tgt(st)} 의 건수가 ${countText(v)} 이다`; break;
    case 'expectNoPopup': act = `${tgt(st)} 을(를) 누른다`; judge = '결재문서 작성 창(새 창)이 열리지 않는다 (상신 중지)'; break;
    case 'expectValueMatch': judge = `${tgt(st)} 의 값이 형식 ${q(v)} 에 맞는다`; break;
    case 'expectValueLength': judge = `${tgt(st)} 의 값 길이가 ${countText(v)} 이다`; break;
    case 'expectExactText': judge = `${tgt(st)} 의 내용 전체가 ${q(v)} 와 같다`; break;
    case 'expectTextMatch': judge = `${tgt(st)} 에 형식 ${q(v)} 의 문구가 표시된다`; break;
    case 'expectNotText': judge = `${tgt(st)} 에 ${q(v)} 가 그대로 노출되지 않는다`; break;
    case 'expectEnabled': judge = `${tgt(st)} 이(가) 사용 가능(활성) 상태이다`; break;
    case 'expectDisabled': judge = `${tgt(st)} 이(가) 사용 불가(비활성) 상태이다`; break;
    case 'expectChecked': judge = `${tgt(st)} 이(가) 선택되어 있다`; break;
    case 'expectNotChecked': judge = `${tgt(st)} 이(가) 선택되어 있지 않다`; break;
    case 'expectReadonly': judge = `${tgt(st)} 은(는) 수정할 수 없다 (읽기 전용)`; break;
    case 'expectDialog': act = `${tgt(st)} 을(를) 클릭한다`; judge = `알림창이 표시된다${st.text ? ` (문구: ${q(st.text)})` : ''}`; break;
    case 'visual': judge = '기준 화면과 차이가 1% 이하이다'; break;
    case 'a11y': judge = '접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)'; break;
    case 'perf': judge = `${Number(st.budget ?? budgetMs) / 1000}초 이내에 ${tgt(st)} 이(가) 표시된다`; break;
    case 'noConsoleErrors': judge = '화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적'; break;
    case 'noFailedResponses': judge = '서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적'; break;
    case 'noOverflow': judge = '글자가 잘린 버튼·라벨·제목이 없다'; break;
    case 'noHScroll': judge = '가로 스크롤이 생기지 않는다'; break;
    case 'keyboardTab': act = `Tab 키를 ${v}회 누른다`; judge = `${(st.reach as string[] | undefined)?.length ? `${(st.reach as string[]).join(', ')} 에 초점이 도달하고 ` : ''}초점 위치가 보인다`; break;
    case 'manual': act = String(st.desc); judge = st.expect ? String(st.expect) : '평가자가 판정'; break;
  }
  const kind = ACTIONS[st.action]?.kind ?? 'action';
  if (kind === 'check') { act = st.desc ? String(st.desc) : act || CHECK_ACT[st.action] || '화면을 확인한다'; expect = st.expect ? String(st.expect) : judge; }
  else if (kind === 'action') { if (st.desc) act = String(st.desc); if (st.expect) expect = String(st.expect); judge = '동작이 오류 없이 완료된다'; }
  else expect = st.expect ? String(st.expect) : judge;
  const input = st.input ? String(st.input) : ['fill', 'type', 'append', 'select', 'upload', 'press'].includes(st.action) ? (v === '' ? '(빈 값)' : v) : '';
  return { no: i + 1, kind, act, input, expect, judge: judge || expect, std: st.std ?? '' };
}

const cell = (s: string) => (s || '-').replace(/\|/g, '\\|').replace(/\n/g, ' ');

export function stepsTable(s: Scenario): string {
  const rows = s.steps.map((st, i) => describeStep(st, i)).map((d) =>
    `| ${d.no} | ${d.kind === 'check' ? '🔍 확인' : d.kind === 'manual' ? '🧑 수동' : '▶ 동작'} | ${cell(d.act)} | ${cell(d.input)} | ${cell(d.expect)} | ${cell(d.std)} |`);
  return `| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |\n|---|---|---|---|---|---|\n${rows.join('\n')}`;
}

const mm = (s: string) => s.replace(/"/g, '#quot;').replace(/[<>]/g, '').slice(0, 60);

/** 단계 흐름도 (mermaid). failAt 지정 시 해당 단계까지 그리고 실패 단계를 빨갛게 표시 */
export function stepsFlow(s: Scenario, opt: { failAt?: number[]; stopAt?: number } = {}): string {
  const steps = s.steps.map((st, i) => describeStep(st, i));
  const last = opt.stopAt ?? steps.length;
  const lines = ['```mermaid', 'flowchart TD', `  S(["시작: ${mm(s.meta.actor ?? '사용자')} · 로그인 상태"])`];
  let prev = 'S';
  for (const d of steps.slice(0, last)) {
    const id = `N${d.no}`;
    const label = mm(`${d.no}. ${d.kind === 'check' ? d.expect || d.judge : d.act}`.replace(/\(셀렉터 미확정\)/g, ''));
    lines.push(d.kind === 'check' ? `  ${id}{{"${label}"}}` : d.kind === 'manual' ? `  ${id}[/"${label}"/]` : `  ${id}["${label}"]`);
    lines.push(`  ${prev} --> ${id}`);
    prev = id;
  }
  const failed = opt.failAt ?? [];
  if (opt.stopAt !== undefined && opt.stopAt < steps.length) { lines.push(`  X(["⛔ 결함 발생으로 이후 ${steps.length - opt.stopAt}단계 미수행"])`, `  ${prev} --> X`); }
  else lines.push(`  E(["종료"])`, `  ${prev} --> E`);
  lines.push('  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;', '  classDef chk fill:#eef6ff,stroke:#4a7;');
  const checks = steps.slice(0, last).filter((d) => d.kind === 'check' && !failed.includes(d.no)).map((d) => `N${d.no}`);
  if (checks.length) lines.push(`  class ${checks.join(',')} chk;`);
  if (failed.length) lines.push(`  class ${failed.map((n) => `N${n}`).join(',')} fail;`);
  lines.push('```');
  return lines.join('\n');
}

/** 시나리오 MD 의 AUTO 구간을 steps 기준으로 다시 생성. 바뀌었으면 true */
export function syncScenarioDoc(file: string): boolean {
  const s = parseScenario(file);
  const raw = fs.readFileSync(file, 'utf8');
  const nl = raw.includes('\r\n') ? '\r\n' : '\n';
  let out = raw.replace(/\r\n/g, '\n');
  const put = (tag: string, body: string) => {
    const re = new RegExp(`<!-- AUTO:${tag} -->[\\s\\S]*?<!-- /AUTO:${tag} -->`);
    if (re.test(out)) out = out.replace(re, `<!-- AUTO:${tag} -->\n${body}\n<!-- /AUTO:${tag} -->`);
  };
  put('STEPS', stepsTable(s));
  put('FLOW', stepsFlow(s));
  out = out.replace(/\n/g, nl);
  if (out !== raw) { fs.writeFileSync(file, out); return true; }
  return false;
}
