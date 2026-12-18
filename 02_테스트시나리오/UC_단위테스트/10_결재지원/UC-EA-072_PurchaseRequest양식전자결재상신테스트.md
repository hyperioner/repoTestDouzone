---
id: UC-EA-072
title: Purchase Request 양식 전자결재 상신 테스트
area: UC_10_결재지원
process: BP11
screen: SCR-50 결재 지원
form: Purchase Request
form_group: 공용
uc: { no: 72, biz: '전자결재', l1: '결재 지원', l2: '공용', l3: 'Purchase Request', contact: '박경주' }
owner: 최혜연
actor: 담당자 (보고용 시트 1차 테스트 담당자)
priority: Medium
type: 반자동
status: ready
version: 1.3
tags: [uc-unit]
related: [EX-EA-136, BT-EA-605, TS-EA-401]
data_change: true
---
# UC-EA-072 Purchase Request 양식 전자결재 상신 테스트

> **UC단위테스트 (보고용)** — 보고용 시트 'UC 단위테스트' No.72 행을 그대로 옮긴 시나리오입니다. 사용자가 **UC단위테스트로 지시할 때만** `npm run round -- --uc` 로 수행하며, 기본·전체 회차에는 포함되지 않습니다.
> 담당자(테스트를 수행하는 사람, 계정 아님)는 보고용 시트의 '1차 테스트 담당자' 값입니다 — **최혜연**. 담당자 케이스만 수행할 때는 `--owner 이름 --owner-only` 로 지정합니다. 테스터를 지정하지 않으면 문의처가 **더존**인 시나리오는 회차에서 제외됩니다.
> ⚠️ **데이터 변경** — 시트 항목에 결재상신·저장이 포함됩니다. 테스트 계정으로만 수행합니다.

## 1. 보고용 시트 원본
| 항목 | 내용 |
|---|---|
| No | 72 |
| 업무구분 | 전자결재 |
| Level1 › Level2 › Level3 › Level4 | 결재 지원 › 공용 › Purchase Request |
| 시나리오 명 | Purchase Request 양식 전자결재 상신 테스트 |
| 문의처 | 박경주 |
| 담당자 (1차 테스트) | 최혜연 |

### 시나리오 내용 (원문)
- 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다.
- 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다.
- Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.
- Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00
- Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다.
- Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)
- 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.

## 2. 현재 업무프로세스와의 대응
| 항목 | 내용 |
|---|---|
| 업무프로세스 | [결재 지원 신청서 기안·결재 (확장)](../../../06_통합관리/2_업무프로세스관리/2.14_BP11_결재지원신청서기안·결재.md) |
| 화면 | SCR-50 결재 지원 |
| 관련 테스트 | EX-EA-136, BT-EA-605, TS-EA-401 |

## 3. 수행 방식
- 화면 이동·양식 열기는 자동으로 수행합니다. 시트 항목 중 **작성부서·작성자·작성일 자동 입력/수정 불가**, **제목 미입력 상신 차단 안내**, **결재창 제목 일치**는 자동 판정하고, 나머지 번호 항목은 **수동 확인 단계**로 수행합니다.
- 화면 스크립트 오류·서버 응답 오류 확인 단계는 콘솔 로그·보안상 검증이 불가하여 시나리오에서 제외합니다 (20261217_006). 담당자가 항목마다 판정하고 결과(Pass/Fail·오류내용)를 회차 보고서에 남깁니다.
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
| 6 | ▶ 동작 | 양식명 검색창에 신청서 양식명을 입력한다 | Purchase Request | 입력한 값이 입력란에 표시된다 | - |
| 7 | ▶ 동작 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | - |
| 8 | ▶ 동작 | 검색 결과 트리에 양식이 보일 때까지 기다린다 | - | 요소가 표시된다 | - |
| 9 | ▶ 동작 | '공용' 그룹이 접혀 있으면 펼친다 | - | 그룹이 펼쳐지고 양식이 보인다 (펼쳐져 있으면 건너뜀) | - |
| 10 | ▶ 동작 | 'Purchase Request' 양식을 누른다 (공용) | - | 오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동) | - |
| 11 | ▶ 동작 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | [결재상신] 버튼이 보인다 | - |
| 12 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 13 | 🔍 확인 | [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | - | 작성자 = 로그인 사용자 이름 | - |
| 14 | 🔍 확인 | [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | - | 작성일 = 오늘 날짜(yyyy-MM-dd) | - |
| 15 | 🔍 확인 | [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | - | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | - |
| 16 | 🔍 확인 | [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | - | 작성자는 읽기 전용이다 | - |
| 17 | 🔍 확인 | [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | - | 작성일은 읽기 전용이다 | - |
| 18 | ▶ 동작 | [시트 2] 제목을 비운 채 [결재상신]을 누른다 | - | 상신하지 않고 안내창이 뜬다 | - |
| 19 | 🔍 확인 | [시트 2] '제목을 입력해 주세요' 안내 문구를 확인한다 | - | '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다) | - |
| 20 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 21 | ▶ 동작 | 안내창의 [확인]을 누른다 | - | 안내창이 닫히고 신청서 입력 화면에 머문다 | - |
| 22 | 🧑 수동 | [시트 3] Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다. | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 23 | 🧑 수동 | [시트 4] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00 | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 24 | 🧑 수동 | [시트 5] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 25 | 🧑 수동 | [시트 6] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음) | - | 시트 기대값대로 동작한다 (담당자 판정) | - |
| 26 | ▶ 동작 | 신청정보 제목을 입력한다 (사전작성) | [UC] UC단위테스트 ${NOW} Purchase Request | 입력한 제목이 보인다 | - |
| 27 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 28 | ▶ 동작 | 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘) | - | - | - |
| 29 | ▶ 동작 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다 | - |
| 30 | ▶ 동작 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 31 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 32 | 🔍 확인 | [시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다 | - | 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다) | - |
| 33 | 🔍 확인 | 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 'Subject') | - | 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다 | - |
| 34 | 🧑 수동 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | - |
| 35 | 🧑 수동 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | - |
| 36 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 37 | 🧑 수동 | [시트 7] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 시트의 번호 항목을 모두 만족 / **FAIL**: 하나라도 어긋나면 결함 (오류내용에 항목 번호 기록)
1. 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다.
2. 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다.
3. Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.
4. Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00
5. Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다.
6. Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)
7. 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 담당자 (보고용 시트 1차 테스트 담당자) · 로그인 상태"])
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
  N8["8. 검색 결과 트리에 양식이 보일 때까지 기다린다"]
  N7 --> N8
  N9["9. '공용' 그룹이 접혀 있으면 펼친다"]
  N8 --> N9
  N10["10. 'Purchase Request' 양식을 누른다 (공용)"]
  N9 --> N10
  N11["11. 신청서 입력 화면이 다 그려질 때까지 기다린다"]
  N10 --> N11
  N12["12. 화면을 캡처한다 (증적)"]
  N11 --> N12
  N13{{"13. 작성자 = 로그인 사용자 이름"}}
  N12 --> N13
  N14{{"14. 작성일 = 오늘 날짜(yyyy-MM-dd)"}}
  N13 --> N14
  N15{{"15. 작성부서는 읽기 전용이다 (본인 소속 부서 자동)"}}
  N14 --> N15
  N16{{"16. 작성자는 읽기 전용이다"}}
  N15 --> N16
  N17{{"17. 작성일은 읽기 전용이다"}}
  N16 --> N17
  N18["18. [시트 2] 제목을 비운 채 [결재상신]을 누른다"]
  N17 --> N18
  N19{{"19. '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다)"}}
  N18 --> N19
  N20["20. 화면을 캡처한다 (증적)"]
  N19 --> N20
  N21["21. 안내창의 [확인]을 누른다"]
  N20 --> N21
  N22[/"22. [시트 3] Payment Information은 Cash·Check·Invoice·COD·Credi"/]
  N21 --> N22
  N23[/"23. [시트 4] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 "/]
  N22 --> N23
  N24[/"24. [시트 5] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'P"/]
  N23 --> N24
  N25[/"25. [시트 6] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line  마지막"/]
  N24 --> N25
  N26["26. 신청정보 제목을 입력한다 (사전작성)"]
  N25 --> N26
  N27["27. 화면을 캡처한다 (증적)"]
  N26 --> N27
  N28["28. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)"]
  N27 --> N28
  N29["29. [결재상신]을 누른다"]
  N28 --> N29
  N30["30. 결재문서 작성 창이 다 그려질 때까지 기다린다"]
  N29 --> N30
  N31["31. 화면을 캡처한다 (증적)"]
  N30 --> N31
  N32{{"32. 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다)"}}
  N31 --> N32
  N33{{"33. 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다"}}
  N32 --> N33
  N34[/"34. [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다"/]
  N33 --> N34
  N35[/"35. [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다"/]
  N34 --> N35
  N36["36. 화면을 캡처한다 (증적)"]
  N35 --> N36
  N37[/"37. [시트 7] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 "/]
  N36 --> N37
  E(["종료"])
  N37 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N13,N14,N15,N16,N17,N19,N32,N33 chk;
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
    value: 'Purchase Request'
    desc: '양식명 검색창에 신청서 양식명을 입력한다'
  - action: 'click'
    target: 'role=button[name="검색"]'
    desc: '[검색]을 누른다'
    expect: '검색한 양식이 트리에 보인다'
  - action: 'waitFor'
    target: '[data-tree-node-key="form:152"] button'
    optional: true
    timeout: 10000
    desc: '검색 결과 트리에 양식이 보일 때까지 기다린다'
  - action: 'click'
    target: '[data-tree-node-key="group:cmn"] img[src*="btn_plus"]'
    optional: true
    timeout: 3000
    desc: '''공용'' 그룹이 접혀 있으면 펼친다'
    expect: '그룹이 펼쳐지고 양식이 보인다 (펼쳐져 있으면 건너뜀)'
  - action: 'click'
    target: '[data-tree-node-key="form:152"] button'
    desc: '''Purchase Request'' 양식을 누른다 (공용)'
    expect: '오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동)'
  - action: 'waitFor'
    target: 'role=button[name="결재상신"]'
    timeout: 30000
    desc: '신청서 입력 화면이 다 그려질 때까지 기다린다'
    expect: '[결재상신] 버튼이 보인다'
  - action: 'screenshot'
    name: 'UC_신청서입력화면'
  - action: 'expectValue'
    target: 'xpath=//th[normalize-space(.)="작성자"]/following-sibling::td[1]//input'
    value: '${LOGIN_NAME}'
    desc: '[시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다'
    expect: '작성자 = 로그인 사용자 이름'
  - action: 'expectValue'
    target: 'xpath=//th[normalize-space(.)="작성일"]/following-sibling::td[1]//input'
    value: '${TODAY}'
    desc: '[시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다'
    expect: '작성일 = 오늘 날짜(yyyy-MM-dd)'
  - action: 'expectReadonly'
    target: 'xpath=//th[normalize-space(.)="작성부서"]/following-sibling::td[1]//input'
    desc: '[시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다'
    expect: '작성부서는 읽기 전용이다 (본인 소속 부서 자동)'
  - action: 'expectReadonly'
    target: 'xpath=//th[normalize-space(.)="작성자"]/following-sibling::td[1]//input'
    desc: '[시트 1] 작성자 입력란을 수정할 수 없는지 확인한다'
    expect: '작성자는 읽기 전용이다'
  - action: 'expectReadonly'
    target: 'xpath=//th[normalize-space(.)="작성일"]/following-sibling::td[1]//input'
    desc: '[시트 1] 작성일 입력란을 수정할 수 없는지 확인한다'
    expect: '작성일은 읽기 전용이다'
  - action: 'click'
    target: 'role=button[name="결재상신"]'
    desc: '[시트 2] 제목을 비운 채 [결재상신]을 누른다'
    expect: '상신하지 않고 안내창이 뜬다'
  - action: 'expectVisible'
    target: 'text=/제목을\s*입력해\s*주세요/'
    desc: '[시트 2] ''제목을 입력해 주세요'' 안내 문구를 확인한다'
    expect: '''제목을 입력해 주세요.'' 안내 문구가 보인다 (결재 창은 열리지 않는다)'
  - action: 'screenshot'
    name: 'UC_제목미입력안내'
  - action: 'click'
    target: 'role=button[name="확인"] >> visible=true'
    desc: '안내창의 [확인]을 누른다'
    expect: '안내창이 닫히고 신청서 입력 화면에 머문다'
  - action: 'manual'
    desc: '[시트 3] Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'manual'
    desc: '[시트 4] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'manual'
    desc: '[시트 5] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 ''Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.'' 안내 문구 출력후 상신이 중지된다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'manual'
    desc: '[시트 6] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)'
    expect: '시트 기대값대로 동작한다 (담당자 판정)'
  - action: 'fill'
    target: 'xpath=//th[normalize-space(.)="제목"]/following-sibling::td[1]//input'
    value: '[UC] UC단위테스트 ${NOW} Purchase Request'
    desc: '신청정보 제목을 입력한다 (사전작성)'
    expect: '입력한 제목이 보인다'
  - action: 'screenshot'
    name: 'UC_사전작성'
  - action: 'wait'
    value: 3000
    desc: '본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)'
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
  - action: 'expectValue'
    target: '.docTitleBox input'
    frame: 'none'
    value: '[UC] UC단위테스트 ${NOW} Purchase Request'
    desc: '[시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다'
    expect: '결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다)'
  - action: 'expectText'
    target: 'body'
    frame: 'iframe#editorView_UBAP001 >>> iframe#dzeditor_0'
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
    desc: '[시트 7] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.'
    expect: '시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인'
```

## 8. 보고용 시트 테스트 기록
| 차수 | 일자 | 담당자 | 상태 | 오류내용 |
|---|---|---|---|---|
| 1차 | - | 최혜연 | - | - |

## 9. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 보고용 시트(MiCo AI 더존 ERP TFT_20261217) UC 단위테스트 No.72 반영 (20261217_003) |
| 1.1 | 2026-12-17 | 현행화 | 보고용 시트((MiCo AI)더존 ERP TFT_20261217_1) No.72 시나리오명·내용·담당자 반영 — 시트 No 재배열로 이 ID 의 대상이 바뀜 (이전: 사전환경안전성검토신청서및의견서 양식 전자결재 상신 테스트) · 공통 항목 자동 판정 추가 · 화면 스크립트 오류/서버 응답 오류 단계 제외 (20261217_006) |
| 1.2 | 2026-12-17 | 시나리오 보정 | R004(테스트 3회차) 결과 반영 — 작성부서·작성자·작성일·제목 칸을 제목 칸 위치(XPath)로 찾고, 에디터 프레임을 name 으로 식별, 검색 후 그룹 트리가 접혀 있으면 펼치는 단계 추가 |
| 1.3 | 2026-12-17 | 시나리오 보정 | R005 결과 반영 — 에디터 프레임은 id 로 식별(editorView_UBAP001·dzeditor_0), 접힌 그룹 펼침 아이콘(⊞) 보정, [결재상신] 전 본문 편집기 로딩 대기 |
