/**
 * 실행 시나리오 MD 파서
 * 형식: YAML front matter(---) + 본문의 ```yaml 코드블록 (steps: [...])
 * 형식 상세: 01_테스트계획/04_템플릿/T03_실행시나리오_템플릿.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';
import type { Scenario, Step } from './types.js';

export const ACTIONS: Record<string, { kind: 'action' | 'check'; needs?: (keyof Step)[] }> = {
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
  visual: { kind: 'check', needs: ['name'] },
  a11y: { kind: 'check' },
  perf: { kind: 'check', needs: ['target'] },
  noConsoleErrors: { kind: 'check' },
  noFailedResponses: { kind: 'check' },
  noOverflow: { kind: 'check' },
  noHScroll: { kind: 'check' },
  keyboardTab: { kind: 'check', needs: ['value'] },
};

const STD_RE = /^UX-(L|N|F|P|A|C|H|E)-\d{2}$/;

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

/** 정적 검증: 실행 전에 형식 오류를 잡는다 (npm run validate) */
export function validateScenario(s: Scenario): string[] {
  const errs: string[] = [];
  const f = path.basename(s.file);
  if (!s.meta?.id || !/^TS-EA-\d{3}/.test(s.meta.id)) errs.push(`${f}: id 는 TS-EA-NNN 형식이어야 합니다 (현재: ${s.meta?.id})`);
  if (!s.meta?.title) errs.push(`${f}: title 누락`);
  if (s.meta?.priority && !['High', 'Medium', 'Low'].includes(s.meta.priority)) errs.push(`${f}: priority 는 High|Medium|Low`);
  for (const id of s.meta?.std_items ?? []) if (!STD_RE.test(id)) errs.push(`${f}: std_items 의 ${id} 가 표준항목 ID 형식이 아닙니다`);
  if (!s.steps.length) errs.push(`${f}: steps 가 비어 있습니다`);
  s.steps.forEach((st, i) => {
    const def = ACTIONS[st.action];
    if (!def) { errs.push(`${f}: step ${i + 1} 알 수 없는 action "${st.action}"`); return; }
    for (const k of def.needs ?? []) if (st[k] === undefined || st[k] === null || (k !== 'value' && st[k] === '')) errs.push(`${f}: step ${i + 1} (${st.action}) 에 ${k} 필요`);
    if (st.std && !STD_RE.test(st.std)) errs.push(`${f}: step ${i + 1} std "${st.std}" 형식 오류`);
  });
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
    if (e.isDirectory()) out.push(...listScenarioFiles(p));
    else if (e.name.endsWith('.md') && !e.name.startsWith('_') && !e.name.startsWith('README')) out.push(p);
  }
  return out.sort();
}
