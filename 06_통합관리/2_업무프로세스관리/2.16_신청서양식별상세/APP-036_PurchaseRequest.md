---
title: Purchase Request
type: 신청서양식
process: [BP11]
screen: [SCR-50]
scenario: [EX-EA-136]
related: [../2.15_신청서양식목록.md, ../2.14_BP11_결재지원신청서기안·결재.md]
updated: 2026-12-17
---
# Purchase Request

![Purchase Request 입력 화면](../../IMG/신청서양식/APP-036.png)

## 신청서 정보
| 항목 | 내용 |
|---|---|
| 그룹 | 공용 |
| 트리 표시 이름 | Purchase Request |
| 버튼 | Add Line · Del Line · 초기화 · 결재상신 |
| 연동 | - |
| 보고용 시트 | No.72 Purchase Request 양식 전자결재 상신 테스트 (문의처 박경주) |
| 결재 흐름 (확장테스트) | 2단계 결재 |
| 확장테스트 | [Purchase Request 신청·결재 — 2단계 결재](../../../02_테스트시나리오/EX_확장테스트/BP11_결재지원신청서기안·결재/EX-EA-136_PurchaseRequest신청·결재_2단계결재.md) |

## 입력 항목과 샘플 데이터
**자동 표시**: 작성부서 · 작성자 · 작성일 (로그인 정보, 수정 불가)

| 제목 (샘플) | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 |
|---|---|
| 신청사유·내용 (샘플) | Request purchase of 10 cleaning filters for scheduled replacement.<br>(Test data) |

| 신청 항목 | 샘플 값 |
|---|---|
| Subject | (가상) 확장테스트 샘플 명칭 |
| Category | (가상) Category 값 |
| Due Date | (가상) Due Date 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· |
| Recommended Vender | (가상) Recommended Vender 값 |
| Payment Information | (가상) Payment Information 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· |
| Does the vender require PO | (가상) Does the vender require PO 값 |
| Requisition Number | (가상) Requisition Number 값 |
| City, ST | (가상) City, ST 값 |
| Phone Number | (가상) Phone Number 값 |
| Zip | (가상) Zip 값 |
| Fax Number | (가상) Fax Number 값 |
| Account Number | (가상) Account Number 값 |
| Web Address | (가상) Web Address 값 |

> 샘플 데이터는 모두 가상 값입니다. 개인정보 항목(주민등록번호·계좌·카드번호 등)은 입력하지 않고 필수 여부·마스킹만 확인합니다.

## 보고용 시트 확인 항목
1. 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다.
2. 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다.
3. Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.
4. Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00
5. Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다.
6. Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)
7. 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.

<!-- MD-ONLY -->
| 항목 | 값 |
|---|---|
| 신청서 ID | APP-036 (트리 키 form:152) |
| 확장테스트 ID | EX-EA-136 |
| 입력 화면 수집 | 열림 |
<!-- /MD-ONLY -->
