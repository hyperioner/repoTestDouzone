---
title: R002 · 회람요청문서 함 확인
type: 시나리오결과
round: R002
process: [BP06]
scenario: [UC-EA-013]
screen: [SCR-13]
related: [../00_R002_총괄보고서.md, ../03_UC단위테스트결과.md]
updated: 2026-12-17
---
# R002 · 회람요청문서 함 확인

## 수행 흐름
```mermaid
flowchart TD
  S(["시작: 담당자 (회차에서 사용자가 지정) · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다"]
  N3 --> N4
  N5["5. 좌측 메뉴 '회람요청문서' 를 누른다"]
  N4 --> N5
  N6{{"6. '회람요청문서' 목록이 표시된다"}}
  N5 --> N6
  N7["7. 화면을 캡처한다 (증적)"]
  N6 --> N7
  N8[/"8. [시트 1] 회람요청문서 함의 전자결재 문서가 정상적으로 조회 되고 클릭 했을 경우 정상적으로 팝업되어"/]
  N7 --> N8
  N9{{"9. 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 "}}
  N8 --> N9
  N10{{"10. 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰"}}
  N9 --> N10
  E(["종료"])
  N10 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6,N10 chk;
  class N9 fail;
```

![결함 발생 화면 (9단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/defect-step9.png)

## 결과 요약
| 항목 | 내용 |
|---|---|
| 결과 | **❌ 결함** |
| 테스트 유형 | UC단위테스트 · - · 수신·참조·회람·시행 |
| 테스트 계정 (랜덤 배정) | - |
| 대상 화면 | 회람요청문서 |
| 사용자 | 담당자 (회차에서 사용자가 지정) |
| 수행 일시 | 2026-12-17 13:40 (소요 29.9초) |
| 결함 | 1건 |

## 결함 내용
| 심각도 | 단계 | 무엇이 잘못되었나 | 기대 결과 |
|---|---|---|---|
| 하 | 9 | 화면 스크립트 오류를 확인한다 단계에서 기대와 다르게 동작 | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 |

## 관찰 사항 (결함 아님)
| 단계 | 내용 |
|---|---|
| 9 | 콘솔 관찰 2건 (브라우저 알림·리소스 로드 실패 — 화면 오류 표시 없음): Permissions policy violation: unload is not allowed in this document. \| Failed to load resource: the server responded with a status of 404 (Not Found) |
| 10 | 서버 응답 관찰 1건 (백그라운드 4xx — 화면 오류 표시 없음): 404 GET xhr https://azalea-dev.intermico.com/gw/derp/checkUser.do?userid=…&comcode=4200&_=… |

> 화면 스크립트 오류·서버 오류 판정: 앱 스크립트 오류(pageerror·앱 console.error)와 서버 5xx·화면 문서 4xx 만 결함입니다. 브라우저 알림(정책 위반·리소스 로드 실패)과 화면에 오류가 표시되지 않는 백그라운드 4xx 는 관찰로 기록하고, 근거는 아래 '콘솔 로그 증적'·'서버 응답 증적' 이미지에 있습니다.

## 수행한 시나리오 (단계별 결과)
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 | 결과 |
|---|---|---|---|---|---|
| 1 | 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | ✅ |
| 2 | 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | ✅ |
| 3 | 동작 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | ✅ |
| 4 | 동작 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | ✅ |
| 5 | 동작 | 좌측 메뉴 '회람요청문서' 를 누른다 | - | '회람요청문서' 화면으로 이동한다 | ✅ |
| 6 | 확인 | 화면 제목을 확인한다 | - | '회람요청문서' 목록이 표시된다 | ✅ |
| 7 | 동작 | 화면을 캡처한다 (증적) | - | - | ✅ |
| 8 | 수동 | [시트 1] 회람요청문서 함의 전자결재 문서가 정상적으로 조회 되고 클릭 했을 경우 정상적으로 팝업되어 표시 되는지 확인 한다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 9 | 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | ❌ · 👁 관찰 |
| 10 | 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | ✅ · 👁 관찰 |

## 화면 증적
![UC_회람요청문서](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/UC_%ED%9A%8C%EB%9E%8C%EC%9A%94%EC%B2%AD%EB%AC%B8%EC%84%9C.png)

![콘솔 로그 증적 (9단계 · 화면 스크립트 오류 판정)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/evidence-step9-console.png)

![결함 발생 화면 (9단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/defect-step9.png)

![서버 응답 증적 (10단계 · HTTP 4xx/5xx 판정)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/evidence-step10-network.png)

![종료 시점 화면](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/evidence-final.png)

![screenshot](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-013/screenshot.png)

<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 시나리오 ID | UC-EA-013 (v1.0, hash 1ce49e744300) |
| 시나리오 파일 | [UC-EA-013_회람요청문서함확인.md](../../../../../02_%ED%85%8C%EC%8A%A4%ED%8A%B8%EC%8B%9C%EB%82%98%EB%A6%AC%EC%98%A4/UC_%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/02_%EC%83%81%EC%8B%A0%C2%B7%EB%B3%B4%EA%B4%80%ED%95%A8/UC-EA-013_%ED%9A%8C%EB%9E%8C%EC%9A%94%EC%B2%AD%EB%AC%B8%EC%84%9C%ED%95%A8%ED%99%95%EC%9D%B8.md) |
| 케이스별 문서 | [R002_결함보고서.md](../../../../../04_%ED%85%8C%EC%8A%A4%ED%8A%B8%EA%B2%B0%EA%B3%BC/%EC%BC%80%EC%9D%B4%EC%8A%A4%EB%B3%84/UC-EA-013_%ED%9A%8C%EB%9E%8C%EC%9A%94%EC%B2%AD%EB%AC%B8%EC%84%9C%ED%95%A8%ED%99%95%EC%9D%B8/R002_%EA%B2%B0%ED%95%A8%EB%B3%B4%EA%B3%A0%EC%84%9C.md) |
| 증적 폴더 | IMG/UC단위테스트/R002/UC-EA-013/ |
| DEF-R002-005 | [-] step 9 noConsoleErrors — 화면 스크립트 오류 2건: pageerror: Cannot read properties of null (reading 'refreshCount') \| pageerror: Cannot read properties of null (reading 'refreshCount') (URL: https://azalea-dev.intermico.com/UB/UB) |
<!-- /MD-ONLY -->
