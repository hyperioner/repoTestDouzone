---
title: Business Travel Proposal
type: 신청서양식
process: [BP11]
screen: [SCR-50]
scenario: [EX-EA-116]
related: [../2.15_신청서양식목록.md, ../2.14_BP11_결재지원신청서기안·결재.md]
updated: 2026-12-17
---
# Business Travel Proposal

![Business Travel Proposal 입력 화면](../../IMG/신청서양식/APP-016.png)

## 신청서 정보
| 항목 | 내용 |
|---|---|
| 그룹 | 공용 |
| 트리 표시 이름 | Business Travel Proposal |
| 버튼 | 결재작성 · Reset · Submit for Approval |
| 연동 | - |
| 보고용 시트 | No.50 Business Travel Proposal 양식 전자결재 상신 테스트 (문의처 박경주) |
| 결재 흐름 (확장테스트) | 수신 |
| 확장테스트 | [Business Travel Proposal 신청·결재 — 수신](../../../02_테스트시나리오/EX_확장테스트/BP11_결재지원신청서기안·결재/EX-EA-116_BusinessTravelProposal신청·결재_수신.md) |

## 입력 항목과 샘플 데이터
**자동 표시**: 작성부서 · 작성자 · 작성일 (로그인 정보, 수정 불가)

| 제목 (샘플) | [EX] 확장테스트 ${NOW} Business Travel Proposal 신청 (테스트) |
|---|---|
| 신청사유·내용 (샘플) | Business Travel Proposal 확장테스트 신청 사유입니다. (가상 데이터, 실제 처리 대상 아님) |

| 신청 항목 | 샘플 값 |
|---|---|
| Subject | (가상) 확장테스트 샘플 명칭 |
| Travel Period | (가상) Travel Period 값 — 시트 기준: Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '(  |
| Travel Purpose | (가상) Travel Purpose 값 — 시트 기준: 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel |
| Attendees | (가상) Attendees 값 — 시트 기준: 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel |
| Travel Budget | (가상) Travel Budget 값 — 시트 기준: 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel |

> 샘플 데이터는 모두 가상 값입니다. 개인정보 항목(주민등록번호·계좌·카드번호 등)은 입력하지 않고 필수 여부·마스킹만 확인합니다.

## 보고용 시트 확인 항목
1. 양식 선택시 Department, Writer, Date가 로그인 정보로 자동 표시되며 수정할 수 없다. 화면 항목명과 버튼(Reset, Submit for Approval)은 영문으로 표시된다.
2. Subject 미입력후 Submit for Approval 버튼 클릭시 'Please enter a subject.' 안내 문구 출력후 상신이 중지된다. Subject 입력후 상신시 결재창 제목에 입력값이 그대로 표시된다.
3. Travel Period 선택시 일수(종료일 - 시작일 + 1)가 '( n )일'로 자동 표시된다. 기대값: 1일~3일 선택 > ( 3 )일
4. Travel Period 종료일을 시작일보다 앞선 날짜로 선택시 'The end date must be on or after the start date.' 안내 문구가 출력되고 종료일이 지워진다.
5. 결재상신 버튼 클릭 후 결재창에서 Travel Period, Travel Purpose, Attendees, Travel Budget은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. Itinerary(에디터에 작성한 내용)는 결재창 에디터 안에 표시되며 수정 가능하다.

<!-- MD-ONLY -->
| 항목 | 값 |
|---|---|
| 신청서 ID | APP-016 (트리 키 form:151) |
| 확장테스트 ID | EX-EA-116 |
| 입력 화면 수집 | 열림 |
<!-- /MD-ONLY -->
