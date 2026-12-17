---
id: TS-EA-101
title: 결재 지원 신청서 양식 선택 화면 진입
area: B_결재작성
screen: SCR-50 결재 지원(신청서 양식)
actor: 기안자
priority: High
type: 자동
status: ready
version: 2.1
tags: [smoke, draft]
std_items: [UX-N-01, UX-P-01, UX-E-03, UX-L-01]
data_change: false
---
# TS-EA-101 결재 지원 신청서 양식 선택 화면 진입

> 상태: **ready (검토 대기)** — 2026-12-16 실제 화면 탐색으로 셀렉터를 확인했습니다. 사용자 검토 후 회차 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 기안자가 좌측 메뉴 '결재 지원'으로 신청서 양식 선택 화면(검색·그룹 트리)을 빠르게 볼 수 있는지 확인 |
| 화면 | SCR-50 결재 지원(신청서 양식) |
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
| 출력 | 신청서 양식 그룹 | 공용 46 · 미코 22 · 미코세라믹스 1 · 미코파워 9 · 현대중공업파워시스템 44 · 미코AI 14 · HONGIKCARBON 3 · AIM 5 · 기타 2 | 2026-12-17 탐색 |
| 출력 | 테스트 대상 그룹 | 공용 · 미코 · 미코파워 · 현대중공업파워시스템(HPS) · 플랜택 | 플랜택은 추가 예정 화면 (추가 후 재수집) |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음) | - | '결재 지원' 화면으로 이동한다 | UX-E-03 |
| 5 | 🔍 확인 | '신청서 양식 선택' 검색창이 표시될 때까지 기다린다 | - | 3초 이내에 'input[placeholder="양식명을 입력하세요."]' 이(가) 표시된다 | UX-P-01 |
| 6 | 🔍 확인 | '신청서 양식 선택' 제목을 확인한다 | - | 'text=신청서 양식 선택' 이(가) 화면에 보인다 | UX-L-01 |
| 7 | 🔍 확인 | 양식 트리에 '공용' 그룹이 있는지 확인한다 | - | '[data-tree-node-key="group:cmn"]' 이(가) 화면에 보인다 | UX-E-03 |
| 8 | 🔍 확인 | 양식 트리에 '미코' 그룹이 있는지 확인한다 | - | '[data-tree-node-key="group:mico"]' 이(가) 화면에 보인다 | UX-E-03 |
| 9 | 🔍 확인 | 양식 트리에 '미코파워' 그룹이 있는지 확인한다 | - | '[data-tree-node-key="group:mcp"]' 이(가) 화면에 보인다 | UX-E-03 |
| 10 | 🔍 확인 | 양식 트리에 '현대중공업파워시스템(HPS)' 그룹이 있는지 확인한다 | - | '[data-tree-node-key="group:hps"]' 이(가) 화면에 보인다 | UX-E-03 |
| 11 | 🧑 수동 | 양식 트리에서 '플랜택(플랜텍)' 그룹을 찾는다 | - | 플랜택 그룹 유무를 기록한다 (추가 예정 화면 — 보이면 신청서 양식 재수집 대상) | UX-E-03 |
| 12 | ▶ 동작 | 화면을 캡처한다 (증적) | - | - | - |
| 13 | 🔍 확인 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | UX-P-04 |
| 14 | 🔍 확인 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | UX-N-04 |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 신청서 양식 선택 화면이 3초 이내 표시
- 대상 그룹(공용·미코·미코파워·현대중공업파워시스템)이 트리에 보인다
- 플랜택 그룹 유무를 기록한다 (추가 예정 화면 — 보이면 신청서 양식 재수집 요청)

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
  N4["4. 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음)"]
  N3 --> N4
  N5{{"5. 3초 이내에 'input[placeholder=#quot;양식명을 입력하세요.#quot;]' 이(가) "}}
  N4 --> N5
  N6{{"6. 'text=신청서 양식 선택' 이(가) 화면에 보인다"}}
  N5 --> N6
  N7{{"7. '[data-tree-node-key=#quot;group:cmn#quot;]' 이(가) 화면에 보인다"}}
  N6 --> N7
  N8{{"8. '[data-tree-node-key=#quot;group:mico#quot;]' 이(가) 화면에 보인"}}
  N7 --> N8
  N9{{"9. '[data-tree-node-key=#quot;group:mcp#quot;]' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10{{"10. '[data-tree-node-key=#quot;group:hps#quot;]' 이(가) 화면에 보인"}}
  N9 --> N10
  N11[/"11. 양식 트리에서 '플랜택(플랜텍)' 그룹을 찾는다"/]
  N10 --> N11
  N12["12. 화면을 캡처한다 (증적)"]
  N11 --> N12
  N13{{"13. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N12 --> N13
  N14{{"14. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N13 --> N14
  E(["종료"])
  N14 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N5,N6,N7,N8,N9,N10,N13,N14 chk;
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
  - action: 'click'
    target: '.ofMenuLnb :text-is("결재 지원")'
    std: 'UX-E-03'
    desc: '좌측 메뉴 ''결재 지원'' 을 누른다 ([결재작성] 버튼은 쓰지 않음)'
    expect: '''결재 지원'' 화면으로 이동한다'
  - action: 'perf'
    target: 'input[placeholder="양식명을 입력하세요."]'
    std: 'UX-P-01'
    desc: '''신청서 양식 선택'' 검색창이 표시될 때까지 기다린다'
  - action: 'expectVisible'
    target: 'text=신청서 양식 선택'
    std: 'UX-L-01'
    desc: '''신청서 양식 선택'' 제목을 확인한다'
  - action: 'expectVisible'
    target: '[data-tree-node-key="group:cmn"]'
    std: 'UX-E-03'
    desc: '양식 트리에 ''공용'' 그룹이 있는지 확인한다'
  - action: 'expectVisible'
    target: '[data-tree-node-key="group:mico"]'
    std: 'UX-E-03'
    desc: '양식 트리에 ''미코'' 그룹이 있는지 확인한다'
  - action: 'expectVisible'
    target: '[data-tree-node-key="group:mcp"]'
    std: 'UX-E-03'
    desc: '양식 트리에 ''미코파워'' 그룹이 있는지 확인한다'
  - action: 'expectVisible'
    target: '[data-tree-node-key="group:hps"]'
    std: 'UX-E-03'
    desc: '양식 트리에 ''현대중공업파워시스템(HPS)'' 그룹이 있는지 확인한다'
  - action: 'manual'
    desc: '양식 트리에서 ''플랜택(플랜텍)'' 그룹을 찾는다'
    expect: '플랜택 그룹 유무를 기록한다 (추가 예정 화면 — 보이면 신청서 양식 재수집 대상)'
    std: 'UX-E-03'
  - action: 'screenshot'
    name: 'TS-EA-101_결재지원'
  - action: 'noConsoleErrors'
    std: 'UX-P-04'
  - action: 'noFailedResponses'
    std: 'UX-N-04'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
| 2.0 | 2026-12-17 | 업무프로세스 변경 | 결재작성 버튼 미사용 → 결재 지원 › 신청서 양식 화면(SCR-50) 기준으로 다시 정의 (UC화면접근/화면_20261217) |
| 2.1 | 2026-12-17 | 사용자 확인 | 플랜택은 추가 예정 화면 — 유무만 기록하고, 추가되면 신청서 양식 재수집 (20261217_004) |
