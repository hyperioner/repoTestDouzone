---
id: TS-EA-602
title: Microsoft Edge 브라우저 호환
area: G_공통호환
actor: 결재자
priority: Medium
type: 자동
status: draft
version: 1.0
tags: [compat]
std_items: [UX-C-01, UX-N-01, UX-E-01, UX-P-04]
data_change: false
browser: msedge
---
# TS-EA-602 Microsoft Edge 브라우저 호환

> 상태: **draft (기준안)** — 실제 화면 탐색(`npm run explore`) 후 `TBD:` 셀렉터와 메뉴명·데이터를 확정하고 `status: ready` 로 바꿉니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | Chrome 과 같은 주요 흐름(홈 → 결재대기 목록 → 문서 열람)이 Edge 에서도 동작하는지 확인 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 전자결재 홈 (Edge) |
| 종료 | 문서 창 닫기 |
| 표준항목 | UX-C-01, UX-N-01, UX-E-01, UX-P-04 |

## 2. 사전조건
- PC 에 Microsoft Edge 가 설치되어 있다

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 브라우저 | Microsoft Edge (channel: msedge) | - |
| 출력 | 결재대기 목록·문서 창 | Chrome 과 동일하게 표시 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 홈 화면이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 메뉴에서 '결재대기' 를 클릭한다 | - | '결재대기' 화면으로 이동한다 | UX-N-01 |
| 3 | 🔍 확인 | 목록 건수를 확인한다 | - | Edge 에서도 결재대기 목록이 표시된다 | UX-C-01 |
| 4 | ▶ 동작 | '목록 첫 행 제목'(셀렉터 미확정) 을(를) 클릭해 새 창을 연다 | - | Edge 에서도 문서 창이 열린다 | UX-C-01 |
| 5 | ▶ 동작 | 새 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 6 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | UX-P-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- Edge 에서 목록 표시·문서 열람 성공
- 스크립트 오류 없음

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 메뉴에서 '결재대기' 를 클릭한다"]
  N1 --> N2
  N3{{"3. Edge 에서도 결재대기 목록이 표시된다"}}
  N2 --> N3
  N4["4. '목록 첫 행 제목' 을(를) 클릭해 새 창을 연다"]
  N3 --> N4
  N5["5. 새 창을 닫는다"]
  N4 --> N5
  N6{{"6. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N5 --> N6
  E(["종료"])
  N6 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N3,N6 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'goto'
    target: '${EA_URL}'
    std: 'UX-N-01'
    desc: '로그인된 상태로 전자결재 화면에 접속한다'
    expect: '전자결재 홈 화면이 열린다'
  - action: 'clickText'
    target: '결재대기'
    frame: 'none'
    std: 'UX-N-01'
    desc: '좌측 메뉴에서 ''결재대기'' 를 클릭한다'
    expect: '''결재대기'' 화면으로 이동한다'
  - action: 'expectCount'
    target: 'TBD:목록 데이터 행'
    value: '>=1'
    std: 'UX-C-01'
    expect: 'Edge 에서도 결재대기 목록이 표시된다'
  - action: 'popup'
    target: 'TBD:목록 첫 행 제목'
    std: 'UX-C-01'
    expect: 'Edge 에서도 문서 창이 열린다'
  - action: 'closePopup'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 기준안 작성 (외부 표준 + 전자결재 표준 업무 흐름) |
