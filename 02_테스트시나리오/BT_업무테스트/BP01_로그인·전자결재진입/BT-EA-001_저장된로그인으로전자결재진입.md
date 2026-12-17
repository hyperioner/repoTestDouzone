---
id: BT-EA-001
title: 저장된 로그인으로 전자결재 진입
area: BP01_로그인·전자결재진입
process: BP01
case_type: 정상
screen: SCR-01 결재 HOME
actor: 기안자
priority: High
type: 자동
status: ready
version: 1.0
tags: [business, bp01]
related: [TS-EA-001]
data_change: false
---
# BT-EA-001 저장된 로그인으로 전자결재 진입

> 상태: **ready (검토 대기)** — 2026-12-17 UC화면접근 재탐색으로 요소를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 로그인 상태로 전자결재 주소에 접속하면 다시 로그인하지 않고 결재 HOME 이 열리는지 확인 |
| 업무프로세스 | 로그인·전자결재 진입 — 단계 4 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.1_BP01_로그인·전자결재진입.md)) |
| 구분 | **정상** |
| 화면 | SCR-01 결재 HOME |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 함께 보는 UI/UX 테스트 | [결재 HOME 진입 및 위젯 표시](../../A_결재HOME/TS-EA-001_결재HOME진입및위젯표시.md) |

## 2. 사전조건
- `npm run auth` 로 로그인 정보 저장

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 결재 HOME | 화면 제목 + 위젯 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | - |
| 4 | 🔍 확인 | 결재 HOME 제목을 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '결재 HOME' 문구가 표시된다 | - |
| 5 | 🔍 확인 | 좌측 메뉴를 확인한다 | - | '.ofMenuLnb :text-is("결재수신함")' 이(가) 화면에 보인다 | - |
| 6 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 7 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | - |
| 8 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 로그인 화면으로 돌아가지 않는다
- 결재 HOME 제목이 보인다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4{{"4. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '결재 H"}}
  N3 --> N4
  N5{{"5. '.ofMenuLnb :text-is(#quot;결재수신함#quot;)' 이(가) 화면에 보인다"}}
  N4 --> N5
  N6["6. 화면을 캡처한다 (증적)"]
  N5 --> N6
  N7{{"7. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 "}}
  N6 --> N7
  N8{{"8. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰,"}}
  N7 --> N8
  E(["종료"])
  N8 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N4,N5,N7,N8 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'goto'
    target: '${EA_URL}'
    desc: '로그인된 상태로 전자결재 화면에 접속한다'
    expect: '전자결재 화면(결재 HOME)이 열린다'
  - action: 'waitFor'
    target: '.ofMenuLnb'
    timeout: 60000
    desc: '좌측 전자결재 메뉴가 표시될 때까지 기다린다'
  - action: 'clickText'
    target: '닫기'
    frame: 'none'
    optional: true
    timeout: 8000
    desc: '공지 팝업이 뜨면 [닫기]를 누른다'
    expect: '공지 팝업이 닫힌다 (없으면 건너뜀)'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '결재 HOME'
    desc: '결재 HOME 제목을 확인한다'
  - action: 'expectVisible'
    target: '.ofMenuLnb :text-is("결재수신함")'
    desc: '좌측 메뉴를 확인한다'
  - action: 'screenshot'
    name: 'BT-EA-001_결재HOME'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 06_통합관리 업무프로세스(BP01) 기반 업무테스트 신설 (UC화면접근 재탐색) |
