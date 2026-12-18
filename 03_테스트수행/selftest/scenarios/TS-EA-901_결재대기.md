---
id: TS-EA-901
title: 셀프테스트 결재대기 목록
screen: SCR-EA-901
priority: High
tags: [smoke, selftest]
std_items: [UX-N-01, UX-P-01, UX-E-01, UX-E-02, UX-E-07, UX-A-15, UX-P-04, UX-L-02]
area: Z_셀프테스트
actor: 결재자
type: 자동
status: ready
version: 1.0
---
# TS-EA-901 셀프테스트 결재대기 목록

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 프레임워크 셀프테스트 (모의 화면) |

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 전자결재 화면에 접속한다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | UX-N-01 |
| 2 | 🔍 확인 | 목록 로딩 | - | 3초 이내에 '#grid' 이(가) 표시된다 | UX-P-01 |
| 3 | 🔍 확인 | 목록 건수를 확인한다 | - | '#grid tbody tr' 의 건수가 3건 이상 이다 | UX-E-01 |
| 4 | ▶ 동작 | '#q' 입력란에 값을 입력한다 | 구매 | 입력한 값이 입력란에 표시된다 | - |
| 5 | ▶ 동작 | '#search' 을(를) 클릭한다 | - | 클릭한 기능이 동작한다 | - |
| 6 | 🔍 확인 | 검색 결과 1건 | - | '#grid tbody tr:visible' 의 건수가 1건 이다 | UX-E-02 |
| 7 | ▶ 동작 | '#q' 입력란에 값을 입력한다 | (빈 값) | 입력한 값이 입력란에 표시된다 | - |
| 8 | ▶ 동작 | '#search' 을(를) 클릭한다 | - | 클릭한 기능이 동작한다 | - |
| 9 | ▶ 동작 | '#doc1' 을(를) 클릭해 새 창을 연다 | - | 새 창(팝업)이 열린다 | UX-N-05 |
| 10 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목에 'EA-001' 가 포함된다 | UX-E-07 |
| 11 | ▶ 동작 | 새 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 12 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-P-04 |
| 13 | 🔍 확인 | 화면 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-15 |
| 14 | 🔍 확인 | Tab 키를 5회 누른다 | - | 조회 에 초점이 도달하고 초점 위치가 보인다 | UX-A-05 |
| 15 | 🔍 확인 | 기준 화면과 비교한다 | - | 기준 화면과 차이가 1% 이하이다 | UX-L-02 |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 전자결재 화면에 접속한다"]
  S --> N1
  N2{{"2. 3초 이내에 '#grid' 이(가) 표시된다"}}
  N1 --> N2
  N3{{"3. '#grid tbody tr' 의 건수가 3건 이상 이다"}}
  N2 --> N3
  N4["4. '#q' 입력란에 값을 입력한다"]
  N3 --> N4
  N5["5. '#search' 을(를) 클릭한다"]
  N4 --> N5
  N6{{"6. '#grid tbody tr:visible' 의 건수가 1건 이다"}}
  N5 --> N6
  N7["7. '#q' 입력란에 값을 입력한다"]
  N6 --> N7
  N8["8. '#search' 을(를) 클릭한다"]
  N7 --> N8
  N9["9. '#doc1' 을(를) 클릭해 새 창을 연다"]
  N8 --> N9
  N10{{"10. 화면 제목에 'EA-001' 가 포함된다"}}
  N9 --> N10
  N11["11. 새 창을 닫는다"]
  N10 --> N11
  N12{{"12. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N11 --> N12
  N13{{"13. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N12 --> N13
  N14{{"14. 조회 에 초점이 도달하고 초점 위치가 보인다"}}
  N13 --> N14
  N15{{"15. 기준 화면과 차이가 1% 이하이다"}}
  N14 --> N15
  E(["종료"])
  N15 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N2,N3,N6,N10,N12,N13,N14,N15 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
    std: UX-N-01
  - action: perf
    target: '#grid'
    std: UX-P-01
    desc: 목록 로딩
  - action: expectCount
    target: '#grid tbody tr'
    value: '>=3'
    std: UX-E-01
  - action: fill
    target: '#q'
    value: 구매
  - action: click
    target: '#search'
  - action: expectCount
    target: '#grid tbody tr:visible'
    value: '1'
    std: UX-E-02
    desc: 검색 결과 1건
  - action: fill
    target: '#q'
    value: ''
  - action: click
    target: '#search'
  - action: popup
    target: '#doc1'
    std: UX-N-05
  - action: expectTitle
    value: 'EA-001'
    std: UX-E-07
  - action: closePopup
  - action: noConsoleErrors
    std: UX-P-04
  - action: a11y
    std: UX-A-15
  - action: keyboardTab
    value: 5
    reach: [조회]
    std: UX-A-05
  - action: visual
    name: selftest-wait
    std: UX-L-02
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 셀프테스트 |
