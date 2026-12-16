---
id: TS-EA-502
title: 대결자설정 조회
area: F_결재설정
screen: SCR-61 대결자설정
actor: 결재자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [setting]
std_items: [UX-E-01, UX-L-01, UX-A-02]
data_change: false
---
# TS-EA-502 대결자설정 조회

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 부재 시 대신 결재할 사람을 지정하는 화면에서 기간·대결자로 조회하고, 대결자/부재자/수정 정보 표가 보이는지 확인 |
| 화면 | SCR-61 대결자설정 |
| 사용자 | 결재자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 조회 확인 |
| 표준항목 | UX-E-01, UX-L-01, UX-A-02 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 조회 조건 | 기간(기본 -1개월 ~ +1개월), 대결자 | 캡처 15 |
| 출력 | 표 머리글 | 대결자 정보(부서·직급/직책·대결자(ID)·시작일시·종료일시·사용여부) / 부재자 정보 / 수정 정보 | 2단 머리글 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '결재설정' 를 눌러 펼친다 | - | '결재설정' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '대결자설정' 를 클릭한다 | - | '대결자설정' 화면으로 이동한다 | UX-N-01 |
| 6 | 🔍 확인 | 화면 표시 시간을 잰다 | - | 3초 이내에 '[class*="OBTPageContainer_titleText"]' 이(가) 표시된다 | UX-P-01 |
| 7 | 🔍 확인 | 표시 문구를 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '대결자설정' 문구가 표시된다 | UX-L-01 |
| 8 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=대결 기능에 대하여 안내드립니다.' 이(가) 화면에 보인다 | UX-L-01 |
| 9 | 🔍 확인 | [등록] 버튼을 확인한다 (누르지 않음) | - | 'role=button[name="등록"]' 이(가) 화면에 보인다 | UX-E-01 |
| 10 | 🔍 확인 | 2단 머리글 표 접근성을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-A-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 화면이 열린다
- 2단 표 머리글이 접근성 기준(머리글-셀 연결)을 지킨다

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
  N4["4. 좌측 메뉴 '결재설정' 를 눌러 펼친다"]
  N3 --> N4
  N5["5. 좌측 메뉴 '대결자설정' 를 클릭한다"]
  N4 --> N5
  N6{{"6. 3초 이내에 '[class*=#quot;OBTPageContainer_titleText#quot;]' "}}
  N5 --> N6
  N7{{"7. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '대결자설"}}
  N6 --> N7
  N8{{"8. 'text=대결 기능에 대하여 안내드립니다.' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9{{"9. 'role=button[name=#quot;등록#quot;]' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10{{"10. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N9 --> N10
  E(["종료"])
  N10 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6,N7,N8,N9,N10 chk;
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
    target: '.ofMenuLnb :text-is("결재설정")'
    desc: '좌측 메뉴 ''결재설정'' 를 눌러 펼친다'
    expect: '''결재설정'' 하위 메뉴가 펼쳐진다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("대결자설정")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''대결자설정'' 를 클릭한다'
    expect: '''대결자설정'' 화면으로 이동한다'
  - action: 'perf'
    target: '[class*="OBTPageContainer_titleText"]'
    std: 'UX-P-01'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '대결자설정'
    std: 'UX-L-01'
  - action: 'expectVisible'
    target: 'text=대결 기능에 대하여 안내드립니다.'
    std: 'UX-L-01'
  - action: 'expectVisible'
    target: 'role=button[name="등록"]'
    std: 'UX-E-01'
    desc: '[등록] 버튼을 확인한다 (누르지 않음)'
  - action: 'a11y'
    target: '#contents'
    std: 'UX-A-02'
    name: 'proxy'
    desc: '2단 머리글 표 접근성을 점검한다'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
