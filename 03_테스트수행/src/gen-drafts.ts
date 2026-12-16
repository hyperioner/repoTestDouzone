/**
 * 탐색 결과(인벤토리) → 산출물 초안 생성
 *  1) 업무정의서 초안      : 01_테스트계획/03_업무정의서/SCR-EA-NNN_메뉴.md
 *  2) 화면 스모크 시나리오  : 02_테스트시나리오/S_화면스모크/TS-EA-8NN_메뉴.md (통합 시나리오 양식 T02)
 * AUTO 표식이 있는 파일만 덮어쓴다. 사람이/에이전트가 다듬은 파일(표식 제거)은 보존한다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ENV, PATHS, ensureDir } from './env.js';
import type { ScreenInventory, FrameInventory } from './types.js';
import { syncScenarioDoc } from './scenario.js';

const AUTO = '<!-- AUTO-GENERATED: 이 줄을 지우면 재탐색 시 덮어쓰지 않습니다 -->';

/** 메뉴명 → 업무기능 추정 (전자결재 도메인 사전) */
const DOMAIN: [RegExp, string][] = [
  [/결재\s*대기|미결/, '로그인 사용자가 결재해야 할 문서 목록 조회 및 결재 처리 진입'],
  [/결재\s*진행|진행\s*문서/, '상신한 문서 중 결재가 진행 중인 문서 조회'],
  [/완료|결재\s*완료/, '결재가 완료된 문서 조회'],
  [/반려/, '반려된 문서 조회 및 재기안'],
  [/기안|작성|새\s*결재/, '결재 양식 선택 후 문서 작성(기안)·결재선 지정·상신'],
  [/임시/, '임시 저장 문서 조회·이어쓰기'],
  [/참조|수신|열람|공람/, '참조/수신/공람 문서 조회'],
  [/상신|기안\s*문서/, '본인이 상신한 문서 조회·회수'],
  [/문서함|보관|대장/, '부서/개인 문서함 및 문서 대장 조회'],
  [/양식/, '결재 양식 목록·즐겨찾기 관리'],
  [/결재선|결재\s*라인/, '자주 쓰는 결재선 관리'],
  [/위임|대결|부재/, '부재 시 결재 위임(대결자) 설정'],
  [/환경|설정/, '전자결재 개인 환경설정'],
  [/홈|대시보드|메인/, '전자결재 요약(문서함 건수, 최근 문서) 표시'],
];
const guessFunction = (menu: string) => DOMAIN.find(([re]) => re.test(menu))?.[1] ?? '(탐색 결과로 추정 불가 — 담당자 확인 필요)';

function mainFrame(inv: ScreenInventory): FrameInventory | undefined {
  // 구성요소가 가장 많은 frame 을 업무 본문으로 간주
  return [...inv.frames].sort((a, b) => (b.buttons.length + b.inputs.length + b.grids.length * 5) - (a.buttons.length + a.inputs.length + a.grids.length * 5))[0];
}

const safe = (s: string) => s.replace(/[\\/:*?"<>|\s]+/g, '_');
const esc = (s: string) => s.replace(/\|/g, '\\|');

function writeIfAuto(file: string, content: string): boolean {
  if (fs.existsSync(file) && !fs.readFileSync(file, 'utf8').includes('AUTO-GENERATED')) return false;
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content);
  return true;
}

function bizDef(inv: ScreenInventory, f?: FrameInventory): string {
  const inputs = f?.inputs ?? [];
  return `${AUTO}
# 업무정의서 — ${inv.id} ${inv.menu}

| 항목 | 내용 |
|---|---|
| 화면ID | ${inv.id} |
| 메뉴 | 전자결재 > ${inv.menu} |
| URL | \`${inv.url}\` |
| 업무기능(추정) | ${guessFunction(inv.menu)} |
| 탐색일시 | ${inv.capturedAt} |
| 화면 캡처 | ![${inv.id}](${inv.screenshot}) |

## 1. 화면 구성
- 화면 제목/영역: ${(f?.headings ?? []).join(', ') || '-'}
- 탭: ${(f?.tabs ?? []).join(', ') || '-'}
- 버튼: ${(f?.buttons ?? []).join(', ') || '-'}
- iframe: ${inv.frames.length - 1}개 ${f && f.frameName ? `(본문 frame: ${f.frameName})` : ''}

## 2. 입력 항목
| No | 라벨 | 유형 | name/id | 필수 | 읽기전용 |
|---|---|---|---|---|---|
${inputs.map((x, i) => `| ${i + 1} | ${esc(x.label || '-')} | ${x.type} | ${esc(x.name || '-')} | ${x.required ? 'Y' : ''} | ${x.readonly ? 'Y' : ''} |`).join('\n') || '| - | 입력 항목 없음 | | | | |'}

## 3. 목록(그리드)
${(f?.grids ?? []).map((g, i) => `- 그리드${i + 1} (행 ${g.rows}): ${g.headers.join(' / ')}`).join('\n') || '- 없음'}

## 4. 탐색 시 관찰된 품질 신호
| 구분 | 결과 | 관련 표준항목 |
|---|---|---|
| 로딩 시간 | ${inv.loadMs}ms | UX-P-01 |
| 콘솔 오류 | ${inv.consoleErrors.length}건 ${inv.consoleErrors.slice(0, 2).map((x) => `\`${esc(x.slice(0, 80))}\``).join(' ')} | UX-P-04 |
| HTTP 4xx/5xx | ${inv.failedResponses.length}건 | UX-N-04 |
| 접근성(axe) | critical ${inv.a11y.critical} / serious ${inv.a11y.serious} / moderate ${inv.a11y.moderate} / minor ${inv.a11y.minor} | UX-A-15 |
| 위반 규칙 | ${esc(inv.a11y.rules.slice(0, 8).join(', ') || '-')} | UX-A |
| 텍스트 잘림 | ${(f?.overflowTexts ?? []).length}건 ${esc((f?.overflowTexts ?? []).slice(0, 5).join(', '))} | UX-L-03 |
| 가로 스크롤 | ${f?.hScroll ? '발생' : '없음'} | UX-C-02 |
| 문서 언어(lang) | ${f?.lang || '미지정'} | UX-A-11 |

## 5. 업무 규칙 (담당자 확인 필요)
- [ ] 이 화면의 조회 권한/대상 문서 범위:
- [ ] 필수 입력 및 검증 규칙:
- [ ] 버튼별 처리 결과(상태 변화):
- [ ] 데이터 변경 버튼(자동화 제외 대상):
`;
}

/** 화면 스모크 시나리오 ID: TS-EA-8NN (SCR-EA-0NN 화면 번호 사용) */
const smokeId = (inv: ScreenInventory) => `TS-EA-8${inv.id.slice(-2)}`;

function smokeScenario(inv: ScreenInventory, f?: FrameInventory): string {
  const isHome = inv.id.endsWith('000');
  const frameSel = f && f.frameName && f.frameUrl !== inv.url ? `iframe[name="${f.frameName}"]` : '';
  const frameLine = frameSel ? `\n    frame: '${frameSel}'` : '';
  const ready = f?.grids.length ? 'table, [role=grid]' : 'body';
  // YAML 단일따옴표 문자열 (내부 ' 는 '' 로 이스케이프)
  const yq = (v: string) => `'${v.replace(/'/g, "''")}'`;
  const menu = inv.menu.replace(/'/g, "''");
  const steps: string[] = [
    `  - action: goto\n    target: '\${EA_URL}'\n    std: UX-N-01\n    desc: 로그인된 상태로 전자결재 화면에 접속한다`,
  ];
  if (!isHome) steps.push(`  - action: clickText\n    target: '${menu}'\n    frame: none\n    std: UX-N-01\n    desc: ${yq(`메뉴에서 '${inv.menu}' 를 클릭한다`)}\n    expect: ${yq(`'${inv.menu}' 화면으로 이동한다`)}`);
  steps.push(
    `  - action: perf\n    target: '${ready}'${frameLine}\n    std: UX-P-01\n    desc: 화면이 표시될 때까지 기다린다`,
    `  - action: expectVisible\n    target: '${ready}'${frameLine}\n    std: UX-L-01\n    desc: 화면 본문을 확인한다\n    expect: ${yq(`화면 본문(${f?.grids.length ? '목록' : '내용'})이 표시된다`)}`,
    `  - action: screenshot\n    name: ${inv.id}_${safe(inv.menu)}`,
    `  - action: noConsoleErrors\n    std: UX-P-04`,
    `  - action: noFailedResponses\n    std: UX-N-04`,
    `  - action: a11y\n    std: UX-A-15\n    name: ${inv.id}`,
    `  - action: noOverflow${frameLine}\n    std: UX-L-03`,
    `  - action: noHScroll\n    std: UX-C-02`,
    `  - action: visual\n    name: ${inv.id}\n    std: UX-L-02\n    mask: []   # 날짜·사용자명·건수 등 변동 영역 셀렉터 추가`,
  );
  const d = new Date().toISOString().slice(0, 10);
  return `---
id: ${smokeId(inv)}
title: ${inv.menu} 화면 스모크
area: S_화면스모크
screen: ${inv.id}
actor: 사용자
priority: ${isHome || /대기|기안/.test(inv.menu) ? 'High' : 'Medium'}
type: 자동
status: ready
version: 1.0
tags: [smoke, ea]
std_items: [UX-N-01, UX-P-01, UX-L-01, UX-P-04, UX-N-04, UX-A-15, UX-L-03, UX-C-02, UX-L-02]
data_change: false
---
${AUTO}
# ${smokeId(inv)} ${inv.menu} 화면 스모크

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | '${inv.menu}' 화면이 정상 표시되고 기본 UI/UX 기준(로딩·오류·접근성·잘림·시각 일관성)을 충족하는지 확인 |
| 사용자 | 전자결재 사용자 (테스트 계정) |
| 시작 | 로그인 후 전자결재 화면 |
| 종료 | 화면 점검 완료 (데이터 변경 없음) |
| 업무정의서 | [${inv.id}](../../01_테스트계획/03_업무정의서/${inv.id}_${safe(inv.menu)}.md) |

## 2. 사전조건
- \`npm run auth\` 로 로그인 세션이 저장되어 있다.

## 3. 테스트 데이터
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 없음 | - | 조회만 수행 |
| 출력 | 화면 본문 | ${f?.grids.length ? `목록 컬럼: ${f.grids[0].headers.slice(0, 6).join(' / ')}` : '화면 내용'} | 탐색 시 관찰값 |

## 4. 수행 절차
<!-- AUTO:STEPS -->
<!-- /AUTO:STEPS -->

## 5. 판정 기준
- 모든 확인(🔍) 단계 충족 = **PASS**. 하나라도 어긋나면 **FAIL** → 결함보고서 생성.
- 로딩 ${ENV.perfBudgetMs}ms 이내, 접근성 critical/serious 0건, 시각 차이 1% 이하.

## 6. 흐름도
<!-- AUTO:FLOW -->
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
\`\`\`yaml
steps:
${steps.join('\n')}
\`\`\`

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | ${d} | 신규 | 탐색기 자동 생성 |
`;
}

export function generateDrafts(list: ScreenInventory[]): number {
  let n = 0;
  for (const inv of list) {
    const f = mainFrame(inv);
    const name = `${inv.id}_${safe(inv.menu)}.md`;
    if (writeIfAuto(path.join(PATHS.bizDefs, name), bizDef(inv, f))) n++;
    const sf = path.join(PATHS.smokeScenarios, `${smokeId(inv)}_${safe(inv.menu)}.md`);
    if (writeIfAuto(sf, smokeScenario(inv, f))) {
      n++;
      try { syncScenarioDoc(sf); } catch (e) { console.warn(`  [경고] ${path.basename(sf)} 문서 동기화 실패: ${(e as Error).message.split('\n')[0]}`); }
    }
  }
  return n;
}

// 단독 실행: 저장된 인벤토리 JSON 으로 초안만 재생성 (npx tsx src/gen-drafts.ts)
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('src/gen-drafts.ts')) {
  const files = fs.existsSync(PATHS.inventory) ? fs.readdirSync(PATHS.inventory).filter((x) => /^SCR-EA-\d+\.json$/.test(x)) : [];
  const list = files.map((x) => JSON.parse(fs.readFileSync(path.join(PATHS.inventory, x), 'utf8')) as ScreenInventory);
  console.log(`초안 ${generateDrafts(list)}건 생성`);
}
