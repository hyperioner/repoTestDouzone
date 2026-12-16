---
id: TS-EA-905
title: 셀프테스트 초점 가림(UX-A-18)
screen: SCR-EA-905
priority: Low
tags: [selftest]
std_items: [UX-A-18]
area: Z_셀프테스트
actor: 결재자
type: 자동
status: ready
version: 1.0
---
# TS-EA-905 셀프테스트 초점 가림(UX-A-18)

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 프레임워크 셀프테스트 (모의 화면) |

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | '${FOCUS_URL}' 주소로 이동한다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | - |
| 2 | 🔍 확인 | Tab 키를 2회 누른다 | - | 보이는버튼 에 초점이 도달하고 초점 위치가 보인다 | UX-A-18 |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. '${FOCUS_URL}' 주소로 이동한다"]
  S --> N1
  N2{{"2. 보이는버튼 에 초점이 도달하고 초점 위치가 보인다"}}
  N1 --> N2
  E(["종료"])
  N2 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N2 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${FOCUS_URL}'
  - action: keyboardTab
    value: 2
    reach: [보이는버튼]
    requireNotObscured: true
    std: UX-A-18
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 셀프테스트 |
