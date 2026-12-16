---
id: TS-EA-501
title: 개인결재라인설정 조회 및 추가 화면
area: F_결재설정
screen: SCR-60 개인결재라인설정
actor: 기안자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [setting]
std_items: [UX-F-06, UX-L-01, UX-F-04, UX-N-02]
data_change: false
---
# TS-EA-501 개인결재라인설정 조회 및 추가 화면

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 자주 쓰는 결재라인을 미리 등록하는 화면이 열리고, [추가]로 입력 영역이 나타나는지 확인 (저장하지 않음) |
| 화면 | SCR-60 개인결재라인설정 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 추가 영역 확인 후 이동 (저장 안 함) |
| 표준항목 | UX-F-06, UX-L-01, UX-F-04, UX-N-02 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 조회 조건 | 구분(전체) / 결재라인명 / 결재양식 | 캡처 14 |
| 출력 | 빈 목록 | 데이터가 존재하지 않습니다 | - |
| 출력 | 안내 | 1. [추가]버튼을 눌러 상세 내용을 입력해 주세요. | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '결재설정' 를 눌러 펼친다 | - | '결재설정' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '개인결재라인설정' 를 클릭한다 | - | '개인결재라인설정' 화면으로 이동한다 | UX-N-01 |
| 6 | 🔍 확인 | 화면 표시 시간을 잰다 | - | 3초 이내에 '[class*="OBTPageContainer_titleText"]' 이(가) 표시된다 | UX-P-01 |
| 7 | 🔍 확인 | 표시 문구를 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '개인결재라인설정' 문구가 표시된다 | UX-N-02 |
| 8 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=결재라인 목록' 이(가) 화면에 보인다 | UX-L-01 |
| 9 | ▶ 동작 | [추가]를 누른다 | - | 오른쪽에 결재라인 입력 영역이 나타난다 | UX-F-06 |
| 10 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 11 | 🔍 확인 | 입력란 레이블 연결을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | UX-F-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 화면이 열리고 안내가 보인다
- [추가]를 누르면 입력 영역이 나타난다
- 입력란 레이블이 연결되어 있다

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
  N4["4. 좌측 메뉴 '결재설정' 를 눌러 펼친다"]
  N3 --> N4
  N5["5. 좌측 메뉴 '개인결재라인설정' 를 클릭한다"]
  N4 --> N5
  N6{{"6. 3초 이내에 '[class*=#quot;OBTPageContainer_titleText#quot;]' "}}
  N5 --> N6
  N7{{"7. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '개인결재"}}
  N6 --> N7
  N8{{"8. 'text=결재라인 목록' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9["9. [추가]를 누른다"]
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11{{"11. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N10 --> N11
  E(["종료"])
  N11 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6,N7,N8,N11 chk;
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
    target: '.ofMenuLnb :text-is("개인결재라인설정")'
    std: 'UX-N-01'
    desc: '좌측 메뉴 ''개인결재라인설정'' 를 클릭한다'
    expect: '''개인결재라인설정'' 화면으로 이동한다'
  - action: 'perf'
    target: '[class*="OBTPageContainer_titleText"]'
    std: 'UX-P-01'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '개인결재라인설정'
    std: 'UX-N-02'
  - action: 'expectVisible'
    target: 'text=결재라인 목록'
    std: 'UX-L-01'
  - action: 'click'
    target: 'role=button[name="추가"]'
    std: 'UX-F-06'
    desc: '[추가]를 누른다'
    expect: '오른쪽에 결재라인 입력 영역이 나타난다'
  - action: 'screenshot'
    name: 'TS-EA-501_추가'
  - action: 'a11y'
    target: '#contents'
    std: 'UX-F-04'
    name: 'line-setting'
    desc: '입력란 레이블 연결을 점검한다'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
