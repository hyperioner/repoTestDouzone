---
id: TS-EA-605
title: 메뉴 검색으로 화면 이동
area: G_공통호환
screen: 공통 상단 메뉴 검색
actor: 기안자·결재자
priority: Low
type: 자동
status: draft
version: 1.0
tags: [nav]
std_items: [UX-N-01, UX-N-02]
data_change: false
---
# TS-EA-605 메뉴 검색으로 화면 이동

> 상태: **draft** — `TBD:` 셀렉터가 남아 있어 자동 실행에서 제외됩니다. 화면에서 요소를 확인해 채운 뒤 `status: ready` 로 바꿉니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 좌측 위 '메뉴 검색'에 화면 이름을 입력해 바로 이동할 수 있는지 확인 |
| 화면 | 공통 상단 메뉴 검색 |
| 사용자 | 기안자·결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 이동 확인 |
| 표준항목 | UX-N-01, UX-N-02 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 검색어 | 대결자 | - |
| 출력 | 이동 | 대결자설정 화면 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | '메뉴 검색'에 '대결자'를 입력한다 | 대결자 | 입력한 값이 입력란에 표시된다 | UX-N-01 |
| 5 | ▶ 동작 | 검색 결과에서 대결자설정을 누른다 | - | 해당 화면으로 이동한다 | UX-N-01 |
| 6 | 🔍 확인 | 표시 문구를 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '대결자설정' 문구가 표시된다 | UX-N-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 검색 결과에 대결자설정이 나온다
- 누르면 해당 화면으로 이동하고 좌측 메뉴에 강조된다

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
  N4["4. '메뉴 검색'에 '대결자'를 입력한다"]
  N3 --> N4
  N5["5. 검색 결과에서 대결자설정을 누른다"]
  N4 --> N5
  N6{{"6. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '대결자설"}}
  N5 --> N6
  E(["종료"])
  N6 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6 chk;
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
  - action: 'fill'
    target: 'TBD:메뉴 검색 입력창'
    value: '대결자'
    std: 'UX-N-01'
    desc: '''메뉴 검색''에 ''대결자''를 입력한다'
  - action: 'clickText'
    target: '대결자설정'
    std: 'UX-N-01'
    desc: '검색 결과에서 대결자설정을 누른다'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '대결자설정'
    std: 'UX-N-02'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
