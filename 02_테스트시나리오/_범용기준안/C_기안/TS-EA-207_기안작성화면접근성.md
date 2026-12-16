---
id: TS-EA-207
title: 기안 작성 화면 접근성
area: C_기안
actor: 기안자
priority: Medium
type: 자동
status: draft
version: 1.0
tags: [a11y]
std_items: [UX-A-15, UX-F-04, UX-A-10, UX-A-16, UX-L-03]
data_change: false
---
# TS-EA-207 기안 작성 화면 접근성

> 상태: **draft (기준안)** — 실제 화면 탐색(`npm run explore`) 후 `TBD:` 셀렉터와 메뉴명·데이터를 확정하고 `status: ready` 로 바꿉니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 입력 필드 레이블, 버튼 이름, 클릭 대상 크기 등 작성 화면의 접근성과 글자 잘림을 확인 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 기안 작성 화면 |
| 종료 | 점검 완료 (저장하지 않음) |
| 표준항목 | UX-A-15, UX-F-04, UX-A-10, UX-A-16, UX-L-03 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | axe 위반 목록 | critical·serious 0건 | label, button-name, target-size 포함 |
| 출력 | 초점 순회 | 제목 입력란 도달 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 홈 화면이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 메뉴에서 '기안 작성' 을 클릭한다 | - | 결재 양식 선택 화면이 열린다 | UX-N-01 |
| 3 | ▶ 동작 | 양식 목록에서 '테스트용 일반 기안' 양식을 선택한다 | - | 기안 작성 화면이 열린다 | - |
| 4 | 🔍 확인 | 작성 화면 접근성을 점검한다 (레이블·버튼 이름·대상 크기) | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-15 |
| 5 | 🔍 확인 | Tab 키를 15회 누른다 | - | 제목 에 초점이 도달하고 초점 위치가 보인다 | UX-F-04 |
| 6 | 🔍 확인 | 글자 잘림을 확인한다 | - | 글자가 잘린 버튼·라벨·제목이 없다 | UX-L-03 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 접근성 critical·serious 0건
- 제목 입력란에 Tab 으로 도달
- 글자 잘림 없음

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 메뉴에서 '기안 작성' 을 클릭한다"]
  N1 --> N2
  N3["3. 양식 목록에서 '테스트용 일반 기안' 양식을 선택한다"]
  N2 --> N3
  N4{{"4. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N3 --> N4
  N5{{"5. 제목 에 초점이 도달하고 초점 위치가 보인다"}}
  N4 --> N5
  N6{{"6. 글자가 잘린 버튼·라벨·제목이 없다"}}
  N5 --> N6
  E(["종료"])
  N6 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N4,N5,N6 chk;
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
  - action: 'click'
    target: 'TBD:기안 작성 메뉴'
    frame: 'none'
    std: 'UX-N-01'
    desc: '메뉴에서 ''기안 작성'' 을 클릭한다'
    expect: '결재 양식 선택 화면이 열린다'
  - action: 'click'
    target: 'TBD:테스트 양식(일반 기안)'
    desc: '양식 목록에서 ''테스트용 일반 기안'' 양식을 선택한다'
    expect: '기안 작성 화면이 열린다'
  - action: 'a11y'
    std: 'UX-A-15'
    name: 'draft-form'
    desc: '작성 화면 접근성을 점검한다 (레이블·버튼 이름·대상 크기)'
  - action: 'keyboardTab'
    value: 15
    reach: ['제목']
    std: 'UX-F-04'
  - action: 'noOverflow'
    std: 'UX-L-03'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 기준안 작성 (외부 표준 + 전자결재 표준 업무 흐름) |
