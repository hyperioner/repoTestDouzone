---
id: TS-EA-201
title: 상신문서 목록 조회
area: C_상신보관함
screen: SCR-10 상신문서
actor: 기안자
priority: High
type: 자동
status: ready
version: 1.0
tags: [smoke, box]
std_items: [UX-N-01, UX-P-01, UX-E-01, UX-N-02, UX-A-02, UX-P-04]
data_change: false
---
# TS-EA-201 상신문서 목록 조회

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 기안자가 자신이 상신한 문서를 목록(기안일·제목/문서번호·기안자/기안부서·결재상태)으로 확인할 수 있는지 확인 |
| 화면 | SCR-10 상신문서 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 상신문서 목록 확인 |
| 표준항목 | UX-N-01, UX-P-01, UX-E-01, UX-N-02, UX-A-02, UX-P-04 |

## 2. 사전조건
- 테스트 계정에 상신문서 1건 이상 (jwjung: 2건)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 목록 컬럼 | 기안일 / 제목·문서번호 / 기안자·기안부서 / 결재상태 | 캡처 7_상신보관함.png |
| 출력 | 건수 | 2건 이상 | 제목 옆 표시 |
| 출력 | 조회 조건 | 기안일, 기간(기본 최근 3개월), 검색, 모든·진행·종결문서 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | '상신/보관함' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 클릭한다 | - | '상신문서' 화면으로 이동한다 | UX-N-01 |
| 6 | 🔍 확인 | 문서함 화면이 표시될 때까지 기다린다 | - | 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다 | UX-P-01 |
| 7 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '상신문서' 로 표시된다 | UX-N-02 |
| 8 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 9 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 10 | 🔍 확인 | 목록 건수를 확인한다 | - | 상신한 문서가 1건 이상 표시된다 | UX-E-01 |
| 11 | 🔍 확인 | 목록 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-02 |
| 12 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-P-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 목록이 3초 이내 표시
- 1건 이상 표시
- 목록 구조가 접근성 기준에 맞다
- 스크립트 오류 없음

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
  N6{{"6. 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다"}}
  N5 --> N6
  N7{{"7. 화면 제목이 '상신문서' 로 표시된다"}}
  N6 --> N7
  N8{{"8. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N7 --> N8
  N9{{"9. 검색어 입력창이 표시된다"}}
  N8 --> N9
  N10{{"10. 상신한 문서가 1건 이상 표시된다"}}
  N9 --> N10
  N11{{"11. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N10 --> N11
  N12{{"12. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N11 --> N12
  E(["종료"])
  N12 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6,N7,N8,N9,N10,N11,N12 chk;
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
  - action: 'perf'
    target: '.titleDivUnit .title'
    std: 'UX-P-01'
    desc: '문서함 화면이 표시될 때까지 기다린다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '상신문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''상신문서'' 로 표시된다'
  - action: 'expectText'
    target: '.titleDivUnit .cnt'
    value: '건'
    std: 'UX-E-01'
    desc: '문서 건수 표시를 확인한다'
    expect: '제목 옆에 ''N건'' 형식으로 건수가 표시된다'
  - action: 'expectVisible'
    target: '.searchInput input'
    std: 'UX-E-02'
    desc: '검색 입력창을 확인한다'
    expect: '검색어 입력창이 표시된다'
  - action: 'expectCount'
    target: 'ul.tableBody > li'
    value: '>=1'
    std: 'UX-E-01'
    desc: '목록 건수를 확인한다'
    expect: '상신한 문서가 1건 이상 표시된다'
  - action: 'a11y'
    target: '#contents'
    std: 'UX-A-02'
    name: 'submit-list'
    desc: '목록 접근성을 점검한다'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
