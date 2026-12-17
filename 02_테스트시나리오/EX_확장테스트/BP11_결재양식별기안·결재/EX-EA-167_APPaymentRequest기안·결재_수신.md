---
id: EX-EA-167
title: AP Payment Request 기안·결재 — 수신
area: BP11_결재양식별기안·결재
process: BP11
case_type: 정상
form: AP Payment Request
flow: 수신
screen: SCR-02 결재작성(양식 선택) · SCR-03 결재문서 작성 창 · SCR-40 결재문서 조회 창
actor: 기안자 → 결재자1 → 수신자1
priority: Medium
type: 반자동
status: draft
version: 1.0
tags: [extended, bp11]
related: [EX-EA-007, TS-EA-103]
data_change: true
---
# EX-EA-167 AP Payment Request 기안·결재 — 수신

> **확장테스트 (기본 수행 이후 진행)** — 기본 결재 프로세스(업무테스트 BP02·BP05) 검증이 끝난 뒤 `npm run round -- --extended --data-change` 로 실행합니다. 그 전에는 회차 대상에서 자동 제외됩니다.
> 상태: **draft** — `TBD:` 요소(검색 결과 행 선택·결재 처리 버튼 등)는 기본 결재 테스트(TS-EA-353, BT-EA-401)에서 확정한 뒤 채웁니다.
> ⚠️ **데이터 변경** — 실제 결재 문서가 만들어지고 처리됩니다. 테스트 계정 전용, 제목은 `[EX] 확장테스트` 로 시작합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 'AP Payment Request' 양식으로 기안해 "수신" 흐름으로 끝까지 결재되는지 확인 (양식 설명 없음) |
| 업무프로세스 | 결재양식별 기안·결재 ([업무프로세스 문서](../../../06_통합관리/2_업무프로세스관리/2.14_BP11_결재양식별기안·결재.md)) · [양식 상세](../../../06_통합관리/2_업무프로세스관리/2.16_결재양식별상세/FRM-067_APPaymentRequest.md) |
| 구분 | **정상** · 결재 흐름: 수신 |
| 화면 | SCR-02 결재작성(양식 선택) · SCR-03 결재문서 작성 창 · SCR-40 결재문서 조회 창 |
| 사용자 | 기안자 → 결재자1 → 수신자1 |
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
| 수신자1 | `${RECV1}` | 테스트 계정 7개 중 랜덤 (시나리오 안에서 서로 다른 계정) |

### 입력 · 출력
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 양식 | AP Payment Request | KoMiCo America |
| 입력 | 제목 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 영문 양식 — 영문 샘플 |
| 입력 | 본문 | Request payment for cleaning filter purchase.<br>- Vendor: Hanbit Trading (test)<br>- Amount: USD 1,200<br>(Test data) | - |
| 입력 | 작 성 일 자 Issue Date | 2027-01-11 | 양식 고유 항목 |
| 입력 | 기 안 부 서 Department | 테스트팀(가상) | 양식 고유 항목 |
| 입력 | 기 안 자 Writer | ${DRAFTER_NAME} | 양식 고유 항목 |
| 입력 | 수신및참조 Referer | 샘플 텍스트(가상) | 양식 고유 항목 |
| 입력 | 제 목 Subject | 샘플 텍스트(가상) | 양식 고유 항목 |
| 입력 | 참 조 문 서 Ref. Doc | 샘플 텍스트(가상) | 양식 고유 항목 |
| 입력 | 결재 흐름 | 수신 — 결재자 승인 → 종결 후 수신자 수신문서 접수 | 흐름 변형 순환 배정 |
| 출력 | 기안자 상신문서 | 결재 상태 '종결' | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 기안자 계정(랜덤 배정)으로 다시 로그인한다 | - | 기안자 계정으로 전자결재 화면이 열린다 | - |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 4 | ▶ 동작 | [결재작성] 버튼을 누른다 | - | 양식 선택 화면이 열린다 | - |
| 5 | ▶ 동작 | 양식 검색창에 양식명을 입력한다 | AP Payment Request | 입력한 값이 입력란에 표시된다 | - |
| 6 | ▶ 동작 | Enter 로 양식을 검색한다 | Enter | 검색한 양식이 목록에 보인다 | - |
| 7 | ▶ 동작 | 'AP Payment Request' 양식을 누른다 | - | 결재문서 작성 창이 새 창으로 열린다 | - |
| 8 | ▶ 동작 | 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 9 | ▶ 동작 | 제목을 입력한다 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 입력한 제목이 보인다 | - |
| 10 | 🧑 수동 | 양식 고유 입력항목을 샘플 데이터대로 입력한다: 작 성 일 자 Issue Date=2027-01-11 / 기 안 부 서 Department=테스트팀(가상) / 기 안 자 Writer=${DRAFTER_NAME} / 수신및참조 Referer=샘플 텍스트(가상) / 제 목 Subject=샘플 텍스트(가상) / 참 조 문 서 Ref. Doc=샘플 텍스트(가상) | - | 입력값이 각 항목에 표시된다 | - |
| 11 | ▶ 동작 | 본문(품의 내용)을 입력한다 | Request payment for cleaning filter purchase. - Vendor: Hanbit Trading (test) - Amount: USD 1,200 (Test data) | 에디터에 본문이 입력된다 | - |
| 12 | ▶ 동작 | 결재란(결재 칸)을 누른다 | - | 결재라인 지정 창이 열린다 | - |
| 13 | 🔍 확인 | 결재라인 지정 창을 확인한다 | - | 'text=결재라인 지정' 이(가) 화면에 보인다 | - |
| 14 | ▶ 동작 | 조직도 검색창에 결재자1 이름을 입력한다 | ${APPROVER1_NAME} | 입력한 값이 입력란에 표시된다 | - |
| 15 | ▶ 동작 | Enter 로 검색한다 | Enter | 검색 결과에 결재자1가 나온다 | - |
| 16 | ▶ 동작 | 검색 결과에서 결재자1를 선택한다 | - | 클릭한 기능이 동작한다 | - |
| 17 | ▶ 동작 | [결재] 버튼을 누른다 | - | 아래 결재 목록에 종류=결재 로 추가된다 | - |
| 18 | ▶ 동작 | [저장]을 누른다 | - | 창이 닫히고 결재란·수신참조에 반영된다 | - |
| 19 | ▶ 동작 | 수신처에 수신자(${RECV1_NAME})를 지정한다 | - | 수신처에 수신자가 표시된다 | - |
| 20 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 21 | ▶ 동작 | [상신]을 누른다 | - | 상신 확인 또는 완료 안내가 표시된다 | - |
| 22 | ▶ 동작 | 확인 창이 뜨면 [확인]을 누른다 | - | 해당 화면으로 이동한다 | - |
| 23 | ▶ 동작 | 작성 창이 남아 있으면 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 24 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 25 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 26 | 🔍 확인 | 화면 제목을 확인한다 | - | '상신문서' 목록이 표시된다 | - |
| 27 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 입력한 값이 입력란에 표시된다 | - |
| 28 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 29 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '상신문서'에 문서가 보인다 | - |
| 30 | ▶ 동작 | 결재자1 계정(랜덤 배정)으로 다시 로그인한다 | - | 결재자1 계정으로 전자결재 화면이 열린다 | - |
| 31 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 32 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 33 | ▶ 동작 | 좌측 메뉴 '미결문서' 를 누른다 | - | '미결문서' 화면으로 이동한다 | - |
| 34 | 🔍 확인 | 화면 제목을 확인한다 | - | '미결문서' 목록이 표시된다 | - |
| 35 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 입력한 값이 입력란에 표시된다 | - |
| 36 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 37 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '미결문서'에 문서가 보인다 | - |
| 38 | ▶ 동작 | 첫 행 문서를 연다 | - | 결재문서 조회 창이 새 창으로 열린다 | - |
| 39 | ▶ 동작 | 조회 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 40 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 41 | ▶ 동작 | [결재]를 누른다 | - | 결재 확인 창(의견 입력)이 열린다 | - |
| 42 | ▶ 동작 | 결재 의견을 입력한다 | 확장테스트 승인 | 입력한 값이 입력란에 표시된다 | - |
| 43 | ▶ 동작 | [확인]을 누른다 | - | 결재 처리 완료 안내가 보인다 | - |
| 44 | ▶ 동작 | 조회 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 45 | ▶ 동작 | 수신자1 계정(랜덤 배정)으로 다시 로그인한다 | - | 수신자1 계정으로 전자결재 화면이 열린다 | - |
| 46 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 47 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 48 | ▶ 동작 | 좌측 메뉴 '수신문서' 를 누른다 | - | '수신문서' 화면으로 이동한다 | - |
| 49 | 🔍 확인 | 화면 제목을 확인한다 | - | '수신문서' 목록이 표시된다 | - |
| 50 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 입력한 값이 입력란에 표시된다 | - |
| 51 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 52 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '수신문서'에 문서가 보인다 | - |
| 53 | ▶ 동작 | 첫 행 문서를 연다 | - | 결재문서 조회 창이 새 창으로 열린다 | - |
| 54 | ▶ 동작 | 조회 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | - |
| 55 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 56 | ▶ 동작 | 조회 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
| 57 | ▶ 동작 | 기안자 계정(랜덤 배정)으로 다시 로그인한다 | - | 기안자 계정으로 전자결재 화면이 열린다 | - |
| 58 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 59 | ▶ 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 해당 화면으로 이동한다 | - |
| 60 | ▶ 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | - |
| 61 | ▶ 동작 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 화면으로 이동한다 | - |
| 62 | 🔍 확인 | 화면 제목을 확인한다 | - | '상신문서' 목록이 표시된다 | - |
| 63 | ▶ 동작 | 검색창에 문서 제목을 입력한다 | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase | 입력한 값이 입력란에 표시된다 | - |
| 64 | ▶ 동작 | Enter 로 검색한다 | Enter | 키 동작이 수행된다 | - |
| 65 | 🔍 확인 | 목록에 해당 문서가 있는지 확인한다 | - | '상신문서'에 문서가 보인다 | - |
| 66 | 🔍 확인 | 결재 상태를 확인한다 | - | 결재 상태가 '종결'로 보인다 | - |
| 67 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 68 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | - |
| 69 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함
- 양식이 열리고 제목·본문·고유 항목이 입력된다
- 결재선 사용자 화면에 차례로 도착해 처리된다
- 최종 결재 상태가 '종결'이다
- 조회 창에서 입력한 값이 그대로 보인다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 → 결재자1 → 수신자1 · 로그인 상태"])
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
  N7["7. 'AP Payment Request' 양식을 누른다"]
  N6 --> N7
  N8["8. 작성 창이 다 그려질 때까지 기다린다"]
  N7 --> N8
  N9["9. 제목을 입력한다"]
  N8 --> N9
  N10[/"10. 양식 고유 입력항목을 샘플 데이터대로 입력한다: 작 성 일 자 Issue Date=2027-01-11"/]
  N9 --> N10
  N11["11. 본문(품의 내용)을 입력한다"]
  N10 --> N11
  N12["12. 결재란(결재 칸)을 누른다"]
  N11 --> N12
  N13{{"13. 'text=결재라인 지정' 이(가) 화면에 보인다"}}
  N12 --> N13
  N14["14. 조직도 검색창에 결재자1 이름을 입력한다"]
  N13 --> N14
  N15["15. Enter 로 검색한다"]
  N14 --> N15
  N16["16. 검색 결과에서 결재자1를 선택한다"]
  N15 --> N16
  N17["17. [결재] 버튼을 누른다"]
  N16 --> N17
  N18["18. [저장]을 누른다"]
  N17 --> N18
  N19["19. 수신처에 수신자(${RECV1_NAME})를 지정한다"]
  N18 --> N19
  N20["20. 화면을 캡처한다 (증적)"]
  N19 --> N20
  N21["21. [상신]을 누른다"]
  N20 --> N21
  N22["22. 확인 창이 뜨면 [확인]을 누른다"]
  N21 --> N22
  N23["23. 작성 창이 남아 있으면 닫는다"]
  N22 --> N23
  N24["24. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N23 --> N24
  N25["25. 좌측 메뉴 '상신문서' 를 누른다"]
  N24 --> N25
  N26{{"26. '상신문서' 목록이 표시된다"}}
  N25 --> N26
  N27["27. 검색창에 문서 제목을 입력한다"]
  N26 --> N27
  N28["28. Enter 로 검색한다"]
  N27 --> N28
  N29{{"29. '상신문서'에 문서가 보인다"}}
  N28 --> N29
  N30["30. 결재자1 계정(랜덤 배정)으로 다시 로그인한다"]
  N29 --> N30
  N31["31. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N30 --> N31
  N32["32. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N31 --> N32
  N33["33. 좌측 메뉴 '미결문서' 를 누른다"]
  N32 --> N33
  N34{{"34. '미결문서' 목록이 표시된다"}}
  N33 --> N34
  N35["35. 검색창에 문서 제목을 입력한다"]
  N34 --> N35
  N36["36. Enter 로 검색한다"]
  N35 --> N36
  N37{{"37. '미결문서'에 문서가 보인다"}}
  N36 --> N37
  N38["38. 첫 행 문서를 연다"]
  N37 --> N38
  N39["39. 조회 창이 다 그려질 때까지 기다린다"]
  N38 --> N39
  N40["40. 화면을 캡처한다 (증적)"]
  N39 --> N40
  N41["41. [결재]를 누른다"]
  N40 --> N41
  N42["42. 결재 의견을 입력한다"]
  N41 --> N42
  N43["43. [확인]을 누른다"]
  N42 --> N43
  N44["44. 조회 창을 닫는다"]
  N43 --> N44
  N45["45. 수신자1 계정(랜덤 배정)으로 다시 로그인한다"]
  N44 --> N45
  N46["46. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N45 --> N46
  N47["47. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N46 --> N47
  N48["48. 좌측 메뉴 '수신문서' 를 누른다"]
  N47 --> N48
  N49{{"49. '수신문서' 목록이 표시된다"}}
  N48 --> N49
  N50["50. 검색창에 문서 제목을 입력한다"]
  N49 --> N50
  N51["51. Enter 로 검색한다"]
  N50 --> N51
  N52{{"52. '수신문서'에 문서가 보인다"}}
  N51 --> N52
  N53["53. 첫 행 문서를 연다"]
  N52 --> N53
  N54["54. 조회 창이 다 그려질 때까지 기다린다"]
  N53 --> N54
  N55["55. 화면을 캡처한다 (증적)"]
  N54 --> N55
  N56["56. 조회 창을 닫는다"]
  N55 --> N56
  N57["57. 기안자 계정(랜덤 배정)으로 다시 로그인한다"]
  N56 --> N57
  N58["58. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N57 --> N58
  N59["59. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N58 --> N59
  N60["60. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N59 --> N60
  N61["61. 좌측 메뉴 '상신문서' 를 누른다"]
  N60 --> N61
  N62{{"62. '상신문서' 목록이 표시된다"}}
  N61 --> N62
  N63["63. 검색창에 문서 제목을 입력한다"]
  N62 --> N63
  N64["64. Enter 로 검색한다"]
  N63 --> N64
  N65{{"65. '상신문서'에 문서가 보인다"}}
  N64 --> N65
  N66{{"66. 결재 상태가 '종결'로 보인다"}}
  N65 --> N66
  N67["67. 화면을 캡처한다 (증적)"]
  N66 --> N67
  N68{{"68. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N67 --> N68
  N69{{"69. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N68 --> N69
  E(["종료"])
  N69 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N13,N26,N29,N34,N37,N49,N52,N62,N65,N66,N68,N69 chk;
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
    value: 'AP Payment Request'
    desc: '양식 검색창에 양식명을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 양식을 검색한다'
    expect: '검색한 양식이 목록에 보인다'
  - action: 'popup'
    target: '#contents :text-is("AP Payment Request")'
    desc: '''AP Payment Request'' 양식을 누른다'
    expect: '결재문서 작성 창이 새 창으로 열린다'
  - action: 'waitFor'
    target: '.docTitleBox input'
    frame: 'none'
    timeout: 30000
    desc: '작성 창이 다 그려질 때까지 기다린다'
  - action: 'fill'
    target: '.docTitleBox input'
    frame: 'none'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '제목을 입력한다'
    expect: '입력한 제목이 보인다'
  - action: 'manual'
    desc: '양식 고유 입력항목을 샘플 데이터대로 입력한다: 작 성 일 자 Issue Date=2027-01-11 / 기 안 부 서 Department=테스트팀(가상) / 기 안 자 Writer=${DRAFTER_NAME} / 수신및참조 Referer=샘플 텍스트(가상) / 제 목 Subject=샘플 텍스트(가상) / 참 조 문 서 Ref. Doc=샘플 텍스트(가상)'
    expect: '입력값이 각 항목에 표시된다'
  - action: 'fill'
    target: 'body'
    frame: 'iframe[name="editorView_UBAP001"] >>> iframe#dzeditor_0'
    value: "Request payment for cleaning filter purchase.\n- Vendor: Hanbit Trading (test)\n- Amount: USD 1,200\n(Test data)"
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
    target: 'TBD: 수신처 지정 (결재라인 지정 › 수신참조 탭 또는 수신 항목)'
    frame: 'none'
    desc: '수신처에 수신자(${RECV1_NAME})를 지정한다'
    expect: '수신처에 수신자가 표시된다'
  - action: 'screenshot'
    name: 'EX-EA-167_작성완료'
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
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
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
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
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
    value: '${RECV1}'
    desc: '수신자1 계정(랜덤 배정)으로 다시 로그인한다'
    expect: '수신자1 계정으로 전자결재 화면이 열린다'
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
    target: '.ofMenuLnb :text-is("수신문서")'
    desc: '좌측 메뉴 ''수신문서'' 를 누른다'
    expect: '''수신문서'' 화면으로 이동한다'
  - action: 'expectText'
    target: '.titleDivUnit .title'
    value: '수신문서'
    desc: '화면 제목을 확인한다'
    expect: '''수신문서'' 목록이 표시된다'
  - action: 'fill'
    target: '.searchInput input'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''수신문서''에 문서가 보인다'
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
    name: 'RECV1_열람'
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
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '검색창에 문서 제목을 입력한다'
  - action: 'press'
    value: 'Enter'
    desc: 'Enter 로 검색한다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '[EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase'
    desc: '목록에 해당 문서가 있는지 확인한다'
    expect: '''상신문서''에 문서가 보인다'
  - action: 'expectText'
    target: 'ul.tableBody > li'
    value: '종결'
    desc: '결재 상태를 확인한다'
    expect: '결재 상태가 ''종결''로 보인다'
  - action: 'screenshot'
    name: 'EX-EA-167_종결'
  - action: 'noConsoleErrors'
  - action: 'noFailedResponses'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-17 | 신규 | 확장테스트 신설 (20261217_002 — 테스트 계정 랜덤 역할 · 결재양식 125종) |
