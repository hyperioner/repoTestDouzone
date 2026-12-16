---
id: TS-EA-351
title: 결재문서 열람(상신문서 → 문서 창)
area: D_결재수신함
screen: SCR-40 결재문서 조회 창(팝업)
actor: 기안자
priority: High
type: 자동
status: ready
version: 1.0
tags: [smoke, view, popup]
std_items: [UX-E-07, UX-N-05, UX-N-03, UX-A-10, UX-L-01]
data_change: false
---
# TS-EA-351 결재문서 열람(상신문서 → 문서 창)

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 목록에서 문서를 누르면 문서 창이 열리고 품의번호·보안등급·결재란·제목·내용이 보이는지 확인 |
| 화면 | SCR-40 결재문서 조회 창(팝업) |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 상신문서 |
| 종료 | 문서 창 닫기 ([결재취소]는 누르지 않음) |
| 표준항목 | UX-E-07, UX-N-05, UX-N-03, UX-A-10, UX-L-01 |

## 2. 사전조건
- 상신문서 1건 이상

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 문서 | 일반 품의서: 품의번호 (주)미코에이아이-YYYY-NNNN, 보안등급, 기안일시, 결재란(서명), 제목, 품의 내용 | 캡처 8_결재조회.png |
| 출력 | 툴바 | 중요문서·공유·의견·수정·인쇄·이력 아이콘 + [결재취소] | 아이콘 버튼 이름 확인 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | '상신/보관함' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 클릭한다 | - | '상신문서' 화면으로 이동한다 | UX-N-01 |
| 6 | ▶ 동작 | 'ul.tableBody > li' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 7 | ▶ 동작 | 목록 첫 문서의 제목을 누른다 | - | 결재문서 조회 창이 새 창으로 열린다 | UX-N-05 |
| 8 | ▶ 동작 | 'text=품의번호' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | UX-E-07 |
| 9 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=보안등급' 이(가) 화면에 보인다 | UX-E-07 |
| 10 | 🔍 확인 | [결재취소] 버튼 위치를 확인한다 (누르지 않음) | - | 'role=button[name="결재취소"]' 이(가) 화면에 보인다 | UX-L-01 |
| 11 | 🔍 확인 | 문서 창 접근성(아이콘 버튼 이름 등)을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-10 |
| 12 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 13 | ▶ 동작 | 문서 창을 닫는다 | - | 원래 화면으로 돌아간다 | UX-N-03 |
| 14 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 상신문서 목록이 그대로 보인다 | UX-N-03 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 문서 창이 새 창으로 열린다
- 문서 주요 항목이 보인다
- 아이콘 버튼 이름이 접근성 도구에서 읽힌다
- 창을 닫으면 목록으로 돌아온다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N3 --> N4
  N5["5. 좌측 메뉴 '상신문서' 를 클릭한다"]
  N4 --> N5
  N6["6. 'ul.tableBody  li' 이(가) 나타날 때까지 기다린다"]
  N5 --> N6
  N7["7. 목록 첫 문서의 제목을 누른다"]
  N6 --> N7
  N8["8. 'text=품의번호' 이(가) 나타날 때까지 기다린다"]
  N7 --> N8
  N9{{"9. 'text=보안등급' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10{{"10. 'role=button[name=#quot;결재취소#quot;]' 이(가) 화면에 보인다"}}
  N9 --> N10
  N11{{"11. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N10 --> N11
  N12["12. 화면을 캡처한다 (증적)"]
  N11 --> N12
  N13["13. 문서 창을 닫는다"]
  N12 --> N13
  N14{{"14. 상신문서 목록이 그대로 보인다"}}
  N13 --> N14
  E(["종료"])
  N14 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N9,N10,N11,N14 chk;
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
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신/보관함")'
    desc: '좌측 메뉴 ''상신/보관함'' 를 눌러 펼친다'
    expect: '''상신/보관함'' 하위 메뉴가 펼쳐진다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''상신문서'' 를 클릭한다'
    expect: '''상신문서'' 화면으로 이동한다'
  - action: 'waitFor'
    target: 'ul.tableBody > li'
  - action: 'popup'
    target: 'ul.tableBody > li >> nth=0 >> .titDiv'
    std: 'UX-N-05'
    desc: '목록 첫 문서의 제목을 누른다'
    expect: '결재문서 조회 창이 새 창으로 열린다'
  - action: 'waitFor'
    target: 'text=품의번호'
    frame: 'none'
    timeout: 30000
    std: 'UX-E-07'
  - action: 'expectVisible'
    target: 'text=보안등급'
    frame: 'none'
    std: 'UX-E-07'
  - action: 'expectVisible'
    target: 'role=button[name="결재취소"]'
    frame: 'none'
    std: 'UX-L-01'
    desc: '[결재취소] 버튼 위치를 확인한다 (누르지 않음)'
  - action: 'a11y'
    frame: 'none'
    std: 'UX-A-10'
    name: 'doc-view'
    desc: '문서 창 접근성(아이콘 버튼 이름 등)을 점검한다'
  - action: 'screenshot'
    name: 'TS-EA-351_문서조회'
  - action: 'closePopup'
    std: 'UX-N-03'
    desc: '문서 창을 닫는다'
  - action: 'expectVisible'
    target: '.titleDivUnit .title'
    std: 'UX-N-03'
    expect: '상신문서 목록이 그대로 보인다'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
