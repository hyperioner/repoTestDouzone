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
| `npm run round [-- 옵션]` | 회차 실행 (`--all`, `--cases`, `--data-change`, `--label`, `--dry`) |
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
| `tests/scenarios.spec.ts` | 시나리오 → Playwright 테스트 |
| `selftest/` | 모의 화면·셀프테스트 시나리오·판정 스크립트 |
| `baseline/` | 시각 회귀 기준 이미지 (git 제외) |

## 주의
- 업무 화면이 iframe 안이면 `.env` 의 `SEL_EA_FRAME` 을 설정합니다.
- 세션이 만료되면 `goto` 단계가 "세션 만료" 로 실패합니다 → `npm run auth` 재실행.
- 실행은 workers=1 순차입니다 (ERP 세션 1개 공유).
