---
id: TS-EA-001
title: 결재 HOME 진입 및 위젯 표시
area: A_결재HOME
screen: SCR-01 결재 HOME
actor: 기안자·결재자
priority: High
type: 자동
status: ready
version: 1.0
tags: [smoke, home]
std_items: [UX-N-01, UX-P-01, UX-L-01, UX-E-01, UX-P-04, UX-N-04]
data_change: false
---
# TS-EA-001 결재 HOME 진입 및 위젯 표시

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 전자결재에 들어왔을 때 결재 HOME 의 위젯(추천양식·기결문서·상신문서·결재 현황·결재 타임라인)이 빠르고 빠짐없이 보이는지 확인 |
| 화면 | SCR-01 결재 HOME |
| 사용자 | 기안자·결재자 |
| 수행 방식 | 자동 |
| 시작 | 전자결재 메뉴 진입 |
| 종료 | 결재 HOME 확인 (데이터 변경 없음) |
| 표준항목 | UX-N-01, UX-P-01, UX-L-01, UX-E-01, UX-P-04, UX-N-04 |

## 2. 사전조건
- `npm run auth` 로 로그인 세션이 저장되어 있다 (sessionStorage 포함)
- 테스트 계정에 상신·기결 문서가 1건 이상 있다 (2026-12-16 기준 jwjung: 상신 2건, 기결 2건)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 화면 제목 | 결재 HOME | - |
| 출력 | 위젯 | 추천양식 / 기결문서 / 상신문서 / 결재 현황 / 결재 타임라인 | 캡처 4_전자결재화면.png |
| 출력 | 결재 현황 | 최근평균결재소요일·상신문서·결재문서 건수 | 최근 한 달 기준 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | 🔍 확인 | 결재 HOME 이 표시될 때까지 기다린다 | - | 3초 이내에 '[class*="OBTPageContainer_titleText"]' 이(가) 표시된다 | UX-P-01 |
| 5 | 🔍 확인 | 화면 제목을 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '결재 HOME' 문구가 표시된다 | UX-L-01 |
| 6 | 🔍 확인 | 추천양식 위젯을 확인한다 | - | 'text=추천양식' 이(가) 화면에 보인다 | UX-L-01 |
| 7 | 🔍 확인 | 기결문서 위젯을 확인한다 | - | '#contents >> text=기결문서' 이(가) 화면에 보인다 | UX-E-01 |
| 8 | 🔍 확인 | 상신문서 위젯을 확인한다 | - | '#contents >> text=상신문서' 이(가) 화면에 보인다 | UX-E-01 |
| 9 | 🔍 확인 | 결재 현황 위젯을 확인한다 | - | 'text=님의 결재 현황' 이(가) 화면에 보인다 | UX-L-01 |
| 10 | 🔍 확인 | 결재 타임라인 위젯을 확인한다 | - | 'text=결재 타임라인' 이(가) 화면에 보인다 | UX-L-01 |
| 11 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 12 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | UX-P-04 |
| 13 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | UX-N-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 결재 HOME 제목이 3초 이내 표시된다
- 5개 위젯이 모두 보인다
- 스크립트 오류·서버 오류 응답이 없다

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
  N4{{"4. 3초 이내에 '[class*=#quot;OBTPageContainer_titleText#quot;]' "}}
  N3 --> N4
  N5{{"5. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '결재 H"}}
  N4 --> N5
  N6{{"6. 'text=추천양식' 이(가) 화면에 보인다"}}
  N5 --> N6
  N7{{"7. '#contents  text=기결문서' 이(가) 화면에 보인다"}}
  N6 --> N7
  N8{{"8. '#contents  text=상신문서' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9{{"9. 'text=님의 결재 현황' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10{{"10. 'text=결재 타임라인' 이(가) 화면에 보인다"}}
  N9 --> N10
  N11["11. 화면을 캡처한다 (증적)"]
  N10 --> N11
  N12{{"12. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N11 --> N12
  N13{{"13. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N12 --> N13
  E(["종료"])
  N13 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N4,N5,N6,N7,N8,N9,N10,N12,N13 chk;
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
  - action: 'perf'
    target: '[class*="OBTPageContainer_titleText"]'
    std: 'UX-P-01'
    desc: '결재 HOME 이 표시될 때까지 기다린다'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '결재 HOME'
    std: 'UX-L-01'
    desc: '화면 제목을 확인한다'
  - action: 'expectVisible'
    target: 'text=추천양식'
    std: 'UX-L-01'
    desc: '추천양식 위젯을 확인한다'
  - action: 'expectVisible'
    target: '#contents >> text=기결문서'
    std: 'UX-E-01'
    desc: '기결문서 위젯을 확인한다'
  - action: 'expectVisible'
    target: '#contents >> text=상신문서'
    std: 'UX-E-01'
    desc: '상신문서 위젯을 확인한다'
  - action: 'expectVisible'
    target: 'text=님의 결재 현황'
    std: 'UX-L-01'
    desc: '결재 현황 위젯을 확인한다'
  - action: 'expectVisible'
    target: 'text=결재 타임라인'
    std: 'UX-L-01'
    desc: '결재 타임라인 위젯을 확인한다'
  - action: 'screenshot'
    name: 'TS-EA-001_결재HOME'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
  - action: 'noFailedResponses'
    std: 'UX-N-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
