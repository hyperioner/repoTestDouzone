---
id: TS-EA-202
title: 상신문서 검색·상태필터·보기전환
area: C_상신보관함
screen: SCR-10 상신문서
actor: 기안자
priority: Medium
type: 자동
status: ready
version: 1.0
tags: [box, search]
std_items: [UX-E-02, UX-L-05, UX-P-02]
data_change: false
---
# TS-EA-202 상신문서 검색·상태필터·보기전환

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 상신문서에서 상태(모든/진행/종결) 선택, 검색어, 보기 전환(목록/좌우/상하)이 동작하는지 확인 |
| 화면 | SCR-10 상신문서 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 상신문서 |
| 종료 | 조회 조건 확인 (데이터 변경 없음) |
| 표준항목 | UX-E-02, UX-L-05, UX-P-02 |

## 2. 사전조건
- TS-EA-201 통과

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 상태 | 진행문서 → 종결문서 → 모든문서 | - |
| 입력 | 검색어 | test | 실제 제목 일부 |
| 입력 | 없는 검색어 | zz없는문서zz | - |
| 출력 | 결과 없음 | 조회된 데이터가 없습니다. | 캡처 9_임시보관문서.png 와 같은 안내 |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | '상신/보관함' 하위 메뉴가 펼쳐진다 | - |
| 5 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 클릭한다 | - | '상신문서' 화면으로 이동한다 | UX-N-01 |
| 6 | ▶ 동작 | '.titleDivUnit .title' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 7 | ▶ 동작 | '진행문서'를 선택한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 8 | ▶ 동작 | '종결문서'를 선택한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 9 | ▶ 동작 | '모든문서'를 선택한다 | - | 해당 화면으로 이동한다 | UX-E-02 |
| 10 | ▶ 동작 | 검색창에 검색어를 입력한다 | test | 입력한 값이 입력란에 표시된다 | UX-E-02 |
| 11 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 12 | 🔍 확인 | 목록 건수를 확인한다 | - | 제목에 'test'가 들어간 문서가 표시된다 | UX-E-02 |
| 13 | ▶ 동작 | 없는 검색어를 입력한다 | zz없는문서zz | 입력한 값이 입력란에 표시된다 | - |
| 14 | ▶ 동작 | 키보드 'Enter' 키를 누른다 | Enter | 키 동작이 수행된다 | - |
| 15 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | '조회된 데이터가 없습니다.' 가 표시된다 | UX-E-02 |
| 16 | ▶ 동작 | 보기 전환(좌우 보기) 버튼을 누른다 | - | 클릭한 기능이 동작한다 | UX-L-05 |
| 17 | ▶ 동작 | 목록 보기로 되돌린다 | - | 클릭한 기능이 동작한다 | UX-L-05 |
| 18 | 🧑 수동 | 조건을 바꿀 때 로딩 표시를 본다 | - | 1초 이상 걸리면 로딩 표시가 보인다 | UX-P-02 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 상태·검색 조건대로 목록이 바뀐다
- 결과가 없으면 안내 문구가 보인다
- 보기 전환 버튼이 동작한다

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
  N6["6. '.titleDivUnit .title' 이(가) 나타날 때까지 기다린다"]
  N5 --> N6
  N7["7. '진행문서'를 선택한다"]
  N6 --> N7
  N8["8. '종결문서'를 선택한다"]
  N7 --> N8
  N9["9. '모든문서'를 선택한다"]
  N8 --> N9
  N10["10. 검색창에 검색어를 입력한다"]
  N9 --> N10
  N11["11. 키보드 'Enter' 키를 누른다"]
  N10 --> N11
  N12{{"12. 제목에 'test'가 들어간 문서가 표시된다"}}
  N11 --> N12
  N13["13. 없는 검색어를 입력한다"]
  N12 --> N13
  N14["14. 키보드 'Enter' 키를 누른다"]
  N13 --> N14
  N15{{"15. '조회된 데이터가 없습니다.' 가 표시된다"}}
  N14 --> N15
  N16["16. 보기 전환(좌우 보기) 버튼을 누른다"]
  N15 --> N16
  N17["17. 목록 보기로 되돌린다"]
  N16 --> N17
  N18[/"18. 조건을 바꿀 때 로딩 표시를 본다"/]
  N17 --> N18
  E(["종료"])
  N18 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N12,N15 chk;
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
  - action: 'waitFor'
    target: '.titleDivUnit .title'
  - action: 'clickText'
    target: '진행문서'
    std: 'UX-E-02'
    desc: '''진행문서''를 선택한다'
  - action: 'clickText'
    target: '종결문서'
    std: 'UX-E-02'
    desc: '''종결문서''를 선택한다'
  - action: 'clickText'
    target: '모든문서'
    std: 'UX-E-02'
    desc: '''모든문서''를 선택한다'
  - action: 'fill'
    target: '.searchInput input'
    value: 'test'
    std: 'UX-E-02'
    desc: '검색창에 검색어를 입력한다'
  - action: 'press'
    target: '.searchInput input'
    value: 'Enter'
  - action: 'expectCount'
    target: 'ul.tableBody > li'
    value: '>=1'
    std: 'UX-E-02'
    expect: '제목에 ''test''가 들어간 문서가 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: 'zz없는문서zz'
    desc: '없는 검색어를 입력한다'
  - action: 'press'
    target: '.searchInput input'
    value: 'Enter'
  - action: 'expectVisible'
    target: 'text=조회된 데이터가 없습니다.'
    std: 'UX-E-02'
    expect: '''조회된 데이터가 없습니다.'' 가 표시된다'
  - action: 'click'
    target: '#contents button.btn_lr'
    std: 'UX-L-05'
    desc: '보기 전환(좌우 보기) 버튼을 누른다'
  - action: 'click'
    target: '#contents button.btn_list'
    std: 'UX-L-05'
    desc: '목록 보기로 되돌린다'
  - action: 'manual'
    desc: '조건을 바꿀 때 로딩 표시를 본다'
    expect: '1초 이상 걸리면 로딩 표시가 보인다'
    std: 'UX-P-02'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
