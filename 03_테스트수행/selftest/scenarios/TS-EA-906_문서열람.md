---
id: TS-EA-906
title: 셀프테스트 결재문서 열람(통과 케이스)
area: Z_셀프테스트
screen: SCR-EA-906
actor: 결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [selftest]
std_items: [UX-E-07, UX-P-01, UX-A-15]
---
# TS-EA-906 셀프테스트 결재문서 열람

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 결재 문서 화면을 연다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | - |
| 2 | 🔍 확인 | 화면 표시 시간을 잰다 | - | 3초 이내에 'h1' 이(가) 표시된다 | UX-P-01 |
| 3 | 🔍 확인 | 문서 제목을 확인한다 | - | 'h1' 에 '출장 신청' 문구가 표시된다 | UX-E-07 |
| 4 | 🔍 확인 | 화면 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-15 |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 결재 문서 화면을 연다"]
  S --> N1
  N2{{"2. 3초 이내에 'h1' 이(가) 표시된다"}}
  N1 --> N2
  N3{{"3. 'h1' 에 '출장 신청' 문구가 표시된다"}}
  N2 --> N3
  N4{{"4. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N3 --> N4
  E(["종료"])
  N4 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N2,N3,N4 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${DOC_URL}'
    desc: 결재 문서 화면을 연다
  - action: perf
    target: 'h1'
    std: UX-P-01
  - action: expectText
    target: 'h1'
    value: 출장 신청
    std: UX-E-07
    desc: 문서 제목을 확인한다
  - action: a11y
    std: UX-A-15
    name: doc
```
