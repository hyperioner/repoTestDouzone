---
title: R004 · (프로젝트비)정산결의서 양식 전자결재 상신 테스트
type: 시나리오결과
round: R004
process: [BP11]
scenario: [UC-EA-170]
screen: [SCR-50]
related: [../00_R004_총괄보고서.md, ../03_UC단위테스트결과.md]
updated: 2026-12-17
---
# R004 · (프로젝트비)정산결의서 양식 전자결재 상신 테스트

## 수행 흐름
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
  N8["8. '(프로젝트비)정산결의서' 양식을 누른다 (미코AI)"]
  N7 --> N8
  N9["9. 신청서 입력 화면이 다 그려질 때까지 기다린다"]
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11{{"11. 작성자 = 로그인 사용자 이름"}}
  N10 --> N11
  N12{{"12. 작성일 = 오늘 날짜(yyyy-MM-dd)"}}
  N11 --> N12
  N13{{"13. 작성부서는 읽기 전용이다 (본인 소속 부서 자동)"}}
  N12 --> N13
  N14{{"14. 작성자는 읽기 전용이다"}}
  N13 --> N14
  N15{{"15. 작성일은 읽기 전용이다"}}
  N14 --> N15
  N16["16. [시트 2] 제목을 비운 채 [결재상신]을 누른다"]
  N15 --> N16
  N17{{"17. '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다)"}}
  N16 --> N17
  N18["18. 화면을 캡처한다 (증적)"]
  N17 --> N18
  N19["19. 안내창의 [확인]을 누른다"]
  N18 --> N19
  N20[/"20. [시트 3] 비고 미입력후 결재상신 버튼 클릭시 '비고를 입력해 주세요.' 안내 문구 출력후 상신이 "/]
  N19 --> N20
  N21[/"21. [시트 4] 정산 내역의 금액 입력시 정산 정보의 금액(자동계산) 칸과 합계 행에 금액 합계가 자동 "/]
  N20 --> N21
  N22[/"22. [시트 5] 정산 내역의 일자 칸을 누르면 달력이 열리고 선택한 날짜가 입력된다."/]
  N21 --> N22
  N23[/"23. [시트 6] 정산 내역 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가  마지막 행추가, "/]
  N22 --> N23
  N24["24. 신청정보 제목을 입력한다 (사전작성)"]
  N23 --> N24
  X(["⛔ 결함 발생으로 이후 9단계 미수행"])
  N24 --> X
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N17 chk;
  class N11,N12,N13,N14,N15,N24 fail;
```

![결함 발생 화면 (11단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step11.png)

## 결과 요약
| 항목 | 내용 |
|---|---|
| 결과 | **❌ 결함** |
| 테스트 유형 | UC단위테스트 · - · 결재 지원 신청서 기안·결재 (확장) · 양식 (프로젝트비)정산결의서 |
| 테스트 계정 (랜덤 배정) | - |
| 대상 화면 | 결재 지원 |
| 사용자 | 담당자 (보고용 시트 1차 테스트 담당자) |
| 수행 일시 | 2026-12-17 15:03 (소요 126.9초) |
| 결함 | 6건 |

## 결함 내용
| 심각도 | 단계 | 무엇이 잘못되었나 | 기대 결과 |
|---|---|---|---|
| 중 | 11 | [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 단계에서 기대와 다르게 동작 | 작성자 = 로그인 사용자 이름 |
| 중 | 12 | [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 단계에서 기대와 다르게 동작 | 작성일 = 오늘 날짜(yyyy-MM-dd) |
| 중 | 13 | [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 단계에서 기대와 다르게 동작 | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) |
| 중 | 14 | [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 단계에서 기대와 다르게 동작 | 작성자는 읽기 전용이다 |
| 중 | 15 | [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 단계에서 기대와 다르게 동작 | 작성일은 읽기 전용이다 |
| 상 | 24 | 신청정보 제목을 입력한다 (사전작성) 단계에서 기대와 다르게 동작 | 입력한 제목이 보인다 |

## 수행한 시나리오 (단계별 결과)
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 | 결과 |
|---|---|---|---|---|---|
| 1 | 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | ✅ |
| 2 | 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | ✅ |
| 3 | 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | ✅ |
| 4 | 동작 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | ✅ |
| 5 | 동작 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | ✅ |
| 6 | 동작 | 양식명 검색창에 신청서 양식명을 입력한다 | (프로젝트비)정산결의서 | 입력한 값이 입력란에 표시된다 | ✅ |
| 7 | 동작 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | ✅ |
| 8 | 동작 | '(프로젝트비)정산결의서' 양식을 누른다 (미코AI) | - | 오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동) | ✅ |
| 9 | 동작 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | [결재상신] 버튼이 보인다 | ✅ |
| 10 | 동작 | 화면을 캡처한다 (증적) | - | - | ✅ |
| 11 | 확인 | [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | - | 작성자 = 로그인 사용자 이름 | ❌ |
| 12 | 확인 | [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | - | 작성일 = 오늘 날짜(yyyy-MM-dd) | ❌ |
| 13 | 확인 | [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | - | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | ❌ |
| 14 | 확인 | [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | - | 작성자는 읽기 전용이다 | ❌ |
| 15 | 확인 | [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | - | 작성일은 읽기 전용이다 | ❌ |
| 16 | 동작 | [시트 2] 제목을 비운 채 [결재상신]을 누른다 | - | 상신하지 않고 안내창이 뜬다 | ✅ |
| 17 | 확인 | [시트 2] '제목을 입력해 주세요' 안내 문구를 확인한다 | - | '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다) | ✅ |
| 18 | 동작 | 화면을 캡처한다 (증적) | - | - | ✅ |
| 19 | 동작 | 안내창의 [확인]을 누른다 | - | 안내창이 닫히고 신청서 입력 화면에 머문다 | ✅ |
| 20 | 수동 | [시트 3] 비고 미입력후 결재상신 버튼 클릭시 '비고를 입력해 주세요.' 안내 문구 출력후 상신이 중지된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 21 | 수동 | [시트 4] 정산 내역의 금액 입력시 정산 정보의 금액(자동계산) 칸과 합계 행에 금액 합계가 자동 표시되며, 금액(자동계산) 칸은 직접 수정할 수 없다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 22 | 수동 | [시트 5] 정산 내역의 일자 칸을 누르면 달력이 열리고 선택한 날짜가 입력된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 23 | 수동 | [시트 6] 정산 내역 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가 > 마지막 행추가, 라인삭제 > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음) | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 24 | 동작 | 신청정보 제목을 입력한다 (사전작성) | [UC] UC단위테스트 ${NOW} (프로젝트비)정산결의서 | 입력한 제목이 보인다 | ❌ |
| 25 | 동작 | 화면을 캡처한다 (증적) | - | - | ⬜ 미수행 |
| 26 | 동작 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다 | ⬜ 미수행 |
| 27 | 동작 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | ⬜ 미수행 |
| 28 | 동작 | 화면을 캡처한다 (증적) | - | - | ⬜ 미수행 |
| 29 | 확인 | [시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다 | - | 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다) | ⬜ 미수행 |
| 30 | 수동 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | ⬜ 미수행 |
| 31 | 수동 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | ⬜ 미수행 |
| 32 | 동작 | 화면을 캡처한다 (증적) | - | - | ⬜ 미수행 |
| 33 | 수동 | [시트 7] 결재상신 버튼 클릭 후 결재창에서 화면에 입력한 내용은 제목 하단 에디터 안에 표현되며, 결재창에서 수정할 수 있다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | ⬜ 미수행 |

## 화면 증적
![UC_신청서입력화면](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/UC_%EC%8B%A0%EC%B2%AD%EC%84%9C%EC%9E%85%EB%A0%A5%ED%99%94%EB%A9%B4.png)

![결함 발생 화면 (11단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step11.png)

![결함 발생 화면 (12단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step12.png)

![결함 발생 화면 (13단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step13.png)

![결함 발생 화면 (14단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step14.png)

![결함 발생 화면 (15단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step15.png)

![UC_제목미입력안내](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/UC_%EC%A0%9C%EB%AA%A9%EB%AF%B8%EC%9E%85%EB%A0%A5%EC%95%88%EB%82%B4.png)

![결함 발생 화면 (24단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/defect-step24.png)

![screenshot](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R004/UC-EA-170/screenshot.png)

<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 시나리오 ID | UC-EA-170 (v1.1, hash edd7a4b32f2e) |
| 시나리오 파일 | [UC-EA-170__프로젝트비정산결의서양식전자결재상신테스트.md](../../../../../02_%ED%85%8C%EC%8A%A4%ED%8A%B8%EC%8B%9C%EB%82%98%EB%A6%AC%EC%98%A4/UC_%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/10_%EA%B2%B0%EC%9E%AC%EC%A7%80%EC%9B%90/UC-EA-170__%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%EB%B9%84%EC%A0%95%EC%82%B0%EA%B2%B0%EC%9D%98%EC%84%9C%EC%96%91%EC%8B%9D%EC%A0%84%EC%9E%90%EA%B2%B0%EC%9E%AC%EC%83%81%EC%8B%A0%ED%85%8C%EC%8A%A4%ED%8A%B8.md) |
| 케이스별 문서 | [R004_결함보고서.md](../../../../../04_%ED%85%8C%EC%8A%A4%ED%8A%B8%EA%B2%B0%EA%B3%BC/%EC%BC%80%EC%9D%B4%EC%8A%A4%EB%B3%84/UC-EA-170__%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%EB%B9%84%EC%A0%95%EC%82%B0%EA%B2%B0%EC%9D%98%EC%84%9C%EC%96%91%EC%8B%9D%EC%A0%84%EC%9E%90%EA%B2%B0%EC%9E%AC%EC%83%81%EC%8B%A0%ED%85%8C%EC%8A%A4%ED%8A%B8/R004_%EA%B2%B0%ED%95%A8%EB%B3%B4%EA%B3%A0%EC%84%9C.md) |
| 증적 폴더 | IMG/UC단위테스트/R004/UC-EA-170/ |
| DEF-R004-011 | [-] step 11 expectValue — expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: "정정원" Timeout: 15000ms Error: element(s) not found (URL: https://azalea-dev.intermico.com/UB/UB) |
| DEF-R004-012 | [-] step 12 expectValue — expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: "2026-12-17" Timeout: 15000ms Error: element(s) not found (URL: https://azalea-dev.intermico.com/UB/UB) |
| DEF-R004-013 | [-] step 13 expectReadonly — expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성부서") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found (URL: https://azalea-dev.intermico.com/UB/UB) |
| DEF-R004-014 | [-] step 14 expectReadonly — expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found (URL: https://azalea-dev.intermico.com/UB/UB) |
| DEF-R004-015 | [-] step 15 expectReadonly — expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found (URL: https://azalea-dev.intermico.com/UB/UB) |
| DEF-R004-016 | [-] step 24 fill — locator.fill: Timeout 15000ms exceeded. Call log:   - waiting for locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('input[placeholder="제목을 입력하세요."], tr:has(th:text-is("제목")) input:not([readonly])').first().first()  (URL: https://azalea-dev.intermico.com/UB/UB) |
<!-- /MD-ONLY -->
