---
id: TS-EA-003
title: 결재 HOME 접근성 및 시각 일관성
area: A_결재HOME
screen: SCR-01 결재 HOME
actor: 기안자·결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [a11y, visual]
std_items: [UX-A-15, UX-A-01, UX-A-03, UX-A-08, UX-A-09, UX-A-11, UX-A-14, UX-A-16, UX-A-19, UX-L-02, UX-L-03, UX-C-02]
data_change: false
---
# TS-EA-003 결재 HOME 접근성 및 시각 일관성

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 결재 HOME 이 접근성 기준(WCAG 2.2 AA/KWCAG 2.2)을 지키고, 잘림·가로 스크롤 없이 기준 화면과 같게 보이는지 확인 |
| 화면 | SCR-01 결재 HOME |
| 사용자 | 기안자·결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 점검 완료 |
| 표준항목 | UX-A-15, UX-A-01, UX-A-03, UX-A-08, UX-A-09, UX-A-11, UX-A-14, UX-A-16, UX-A-19, UX-L-02, UX-L-03, UX-C-02 |

## 2. 사전조건
- TS-EA-001 통과

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | axe 위반 | critical·serious 0건 | 탐색 시 대체텍스트 없는 이미지 4개, 이름 없는 아이콘 버튼 6개 관찰 |
| 출력 | 브라우저 제목 | '전자결재' 포함 | 현재 '미코그룹(개발) [4200]' — 화면별 제목이 아님 (결함 후보) |
| 출력 | 기준 이미지 | TS-EA-003_결재HOME.png | 첫 실행에 생성. 날짜·건수·문서 목록 영역은 가림 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 결재 HOME 이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 5 | 🔍 확인 | 브라우저 탭 제목을 확인한다 | - | 브라우저 제목에 '전자결재'가 포함된다 | UX-A-08 |
| 6 | 🔍 확인 | 결재 HOME 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-15 |
| 7 | 🔍 확인 | 글자 잘림을 확인한다 | - | 글자가 잘린 버튼·라벨·제목이 없다 | UX-L-03 |
| 8 | 🔍 확인 | 가로 스크롤을 확인한다 | - | 가로 스크롤이 생기지 않는다 | UX-C-02 |
| 9 | 🔍 확인 | 기준 화면과 비교한다 | - | 기준 화면과 차이가 1% 이하이다 | UX-L-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 접근성 critical·serious 위반 0건
- 브라우저 제목에 현재 화면(전자결재) 표시
- 글자 잘림·가로 스크롤 없음
- 기준 화면 대비 차이 1% 이하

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
  N4["4. 결재 HOME 이 다 그려질 때까지 기다린다"]
  N3 --> N4
  N5{{"5. 브라우저 제목에 '전자결재'가 포함된다"}}
  N4 --> N5
  N6{{"6. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N5 --> N6
  N7{{"7. 글자가 잘린 버튼·라벨·제목이 없다"}}
  N6 --> N7
  N8{{"8. 가로 스크롤이 생기지 않는다"}}
  N7 --> N8
  N9{{"9. 기준 화면과 차이가 1% 이하이다"}}
  N8 --> N9
  E(["종료"])
  N9 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N7,N8,N9 chk;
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
  - action: 'waitFor'
    target: 'text=결재 타임라인'
    desc: '결재 HOME 이 다 그려질 때까지 기다린다'
  - action: 'expectTitle'
    value: '전자결재'
    std: 'UX-A-08'
    desc: '브라우저 탭 제목을 확인한다'
    expect: '브라우저 제목에 ''전자결재''가 포함된다'
  - action: 'a11y'
    std: 'UX-A-15'
    name: 'home'
    desc: '결재 HOME 접근성을 점검한다'
  - action: 'noOverflow'
    std: 'UX-L-03'
  - action: 'noHScroll'
    std: 'UX-C-02'
  - action: 'visual'
    name: 'TS-EA-003_결재HOME'
    std: 'UX-L-02'
    mask: ['#contents ul', 'text=결재 타임라인 >> xpath=../..']
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
