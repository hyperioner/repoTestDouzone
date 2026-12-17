---
id: EX-EA-909
title: 셀프테스트 확장테스트 역할 랜덤 배정
area: Z_셀프테스트
process: BP10
case_type: 정상
screen: SCR-EA-909
actor: 기안자 → 결재자1
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [selftest, extended]
---
# EX-EA-909 셀프테스트 확장테스트 역할 랜덤 배정

> 확장테스트 진입 조건(기본 결재 통과 전 자동 제외)과 테스트 계정 역할 랜덤 배정(`${DRAFTER_NAME}` 등)을 점검합니다.

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 전자결재 화면에 접속한다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | - |
| 2 | ▶ 동작 | 기안작성 메뉴를 누른다 | - | 클릭한 기능이 동작한다 | - |
| 3 | ▶ 동작 | 제목에 기안자·결재자 이름을 입력한다 | ${DRAFTER_NAME}/${APPROVER1_NAME} | 입력한 값이 입력란에 표시된다 | - |
| 4 | 🔍 확인 | 입력한 값을 확인한다 | - | '#title' 의 값이 '${DRAFTER_NAME}/${APPROVER1_NAME}' 이다 | - |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 → 결재자1 · 로그인 상태"])
  N1["1. 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 기안작성 메뉴를 누른다"]
  N1 --> N2
  N3["3. 제목에 기안자·결재자 이름을 입력한다"]
  N2 --> N3
  N4{{"4. '#title' 의 값이 '${DRAFTER_NAME}/${APPROVER1_NAME}' 이다"}}
  N3 --> N4
  E(["종료"])
  N4 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N4 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
    desc: 전자결재 화면에 접속한다
  - action: click
    target: '#m-draft'
    desc: 기안작성 메뉴를 누른다
  - action: fill
    target: '#title'
    value: '${DRAFTER_NAME}/${APPROVER1_NAME}'
    desc: 제목에 기안자·결재자 이름을 입력한다
  - action: expectValue
    target: '#title'
    value: '${DRAFTER_NAME}/${APPROVER1_NAME}'
    desc: 입력한 값을 확인한다
```
