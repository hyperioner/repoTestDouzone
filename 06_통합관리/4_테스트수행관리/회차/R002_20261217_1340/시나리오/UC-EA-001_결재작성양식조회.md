---
title: R002 · 결재작성 양식 조회
type: 시나리오결과
round: R002
process: [BP02]
scenario: [UC-EA-001]
screen: [SCR-50]
related: [../00_R002_총괄보고서.md, ../03_UC단위테스트결과.md]
updated: 2026-12-17
---
# R002 · 결재작성 양식 조회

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
  N4["4. 좌측 메뉴 '결재 지원' 를 누른다"]
  N3 --> N4
  N5["5. '신청서 양식 선택' 화면이 보일 때까지 기다린다"]
  N4 --> N5
  N6{{"6. '[data-tree-node-key=#quot;group:cmn#quot;]' 이(가) 화면에 보인다"}}
  N5 --> N6
  N7["7. 화면을 캡처한다 (증적)"]
  N6 --> N7
  N8[/"8. [시트 1] 결재작성 영역에 #quot;전체양식#quot;, #quot;그룹-공통#quot;, #quo"/]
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

![결함 발생 화면 (9단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/defect-step9.png)

## 결과 요약
| 항목 | 내용 |
|---|---|
| 결과 | **❌ 결함** |
| 테스트 유형 | UC단위테스트 · - · 결재문서 작성·상신 |
| 테스트 계정 (랜덤 배정) | - |
| 대상 화면 | 결재 지원 |
| 사용자 | 담당자 (회차에서 사용자가 지정) |
| 수행 일시 | 2026-12-17 13:40 (소요 27.8초) |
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
| 4 | 동작 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | ✅ |
| 5 | 동작 | '신청서 양식 선택' 화면이 보일 때까지 기다린다 | - | 요소가 표시된다 | ✅ |
| 6 | 확인 | 양식 트리에 '공용' 그룹이 보이는지 확인한다 | - | '[data-tree-node-key="group:cmn"]' 이(가) 화면에 보인다 | ✅ |
| 7 | 동작 | 화면을 캡처한다 (증적) | - | - | ✅ |
| 8 | 수동 | [시트 1] 결재작성 영역에 "전체양식", "그룹-공통", "코미코",등을 클릭 시 우측 영역에 해당하는 양식만 조회 된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 🧑 수동 |
| 9 | 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(앱 콘솔 오류·페이지 오류)가 없다 — 브라우저 알림은 관찰로 기록, 근거: 콘솔 로그 증적 | ❌ · 👁 관찰 |
| 10 | 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(5xx·화면 문서 4xx)이 없다 — 화면 오류 표시 없는 백그라운드 4xx 는 관찰, 근거: 서버 응답 증적 | ✅ · 👁 관찰 |

## 화면 증적
![UC_결재지원](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/UC_%EA%B2%B0%EC%9E%AC%EC%A7%80%EC%9B%90.png)

![콘솔 로그 증적 (9단계 · 화면 스크립트 오류 판정)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/evidence-step9-console.png)

![결함 발생 화면 (9단계)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/defect-step9.png)

![서버 응답 증적 (10단계 · HTTP 4xx/5xx 판정)](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/evidence-step10-network.png)

![종료 시점 화면](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/evidence-final.png)

![screenshot](../../../../IMG/UC%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/R002/UC-EA-001/screenshot.png)

<!-- MD-ONLY -->
## 세부 정보 (MD 전용)
| 항목 | 값 |
|---|---|
| 시나리오 ID | UC-EA-001 (v1.0, hash 6d616d534d03) |
| 시나리오 파일 | [UC-EA-001_결재작성양식조회.md](../../../../../02_%ED%85%8C%EC%8A%A4%ED%8A%B8%EC%8B%9C%EB%82%98%EB%A6%AC%EC%98%A4/UC_%EB%8B%A8%EC%9C%84%ED%85%8C%EC%8A%A4%ED%8A%B8/01_%EA%B2%B0%EC%9E%AC%EC%9E%91%EC%84%B1/UC-EA-001_%EA%B2%B0%EC%9E%AC%EC%9E%91%EC%84%B1%EC%96%91%EC%8B%9D%EC%A1%B0%ED%9A%8C.md) |
| 케이스별 문서 | [R002_결함보고서.md](../../../../../04_%ED%85%8C%EC%8A%A4%ED%8A%B8%EA%B2%B0%EA%B3%BC/%EC%BC%80%EC%9D%B4%EC%8A%A4%EB%B3%84/UC-EA-001_%EA%B2%B0%EC%9E%AC%EC%9E%91%EC%84%B1%EC%96%91%EC%8B%9D%EC%A1%B0%ED%9A%8C/R002_%EA%B2%B0%ED%95%A8%EB%B3%B4%EA%B3%A0%EC%84%9C.md) |
| 증적 폴더 | IMG/UC단위테스트/R002/UC-EA-001/ |
| DEF-R002-001 | [-] step 9 noConsoleErrors — 화면 스크립트 오류 2건: pageerror: Cannot read properties of null (reading 'refreshCount') \| pageerror: Cannot read properties of null (reading 'refreshCount') (URL: https://azalea-dev.intermico.com/UB/UB) |
<!-- /MD-ONLY -->
