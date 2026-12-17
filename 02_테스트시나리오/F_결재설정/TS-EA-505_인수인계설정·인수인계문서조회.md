---
id: TS-EA-505
title: 인수인계설정·인수인계문서 조회
area: F_결재설정
screen: SCR-63 인수인계설정, SCR-64 인수인계문서
actor: 결재자
priority: Low
type: 자동
status: ready
version: 1.0
tags: [setting]
std_items: [UX-E-01, UX-N-01]
data_change: false
---
# TS-EA-505 인수인계설정·인수인계문서 조회

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 결재문서 공유(인수인계) 설정 화면과 인수인계문서 목록이 열리는지 확인 (등록하지 않음) |
| 화면 | SCR-63 인수인계설정, SCR-64 인수인계문서 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 2개 화면 확인 |
| 표준항목 | UX-E-01, UX-N-01 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 인수인계설정 | 처리일 기간 / 인계자 / 인수자, [등록], 인수인계 목록 | - |
| 출력 | 인수인계문서 | 문서함 공통 구조 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '인수인계' 를 눌러 펼친다 | - | '인수인계' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '인수인계설정' 를 클릭한다 | - | '인수인계설정' 화면으로 이동한다 | UX-N-01 |
| 6 | 🔍 확인 | 화면 표시 시간을 잰다 | - | 3초 이내에 '[class*="OBTPageContainer_titleText"]' 이(가) 표시된다 | UX-P-01 |
| 7 | 🔍 확인 | 표시 문구를 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '인수인계설정' 문구가 표시된다 | UX-N-01 |
| 8 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=인수인계 목록' 이(가) 화면에 보인다 | UX-E-01 |
| 9 | ▶ 동작 | 좌측 메뉴 '인수인계문서' 를 클릭한다 | - | '인수인계문서' 화면으로 이동한다 | UX-N-01 |
| 10 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '인수인계문서' 로 표시된다 | UX-N-02 |
| 11 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 12 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 13 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-P-04 |
| 14 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | UX-N-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 두 화면이 열린다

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
  N4["4. 좌측 메뉴 '인수인계' 를 눌러 펼친다"]
  N3 --> N4
  N5["5. 좌측 메뉴 '인수인계설정' 를 클릭한다"]
  N4 --> N5
  N6{{"6. 3초 이내에 '[class*=#quot;OBTPageContainer_titleText#quot;]' "}}
  N5 --> N6
  N7{{"7. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '인수인계"}}
  N6 --> N7
  N8{{"8. 'text=인수인계 목록' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9["9. 좌측 메뉴 '인수인계문서' 를 클릭한다"]
  N8 --> N9
  N10{{"10. 화면 제목이 '인수인계문서' 로 표시된다"}}
  N9 --> N10
  N11{{"11. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N10 --> N11
  N12{{"12. 검색어 입력창이 표시된다"}}
  N11 --> N12
  N13{{"13. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N12 --> N13
  N14{{"14. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N13 --> N14
  E(["종료"])
  N14 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6,N7,N8,N10,N11,N12,N13,N14 chk;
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
    target: '.ofMenuLnb :text-is("인수인계")'
    desc: '좌측 메뉴 ''인수인계'' 를 눌러 펼친다'
    expect: '''인수인계'' 하위 메뉴가 펼쳐진다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("인수인계설정")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''인수인계설정'' 를 클릭한다'
    expect: '''인수인계설정'' 화면으로 이동한다'
  - action: 'perf'
    target: '[class*="OBTPageContainer_titleText"]'
    std: 'UX-P-01'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '인수인계설정'
    std: 'UX-N-01'
  - action: 'expectVisible'
    target: 'text=인수인계 목록'
    std: 'UX-E-01'
  - action: 'click'
    target: '.ofMenuLnb :text-is("인수인계문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''인수인계문서'' 를 클릭한다'
    expect: '''인수인계문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '인수인계문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''인수인계문서'' 로 표시된다'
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
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
  - action: 'noFailedResponses'
    std: 'UX-N-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
