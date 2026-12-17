---
id: UC-EA-050
title: Business Travel Proposal 양식 전자결재 상신 테스트
area: UC_10_결재지원
process: BP11
screen: SCR-50 결재 지원
form: Business Travel Proposal
form_group: 공용
uc: { no: 50, biz: '전자결재', l1: '결재 지원', l2: '공용', l3: 'Business Travel Proposal', contact: '박경주' }
actor: 담당자 (회차에서 사용자가 지정)
priority: Medium
type: 반자동
status: ready
version: 1.0
tags: [uc-unit]
related: [EX-EA-303, BT-EA-605, TS-EA-401]
data_change: true
---
# UC-EA-050 Business Travel Proposal 양식 전자결재 상신 테스트

> **UC단위테스트 (보고용)** — 보고용 시트 'UC 단위테스트' No.50 행을 그대로 옮긴 시나리오입니다. 사용자가 **UC단위테스트로 지시할 때만** `npm run round -- --uc` 로 수행하며, 기본·전체 회차에는 포함되지 않습니다.
> 테스터(수행하는 사람, 계정 아님)는 사용자가 지정할 때만 회차에 기록합니다 (`--owner 이름`). 테스터를 지정하지 않으면 문의처가 **더존**인 시나리오는 회차에서 제외됩니다.
> ⚠️ **데이터 변경** — 시트 항목에 결재상신·저장이 포함됩니다. 테스트 계정으로만 수행합니다.

## 1. 보고용 시트 원본
| 항목 | 내용 |
|---|---|
| No | 50 |
| 업무구분 | 전자결재 |
| Level1 › Level2 › Level3 › Level4 | 결재 지원 › 공용 › Business Travel Proposal |
| 시나리오 명 | Business Travel Proposal 양식 전자결재 상신 테스트 |
| 문의처 | 박경주 |

### 시나리오 내용 (원문)
- 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 수정할 수 없다. 화면 항목명과 버튼(Reset, Submit for Approval)은 영문으로 표시된다.
- Subject 미입력후 Submit for Approval 버튼 클릭시 'Please enter a subject.' 안내 문구 출력후 상신이 중지된다. Subject 입력후 상신시 결재창 제목에 입력값이 그대로 표시된다.
- Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '( n )일'로 자동 표시된다. 기대값: 1일~3일 선택 > ( 3 )일
- Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 'The end date must be on or after the start date.' 안내 문구가 출력되고 종료일이 지워진다.
- 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose, Attendees, Travel Budget은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. Itinerary(에디터에 작성한 내용)는 결재창 에디터 안에 표시되며 수정 가능하다.

## 2. 현재 업무프로세스와의 대응
| 항목 | 내용 |
|---|---|
| 업무프로세스 | [결재 지원 신청서 기안·결재 (확장)](../../../06_통합관리/2_업무프로세스관리/2.14_BP11_결재지원신청서기안·결재.md) |
| 화면 | SCR-50 결재 지원 |
| 관련 테스트 | EX-EA-303, BT-EA-605, TS-EA-401 |

## 3. 수행 방식
- 화면 이동·양식 열기는 자동으로, 시트의 번호 항목은 **수동 확인 단계**로 수행합니다. 담당자가 항목마다 판정하고 결과(Pass/Fail·오류내용)를 회차 보고서에 남깁니다.
- 회차 보고서의 'UC단위테스트 결과'는 보고용 시트와 같은 열 순서이며, CSV 로 시트에 붙여 넣을 수 있습니다.

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | - |
| 5 | ▶ 동작 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | ▶ 동작 | 양식명 검색창에 신청서 양식명을 입력한다 | Business Travel Proposal | 입력한 값이 입력란에 표시된다 | - |
| 7 | ▶ 동작 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | - |
| 8 | ▶ 동작 | 'Business Travel Proposal' 양식을 누른다 (공용) | - | 오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동) | - |
| 9 | ▶ 동작 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | [결재상신] 버튼이 보인다 | - |
| 10 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 11 | 🧑 수동 | [시트 1] 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 수정할 수 없다. 화면 항목명과 버튼(Reset, Submit for Approval)은 영문으로 표시된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 12 | 🧑 수동 | [시트 2] Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '( n )일'로 자동 표시된다. 기대값: 1일~3일 선택 > ( 3 )일 | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 13 | 🧑 수동 | [시트 3] Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 'The end date must be on or after the start date.' 안내 문구가 출력되고 종료일이 지워진다. | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 14 | ▶ 동작 | 신청정보 제목을 입력한다 (사전작성) | [UC] UC단위테스트 ${NOW} Business Travel Proposal | 입력한 제목이 보인다 | - |
| 15 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 16 | ▶ 동작 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다 | - |
| 17 | ▶ 동작 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 18 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 19 | 🔍 확인 | 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 'Subject') | - | 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다 | - |
| 20 | 🧑 수동 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | - |
| 21 | 🧑 수동 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | - |
| 22 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 23 | 🧑 수동 | [시트 4] Subject 미입력후 Submit for Approval 버튼 클릭시 'Please enter a subject.' 안내 문구 출력후 상신이 중지된다. Subject 입력후 상신시 결재창 제목에 입력값이 그대로 표시된다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | - |
| 24 | 🧑 수동 | [시트 5] 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose, Attendees, Travel Budget은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. Itinerary(에디터에 작성한 내용)는 결재창 에디터 안에 표시되며 수정 가능하다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | - |
| 25 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | - |
| 26 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 시트의 번호 항목을 모두 만족 / **FAIL**: 하나라도 어긋나면 결함 (오류내용에 항목 번호 기록)
1. 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 수정할 수 없다. 화면 항목명과 버튼(Reset, Submit for Approval)은 영문으로 표시된다.
2. Subject 미입력후 Submit for Approval 버튼 클릭시 'Please enter a subject.' 안내 문구 출력후 상신이 중지된다. Subject 입력후 상신시 결재창 제목에 입력값이 그대로 표시된다.
3. Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '( n )일'로 자동 표시된다. 기대값: 1일~3일 선택 > ( 3 )일
4. Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 'The end date must be on or after the start date.' 안내 문구가 출력되고 종료일이 지워진다.
5. 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose, Attendees, Travel Budget은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. Itinerary(에디터에 작성한 내용)는 결재창 에디터 안에 표시되며 수정 가능하다.

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 담당자 (회차에서 사용자가 지정) · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 메뉴 '결재 지원' 를 누른다"]
  N3 --> N4
  N5["5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다"]
  N4 --> N5
  N6["6. 양식명 검색창에 신청서 양식명을 입력한다"]
  N5 --> N6
  N7["7. [검색]을 누른다"]
  N6 --> N7
  N8["8. 'Business Travel Proposal' 양식을 누른다 (공용)"]
  N7 --> N8
  N9["9. 신청서 입력 화면이 다 그려질 때까지 기다린다"]
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11[/"11. [시트 1] 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 "/]
  N10 --> N11
  N12[/"12. [시트 2] Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '( n )일'로 자동"/]
  N11 --> N12
  N13[/"13. [시트 3] Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 'The end date"/]
  N12 --> N13
  N14["14. 신청정보 제목을 입력한다 (사전작성)"]
  N13 --> N14
  N15["15. 화면을 캡처한다 (증적)"]
  N14 --> N15
  N16["16. [결재상신]을 누른다"]
  N15 --> N16
  N17["17. 결재문서 작성 창이 다 그려질 때까지 기다린다"]
  N16 --> N17
  N18["18. 화면을 캡처한다 (증적)"]
  N17 --> N18
  N19{{"19. 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다"}}
  N18 --> N19
  N20[/"20. [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다"/]
  N19 --> N20
  N21[/"21. [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다"/]
  N20 --> N21
  N22["22. 화면을 캡처한다 (증적)"]
  N21 --> N22
  N23[/"23. [시트 4] Subject 미입력후 Submit for Approval 버튼 클릭시 'Please e"/]
  N22 --> N23
  N24[/"24. [시트 5] 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose,"/]
  N23 --> N24
  N25{{"25. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N24 --> N25
  N26{{"26. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N25 --> N26
  E(["종료"])
  N26 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N19,N25,N26 chk;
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
    target: '.ofMenuLnb :text-is("결재 지원")'
    desc: '좌측 메뉴 ''결재 지원'' 를 누른다'
    expect: '''결재 지원'' 화면으로 이동한다'
  - action: 'waitFor'
    target: 'input[placeholder="양식명을 입력하세요."]'
    timeout: 30000
    desc: '''신청서 양식 선택'' 검색창이 보일 때까지 기다린다'
  - action: 'fill'
    target: 'input[placeholder="양식명을 입력하세요."]'
    value: 'Business Travel Proposal'
    desc: '양식명 검색창에 신청서 양식명을 입력한다'
  - action: 'click'
    target: 'role=button[name="검색"]'
    desc: '[검색]을 누른다'
    expect: '검색한 양식이 트리에 보인다'
  - action: 'click'
    target: '[data-tree-node-key="form:151"] button'
    desc: '''Business Travel Proposal'' 양식을 누른다 (공용)'
    expect: '오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동)'
  - action: 'waitFor'
    target: 'role=button[name="결재상신"]'
    timeout: 30000
    desc: '신청서 입력 화면이 다 그려질 때까지 기다린다'
    expect: '[결재상신] 버튼이 보인다'
  - action: 'screenshot'
    name: 'UC_신청서입력화면'
  - action: 'manual'
    desc: '[시트 1] 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 수정할 수 없다. 화면 항목명과 버튼(Reset, Submit for Approval)은 영문으로 표시된다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'manual'
    desc: '[시트 2] Travel Period 선택시 일수(종료일 - 시작일 + 1)가 ''( n )일''로 자동 표시된다. 기대값: 1일~3일 선택 > ( 3 )일'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'manual'
    desc: '[시트 3] Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 ''The end date must be on or after the start date.'' 안내 문구가 출력되고 종료일이 지워진다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'fill'
    target: 'tr:has(th:text-is("제목")) input:not([readonly]) >> nth=0'
    value: '[UC] UC단위테스트 ${NOW} Business Travel Proposal'
    desc: '신청정보 제목을 입력한다 (사전작성)'
    expect: '입력한 제목이 보인다'
  - action: 'screenshot'
    name: 'UC_사전작성'
  - action: 'popup'
    target: 'role=button[name="결재상신"]'
    desc: '[결재상신]을 누른다'
    expect: '결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다'
  - action: 'waitFor'
    target: '.docTitleBox input'
    frame: 'none'
    timeout: 30000
    desc: '결재문서 작성 창이 다 그려질 때까지 기다린다'
  - action: 'screenshot'
    name: 'UC_결재문서작성창'
  - action: 'expectText'
    target: 'body'
    frame: 'iframe[name="editorView_UBAP001"] >>> iframe#dzeditor_0'
    value: 'Subject'
    desc: '웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 ''Subject'')'
    expect: '에디터 본문에 ''Subject'' 항목이 있는 양식 표가 보인다'
  - action: 'manual'
    desc: '[양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부'
    expect: '모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음)'
  - action: 'manual'
    desc: '[웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다'
    expect: '본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다)'
  - action: 'screenshot'
    name: '상신내용_양식반영'
  - action: 'manual'
    desc: '[시트 4] Subject 미입력후 Submit for Approval 버튼 클릭시 ''Please enter a subject.'' 안내 문구 출력후 상신이 중지된다. Subject 입력후 상신시 결재창 제목에 입력값이 그대로 표시된다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인'
  - action: 'manual'
    desc: '[시트 5] 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose, Attendees, Travel Budget은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. Itinerary(에디터에 작성한 내용)는 결재창 에디터 안에 표시되며 수정 가능하다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 보고용 시트 테스트 기록
시트에 기록된 테스트 결과가 없습니다.

## 9. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 보고용 시트(MiCo AI 더존 ERP TFT_20261217) UC 단위테스트 No.50 반영 (20261217_003) |
