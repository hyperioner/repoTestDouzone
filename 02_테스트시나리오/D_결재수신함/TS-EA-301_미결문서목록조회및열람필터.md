---
id: TS-EA-301
title: 미결문서 목록 조회 및 열람 필터
area: D_결재수신함
screen: SCR-30 미결문서
actor: 결재자
priority: High
type: 자동
status: ready
version: 1.0
tags: [smoke, box]
std_items: [UX-E-01, UX-E-02, UX-P-01]
data_change: false
---
# TS-EA-301 미결문서 목록 조회 및 열람 필터

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 결재자가 결재할 문서(미결문서)를 도착일 기준으로 보고, 모든/열람/미열람으로 거를 수 있는지 확인 |
| 화면 | SCR-30 미결문서 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 미결문서 확인 (결재하지 않음) |
| 표준항목 | UX-E-01, UX-E-02, UX-P-01 |

## 2. 사전조건
- 미결문서 1건 이상이면 목록 행까지 확인 (jwjung 2026-12-16: 0건 → 테스트 기안자 계정으로 jwjung 결재 문서 상신 필요)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 조회 조건 | 도착일, 기간, 검색, 모든·열람·미열람문서 | - |
| 출력 | 버튼 | [일괄승인] [연속결재] | 누르지 않음 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '미결문서' 를 클릭한다 | - | '미결문서' 화면으로 이동한다 | UX-N-01 |
| 5 | 🔍 확인 | 문서함 화면이 표시될 때까지 기다린다 | - | 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다 | UX-P-01 |
| 6 | 🔍 확인 | 화면 제목을 확인한다 | - | 화면 제목이 '미결문서' 로 표시된다 | UX-N-02 |
| 7 | 🔍 확인 | 문서 건수 표시를 확인한다 | - | 제목 옆에 'N건' 형식으로 건수가 표시된다 | UX-E-01 |
| 8 | 🔍 확인 | 검색 입력창을 확인한다 | - | 검색어 입력창이 표시된다 | UX-E-02 |
| 9 | ▶ 동작 | '미열람문서'를 선택한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 10 | ▶ 동작 | '열람문서'를 선택한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 11 | ▶ 동작 | '모든문서' 메뉴(버튼)를 클릭한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 12 | 🔍 확인 | [일괄승인] [연속결재] 버튼을 확인한다 (누르지 않음) | - | 'role=button[name="일괄승인"]' 이(가) 화면에 보인다 | UX-E-01 |
| 13 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | UX-P-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 미결문서 화면이 3초 이내 표시
- 열람 필터가 동작한다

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
  N4["4. 좌측 메뉴 '미결문서' 를 클릭한다"]
  N3 --> N4
  N5{{"5. 3초 이내에 '.titleDivUnit .title' 이(가) 표시된다"}}
  N4 --> N5
  N6{{"6. 화면 제목이 '미결문서' 로 표시된다"}}
  N5 --> N6
  N7{{"7. 제목 옆에 'N건' 형식으로 건수가 표시된다"}}
  N6 --> N7
  N8{{"8. 검색어 입력창이 표시된다"}}
  N7 --> N8
  N9["9. '미열람문서'를 선택한다"]
  N8 --> N9
  N10["10. '열람문서'를 선택한다"]
  N9 --> N10
  N11["11. '모든문서' 메뉴(버튼)를 클릭한다"]
  N10 --> N11
  N12{{"12. 'role=button[name=#quot;일괄승인#quot;]' 이(가) 화면에 보인다"}}
  N11 --> N12
  N13{{"13. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N12 --> N13
  E(["종료"])
  N13 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N7,N8,N12,N13 chk;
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
    target: '.ofMenuLnb :text-is("미결문서")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''미결문서'' 를 클릭한다'
    expect: '''미결문서'' 화면으로 이동한다'
  - action: 'perf'
    target: '.titleDivUnit .title'
    std: 'UX-P-01'
    desc: '문서함 화면이 표시될 때까지 기다린다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '미결문서'
    std: 'UX-N-02'
    desc: '화면 제목을 확인한다'
    expect: '화면 제목이 ''미결문서'' 로 표시된다'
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
  - action: 'clickText'
    target: '미열람문서'
    std: 'UX-E-02'
    desc: '''미열람문서''를 선택한다'
  - action: 'clickText'
    target: '열람문서'
    std: 'UX-E-02'
    desc: '''열람문서''를 선택한다'
  - action: 'clickText'
    target: '모든문서'
    std: 'UX-E-02'
  - action: 'expectVisible'
    target: 'role=button[name="일괄승인"]'
    std: 'UX-E-01'
    desc: '[일괄승인] [연속결재] 버튼을 확인한다 (누르지 않음)'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
