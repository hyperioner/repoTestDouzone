---
id: TS-EA-107
title: 첨부파일 첨부 및 삭제
area: B_결재작성
screen: SCR-03 기안 작성 창 (첨부 영역)
actor: 기안자
priority: Medium
type: 반자동
status: draft
version: 1.1
tags: [draft, attach]
std_items: [UX-E-05, UX-P-02]
data_change: true
---
# TS-EA-107 첨부파일 첨부 및 삭제

> 상태: **draft** — `TBD:` 셀렉터가 남아 있어 자동 실행에서 제외됩니다. 화면에서 요소를 확인해 채운 뒤 `status: ready` 로 바꿉니다.
> ⚠️ **데이터 변경 시나리오** — 테스트 계정 전용, 사용자 승인 후 `npm run round -- --data-change` 로만 실행합니다.

## 1. 개요
| 항목 | 내용 |
|---|---|
| 목적 | 작성 창에서 파일을 첨부하고 삭제할 수 있는지, 업로드 중 진행 표시가 있는지 확인 |
| 화면 | SCR-03 기안 작성 창 (첨부 영역) |
| 사용자 | 기안자 |
| 수행 방식 | 반자동 · ⚠️ 데이터 변경 (테스트 계정 전용, `--data-change`) |
| 시작 | 기안 작성 창 |
| 종료 | 첨부 삭제 후 창 닫기 (저장 안 함) |
| 표준항목 | UX-E-05, UX-P-02 |

## 2. 사전조건
- ⚠️ 첨부 화면 캡처(6_2_첨부파일입력.png)가 6_1(결재선)과 같은 파일 → 첨부 영역 캡처 재제공 필요
- 자동 임시저장 주의

## 3. 테스트 데이터 (입력 / 출력)
| 구분 | 항목 | 값 | 비고 |
|---|---|---|---|
| 입력 | 파일 | fixtures/첨부_테스트.txt | 작은 텍스트 파일 |
| 출력 | 첨부 목록 | 파일명·크기 표시 | - |

## 4. 수행 절차 (사용자 관점)
<!-- AUTO:STEPS -->
| No | 구분 | 사용자 행동 | 입력 데이터 | 기대 결과 (출력·판정 기준) | 표준항목 |
|---|---|---|---|---|---|
| 1 | ▶ 동작 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | UX-N-01 |
| 2 | ▶ 동작 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | - |
| 3 | ▶ 동작 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | - |
| 4 | ▶ 동작 | '결재작성' 메뉴(버튼)를 클릭한다 | - | 해당 화면으로 이동한다 | - |
| 5 | ▶ 동작 | 'input[placeholder*="양식명/양식설명"]' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 6 | ▶ 동작 | '#contents >> text=일반품의서 >> nth=-1' 을(를) 클릭해 새 창을 연다 | - | 새 창(팝업)이 열린다 | - |
| 7 | ▶ 동작 | 'text=일반 품의서' 이(가) 나타날 때까지 기다린다 | - | 요소가 표시된다 | - |
| 8 | ▶ 동작 | 첨부파일을 추가한다 | fixtures/첨부_테스트.txt | 첨부 목록에 파일이 표시된다 | UX-E-05 |
| 9 | 🔍 확인 | 화면 요소가 보이는지 확인한다 | - | 'text=첨부_테스트.txt' 이(가) 화면에 보인다 | UX-E-05 |
| 10 | 🧑 수동 | 업로드 중 표시를 본다 | - | 진행률 또는 로딩 표시가 보인다 | UX-P-02 |
| 11 | ▶ 동작 | 첨부를 삭제한다 | - | 클릭한 기능이 동작한다 | UX-E-05 |
| 12 | 🔍 확인 | 화면 요소가 사라졌는지 확인한다 | - | 'text=첨부_테스트.txt' 이(가) 보이지 않는다 | UX-E-05 |
| 13 | ▶ 동작 | 새 창을 닫는다 | - | 원래 화면으로 돌아간다 | - |
<!-- /AUTO:STEPS -->

## 5. 판정 기준
**PASS**: 아래를 모두 만족 / **FAIL**: 하나라도 어긋나면 결함보고서 생성
- 파일이 첨부 목록에 보인다
- 삭제하면 목록에서 사라진다
- 업로드 중 진행 표시가 있다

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
  N4["4. '결재작성' 메뉴(버튼)를 클릭한다"]
  N3 --> N4
  N5["5. 'input[placeholder*=#quot;양식명/양식설명#quot;]' 이(가) 나타날 때까지 기"]
  N4 --> N5
  N6["6. '#contents  text=일반품의서  nth=-1' 을(를) 클릭해 새 창을 연다"]
  N5 --> N6
  N7["7. 'text=일반 품의서' 이(가) 나타날 때까지 기다린다"]
  N6 --> N7
  N8["8. 첨부파일을 추가한다"]
  N7 --> N8
  N9{{"9. 'text=첨부_테스트.txt' 이(가) 화면에 보인다"}}
  N8 --> N9
  N10[/"10. 업로드 중 표시를 본다"/]
  N9 --> N10
  N11["11. 첨부를 삭제한다"]
  N10 --> N11
  N12{{"12. 'text=첨부_테스트.txt' 이(가) 보이지 않는다"}}
  N11 --> N12
  N13["13. 새 창을 닫는다"]
  N12 --> N13
  E(["종료"])
  N13 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N9,N12 chk;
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
  - action: 'waitFor'
    target: 'input[placeholder*="양식명/양식설명"]'
  - action: 'popup'
    target: '#contents >> text=일반품의서 >> nth=-1'
  - action: 'waitFor'
    target: 'text=일반 품의서'
    frame: 'none'
    timeout: 30000
  - action: 'upload'
    target: '#uploadFile'
    frame: 'none'
    value: 'fixtures/첨부_테스트.txt'
    std: 'UX-E-05'
    desc: '첨부파일을 추가한다'
  - action: 'expectVisible'
    target: 'text=첨부_테스트.txt'
    frame: 'none'
    std: 'UX-E-05'
  - action: 'manual'
    desc: '업로드 중 표시를 본다'
    expect: '진행률 또는 로딩 표시가 보인다'
    std: 'UX-P-02'
  - action: 'click'
    target: 'TBD:첨부 삭제 버튼'
    frame: 'none'
    std: 'UX-E-05'
    desc: '첨부를 삭제한다'
  - action: 'expectHidden'
    target: 'text=첨부_테스트.txt'
    frame: 'none'
    std: 'UX-E-05'
  - action: 'closePopup'
```

## 8. 변경이력
| 버전 | 일자 | 사유 | 내용 |
|---|---|---|---|
| 1.0 | 2026-12-16 | 신규 | MiCo Group 전자결재 실제 화면(캡처 18장 + 메뉴 탐색 37개 화면) 기반 작성 |
| 1.1 | 2026-12-17 | 요소 확정 | 첨부 입력 요소(#uploadFile) 확정. 첨부 삭제 버튼(이름 없는 휴지통 아이콘)은 미확정이라 draft 유지 |
