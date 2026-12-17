---
id: BT-EA-601
title: 전체결재문서 검색 결과 일치
area: BP07_문서검색·보관조회
process: BP07
case_type: 정상
screen: SCR-37 전체결재문서
actor: 기안자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [business, bp07]
related: [TS-EA-304]
data_change: false
---
# BT-EA-601 전체결재문서 검색 결과 일치

> 상태: **ready (검토 대기)** — 2026-12-17 UC화면접근 재탐색으로 요소를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 전체결재문서에서 상신한 문서 제목 일부로 검색하면 해당 문서가 나오는지 확인 (읽기 전용) |
| 업무프로세스 | 문서 검색·보관 조회 — 단계 1 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.7_BP07_문서검색·보관조회.md)) |
| 구분 | **정상** |
| 화면 | SCR-37 전체결재문서 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 함께 보는 UI/UX 테스트 | [전체결재문서 목록·검색 및 이미지 대체텍스트](../../D_결재수신함/TS-EA-304_전체결재문서목록·검색및이미지대체텍스트.md) |

## 2. 사전조건
- 상신문서 1건 이상 (제목 "test" 포함 문서 존재 — 2026-12-17)

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 검색어 | test | - |
| 출력 | 목록 | 제목에 test 포함 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '전체결재문서' 를 누른다 | - | '전체결재문서' 화면으로 이동한다 | - |
| 5 | 🔍 확인 | 화면 제목을 확인한다 | - | '전체결재문서' 목록이 표시된다 | - |
| 6 | ▶ 동작 | 검색어 'test' 를 입력한다 | test | 입력한 값이 입력란에 표시된다 | - |
| 7 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 8 | 🔍 확인 | 결과 건수를 확인한다 | - | 'ul.tableBody > li' 의 건수가 1건 이상 이다 | - |
| 9 | 🔍 확인 | 첫 행 제목을 확인한다 | - | 'ul.tableBody > li' 에 'test' 문구가 표시된다 | - |
| 10 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 11 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | - |
| 12 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 검색 결과가 1건 이상이다
- 첫 행 제목에 검색어가 있다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 메뉴 '전체결재문서' 를 누른다"]
  N3 --> N4
  N5{{"5. '전체결재문서' 목록이 표시된다"}}
  N4 --> N5
  N6["6. 검색어 'test' 를 입력한다"]
  N5 --> N6
  N7["7. 키보드 'Enter' 키를 누른다"]
  N6 --> N7
  N8{{"8. 'ul.tableBody  li' 의 건수가 1건 이상 이다"}}
  N7 --> N8
  N9{{"9. 'ul.tableBody  li' 에 'test' 문구가 표시된다"}}
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11{{"11. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N10 --> N11
  N12{{"12. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N11 --> N12
  E(["종료"])
  N12 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N8,N9,N11,N12 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'goto'
    target: '${EA_URL}'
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
    desc: '공지 팝업이 뜨면 [닫기]를 누른다'
    expect: '공지 팝업이 닫힌다 (없으면 건너뜀)'
  - action: 'click'
    target: '.ofMenuLnb :text-is("전체결재문서")'
    desc: '좌측 메뉴 ''전체결재문서'' 를 누른다'
    expect: '''전체결재문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '전체결재문서'
    desc: '화면 제목을 확인한다'
    expect: '''전체결재문서'' 목록이 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: 'test'
    desc: '검색어 ''test'' 를 입력한다'
  - action: 'press'
    value: 'Enter'
  - action: 'expectCount'
    target: 'ul.tableBody > li'
    value: '>=1'
    desc: '결과 건수를 확인한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: 'test'
    desc: '첫 행 제목을 확인한다'
  - action: 'screenshot'
    name: 'BT-EA-601_검색'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 06_통합관리 업무프로세스(BP07) 기반 업무테스트 신설 (UC화면접근 재탐색) |
