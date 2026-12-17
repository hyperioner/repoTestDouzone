---
title: AP Payment Request
type: 결재양식
process: [BP11]
screen: [SCR-03]
scenario: [EX-EA-167]
related: [../2.15_결재양식목록.md, ../2.14_BP11_결재양식별기안·결재.md]
updated: 2026-12-17
---
# AP Payment Request

![AP Payment Request 작성 창](../../IMG/양식/FRM-067.png)

## 양식 정보
| 항목 | 내용 |
|---|---|
| 설명 | - |
| 분류 | KoMiCo America |
| 언어 | 영어 |
| 자주 사용 | - |
| 연동 | - |
| 결재 흐름 (확장테스트) | 수신 |
| 확장테스트 | [AP Payment Request 기안·결재 — 수신](../../../02_테스트시나리오/EX_확장테스트/BP11_결재양식별기안·결재/EX-EA-167_APPaymentRequest기안·결재_수신.md) |

## 입력 항목과 샘플 데이터
**공통 항목**: 품의번호(자동 채번) · 결재란 · 수신 및 참조 · 제목 · 본문(에디터) · 참조문서 · 문서속성(문서유형·보안등급·긴급도·보존연한·문서함)

| 제목 (샘플) | [EX] 확장테스트 ${NOW} AP payment request - cleaning filter purchase |
|---|---|
| 본문 (샘플) | Request payment for cleaning filter purchase.<br>- Vendor: Hanbit Trading (test)<br>- Amount: USD 1,200<br>(Test data) |

| 고유 항목 | 샘플 값 | 비고 |
|---|---|---|
| 작 성 일 자 Issue Date | 2027-01-11 | - |
| 기 안 부 서 Department | 테스트팀(가상) | - |
| 기 안 자 Writer | ${DRAFTER_NAME} | - |
| 수신및참조 Referer | 샘플 텍스트(가상) | - |
| 제 목 Subject | 샘플 텍스트(가상) | - |
| 참 조 문 서 Ref. Doc | 샘플 텍스트(가상) | - |

> 샘플 데이터는 모두 가상 값입니다. 개인정보 항목(주민등록번호 등)은 입력하지 않고 필수 여부·마스킹만 확인합니다.

<!-- MD-ONLY -->
| 항목 | 값 |
|---|---|
| 양식 ID | FRM-067 (전체 양식 67번째) |
| 확장테스트 ID | EX-EA-167 |
| 작성 창 수집 | 열림 |
<!-- /MD-ONLY -->
