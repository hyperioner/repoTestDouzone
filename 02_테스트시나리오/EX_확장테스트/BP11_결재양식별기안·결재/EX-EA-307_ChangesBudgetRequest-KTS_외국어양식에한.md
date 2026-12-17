---
id: EX-EA-307
title: Changes Budget Request-KTS — 외국어 양식에 한글·이모지·특수문자 입력
area: BP11_결재양식별기안·결재
process: BP11
case_type: 예외
form: Changes Budget Request-KTS
flow: 예외
screen: SCR-03 결재문서 작성 창
actor: 기안자
priority: Medium
type: 자동
status: draft
version: 1.0
tags: [extended, bp11]
related: [EX-EA-166]
data_change: true
---
# EX-EA-307 Changes Budget Request-KTS — 외국어 양식에 한글·이모지·특수문자 입력

> **확장테스트 (기본 수행 이후 진행)** — 기본 결재 프로세스(업무테스트 BP02·BP05) 검증이 끝난 뒤 `npm run round -- --extended --data-change` 로 실행합니다. 그 전에는 회차 대상에서 자동 제외됩니다.
> 상태: **draft** — `TBD:` 요소(검색 결과 행 선택·결재 처리 버튼 등)는 기본 결재 테스트(TS-EA-353, BT-EA-401)에서 확정한 뒤 채웁니다.
> ⚠️ **데이터 변경** — 실제 결재 문서가 만들어지고 처리됩니다. 테스트 계정 전용, 제목은 `[EX] 확장테스트` 로 시작합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 외국어 양식 제목·본문에 한글·이모지·특수문자를 섞어 상신해도 조회 창·목록에서 깨지지 않는지 확인 |
| 업무프로세스 | 결재양식별 기안·결재 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.14_BP11_결재양식별기안·결재.md)) · [양식 상세](../../../06_통합관리/2_업무프로세스관리/2.16_결재양식별상세/FRM-066_ChangesBudgetRequest-KTS.md) |
| 구분 | **예외** · 결재 흐름: 예외 |
| 화면 | SCR-03 결재문서 작성 창 |
| 사용자 | 기안자 |
| 수행 방식 | 자동 · ⚠️ 데이터 변경 · 다중 사용자(재로그인) |

## 2. 사전조건
- 기본 결재 프로세스 검증 완료 (확장테스트 진입 조건, `--force-extended` 로만 우회)
- `config/.env` 의 `TEST_ACCOUNTS` (테스트 계정 7개, 이름 포함)와 `TEST_ACCOUNT_PW` 설정
- 테스트 계정은 모두 상신·결재·수신·회람 권한(ALL) — 역할을 고정하지 않고 회차마다 랜덤 배정, 배정 결과는 회차 결과에 기록

## 3. 테스트 데이터 (입력 / 출력)
### 역할 배정 (랜덤)
| 역할 | 변수 | 배정 방식 |
|---|---|---|
| 기안자 | `${DRAFTER}` | 테스트 계정 7개 중 랜덤 (시나리오 안에서 서로 다른 계정) |
| 결재자1 | `${APPROVER1}` | 테스트 계정 7개 중 랜덤 (시나리오 안에서 서로 다른 계정) |

### 입력 · 출력
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 양식 | Changes Budget Request-KTS | KoMiCo Singapore |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 기안자 계정(랜덤 배정)으로 다시 로그인한다 | - | 기안자 계정으로 전자결재 화면이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 4 | ▶ 동작 | [결재작성] 버튼을 누른다 | - | 양식 선택 화면이 열린다 | - |
| 5 | ▶ 동작 | 양식 검색창에 양식명을 입력한다 | Changes Budget Request-KTS | 입력한 값이 입력란에 표시된다 | - |
| 6 | ▶ 동작 | Enter 로 양식을 검색한다 | Enter | 검색한 양식이 목록에 보인다 | - |
| 7 | ▶ 동작 | 'Changes Budget Request-KTS' 양식을 누른다 | - | 결재문서 작성 창이 새 창으로 열린다 | - |
| 8 | ▶ 동작 | 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 9 | ▶ 동작 | 제목을 입력한다 | [EX] 확장테스트 ${NOW} 다국어 混合 Ünïcödé 😀 <b>&amp; | 입력한 제목이 보인다 | - |
| 10 | ▶ 동작 | 본문(품의 내용)을 입력한다 | 한글 中文 English 😀 <script>x</script> & % # | 에디터에 본문이 입력된다 | - |
| 11 | ▶ 동작 | 결재란(결재 칸)을 누른다 | - | 결재라인 지정 창이 열린다 | - |
| 12 | 🔍 확인 | 결재라인 지정 창을 확인한다 | - | 'text=결재라인 지정' 이(가) 화면에 보인다 | - |
| 13 | ▶ 동작 | 조직도 검색창에 결재자1 이름을 입력한다 | ${APPROVER1_NAME} | 입력한 값이 입력란에 표시된다 | - |
| 14 | ▶ 동작 | Enter 로 검색한다 | Enter | 검색 결과에 결재자1가 나온다 | - |
| 15 | ▶ 동작 | 검색 결과에서 결재자1를 선택한다 | - | 클릭한 기능이 동작한다 | - |
| 16 | ▶ 동작 | [결재] 버튼을 누른다 | - | 아래 결재 목록에 종류=결재 로 추가된다 | - |
| 17 | ▶ 동작 | [저장]을 누른다 | - | 창이 닫히고 결재란·수신참조에 반영된다 | - |
| 18 | ▶ 동작 | [상신]을 누른다 | - | 상신 확인 또는 완료 안내가 표시된다 | - |
| 19 | ▶ 동작 | 확인 창이 뜨면 [확인]을 누른다 | - | 해당 화면으로 이동한다 | - |
| 20 | ▶ 동작 | 작성 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 21 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 22 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 23 | 🔍 확인 | 화면 제목을 확인한다 | - | '상신문서' 목록이 표시된다 | - |
| 24 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} 다국어 | 입력한 값이 입력란에 표시된다 | - |
| 25 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 26 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '상신문서'에 문서가 보인다 | - |
| 27 | ▶ 동작 | 첫 행 문서를 연다 | - | 결재문서 조회 창이 새 창으로 열린다 | - |
| 28 | ▶ 동작 | 조회 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 29 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 30 | ▶ 동작 | 작성 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 31 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | - |
| 32 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 글자가 깨지지 않는다
- 스크립트가 실행되지 않는다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 기안자 계정(랜덤 배정)으로 다시 로그인한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. [결재작성] 버튼을 누른다"]
  N3 --> N4
  N5["5. 양식 검색창에 양식명을 입력한다"]
  N4 --> N5
  N6["6. Enter 로 양식을 검색한다"]
  N5 --> N6
  N7["7. 'Changes Budget Request-KTS' 양식을 누른다"]
  N6 --> N7
  N8["8. 작성 창이 다 그려질 때까지 기다린다"]
  N7 --> N8
  N9["9. 제목을 입력한다"]
  N8 --> N9
  N10["10. 본문(품의 내용)을 입력한다"]
  N9 --> N10
  N11["11. 결재란(결재 칸)을 누른다"]
  N10 --> N11
  N12{{"12. 'text=결재라인 지정' 이(가) 화면에 보인다"}}
  N11 --> N12
  N13["13. 조직도 검색창에 결재자1 이름을 입력한다"]
  N12 --> N13
  N14["14. Enter 로 검색한다"]
  N13 --> N14
  N15["15. 검색 결과에서 결재자1를 선택한다"]
  N14 --> N15
  N16["16. [결재] 버튼을 누른다"]
  N15 --> N16
  N17["17. [저장]을 누른다"]
  N16 --> N17
  N18["18. [상신]을 누른다"]
  N17 --> N18
  N19["19. 확인 창이 뜨면 [확인]을 누른다"]
  N18 --> N19
  N20["20. 작성 창을 닫는다"]
  N19 --> N20
  N21["21. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N20 --> N21
  N22["22. 좌측 메뉴 '상신문서' 를 누른다"]
  N21 --> N22
  N23{{"23. '상신문서' 목록이 표시된다"}}
  N22 --> N23
  N24["24. 검색창에 문서 제목을 입력한다"]
  N23 --> N24
  N25["25. Enter 로 검색한다"]
  N24 --> N25
  N26{{"26. '상신문서'에 문서가 보인다"}}
  N25 --> N26
  N27["27. 첫 행 문서를 연다"]
  N26 --> N27
  N28["28. 조회 창이 다 그려질 때까지 기다린다"]
  N27 --> N28
  N29["29. 화면을 캡처한다 (증적)"]
  N28 --> N29
  N30["30. 작성 창을 닫는다"]
  N29 --> N30
  N31{{"31. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N30 --> N31
  N32{{"32. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N31 --> N32
  E(["종료"])
  N32 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N12,N23,N26,N31,N32 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'loginAs'
    value: '${DRAFTER}'
    desc: '기안자 계정(랜덤 배정)으로 다시 로그인한다'
    expect: '기안자 계정으로 전자결재 화면이 열린다'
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
  - action: 'clickText'
    target: '결재작성'
    desc: '[결재작성] 버튼을 누른다'
    expect: '양식 선택 화면이 열린다'
  - action: 'fill'
    target: 'input[placeholder*="양식명/양식설명"]'
    value: 'Changes Budget Request-KTS'
    desc: '양식 검색창에 양식명을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 양식을 검색한다'
    expect: '검색한 양식이 목록에 보인다'
  - action: 'popup'
    target: '#contents :text-is("Changes Budget Request-KTS")'
    desc: '''Changes Budget Request-KTS'' 양식을 누른다'
    expect: '결재문서 작성 창이 새 창으로 열린다'
  - action: 'waitFor'
    target: '.docTitleBox input'
    frame: 'none'
    timeout: 30000
    desc: '작성 창이 다 그려질 때까지 기다린다'
  - action: 'fill'
    target: '.docTitleBox input'
    frame: 'none'
    value: '[EX] 확장테스트 ${NOW} 다국어 混合 Ünïcödé 😀 <b>&amp;'
    desc: '제목을 입력한다'
    expect: '입력한 제목이 보인다'
  - action: 'fill'
    target: 'body'
    frame: 'iframe[name="editorView_UBAP001"] >>> iframe#dzeditor_0'
    value: '한글 中文 English 😀 <script>x</script> & % #'
    desc: '본문(품의 내용)을 입력한다'
    expect: '에디터에 본문이 입력된다'
  - action: 'click'
    target: 'td:text-is("결재")'
    frame: 'none'
    desc: '결재란(결재 칸)을 누른다'
    expect: '결재라인 지정 창이 열린다'
  - action: 'expectVisible'
    target: 'text=결재라인 지정'
    frame: 'none'
    desc: '결재라인 지정 창을 확인한다'
  - action: 'fill'
    target: 'input[placeholder="검색어를 입력하세요."]'
    frame: 'none'
    value: '${APPROVER1_NAME}'
    desc: '조직도 검색창에 결재자1 이름을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
    expect: '검색 결과에 결재자1가 나온다'
  - action: 'click'
    target: 'TBD: 검색 결과 사용자 행 선택 (2026-12-17 확인 예정)'
    frame: 'none'
    desc: '검색 결과에서 결재자1를 선택한다'
  - action: 'click'
    target: 'role=button[name="결재"]'
    frame: 'none'
    desc: '[결재] 버튼을 누른다'
    expect: '아래 결재 목록에 종류=결재 로 추가된다'
  - action: 'click'
    target: 'role=button[name="저장"] >> visible=true'
    frame: 'none'
    desc: '[저장]을 누른다'
    expect: '창이 닫히고 결재란·수신참조에 반영된다'
  - action: 'click'
    target: 'role=button[name="상신"]'
    frame: 'none'
    desc: '[상신]을 누른다'
    expect: '상신 확인 또는 완료 안내가 표시된다'
  - action: 'clickText'
    target: '확인'
    frame: 'none'
    optional: true
    timeout: 5000
    desc: '확인 창이 뜨면 [확인]을 누른다'
  - action: 'closePopup'
    desc: '작성 창을 닫는다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신/보관함")'
    desc: '좌측 메뉴 ''상신/보관함'' 를 눌러 펼친다'
  - action: 'click'
    target: '.ofMenuLnb :text-is("상신문서")'
    desc: '좌측 메뉴 ''상신문서'' 를 누른다'
    expect: '''상신문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '상신문서'
    desc: '화면 제목을 확인한다'
    expect: '''상신문서'' 목록이 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: '[EX] 확장테스트 ${NOW} 다국어'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} 다국어'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''상신문서''에 문서가 보인다'
  - action: 'popup'
    target: 'ul.tableBody > li'
    desc: '첫 행 문서를 연다'
    expect: '결재문서 조회 창이 새 창으로 열린다'
  - action: 'waitFor'
    target: 'text=결재'
    frame: 'none'
    timeout: 30000
    desc: '조회 창이 다 그려질 때까지 기다린다'
  - action: 'screenshot'
    name: 'EX-EA-307_다국어'
  - action: 'closePopup'
    desc: '작성 창을 닫는다'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 확장테스트 신설 (20261217_002 — 테스트 계정 랜덤 역할 · 결재양식 125종) |
