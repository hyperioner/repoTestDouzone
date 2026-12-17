---
id: BT-EA-110
title: 제목·본문에 스크립트·특수문자 입력
area: BP02_결재문서작성·상신
process: BP02
case_type: 고의오류
screen: SCR-40 결재문서 조회 창
actor: 기안자
priority: High
type: 반자동
status: ready
version: 1.0
tags: [business, bp02]
related: []
data_change: true
---
# BT-EA-110 제목·본문에 스크립트·특수문자 입력

> 상태: **ready (검토 대기)** — 2026-12-17 UC화면접근 재탐색으로 요소를 확인했습니다. 사용자 검토 후 회차 실행합니다.
> ⚠️ **데이터 변경 시나리오** — 테스트 계정 전용, 사용자 승인 후 `npm run round -- --data-change` 로만 실행합니다. 생성 문서 제목은 `[BT] 업무테스트` 로 시작합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 제목·본문에 스크립트 태그·따옴표·이모지 등을 넣어 상신해도 조회 시 글자로만 보이고 스크립트가 실행되지 않는지 확인 (입력값 처리 안전성) |
| 업무프로세스 | 결재문서 작성·상신 — 단계 3, 7, 8 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.2_BP02_결재문서작성·상신.md)) |
| 구분 | **고의오류** |
| 화면 | SCR-40 결재문서 조회 창 |
| 사용자 | 기안자 |
| 수행 방식 | 반자동 · ⚠️ 데이터 변경 |
| 함께 보는 UI/UX 테스트 | - |

## 2. 사전조건
- 테스트 계정 전용

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 제목 | [BT] 업무테스트 ${NOW} <script>alert(1)</script> '"&% 😀 | - |
| 입력 | 본문 | <img src=x onerror=alert(1)> 테스트 | - |
| 출력 | 조회 | 입력한 문자 그대로 표시, 알림창 없음 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | - |
| 4 | ▶ 동작 | [결재작성] 버튼을 누른다 | - | 양식 선택 화면이 열린다 | - |
| 5 | ▶ 동작 | 양식 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | ▶ 동작 | 전체 양식에서 '기안서'를 누른다 | - | 결재문서 작성 창이 새 창으로 열린다 | - |
| 7 | ▶ 동작 | 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 8 | ▶ 동작 | 제목을 입력한다 | [BT] 업무테스트 ${NOW} <script>alert(1)</script> '"&% 😀 | 입력한 제목이 보인다 | - |
| 9 | ▶ 동작 | 본문(품의 내용)을 입력한다 | <img src=x onerror=alert(1)> 테스트 | 에디터에 본문이 입력된다 | - |
| 10 | ▶ 동작 | [상신]을 누른다 | - | 상신 확인 또는 완료 안내가 표시된다 | - |
| 11 | ▶ 동작 | 확인 창이 뜨면 [확인]을 누른다 | - | 해당 화면으로 이동한다 | - |
| 12 | ▶ 동작 | 작성 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 13 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 14 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 15 | 🔍 확인 | 목록 첫 행에 스크립트 문자가 글자로 보이는지 확인한다 | - | 'ul.tableBody > li' 에 '<script>' 문구가 표시된다 | - |
| 16 | 🧑 수동 | 문서를 열어 알림창이 뜨는지 본다 | - | 알림창이 뜨지 않고 글자로 보인다 | - |
| 17 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 18 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | - |
| 19 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 알림창(스크립트 실행)이 뜨지 않는다
- 목록·조회 창에 입력한 글자가 그대로(또는 안전하게 변환되어) 보인다
- 서버 오류가 없다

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
  N4["4. [결재작성] 버튼을 누른다"]
  N3 --> N4
  N5["5. 양식 검색창이 보일 때까지 기다린다"]
  N4 --> N5
  N6["6. 전체 양식에서 '기안서'를 누른다"]
  N5 --> N6
  N7["7. 작성 창이 다 그려질 때까지 기다린다"]
  N6 --> N7
  N8["8. 제목을 입력한다"]
  N7 --> N8
  N9["9. 본문(품의 내용)을 입력한다"]
  N8 --> N9
  N10["10. [상신]을 누른다"]
  N9 --> N10
  N11["11. 확인 창이 뜨면 [확인]을 누른다"]
  N10 --> N11
  N12["12. 작성 창을 닫는다"]
  N11 --> N12
  N13["13. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N12 --> N13
  N14["14. 좌측 메뉴 '상신문서' 를 누른다"]
  N13 --> N14
  N15{{"15. 'ul.tableBody  li' 에 'script' 문구가 표시된다"}}
  N14 --> N15
  N16[/"16. 문서를 열어 알림창이 뜨는지 본다"/]
  N15 --> N16
  N17["17. 화면을 캡처한다 (증적)"]
  N16 --> N17
  N18{{"18. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N17 --> N18
  N19{{"19. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N18 --> N19
  E(["종료"])
  N19 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N15,N18,N19 chk;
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
  - action: 'clickText'
    target: '결재작성'
    desc: '[결재작성] 버튼을 누른다'
    expect: '양식 선택 화면이 열린다'
  - action: 'waitFor'
    target: 'input[placeholder*="양식명/양식설명"]'
    desc: '양식 검색창이 보일 때까지 기다린다'
  - action: 'popup'
    target: '#contents :text-is("기안서")'
    desc: '전체 양식에서 ''기안서''를 누른다'
    expect: '결재문서 작성 창이 새 창으로 열린다'
  - action: 'waitFor'
    target: 'text=품의번호'
    frame: 'none'
    timeout: 30000
    desc: '작성 창이 다 그려질 때까지 기다린다'
  - action: 'fill'
    target: '.docTitleBox input'
    frame: 'none'
    value: '[BT] 업무테스트 ${NOW} <script>alert(1)</script> ''"&% 😀'
    desc: '제목을 입력한다'
    expect: '입력한 제목이 보인다'
  - action: 'fill'
    target: 'body'
    frame: 'iframe[name="editorView_UBAP001"] >>> iframe#dzeditor_0'
    value: '<img src=x onerror=alert(1)> 테스트'
    desc: '본문(품의 내용)을 입력한다'
    expect: '에디터에 본문이 입력된다'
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
    target: 'ul.tableBody > li'
    value: '<script>'
    desc: '목록 첫 행에 스크립트 문자가 글자로 보이는지 확인한다'
  - action: 'manual'
    desc: '문서를 열어 알림창이 뜨는지 본다'
    expect: '알림창이 뜨지 않고 글자로 보인다'
  - action: 'screenshot'
    name: 'BT-EA-110_특수문자'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 06_통합관리 업무프로세스(BP02) 기반 업무테스트 신설 (UC화면접근 재탐색) |
