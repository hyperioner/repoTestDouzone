---
id: TS-EA-305
title: 문서함 키보드 사용 및 초점 표시
area: D_결재수신함
screen: SCR-30 미결문서
actor: 결재자
priority: Medium
type: 반자동
status: ready
version: 1.0
tags: [a11y, keyboard]
std_items: [UX-A-05, UX-A-06, UX-A-18]
data_change: false
---
# TS-EA-305 문서함 키보드 사용 및 초점 표시

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 마우스 없이 Tab 키로 검색창·필터·버튼에 도달하고 초점이 보이며 가려지지 않는지 확인 |
| 화면 | SCR-30 미결문서 |
| 사용자 | 결재자 |
| 수행 방식 | 반자동 |
| 시작 | 미결문서 |
| 종료 | 초점 순회 기록 |
| 표준항목 | UX-A-05, UX-A-06, UX-A-18 |

## 2. 사전조건
- -

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | Tab | 25회 | - |
| 출력 | 초점 순서 | 좌측 메뉴 → 제목 영역 → 검색 → 필터 → 목록 | 기록 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '미결문서' 를 클릭한다 | - | '미결문서' 화면으로 이동한다 | UX-N-01 |
| 5 | ▶ 동작 | '.titleDivUnit .title' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | 🔍 확인 | Tab 키로 화면을 순회한다 | - | 검색 에 초점이 도달하고 초점 위치가 보인다 | UX-A-05 |
| 7 | 🧑 수동 | Enter·Space 로 필터·버튼이 동작하는지 본다 | - | 키보드만으로 조회 조건을 바꿀 수 있다 | UX-A-06 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 검색창에 도달한다
- 초점 표시가 보인다
- 초점이 다른 요소에 가려지지 않는다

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
  N5["5. '.titleDivUnit .title' 이(가) 나타날 때까지 기다린다"]
  N4 --> N5
  N6{{"6. 검색 에 초점이 도달하고 초점 위치가 보인다"}}
  N5 --> N6
  N7[/"7. Enter·Space 로 필터·버튼이 동작하는지 본다"/]
  N6 --> N7
  E(["종료"])
  N7 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6 chk;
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
  - action: 'waitFor'
    target: '.titleDivUnit .title'
  - action: 'keyboardTab'
    value: '25'
    reach: ['검색']
    requireFocusVisible: true
    requireNotObscured: true
    std: 'UX-A-05'
    desc: 'Tab 키로 화면을 순회한다'
  - action: 'manual'
    desc: 'Enter·Space 로 필터·버튼이 동작하는지 본다'
    expect: '키보드만으로 조회 조건을 바꿀 수 있다'
    std: 'UX-A-06'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
