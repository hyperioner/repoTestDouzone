# 03_테스트수행 — 자동화 프로젝트

Playwright + @axe-core/playwright 기반. 로컬 PC 에서 실행합니다. 설치·사용 개요는 [루트 README](../README.MD).

## 명령
| 명령 | 설명 |
|---|---|
| `npm run selftest` | 프레임워크 자가 점검 (모의 화면으로 3회차 실행 + 변경 감지 + 탐색 생성 점검, 모든 판정 ✅ 이면 정상) |
| `npm run auth:manual` / `npm run auth` | 로그인 세션 저장 (수동 / 자동) |
| `npm run explore` | 전자결재 순차 탐색 → 캡처·인벤토리·업무정의서·화면 스모크 시나리오 |
| `npm run docs` | 시나리오 AUTO 구간(단계표·흐름도) 재생성 + 형식 검사 + 전체 테스트 목록 |
| `npm run validate` | 형식 검사만 |
| `npm run round [-- 옵션]` | 회차 실행 (`--all`, `--cases`, `--pending` 미수행, `--retest` 재결함테스트, `--kind UIUX\|업무테스트\|확장테스트\|UC단위테스트`, `--uc` UC단위테스트(지시할 때만), `--area` 영역, `--owner`/`--owner-only` 담당자, `--plan` 수행계획만, `--extended` 확장테스트(기본 수행 이후), `--force-extended` 진입 조건 무시, `--data-change`, `--label`, `--dry`). 완료 시 06_통합관리 자동 갱신 |
| `npm run hub [-- --check]` | 06_통합관리 자동 구간 채움 + `통합관리_WIKI.html` 생성 (`--check`: 경고 있으면 실패) |
| `npm run export -- R001` | 회차내보내기 → `05_출력/<YYYYMMDDHH>/` (위키 HTML + IMG) |
| `npm run report -- Rxxx` | 회차 결과 문서 재생성 |
| `npm run typecheck` | TypeScript 검사 |
| `npm test` | (디버깅용) 회차 관리 없이 Playwright 직접 실행 → `04_테스트결과/_단독실행/` |

## 구조
| 경로 | 역할 |
|---|---|
| `config/.env.example` | 환경정보 양식 (`.env` 로 복사, git 제외) |
| `config/.auth/` | 로그인 세션 (git 제외) |
| `fixtures/` | 테스트 입력 파일 (첨부 등) |
| `수행이력/` | 회차별 수행기록, `README.md`(회차 목록), `_state.json`(케이스별 상태) |
| `src/auth.ts` | 로그인 세션 생성 |
| `src/explore.ts`, `src/gen-drafts.ts` | 순차 탐색기, 업무정의서·스모크 시나리오 초안 |
| `src/scenario.ts` | 시나리오 파서·검증·사람용 단계 서술·흐름도·해시 |
| `src/runner.ts` | 단계 실행기 (동작 실패 = 중단, 점검 실패 = 결함 기록 후 계속, 단계별 결과 기록) |
| `src/state.ts` | 회차 상태·대상 선정 (신규/실패/변경/전수) |
| `src/round.ts` | 회차 실행 진입점 |
| `src/results.ts`, `src/docs.ts` | 결과 해석, 결과 문서 생성 (T04·T06·T07·T08) |
| `src/hub.ts` | 통합관리: 자동 구간(현황·리스크·회차·결함·업무테스트 목록·추적성) 채움, 회차 페이지·IMG 증적 생성, 회차내보내기 |
| `src/wiki.ts` | MD → SINGLE WIKI HTML (좌 목차 · 중앙 본문 · 우 연관 페이지, 태그, 검색, mermaid 도식 SVG 사전 렌더, 캐시 `.cache/`) |
| `tests/scenarios.spec.ts` | 시나리오 → Playwright 테스트 |
| `selftest/` | 모의 화면·셀프테스트 시나리오·판정 스크립트 |
| `baseline/` | 시각 회귀 기준 이미지 (git 제외) |

## 주의
- 업무 화면이 iframe 안이면 `.env` 의 `SEL_EA_FRAME` 을 설정합니다.
- 세션이 만료되면 `goto` 단계가 "세션 만료" 로 실패합니다 → `npm run auth` 재실행.
- 실행은 workers=1 순차입니다 (ERP 세션 1개 공유).
- MiCo 는 로그인 직후 첫 `/UB/UB` 이동이 다른 업무 화면(연말정산)으로 열리는 경우가 있습니다 → 진입 단계에서 재이동합니다.
- 역할 랜덤 배정: 시나리오의 `${DRAFTER}` `${APPROVER1}` `${AGREE1}` `${PARALLEL1}` `${REF1}` `${CC1}` `${RECV1}` `${CIRC1}` `${PROXY1}` (+`_NAME`) 는 `.env` 의 `TEST_ACCOUNTS` 에서 시나리오마다 서로 다른 계정으로 배정됩니다 (`src/env.ts`, `ROLE_SEED` 로 재현). 단계 `loginAs: ${APPROVER1}` 은 창·쿠키를 비우고 그 계정으로 다시 로그인합니다 (`TEST_ACCOUNT_PW`, 비우면 `LOGIN_PW`).
- UC단위테스트(UC-EA)는 `--uc`(또는 `--kind UC단위테스트`, `--cases UC-...`)일 때만 대상이 됩니다. 모든 실제 회차는 실행 전 `00_<회차>_수행계획.md`·`plan.json` 을 만들고 총괄보고서에 '수행계획 대비 결과'를 붙입니다 (`src/hub.ts` `writeRoundPlan`).
- 확장테스트(EX-EA)는 `EXT_GATE_BP`(기본 BP02,BP05)의 실행 가능한 업무테스트가 모두 최근 PASS 일 때만 `--extended` 회차 대상이 됩니다 (`src/state.ts` `extendedGate`).
- 위키 도식은 Playwright chromium 으로 SVG 를 미리 그립니다 (처음 1회는 수 초, 이후 캐시).
