---
id: TS-EA-304
title: 전체결재문서 목록·검색 및 이미지 대체텍스트
area: D_결재수신함
screen: SCR-37 전체결재문서
actor: 결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [box, a11y]
std_items: [UX-E-02, UX-P-01, UX-A-01]
data_change: false
---
# TS-EA-304 전체결재문서 목록·검색 및 이미지 대체텍스트

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 여러 부서 문서가 보이는 전체결재문서에서 검색이 되고, 목록의 사용자 사진 등 이미지에 대체텍스트가 있는지 확인 |
| 화면 | SCR-37 전체결재문서 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 검색 결과 확인 |
| 표준항목 | UX-E-02, UX-P-01, UX-A-01 |

## 2. 사전조건
- 전체결재문서에 문서가 여러 건 (탐색 시 20건 이상, 대체텍스트 없는 이미지 30개 관찰 → 결함 후보)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 검색어 | 테스트 | - |
| 출력 | 결과 | 제목에 테스트가 들어간 문서 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '전체결재문서' 를 클릭한다 | - | '전체결재문서' 화면으로 이동한다 | UX-N-01 |
| 5 | 🔍 확인 | 화면 표시 시간을 잰다 | - | 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다 | UX-P-01 |
| 6 | 🔍 확인 | 목록 건수를 확인한다 | - | 'ul.tableBody > li' 의 건수가 1건 이상 이다 | UX-E-01 |
| 7 | ▶ 동작 | 검색창에 검색어를 입력한다 | 테스트 | 입력한 값이 입력란에 표시된다 | UX-E-02 |
| 8 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 9 | 🔍 확인 | 목록 건수를 확인한다 | - | 'ul.tableBody > li' 의 건수가 1건 이상 이다 | UX-E-02 |
| 10 | 🔍 확인 | 목록 이미지 대체텍스트 등 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-01 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 목록 3초 이내 표시
- 검색 결과가 맞다
- 이미지 대체텍스트 누락 0건

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 결재자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 메뉴 '전체결재문서' 를 클릭한다"]
  N3 --> N4
  N5{{"5. 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다"}}
  N4 --> N5
  N6{{"6. 'ul.tableBody  li' 의 건수가 1건 이상 이다"}}
  N5 --> N6
  N7["7. 검색창에 검색어를 입력한다"]
  N6 --> N7
  N8["8. 키보드 'Enter' 키를 누른다"]
  N7 --> N8
  N9{{"9. 'ul.tableBody  li' 의 건수가 1건 이상 이다"}}
  N8 --> N9
  N10{{"10. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N9 --> N10
  E(["종료"])
  N10 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N9,N10 chk;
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
    target: '.ofMenuLnb :text-is("전체결재문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''전체결재문서'' 를 클릭한다'
    expect: '''전체결재문서'' 화면으로 이동한다'
  - action: 'perf'
    target: '.titleDivUnit .title'
    std: 'UX-P-01'
  - action: 'expectCount'
    target: 'ul.tableBody > li'
    value: '>=1'
    std: 'UX-E-01'
  - action: 'fill'
    target: '.searchInput input'
    value: '테스트'
    std: 'UX-E-02'
    desc: '검색창에 검색어를 입력한다'
  - action: 'press'
    target: '.searchInput input'
    value: 'Enter'
  - action: 'expectCount'
    target: 'ul.tableBody > li'
    value: '>=1'
    std: 'UX-E-02'
  - action: 'a11y'
    target: '#contents'
    std: 'UX-A-01'
    name: 'all-docs'
    desc: '목록 이미지 대체텍스트 등 접근성을 점검한다'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
