---
id: TS-EA-602
title: Microsoft Edge 브라우저 호환
area: G_공통호환
screen: SCR-01 결재 HOME, SCR-10 상신문서
actor: 기안자·결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [compat]
std_items: [UX-C-01]
data_change: false
browser: msedge
---
# TS-EA-602 Microsoft Edge 브라우저 호환

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 사내 표준 브라우저(Edge)에서 결재 HOME·상신문서가 정상 표시되는지 확인 (사용자 캡처도 Edge) |
| 화면 | SCR-01 결재 HOME, SCR-10 상신문서 |
| 사용자 | 기안자·결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 점검 완료 |
| 표준항목 | UX-C-01 |

## 2. 사전조건
- PC 에 Microsoft Edge 설치

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 브라우저 | Microsoft Edge | - |
| 출력 | 결과 | Chrome 과 같은 화면 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | 🔍 확인 | 표시 문구를 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '결재 HOME' 문구가 표시된다 | UX-C-01 |
| 5 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | '상신/보관함' 하위 메뉴가 펼쳐진다 | - |
| 6 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 클릭한다 | - | '상신문서' 화면으로 이동한다 | UX-N-01 |
| 7 | 🔍 확인 | 표시 문구를 확인한다 | - | '.titleDivUnit .title' 에 '상신문서' 문구가 표시된다 | UX-C-01 |
| 8 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-C-01 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 화면이 정상 표시된다
- 스크립트 오류 없음

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자·결재자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4{{"4. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '결재 H"}}
  N3 --> N4
  N5["5. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N4 --> N5
  N6["6. 좌측 메뉴 '상신문서' 를 클릭한다"]
  N5 --> N6
  N7{{"7. '.titleDivUnit .title' 에 '상신문서' 문구가 표시된다"}}
  N6 --> N7
  N8{{"8. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 "}}
  N7 --> N8
  E(["종료"])
  N8 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N4,N7,N8 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'goto'
    target: '${EA_URL}'
    std: 'UX-N-01'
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
    desc: '공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다'
    expect: '공지 팝업이 닫힌다 (팝업이 없으면 건너뜀)'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '결재 HOME'
    std: 'UX-C-01'
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신/보관함")'
    desc: '좌측 메뉴 ''상신/보관함'' 를 눌러 펼친다'
    expect: '''상신/보관함'' 하위 메뉴가 펼쳐진다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''상신문서'' 를 클릭한다'
    expect: '''상신문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '상신문서'
    std: 'UX-C-01'
  - action: 'noConsoleErrors'
    std: 'UX-C-01'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
