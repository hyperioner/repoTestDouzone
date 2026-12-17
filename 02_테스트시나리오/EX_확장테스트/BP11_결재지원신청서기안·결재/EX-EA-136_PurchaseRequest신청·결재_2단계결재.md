---
id: EX-EA-136
title: Purchase Request 신청·결재 — 2단계 결재
area: BP11_결재지원신청서기안·결재
process: BP11
case_type: 정상
form: Purchase Request
form_group: 공용
flow: 2단계 결재
screen: SCR-50 결재 지원(신청서 양식 선택·입력) · SCR-03 결재 작성 창 · SCR-40 결재문서 조회 창
actor: 기안자 → 결재자1 → 결재자2
priority: High
type: 반자동
status: draft
version: 1.0
tags: [extended, bp11]
related: [UC-EA-070, EX-EA-001, TS-EA-401]
data_change: true
---
# EX-EA-136 Purchase Request 신청·결재 — 2단계 결재

> **확장테스트 (기본 수행 이후 진행)** — 기본 결재 프로세스(업무테스트 BP02·BP05) 검증이 끝난 뒤 `npm run round -- --extended --data-change` 로 실행합니다. 그 전에는 회차 대상에서 자동 제외됩니다.
> 상태: **draft** — `TBD:` 요소(검색 결과 행 선택·결재 처리 버튼 등)는 기본 결재 테스트(TS-EA-353, BT-EA-401)에서 확정한 뒤 채웁니다.
> ⚠️ **데이터 변경** — 실제 결재 문서가 만들어지고 처리됩니다. 테스트 계정 전용, 제목은 `[EX] 확장테스트` 로 시작합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 결재 지원 › 공용 › 'Purchase Request' 신청서를 사전작성하고 [결재상신]하면 결재 작성 창에 양식대로 기입되는지, "2단계 결재" 흐름으로 끝까지 결재되는지 확인 (보고용 시트 No.70 항목 7개 반영) |
| 업무프로세스 | 결재 지원 신청서 기안·결재 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.14_BP11_결재지원신청서기안·결재.md)) · [신청서 양식 상세](../../../06_통합관리/2_업무프로세스관리/2.16_신청서양식별상세/APP-036_PurchaseRequest.md) |
| 구분 | **정상** · 결재 흐름: 2단계 결재 |
| 화면 | SCR-50 결재 지원(신청서 양식 선택·입력) · SCR-03 결재 작성 창 · SCR-40 결재문서 조회 창 |
| 사용자 | 기안자 → 결재자1 → 결재자2 |
| 수행 방식 | 반자동 · ⚠️ 데이터 변경 · 다중 사용자(재로그인) |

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
| 결재자2 | `${APPROVER2}` | 테스트 계정 7개 중 랜덤 (시나리오 안에서 서로 다른 계정) |

### 입력 · 출력
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 신청서 양식 | 공용 › Purchase Request | 결재 지원 › 신청서 양식 선택 |
| 입력 | 제목 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 영문 양식 — 영문 샘플 |
| 입력 | 신청사유·내용 | Request purchase of 10 cleaning filters for scheduled replacement.<br>(Test data) | - |
| 입력 | Subject | (가상) 확장테스트 샘플 명칭 | 신청서 입력 항목 |
| 입력 | Category | (가상) Category 값 | 신청서 입력 항목 |
| 입력 | Due Date | (가상) Due Date 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· | 신청서 입력 항목 |
| 입력 | Recommended Vender | (가상) Recommended Vender 값 | 신청서 입력 항목 |
| 입력 | Payment Information | (가상) Payment Information 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· | 신청서 입력 항목 |
| 입력 | Does the vender require PO | (가상) Does the vender require PO 값 | 신청서 입력 항목 |
| 입력 | Requisition Number | (가상) Requisition Number 값 | 신청서 입력 항목 |
| 입력 | City, ST | (가상) City, ST 값 | 신청서 입력 항목 |
| 입력 | Phone Number | (가상) Phone Number 값 | 신청서 입력 항목 |
| 입력 | Zip | (가상) Zip 값 | 신청서 입력 항목 |
| 입력 | Fax Number | (가상) Fax Number 값 | 신청서 입력 항목 |
| 입력 | Account Number | (가상) Account Number 값 | 신청서 입력 항목 |
| 입력 | Web Address | (가상) Web Address 값 | 신청서 입력 항목 |
| 입력 | 결재 흐름 | 2단계 결재 — 결재자 2명이 차례로 승인 → 종결 | 흐름 변형 순환 배정 |
| 출력 | 결재 작성 창 | 사전작성한 제목·신청 내용이 양식대로 기입됨 | [결재상신] 후 새 창 |
| 출력 | 기안자 상신문서 | 결재 상태 '종결' | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 기안자 계정(랜덤 배정)으로 다시 로그인한다 | - | 기안자 계정으로 전자결재 화면이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 4 | ▶ 동작 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | - |
| 5 | ▶ 동작 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | ▶ 동작 | 양식명 검색창에 신청서 양식명을 입력한다 | Purchase Request | 입력한 값이 입력란에 표시된다 | - |
| 7 | ▶ 동작 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | - |
| 8 | ▶ 동작 | 'Purchase Request' 양식을 누른다 (공용) | - | 오른쪽에 신청서 입력 화면이 열리고 작성부서·작성자·작성일이 자동 표시된다 | - |
| 9 | ▶ 동작 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 10 | ▶ 동작 | 신청정보 제목을 입력한다 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 입력한 제목이 보인다 | - |
| 11 | 🧑 수동 | 신청서 입력 항목을 샘플 데이터대로 입력한다: Subject=(가상) 확장테스트 샘플 명칭 / Category=(가상) Category 값 / Due Date=(가상) Due Date 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· / Recommended Vender=(가상) Recommended Vender 값 / Payment Information=(가상) Payment Information 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· / Does the vender require PO=(가상) Does the vender require PO 값 / Requisition Number=(가상) Requisition Number 값 / City, ST=(가상) City, ST 값 / Phone Number=(가상) Phone Number 값 / Zip=(가상) Zip 값 / Fax Number=(가상) Fax Number 값 / Account Number=(가상) Account Number 값 … | - | 입력값이 각 항목에 표시된다 (자동 표시 항목은 수정되지 않는다) | - |
| 12 | 🧑 수동 | 신청사유·내용(상세하게 작성) 칸에 샘플 내용을 입력한다: Request purchase of 10 cleaning filters for scheduled replacement. / (Test data) | - | 입력한 내용이 표시된다 | - |
| 13 | 🧑 수동 | [UC 확인] 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다. | - | 보고용 시트 기대값대로 동작한다 | - |
| 14 | 🧑 수동 | [UC 확인] 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다. | - | 보고용 시트 기대값대로 동작한다 | - |
| 15 | 🧑 수동 | [UC 확인] Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다. | - | 보고용 시트 기대값대로 동작한다 | - |
| 16 | 🧑 수동 | [UC 확인] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00 | - | 보고용 시트 기대값대로 동작한다 | - |
| 17 | 🧑 수동 | [UC 확인] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다. | - | 보고용 시트 기대값대로 동작한다 | - |
| 18 | 🧑 수동 | [UC 확인] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음) | - | 보고용 시트 기대값대로 동작한다 | - |
| 19 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 20 | ▶ 동작 | [결재상신]을 누른다 | - | 결재 작성 창(새 창)이 열리고 사전작성한 내용이 양식에 맞춰 기입된다 | - |
| 21 | ▶ 동작 | 결재 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 22 | 🔍 확인 | 결재 작성 창 제목을 확인한다 | - | 사전작성한 제목이 그대로 들어가 있다 (앞에 양식명이 붙지 않는다) | - |
| 23 | 🔍 확인 | 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 'Subject') | - | 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다 | - |
| 24 | 🧑 수동 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | - |
| 25 | 🧑 수동 | [양식 반영] 신청사유·상세 내용이 에디터 본문의 해당 영역에 들어갔는지 확인한다 | - | 입력한 문장이 그대로 보인다 | - |
| 26 | 🧑 수동 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | - |
| 27 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 28 | 🧑 수동 | [UC 확인] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다. | - | 보고용 시트 기대값대로 동작한다 | - |
| 29 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 30 | ▶ 동작 | 결재란(1차 칸)을 누른다 | - | 결재라인 지정 창이 열린다 | - |
| 31 | 🔍 확인 | 결재라인 지정 창을 확인한다 | - | 'text=결재라인 지정' 이(가) 화면에 보인다 | - |
| 32 | ▶ 동작 | 조직도 검색창에 결재자1 이름을 입력한다 | ${APPROVER1_NAME} | 입력한 값이 입력란에 표시된다 | - |
| 33 | ▶ 동작 | Enter 로 검색한다 | Enter | 검색 결과에 결재자1가 나온다 | - |
| 34 | ▶ 동작 | 검색 결과에서 결재자1를 선택한다 | - | 클릭한 기능이 동작한다 | - |
| 35 | ▶ 동작 | [결재] 버튼을 누른다 | - | 아래 결재 목록에 종류=결재 로 추가된다 | - |
| 36 | ▶ 동작 | 조직도 검색창에 결재자2 이름을 입력한다 | ${APPROVER2_NAME} | 입력한 값이 입력란에 표시된다 | - |
| 37 | ▶ 동작 | Enter 로 검색한다 | Enter | 검색 결과에 결재자2가 나온다 | - |
| 38 | ▶ 동작 | 검색 결과에서 결재자2를 선택한다 | - | 클릭한 기능이 동작한다 | - |
| 39 | ▶ 동작 | [결재] 버튼을 누른다 | - | 아래 결재 목록에 종류=결재 로 추가된다 | - |
| 40 | ▶ 동작 | [저장]을 누른다 | - | 창이 닫히고 결재란·수신참조에 반영된다 | - |
| 41 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 42 | ▶ 동작 | [상신]을 누른다 | - | 상신 확인 또는 완료 안내가 표시된다 | - |
| 43 | ▶ 동작 | 확인 창이 뜨면 [확인]을 누른다 | - | 해당 화면으로 이동한다 | - |
| 44 | ▶ 동작 | 작성 창이 남아 있으면 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 45 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 46 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 47 | 🔍 확인 | 화면 제목을 확인한다 | - | '상신문서' 목록이 표시된다 | - |
| 48 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 입력한 값이 입력란에 표시된다 | - |
| 49 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 50 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '상신문서'에 문서가 보인다 | - |
| 51 | ▶ 동작 | 결재자1 계정(랜덤 배정)으로 다시 로그인한다 | - | 결재자1 계정으로 전자결재 화면이 열린다 | - |
| 52 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 53 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 54 | ▶ 동작 | 좌측 메뉴 '미결문서' 를 누른다 | - | '미결문서' 화면으로 이동한다 | - |
| 55 | 🔍 확인 | 화면 제목을 확인한다 | - | '미결문서' 목록이 표시된다 | - |
| 56 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 입력한 값이 입력란에 표시된다 | - |
| 57 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 58 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '미결문서'에 문서가 보인다 | - |
| 59 | ▶ 동작 | 첫 행 문서를 연다 | - | 결재문서 조회 창이 새 창으로 열린다 | - |
| 60 | ▶ 동작 | 조회 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 61 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 62 | ▶ 동작 | [결재]를 누른다 | - | 결재 확인 창(의견 입력)이 열린다 | - |
| 63 | ▶ 동작 | 결재 의견을 입력한다 | 확장테스트 승인 | 입력한 값이 입력란에 표시된다 | - |
| 64 | ▶ 동작 | [확인]을 누른다 | - | 결재 처리 완료 안내가 보인다 | - |
| 65 | ▶ 동작 | 조회 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 66 | ▶ 동작 | 결재자2 계정(랜덤 배정)으로 다시 로그인한다 | - | 결재자2 계정으로 전자결재 화면이 열린다 | - |
| 67 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 68 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 69 | ▶ 동작 | 좌측 메뉴 '미결문서' 를 누른다 | - | '미결문서' 화면으로 이동한다 | - |
| 70 | 🔍 확인 | 화면 제목을 확인한다 | - | '미결문서' 목록이 표시된다 | - |
| 71 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 입력한 값이 입력란에 표시된다 | - |
| 72 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 73 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '미결문서'에 문서가 보인다 | - |
| 74 | ▶ 동작 | 첫 행 문서를 연다 | - | 결재문서 조회 창이 새 창으로 열린다 | - |
| 75 | ▶ 동작 | 조회 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 76 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 77 | ▶ 동작 | [결재]를 누른다 | - | 결재 확인 창(의견 입력)이 열린다 | - |
| 78 | ▶ 동작 | 결재 의견을 입력한다 | 확장테스트 승인 | 입력한 값이 입력란에 표시된다 | - |
| 79 | ▶ 동작 | [확인]을 누른다 | - | 결재 처리 완료 안내가 보인다 | - |
| 80 | ▶ 동작 | 조회 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 81 | ▶ 동작 | 기안자 계정(랜덤 배정)으로 다시 로그인한다 | - | 기안자 계정으로 전자결재 화면이 열린다 | - |
| 82 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 83 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 84 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 85 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 86 | 🔍 확인 | 화면 제목을 확인한다 | - | '상신문서' 목록이 표시된다 | - |
| 87 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10 | 입력한 값이 입력란에 표시된다 | - |
| 88 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 89 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '상신문서'에 문서가 보인다 | - |
| 90 | 🔍 확인 | 결재 상태를 확인한다 | - | 결재 상태가 '종결'로 보인다 | - |
| 91 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 92 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | - |
| 93 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 작성부서·작성자·작성일이 로그인 정보로 자동 표시되고 수정할 수 없다
- [결재상신] 후 결재 작성 창 제목이 입력값 그대로다 (양식명이 붙지 않는다)
- 사전작성한 신청 내용이 결재 작성 창에 빠짐없이 기입된다
- 결재선 사용자 화면에 차례로 도착해 처리된다
- 최종 결재 상태가 '종결'이다
- [보고용 시트] 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다.
- [보고용 시트] 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다.
- [보고용 시트] Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.
- [보고용 시트] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00
- [보고용 시트] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 'Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.' 안내 문구 출력후 상신이 중지된다.
- [보고용 시트] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)
- [보고용 시트] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 → 결재자1 → 결재자2 · 로그인 상태"])
  N1["1. 기안자 계정(랜덤 배정)으로 다시 로그인한다"]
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
  N8["8. 'Purchase Request' 양식을 누른다 (공용)"]
  N7 --> N8
  N9["9. 신청서 입력 화면이 다 그려질 때까지 기다린다"]
  N8 --> N9
  N10["10. 신청정보 제목을 입력한다"]
  N9 --> N10
  N11[/"11. 신청서 입력 항목을 샘플 데이터대로 입력한다: Subject=(가상) 확장테스트 샘플 명칭 / Cat"/]
  N10 --> N11
  N12[/"12. 신청사유·내용(상세하게 작성) 칸에 샘플 내용을 입력한다: Request purchase of 10 "/]
  N11 --> N12
  N13[/"13. [UC 확인] 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할"/]
  N12 --> N13
  N14[/"14. [UC 확인] 제목 미입력후 결재상신 버튼 클릭시 '제목을 입력해주세요.' 안내 문구 출력후 상신이 "/]
  N13 --> N14
  N15[/"15. [UC 확인] Payment Information은 Cash·Check·Invoice·COD·Cred"/]
  N14 --> N15
  N16[/"16. [UC 확인] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동"/]
  N15 --> N16
  N17[/"17. [UC 확인] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 '"/]
  N16 --> N17
  N18[/"18. [UC 확인] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line  마지"/]
  N17 --> N18
  N19["19. 화면을 캡처한다 (증적)"]
  N18 --> N19
  N20["20. [결재상신]을 누른다"]
  N19 --> N20
  N21["21. 결재 작성 창이 다 그려질 때까지 기다린다"]
  N20 --> N21
  N22{{"22. 사전작성한 제목이 그대로 들어가 있다 (앞에 양식명이 붙지 않는다)"}}
  N21 --> N22
  N23{{"23. 에디터 본문에 'Subject' 항목이 있는 양식 표가 보인다"}}
  N22 --> N23
  N24[/"24. [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다"/]
  N23 --> N24
  N25[/"25. [양식 반영] 신청사유·상세 내용이 에디터 본문의 해당 영역에 들어갔는지 확인한다"/]
  N24 --> N25
  N26[/"26. [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다"/]
  N25 --> N26
  N27["27. 화면을 캡처한다 (증적)"]
  N26 --> N27
  N28[/"28. [UC 확인] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와"/]
  N27 --> N28
  N29["29. 화면을 캡처한다 (증적)"]
  N28 --> N29
  N30["30. 결재란(1차 칸)을 누른다"]
  N29 --> N30
  N31{{"31. 'text=결재라인 지정' 이(가) 화면에 보인다"}}
  N30 --> N31
  N32["32. 조직도 검색창에 결재자1 이름을 입력한다"]
  N31 --> N32
  N33["33. Enter 로 검색한다"]
  N32 --> N33
  N34["34. 검색 결과에서 결재자1를 선택한다"]
  N33 --> N34
  N35["35. [결재] 버튼을 누른다"]
  N34 --> N35
  N36["36. 조직도 검색창에 결재자2 이름을 입력한다"]
  N35 --> N36
  N37["37. Enter 로 검색한다"]
  N36 --> N37
  N38["38. 검색 결과에서 결재자2를 선택한다"]
  N37 --> N38
  N39["39. [결재] 버튼을 누른다"]
  N38 --> N39
  N40["40. [저장]을 누른다"]
  N39 --> N40
  N41["41. 화면을 캡처한다 (증적)"]
  N40 --> N41
  N42["42. [상신]을 누른다"]
  N41 --> N42
  N43["43. 확인 창이 뜨면 [확인]을 누른다"]
  N42 --> N43
  N44["44. 작성 창이 남아 있으면 닫는다"]
  N43 --> N44
  N45["45. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N44 --> N45
  N46["46. 좌측 메뉴 '상신문서' 를 누른다"]
  N45 --> N46
  N47{{"47. '상신문서' 목록이 표시된다"}}
  N46 --> N47
  N48["48. 검색창에 문서 제목을 입력한다"]
  N47 --> N48
  N49["49. Enter 로 검색한다"]
  N48 --> N49
  N50{{"50. '상신문서'에 문서가 보인다"}}
  N49 --> N50
  N51["51. 결재자1 계정(랜덤 배정)으로 다시 로그인한다"]
  N50 --> N51
  N52["52. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N51 --> N52
  N53["53. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N52 --> N53
  N54["54. 좌측 메뉴 '미결문서' 를 누른다"]
  N53 --> N54
  N55{{"55. '미결문서' 목록이 표시된다"}}
  N54 --> N55
  N56["56. 검색창에 문서 제목을 입력한다"]
  N55 --> N56
  N57["57. Enter 로 검색한다"]
  N56 --> N57
  N58{{"58. '미결문서'에 문서가 보인다"}}
  N57 --> N58
  N59["59. 첫 행 문서를 연다"]
  N58 --> N59
  N60["60. 조회 창이 다 그려질 때까지 기다린다"]
  N59 --> N60
  N61["61. 화면을 캡처한다 (증적)"]
  N60 --> N61
  N62["62. [결재]를 누른다"]
  N61 --> N62
  N63["63. 결재 의견을 입력한다"]
  N62 --> N63
  N64["64. [확인]을 누른다"]
  N63 --> N64
  N65["65. 조회 창을 닫는다"]
  N64 --> N65
  N66["66. 결재자2 계정(랜덤 배정)으로 다시 로그인한다"]
  N65 --> N66
  N67["67. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N66 --> N67
  N68["68. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N67 --> N68
  N69["69. 좌측 메뉴 '미결문서' 를 누른다"]
  N68 --> N69
  N70{{"70. '미결문서' 목록이 표시된다"}}
  N69 --> N70
  N71["71. 검색창에 문서 제목을 입력한다"]
  N70 --> N71
  N72["72. Enter 로 검색한다"]
  N71 --> N72
  N73{{"73. '미결문서'에 문서가 보인다"}}
  N72 --> N73
  N74["74. 첫 행 문서를 연다"]
  N73 --> N74
  N75["75. 조회 창이 다 그려질 때까지 기다린다"]
  N74 --> N75
  N76["76. 화면을 캡처한다 (증적)"]
  N75 --> N76
  N77["77. [결재]를 누른다"]
  N76 --> N77
  N78["78. 결재 의견을 입력한다"]
  N77 --> N78
  N79["79. [확인]을 누른다"]
  N78 --> N79
  N80["80. 조회 창을 닫는다"]
  N79 --> N80
  N81["81. 기안자 계정(랜덤 배정)으로 다시 로그인한다"]
  N80 --> N81
  N82["82. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N81 --> N82
  N83["83. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N82 --> N83
  N84["84. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N83 --> N84
  N85["85. 좌측 메뉴 '상신문서' 를 누른다"]
  N84 --> N85
  N86{{"86. '상신문서' 목록이 표시된다"}}
  N85 --> N86
  N87["87. 검색창에 문서 제목을 입력한다"]
  N86 --> N87
  N88["88. Enter 로 검색한다"]
  N87 --> N88
  N89{{"89. '상신문서'에 문서가 보인다"}}
  N88 --> N89
  N90{{"90. 결재 상태가 '종결'로 보인다"}}
  N89 --> N90
  N91["91. 화면을 캡처한다 (증적)"]
  N90 --> N91
  N92{{"92. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔"}}
  N91 --> N92
  N93{{"93. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N92 --> N93
  E(["종료"])
  N93 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N22,N23,N31,N47,N50,N55,N58,N70,N73,N86,N89,N90,N92,N93 chk;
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
  - action: 'click'
    target: '[data-tree-node-key="form:152"] button'
    desc: '''Purchase Request'' 양식을 누른다 (공용)'
    expect: '오른쪽에 신청서 입력 화면이 열리고 작성부서·작성자·작성일이 자동 표시된다'
  - action: 'waitFor'
    target: 'role=button[name="결재상신"]'
    timeout: 30000
    desc: '신청서 입력 화면이 다 그려질 때까지 기다린다'
  - action: 'fill'
    target: 'tr:has(th:text-is("제목")) input:not([readonly]) >> nth=0'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '신청정보 제목을 입력한다'
    expect: '입력한 제목이 보인다'
  - action: 'manual'
    desc: '신청서 입력 항목을 샘플 데이터대로 입력한다: Subject=(가상) 확장테스트 샘플 명칭 / Category=(가상) Category 값 / Due Date=(가상) Due Date 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· / Recommended Vender=(가상) Recommended Vender 값 / Payment Information=(가상) Payment Information 값 — 시트 기준: Payment Information은 Cash·Check·Invoice· / Does the vender require PO=(가상) Does the vender require PO 값 / Requisition Number=(가상) Requisition Number 값 / City, ST=(가상) City, ST 값 / Phone Number=(가상) Phone Number 값 / Zip=(가상) Zip 값 / Fax Number=(가상) Fax Number 값 / Account Number=(가상) Account Number 값 …'
    expect: '입력값이 각 항목에 표시된다 (자동 표시 항목은 수정되지 않는다)'
  - action: 'manual'
    desc: '신청사유·내용(상세하게 작성) 칸에 샘플 내용을 입력한다: Request purchase of 10 cleaning filters for scheduled replacement. / (Test data)'
    expect: '입력한 내용이 표시된다'
  - action: 'manual'
    desc: '[UC 확인] 양식 선택시 신청정보에 작성부서, 작성자, 작성일이 로그인 정보로 자동 표시되며 수정할 수 없다.'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'manual'
    desc: '[UC 확인] 제목 미입력후 결재상신 버튼 클릭시 ''제목을 입력해주세요.'' 안내 문구 출력후 상신이 중지된다. 제목 입력후 상신시 결재창 제목에 입력값이 그대로 표시되며 앞에 양식명이 붙지 않는다.'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'manual'
    desc: '[UC 확인] Payment Information은 Cash·Check·Invoice·COD·Credit Card 중 선택되며, Due Date 칸을 누르면 달력이 열린다.'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'manual'
    desc: '[UC 확인] Items 표에서 Price, Qty 입력시 Amount(Price × Qty)가 자동 계산되고 하단 TOTAL이 표시된다. 기대값: Price 10.50, Qty 2 > Amount 21.00'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'manual'
    desc: '[UC 확인] Price는 소수 2자리, Qty는 소수 1자리를 넘게 입력후 결재상신 버튼 클릭시 ''Price는 소수 2자리, Qty는 소수 1자리까지 숫자로 입력하고 Unit은 목록에서 선택해 주세요.'' 안내 문구 출력후 상신이 중지된다.'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'manual'
    desc: '[UC 확인] Add Line, Del Line시 정상적으로 동작한다 기대값: Add Line > 마지막 행추가, Del Line > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 삭제되지 않음)'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'screenshot'
    name: '사전작성'
  - action: 'popup'
    target: 'role=button[name="결재상신"]'
    desc: '[결재상신]을 누른다'
    expect: '결재 작성 창(새 창)이 열리고 사전작성한 내용이 양식에 맞춰 기입된다'
  - action: 'waitFor'
    target: '.docTitleBox input'
    frame: 'none'
    timeout: 30000
    desc: '결재 작성 창이 다 그려질 때까지 기다린다'
  - action: 'expectValue'
    target: '.docTitleBox input'
    frame: 'none'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '결재 작성 창 제목을 확인한다'
    expect: '사전작성한 제목이 그대로 들어가 있다 (앞에 양식명이 붙지 않는다)'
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
    desc: '[양식 반영] 신청사유·상세 내용이 에디터 본문의 해당 영역에 들어갔는지 확인한다'
    expect: '입력한 문장이 그대로 보인다'
  - action: 'manual'
    desc: '[웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다'
    expect: '본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다)'
  - action: 'screenshot'
    name: '상신내용_양식반영'
  - action: 'manual'
    desc: '[UC 확인] 결재상신 버튼 클릭 후 결재창에서 Request Information, Items 표와 TOTAL, Remark은 제목 하단 에디터 위 영역에 표현되고, 결재 진행 중 수정할 수 없다.'
    expect: '보고용 시트 기대값대로 동작한다'
  - action: 'screenshot'
    name: '결재작성창_자동기입'
  - action: 'click'
    target: 'TBD: 결재란(기안·1차·2차·합의) 칸 — 결재 지원 결재 작성 창에서 확정'
    frame: 'none'
    desc: '결재란(1차 칸)을 누른다'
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
  - action: 'fill'
    target: 'input[placeholder="검색어를 입력하세요."]'
    frame: 'none'
    value: '${APPROVER2_NAME}'
    desc: '조직도 검색창에 결재자2 이름을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
    expect: '검색 결과에 결재자2가 나온다'
  - action: 'click'
    target: 'TBD: 검색 결과 사용자 행 선택 (2026-12-17 확인 예정)'
    frame: 'none'
    desc: '검색 결과에서 결재자2를 선택한다'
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
  - action: 'screenshot'
    name: 'EX-EA-136_작성완료'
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
    desc: '작성 창이 남아 있으면 닫는다'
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
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''상신문서''에 문서가 보인다'
  - action: 'loginAs'
    value: '${APPROVER1}'
    desc: '결재자1 계정(랜덤 배정)으로 다시 로그인한다'
    expect: '결재자1 계정으로 전자결재 화면이 열린다'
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
  - action: 'click'
    target: '.ofMenuLnb :text-is("미결문서")'
    desc: '좌측 메뉴 ''미결문서'' 를 누른다'
    expect: '''미결문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '미결문서'
    desc: '화면 제목을 확인한다'
    expect: '''미결문서'' 목록이 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''미결문서''에 문서가 보인다'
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
    name: 'APPROVER1_처리전'
  - action: 'click'
    target: 'TBD: 조회 창 [결재] 버튼 (기본 결재 테스트 TS-EA-353 에서 확정)'
    frame: 'none'
    desc: '[결재]를 누른다'
    expect: '결재 확인 창(의견 입력)이 열린다'
  - action: 'fill'
    target: 'TBD: 결재 의견 입력란'
    frame: 'none'
    value: '확장테스트 승인'
    desc: '결재 의견을 입력한다'
  - action: 'clickText'
    target: '확인'
    frame: 'none'
    desc: '[확인]을 누른다'
    expect: '결재 처리 완료 안내가 보인다'
  - action: 'closePopup'
    desc: '조회 창을 닫는다'
  - action: 'loginAs'
    value: '${APPROVER2}'
    desc: '결재자2 계정(랜덤 배정)으로 다시 로그인한다'
    expect: '결재자2 계정으로 전자결재 화면이 열린다'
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
  - action: 'click'
    target: '.ofMenuLnb :text-is("미결문서")'
    desc: '좌측 메뉴 ''미결문서'' 를 누른다'
    expect: '''미결문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '미결문서'
    desc: '화면 제목을 확인한다'
    expect: '''미결문서'' 목록이 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''미결문서''에 문서가 보인다'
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
    name: 'APPROVER2_처리전'
  - action: 'click'
    target: 'TBD: 조회 창 [결재] 버튼 (기본 결재 테스트 TS-EA-353 에서 확정)'
    frame: 'none'
    desc: '[결재]를 누른다'
    expect: '결재 확인 창(의견 입력)이 열린다'
  - action: 'fill'
    target: 'TBD: 결재 의견 입력란'
    frame: 'none'
    value: '확장테스트 승인'
    desc: '결재 의견을 입력한다'
  - action: 'clickText'
    target: '확인'
    frame: 'none'
    desc: '[확인]을 누른다'
    expect: '결재 처리 완료 안내가 보인다'
  - action: 'closePopup'
    desc: '조회 창을 닫는다'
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
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} Purchase request - cleaning filters x10'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''상신문서''에 문서가 보인다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '종결'
    desc: '결재 상태를 확인한다'
    expect: '결재 상태가 ''종결''로 보인다'
  - action: 'screenshot'
    name: 'EX-EA-136_종결'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 결재 지원 신청서 양식 기준 확장테스트 (20261217_003 — 기존 결재양식 125종 기준 시나리오 폐기, 보고용 시트 항목 반영) |
