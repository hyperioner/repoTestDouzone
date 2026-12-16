---
id: TS-EA-904
title: 셀프테스트 상신(데이터 변경)
screen: SCR-EA-902
priority: Low
tags: [selftest]
std_items: [UX-E-06]
data_change: true
area: Z_셀프테스트
actor: 결재자
type: 자동
status: ready
version: 1.0
---
# TS-EA-904 셀프테스트 상신(데이터 변경)

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 프레임워크 셀프테스트 (모의 화면) |

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 전자결재 화면에 접속한다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | UX-E-06 |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 전자결재 화면에 접속한다"]
  S --> N1
  E(["종료"])
  N1 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
    std: UX-E-06
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | 셀프테스트 |
