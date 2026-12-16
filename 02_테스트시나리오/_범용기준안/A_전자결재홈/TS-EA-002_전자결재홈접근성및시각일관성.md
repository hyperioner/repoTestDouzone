---
id: TS-EA-002
title: 전자결재 홈 접근성 및 시각 일관성
area: A_전자결재홈
actor: 결재자
priority: Medium
type: 자동
status: draft
version: 1.0
tags: [a11y, visual]
std_items: [UX-A-15, UX-A-01, UX-A-03, UX-A-08, UX-A-09, UX-A-11, UX-A-14, UX-A-16, UX-A-19, UX-L-02, UX-L-03, UX-C-02]
data_change: false
---
# TS-EA-002 전자결재 홈 접근성 및 시각 일관성

> 상태: **draft (기준안)** — 실제 화면 탐색(`npm run explore`) 후 `TBD:` 셀렉터와 메뉴명·데이터를 확정하고 `status: ready` 로 바꿉니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 홈 화면이 접근성 기준(WCAG 2.2 AA/KWCAG 2.2)을 지키고, 글자 잘림·가로 스크롤 없이 기준 화면과 같게 보이는지 확인 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 전자결재 홈 |
| 종료 | 점검 완료 |
| 표준항목 | UX-A-15, UX-A-01, UX-A-03, UX-A-08, UX-A-09, UX-A-11, UX-A-14, UX-A-16, UX-A-19, UX-L-02, UX-L-03, UX-C-02 |

## 2. 사전조건
- TS-EA-001 이 통과했다 (홈 진입 가능)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | - | - | 조회만 수행 |
| 출력 | axe 위반 목록 | critical·serious 0건 | 대체텍스트·명도대비·제목·링크텍스트·lang·대상크기·건너뛰기 포함 |
| 출력 | 기준 이미지 | baseline/…/TS-EA-002_홈.png | 첫 실행에 생성, 날짜·건수 영역은 가림(mask) |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 홈 화면이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 홈 화면이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목에 '전자결재' 가 포함된다 | UX-A-08 |
| 4 | 🔍 확인 | 화면 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-15 |
| 5 | 🔍 확인 | 글자 잘림을 확인한다 | - | 글자가 잘린 버튼·라벨·제목이 없다 | UX-L-03 |
| 6 | 🔍 확인 | 가로 스크롤을 확인한다 | - | 가로 스크롤이 생기지 않는다 | UX-C-02 |
| 7 | 🔍 확인 | 기준 화면과 비교한다 | - | 기준 화면과 차이가 1% 이하이다 | UX-L-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 접근성 critical·serious 위반 0건
- 화면 제목에 "전자결재" 포함
- 글자 잘림·가로 스크롤 없음
- 기준 화면 대비 차이 1% 이하

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 홈 화면이 다 그려질 때까지 기다린다"]
  N1 --> N2
  N3{{"3. 화면 제목에 '전자결재' 가 포함된다"}}
  N2 --> N3
  N4{{"4. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N3 --> N4
  N5{{"5. 글자가 잘린 버튼·라벨·제목이 없다"}}
  N4 --> N5
  N6{{"6. 가로 스크롤이 생기지 않는다"}}
  N5 --> N6
  N7{{"7. 기준 화면과 차이가 1% 이하이다"}}
  N6 --> N7
  E(["종료"])
  N7 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N3,N4,N5,N6,N7 chk;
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
  - action: 'waitFor'
    target: 'TBD:홈 요약 영역'
    desc: '홈 화면이 다 그려질 때까지 기다린다'
  - action: 'expectTitle'
    value: '전자결재'
    std: 'UX-A-08'
  - action: 'a11y'
    std: 'UX-A-15'
    name: 'home'
  - action: 'noOverflow'
    std: 'UX-L-03'
  - action: 'noHScroll'
    std: 'UX-C-02'
  - action: 'visual'
    name: 'TS-EA-002_홈'
    std: 'UX-L-02'
    mask: ['TBD:날짜·건수 표시 영역']
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 기준안 작성 (외부 표준 + 전자결재 표준 업무 흐름) |
