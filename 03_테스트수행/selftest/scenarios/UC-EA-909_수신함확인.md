---
id: UC-EA-909
title: 셀프테스트 UC단위테스트 결재수신함 확인
area: Z_셀프테스트
process: BP05
screen: SCR-EA-909
uc: { no: 909, biz: 전자결재, l1: 결재수신함, l2: 미결문서, contact: 셀프 }
actor: 담당자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [selftest, uc-unit]
---
# UC-EA-909 셀프테스트 UC단위테스트 결재수신함 확인

> UC단위테스트가 기본 회차에서 제외되고, `--uc` · `--area` · `--owner` · `--plan` 으로만 선택·계획·보고되는지 점검합니다.

## 4. 수행 절차
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 결재 문서 화면을 연다 | - | 화면이 열린다 (로그인 화면으로 돌아가지 않음) | - |
| 2 | 🔍 확인 | 문서 제목을 확인한다 | - | 'h1' 에 '출장 신청' 문구가 표시된다 | - |
<!-- /AUTO:STEPS -->

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 담당자 · 로그인 상태"])
  N1["1. 결재 문서 화면을 연다"]
  S --> N1
  N2{{"2. 'h1' 에 '출장 신청' 문구가 표시된다"}}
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
    target: '${DOC_URL}'
    desc: 결재 문서 화면을 연다
  - action: expectText
    target: 'h1'
    value: 출장 신청
    desc: 문서 제목을 확인한다
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | UC단위테스트 회차(--uc/--area/--owner/--plan) 셀프테스트 |
