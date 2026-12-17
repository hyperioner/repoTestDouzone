---
id: TS-EA-303
title: 수신참조·수신·시행문서 조회
area: D_결재수신함
screen: SCR-34~36 수신참조문서·수신문서·시행문서
actor: 결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [box]
std_items: [UX-E-01, UX-L-05]
data_change: false
---
# TS-EA-303 수신참조·수신·시행문서 조회

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 수신 계열 문서함 3개가 열리고 처리 버튼(전체열람·열람·전체시행·시행)이 일관된 위치에 있는지 확인 |
| 화면 | SCR-34~36 수신참조문서·수신문서·시행문서 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 3개 화면 확인 (버튼은 누르지 않음) |
| 표준항목 | UX-E-01, UX-L-05 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 수신참조문서 | [전체열람] [열람], 모든·열람·미열람 | - |
| 출력 | 수신문서 | 모든·열람·미열람 | - |
| 출력 | 시행문서 | [전체시행] [시행], 모든·시행·미시행 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '수신참조문서' 를 클릭한다 | - | '수신참조문서' 화면으로 이동한다 | UX-N-01 |
| 5 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '수신참조문서' 로 표시된다 | UX-N-02 |
| 6 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 7 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 8 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'role=button[name="전체열람"]' 이(가) 화면에 보인다 | UX-L-05 |
| 9 | ▶ 동작 | 좌측 메뉴 '수신문서' 를 클릭한다 | - | '수신문서' 화면으로 이동한다 | UX-N-01 |
| 10 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '수신문서' 로 표시된다 | UX-N-02 |
| 11 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 12 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 13 | ▶ 동작 | 좌측 메뉴 '시행문서' 를 클릭한다 | - | '시행문서' 화면으로 이동한다 | UX-N-01 |
| 14 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '시행문서' 로 표시된다 | UX-N-02 |
| 15 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 16 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 17 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'role=button[name="전체시행"]' 이(가) 화면에 보인다 | UX-L-05 |
| 18 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-P-04 |
| 19 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | UX-N-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 3개 화면 모두 열린다
- 처리 버튼이 같은 위치에 있다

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
  N4["4. 좌측 메뉴 '수신참조문서' 를 클릭한다"]
  N3 --> N4
  N5{{"5. 화면 제목이 '수신참조문서' 로 표시된다"}}
  N4 --> N5
  N6{{"6. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N5 --> N6
  N7{{"7. 검색어 입력창이 표시된다"}}
  N6 --> N7
  N8{{"8. 'role=button[name=#quot;전체열람#quot;]' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9["9. 좌측 메뉴 '수신문서' 를 클릭한다"]
  N8 --> N9
  N10{{"10. 화면 제목이 '수신문서' 로 표시된다"}}
  N9 --> N10
  N11{{"11. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N10 --> N11
  N12{{"12. 검색어 입력창이 표시된다"}}
  N11 --> N12
  N13["13. 좌측 메뉴 '시행문서' 를 클릭한다"]
  N12 --> N13
  N14{{"14. 화면 제목이 '시행문서' 로 표시된다"}}
  N13 --> N14
  N15{{"15. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N14 --> N15
  N16{{"16. 검색어 입력창이 표시된다"}}
  N15 --> N16
  N17{{"17. 'role=button[name=#quot;전체시행#quot;]' 이(가) 화면에 보인다"}}
  N16 --> N17
  N18{{"18. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N17 --> N18
  N19{{"19. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N18 --> N19
  E(["종료"])
  N19 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N7,N8,N10,N11,N12,N14,N15,N16,N17,N18,N19 chk;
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
    target: '.ofMenuLnb :text-is("수신참조문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''수신참조문서'' 를 클릭한다'
    expect: '''수신참조문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '수신참조문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''수신참조문서'' 로 표시된다'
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
  - action: 'expectVisible'
    target: 'role=button[name="전체열람"]'
    std: 'UX-L-05'
  - action: 'click'
    target: '.ofMenuLnb :text-is("수신문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''수신문서'' 를 클릭한다'
    expect: '''수신문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '수신문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''수신문서'' 로 표시된다'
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
  - action: 'click'
    target: '.ofMenuLnb :text-is("시행문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''시행문서'' 를 클릭한다'
    expect: '''시행문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '시행문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''시행문서'' 로 표시된다'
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
  - action: 'expectVisible'
    target: 'role=button[name="전체시행"]'
    std: 'UX-L-05'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
  - action: 'noFailedResponses'
    std: 'UX-N-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
