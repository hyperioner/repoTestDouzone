---
id: TS-EA-102
title: 양식 검색 및 카테고리 필터
area: B_결재작성
screen: SCR-02 결재작성(양식 선택)
actor: 기안자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [draft, search]
std_items: [UX-E-02, UX-E-03, UX-F-02, UX-P-02]
data_change: false
---
# TS-EA-102 양식 검색 및 카테고리 필터

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 양식이 많을 때(법인·업무별 20여 개 카테고리) 검색과 카테고리 선택으로 원하는 양식을 찾을 수 있는지 확인 |
| 화면 | SCR-02 결재작성(양식 선택) |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 결재작성 화면 |
| 종료 | 검색 결과 확인 |
| 표준항목 | UX-E-02, UX-E-03, UX-F-02, UX-P-02 |

## 2. 사전조건
- TS-EA-101 통과

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 검색어 | 품의 | 양식명/양식설명 검색 |
| 출력 | 검색 결과 | 일반품의서 포함 | - |
| 입력 | 카테고리 | 기안문서 | - |
| 입력 | 없는 검색어 | zz없는양식zz | - |
| 출력 | 결과 없음 안내 | 결과가 없다는 안내 문구 | 문구는 화면 확인 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | [결재작성] 버튼을 누른다 | - | 해당 화면으로 이동한다 | - |
| 5 | ▶ 동작 | 'input[placeholder*="양식명/양식설명"]' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | ▶ 동작 | 양식 검색창에 검색어를 입력한다 | 품의 | 입력한 값이 입력란에 표시된다 | UX-E-02 |
| 7 | ▶ 동작 | Enter 를 누른다 | Enter | 키 동작이 수행된다 | - |
| 8 | 🔍 확인 | 검색 결과를 확인한다 | - | 일반품의서가 검색된다 | UX-E-03 |
| 9 | ▶ 동작 | 검색어를 지운다 | (빈 값) | 입력한 값이 입력란에 표시된다 | - |
| 10 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 11 | ▶ 동작 | 카테고리 '기안문서'를 누른다 | - | 기안문서 카테고리 양식만 표시된다 | UX-E-03 |
| 12 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | '#contents >> text=기안서 >> nth=0' 이(가) 화면에 보인다 | UX-E-03 |
| 13 | ▶ 동작 | 없는 양식명을 검색한다 | zz없는양식zz | 입력한 값이 입력란에 표시된다 | - |
| 14 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 15 | 🧑 수동 | 결과 없음 화면의 안내 문구를 읽는다 | - | '검색 결과가 없습니다' 등 이유를 알 수 있는 문구가 보인다 (빈 화면 아님) | UX-F-02 |
| 16 | 🧑 수동 | 검색·카테고리 전환 시 로딩 표시를 본다 | - | 1초 이상 걸리면 로딩 표시가 보인다 | UX-P-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 검색어로 양식이 걸러진다
- 카테고리를 누르면 해당 양식만 보인다
- 결과가 없으면 안내 문구가 보인다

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
  N4["4. [결재작성] 버튼을 누른다"]
  N3 --> N4
  N5["5. 'input[placeholder*=#quot;양식명/양식설명#quot;]' 이(가) 나타날 때까지 기"]
  N4 --> N5
  N6["6. 양식 검색창에 검색어를 입력한다"]
  N5 --> N6
  N7["7. Enter 를 누른다"]
  N6 --> N7
  N8{{"8. 일반품의서가 검색된다"}}
  N7 --> N8
  N9["9. 검색어를 지운다"]
  N8 --> N9
  N10["10. 키보드 'Enter' 키를 누른다"]
  N9 --> N10
  N11["11. 카테고리 '기안문서'를 누른다"]
  N10 --> N11
  N12{{"12. '#contents  text=기안서  nth=0' 이(가) 화면에 보인다"}}
  N11 --> N12
  N13["13. 없는 양식명을 검색한다"]
  N12 --> N13
  N14["14. 키보드 'Enter' 키를 누른다"]
  N13 --> N14
  N15[/"15. 결과 없음 화면의 안내 문구를 읽는다"/]
  N14 --> N15
  N16[/"16. 검색·카테고리 전환 시 로딩 표시를 본다"/]
  N15 --> N16
  E(["종료"])
  N16 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N8,N12 chk;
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
  - action: 'clickText'
    target: '결재작성'
    desc: '[결재작성] 버튼을 누른다'
  - action: 'waitFor'
    target: 'input[placeholder*="양식명/양식설명"]'
  - action: 'fill'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: '품의'
    std: 'UX-E-02'
    desc: '양식 검색창에 검색어를 입력한다'
  - action: 'press'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: 'Enter'
    desc: 'Enter 를 누른다'
  - action: 'expectVisible'
    target: 'text=일반품의서'
    std: 'UX-E-03'
    desc: '검색 결과를 확인한다'
    expect: '일반품의서가 검색된다'
  - action: 'fill'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: ''
    desc: '검색어를 지운다'
  - action: 'press'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: 'Enter'
  - action: 'clickText'
    target: '기안문서'
    std: 'UX-E-03'
    desc: '카테고리 ''기안문서''를 누른다'
    expect: '기안문서 카테고리 양식만 표시된다'
  - action: 'expectVisible'
    target: '#contents >> text=기안서 >> nth=0'
    std: 'UX-E-03'
  - action: 'fill'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: 'zz없는양식zz'
    desc: '없는 양식명을 검색한다'
  - action: 'press'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: 'Enter'
  - action: 'manual'
    desc: '결과 없음 화면의 안내 문구를 읽는다'
    expect: '''검색 결과가 없습니다'' 등 이유를 알 수 있는 문구가 보인다 (빈 화면 아님)'
    std: 'UX-F-02'
  - action: 'manual'
    desc: '검색·카테고리 전환 시 로딩 표시를 본다'
    expect: '1초 이상 걸리면 로딩 표시가 보인다'
    std: 'UX-P-02'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
