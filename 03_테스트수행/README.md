# 03_테스트수행 — 자동화 프로젝트

Playwright + @axe-core/playwright 기반. 로컬 PC에서 실행합니다.

## 명령
| 명령 | 단계 | 설명 |
|---|---|---|
| `npm run selftest` | 진입 확인 | `selftest/site` 모의 전자결재 화면으로 실행기·리포트 자가 점검. 심어 둔 결함(콘솔 오류, alt, 대비, 잘림, 초점 가림)이 **실패로 나와야 정상** |
| `npm run auth:manual` | S2 | 브라우저를 띄움 → 사용자가 로그인 → 메인 → 전자결재까지 이동 → 터미널에서 Enter → 세션·전자결재 URL 저장 |
| `npm run auth` | S2 | `.env` 의 셀렉터로 자동 로그인 (캡차·2차 인증 없을 때) |
| `npm run explore` | S3~S5 | 전자결재 메뉴 순차 탐색 → `_탐색결과/*.json`, `captures/explore/*.png`, 업무정의서·업무시나리오·실행시나리오 초안 |
| `npx tsx src/gen-drafts.ts` | S4 | 저장된 인벤토리로 초안만 다시 생성 |
| `npm run validate` | S6 | 실행 시나리오 형식 검사 |
| `npm test` / `npm run test:smoke` | S8 | 전체 / smoke 태그 실행. `ALLOW_DATA_CHANGE=true` 일 때만 data_change 시나리오 실행 |
| `npm run test:update-baseline` | S7 | 시각 회귀 기준 이미지 갱신 |
| `npm run report` | S10 | `04_테스트결과` 에 결과서·결함내역서 생성, 결함 캡처 보존 |

## 구조
| 경로 | 역할 |
|---|---|
| `config/.env.example` | 환경정보 양식 (`.env` 로 복사, git 제외) |
| `config/.auth/` | 로그인 세션 (git 제외) |
| `src/auth.ts` | 로그인 세션 생성 |
| `src/explore.ts` | 순차 탐색기 (클릭 차단어·dialog 자동 취소로 데이터 변경 방지) |
| `src/gen-drafts.ts` | 인벤토리 → 업무정의서/업무시나리오/실행시나리오 초안 (`AUTO-GENERATED` 표식 있는 파일만 덮어씀) |
| `src/scenario.ts` | 실행 시나리오 MD 파서·형식 검증 (동작 33종) |
| `src/runner.ts` | 단계 실행기 (동작 실패 = 중단, 점검 실패 = 결함 기록 후 계속) |
| `src/report.ts` | JSON 결과 → 결과서·결함내역서 |
| `tests/scenarios.spec.ts` | 실행 시나리오 폴더를 읽어 테스트 생성 |
| `baseline/` | 시각 회귀 기준 이미지 (git 제외: 업무 데이터 포함) |

## 주의
- 업무 화면이 iframe 안이면 `.env` 의 `SEL_EA_FRAME` 을 설정합니다.
- 실행 시나리오가 하나도 없으면 Playwright 가 "No tests found" 로 끝납니다. 먼저 `npm run explore` 를 실행합니다.
- 세션이 만료되면 `goto` 단계가 "세션 만료" 로 실패합니다. `npm run auth` 를 다시 실행합니다.
