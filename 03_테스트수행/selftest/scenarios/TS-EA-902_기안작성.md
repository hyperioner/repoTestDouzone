---
id: TS-EA-902
title: 셀프테스트 기안작성 필수값
screen: SCR-EA-902
priority: High
tags: [selftest]
std_items: [UX-N-01, UX-F-01, UX-L-03]
area: Z_셀프테스트
actor: 결재자
type: 자동
status: ready
version: 1.0
---
# TS-EA-902 셀프테스트 기안작성 필수값

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 프레임워크 셀프테스트 (모의 화면) |

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 전자결재 화면에 접속한다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | - |
| 2 | ▶ 동작 | '기안작성' 메뉴(버튼)를 클릭한다 | - | 해당 화면으로 이동한다 | UX-N-01 |
| 3 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | '#title' 이(가) 화면에 보인다 | - |
| 4 | 🔍 확인 | '#save' 을(를) 클릭한다 | - | 알림창이 표시된다 (문구: '제목을 입력') | UX-F-01 |
| 5 | 🔍 확인 | 글자 잘림을 확인한다 | - | 글자가 잘린 버튼·라벨·제목이 없다 | UX-L-03 |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. '기안작성' 메뉴(버튼)를 클릭한다"]
  N1 --> N2
  N3{{"3. '#title' 이(가) 화면에 보인다"}}
  N2 --> N3
  N4{{"4. 알림창이 표시된다 (문구: '제목을 입력')"}}
  N3 --> N4
  N5{{"5. 글자가 잘린 버튼·라벨·제목이 없다"}}
  N4 --> N5
  E(["종료"])
  N5 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N3,N4,N5 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
  - action: clickText
    target: 기안작성
    std: UX-N-01
  - action: expectVisible
    target: '#title'
  - action: expectDialog
    target: '#save'
    value: accept
    text: 제목을 입력
    std: UX-F-01
  - action: noOverflow
    target: 'main span, button'
    std: UX-L-03
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 셀프테스트 |
