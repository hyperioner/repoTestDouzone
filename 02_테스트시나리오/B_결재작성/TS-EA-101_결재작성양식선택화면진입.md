---
id: TS-EA-101
title: 결재작성 양식 선택 화면 진입
area: B_결재작성
screen: SCR-02 결재작성(양식 선택)
actor: 기안자
priority: High
type: 자동
status: ready
version: 1.0
tags: [smoke, draft]
std_items: [UX-N-01, UX-P-01, UX-E-03, UX-L-01]
data_change: false
---
# TS-EA-101 결재작성 양식 선택 화면 진입

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 기안자가 [결재작성]을 눌러 양식 선택 화면(카테고리·자주 사용되는 양식·전체 양식)을 빠르게 볼 수 있는지 확인 |
| 화면 | SCR-02 결재작성(양식 선택) |
| 사용자 | 기안자 |
| 수행 방식 | 자동 |
| 시작 | 결재 HOME |
| 종료 | 양식 선택 화면 확인 (데이터 변경 없음) |
| 표준항목 | UX-N-01, UX-P-01, UX-E-03, UX-L-01 |

## 2. 사전조건
- TS-EA-001 통과

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 출력 | 카테고리 | 전체 양식 / 그룹-공통 / 코미코 / 미코세라믹스 / AIM / MiCoAI / 미코파워 / KoMiCo(America·Singapore·China·Taiwan) / HONGIKCARBON / 보고·대외·기안·근태·지출·기타·경비·회계·인사 문서 등 | 캡처 5_전자결재작성.png |
| 출력 | 자주 사용되는 양식 | ECN-MP, 금융계좌신규신청서, 조직관리비 정산서-MP 등 8종 | - |
| 출력 | 전체 양식 | 기안서, 일반품의서, 도서구입신청서 … | 양식명 + 설명 + 즐겨찾기(☆) |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 상단 [결재작성] 버튼을 누른다 | - | 결재작성(양식 선택) 화면으로 이동한다 | UX-E-03 |
| 5 | 🔍 확인 | 양식 선택 화면이 표시될 때까지 기다린다 | - | 3초 이내에 'input[placeholder*="양식명/양식설명"]' 이(가) 표시된다 | UX-P-01 |
| 6 | 🔍 확인 | 화면 제목을 확인한다 | - | '[class*="OBTPageContainer_titleText"]' 에 '결재작성' 문구가 표시된다 | UX-L-01 |
| 7 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=자주 사용되는 양식' 이(가) 화면에 보인다 | UX-E-03 |
| 8 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | '#contents >> text=전체 양식 >> nth=0' 이(가) 화면에 보인다 | UX-E-03 |
| 9 | 🔍 확인 | 전체 양식 목록에 일반품의서가 있는지 확인한다 | - | 'text=일반품의서' 이(가) 화면에 보인다 | UX-E-03 |
| 10 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 11 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | UX-P-04 |
| 12 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | UX-N-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 양식 선택 화면이 3초 이내 표시
- 카테고리·자주 사용되는 양식·전체 양식 영역이 보인다

## 6. 흐름도
<!-- AUTO:FLOW -->
```mermaid
flowchart TD
  S(["시작: 기안자 · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
  S --> N1
  N2["2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다"]
  N1 --> N2
  N3["3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다"]
  N2 --> N3
  N4["4. 좌측 상단 [결재작성] 버튼을 누른다"]
  N3 --> N4
  N5{{"5. 3초 이내에 'input[placeholder*=#quot;양식명/양식설명#quot;]' 이(가) 표시"}}
  N4 --> N5
  N6{{"6. '[class*=#quot;OBTPageContainer_titleText#quot;]' 에 '결재작성"}}
  N5 --> N6
  N7{{"7. 'text=자주 사용되는 양식' 이(가) 화면에 보인다"}}
  N6 --> N7
  N8{{"8. '#contents  text=전체 양식  nth=0' 이(가) 화면에 보인다"}}
  N7 --> N8
  N9{{"9. 'text=일반품의서' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11{{"11. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N10 --> N11
  N12{{"12. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N11 --> N12
  E(["종료"])
  N12 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N7,N8,N9,N11,N12 chk;
```
<!-- /AUTO:FLOW -->

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: 'goto'
    target: '${EA_URL}'
    std: 'UX-N-01'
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
    desc: '공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다'
    expect: '공지 팝업이 닫힌다 (팝업이 없으면 건너뜀)'
  - action: 'clickText'
    target: '결재작성'
    std: 'UX-E-03'
    desc: '좌측 상단 [결재작성] 버튼을 누른다'
    expect: '결재작성(양식 선택) 화면으로 이동한다'
  - action: 'perf'
    target: 'input[placeholder*="양식명/양식설명"]'
    std: 'UX-P-01'
    desc: '양식 선택 화면이 표시될 때까지 기다린다'
  - action: 'expectText'
    target: '[class*="OBTPageContainer_titleText"]'
    value: '결재작성'
    std: 'UX-L-01'
    desc: '화면 제목을 확인한다'
  - action: 'expectVisible'
    target: 'text=자주 사용되는 양식'
    std: 'UX-E-03'
  - action: 'expectVisible'
    target: '#contents >> text=전체 양식 >> nth=0'
    std: 'UX-E-03'
  - action: 'expectVisible'
    target: 'text=일반품의서'
    std: 'UX-E-03'
    desc: '전체 양식 목록에 일반품의서가 있는지 확인한다'
  - action: 'screenshot'
    name: 'TS-EA-101_양식선택'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
  - action: 'noFailedResponses'
    std: 'UX-N-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
