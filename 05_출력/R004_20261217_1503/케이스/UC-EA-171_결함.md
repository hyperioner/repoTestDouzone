# 🐞 결함보고서 — UC-EA-171 국내외출장신청서-MiCoAI 양식 전자결재 상신 테스트

> **회차 R004** · 2026-12-17 15:03 · 시나리오 v1.1 · 결함 **6건** (상 1 / 중 5 / 하 0) · 상태 **신규**

## 1. 한눈에 보기
| 결함ID | 심각도 | 단계 | 무엇을 하다가 | 기대 결과 | 실제 결과 |
|---|---|---|---|---|---|
| DEF-R004-017 | 중 | 11단계 | 화면을 캡처한다 (증적) → [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | 작성자 = 로그인 사용자 이름 | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:te |
| DEF-R004-018 | 중 | 12단계 | 화면을 캡처한다 (증적) → [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | 작성일 = 오늘 날짜(yyyy-MM-dd) | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:te |
| DEF-R004-019 | 중 | 13단계 | 화면을 캡처한다 (증적) → [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-020 | 중 | 14단계 | 화면을 캡처한다 (증적) → [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | 작성자는 읽기 전용이다 | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-021 | 중 | 15단계 | 화면을 캡처한다 (증적) → [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | 작성일은 읽기 전용이다 | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-022 | 상 | 25단계 | 신청정보 제목을 입력한다 (사전작성) | 입력한 제목이 보인다 | locator.fill: Timeout 15000ms exceeded. Call log:   - waiting for locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().loc |

## 2. 재현 환경
| 항목 | 내용 |
|---|---|
| 시나리오 | [UC-EA-171 국내외출장신청서-MiCoAI 양식 전자결재 상신 테스트](../../../02_테스트시나리오/UC_단위테스트/10_결재지원/UC-EA-171_국내외출장신청서-MiCoAI양식전자결재상신테스트.md) (v1.1) |
| 화면 | SCR-50 결재 지원 |
| 사용자 역할 | 담당자 (보고용 시트 1차 테스트 담당자) |
| 브라우저 | chromium-1920 (Playwright 1.66.0) |
| 해상도 | 1920×1080 |
| 수행 일시 | 2026-12-17 15:03 |
| 수행 기록 | [R004_20261217_1503/수행기록.md](../../../03_테스트수행/수행이력/R004_20261217_1503/수행기록.md) |

## 3. 사용자 수행 흐름 (시작 → 결함 발생)
빨간 단계에서 결함이 발생했습니다. 25단계에서 화면 동작이 실패해 이후 단계는 수행하지 못했습니다.

```mermaid
flowchart TD
  S(["시작: 담당자 (보고용 시트 1차 테스트 담당자) · 로그인 상태"])
  N1["1. 로그인된 상태로 전자결재 화면에 접속한다"]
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
  N8["8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)"]
  N7 --> N8
  N9["9. 신청서 입력 화면이 다 그려질 때까지 기다린다"]
  N8 --> N9
  N10["10. 화면을 캡처한다 (증적)"]
  N9 --> N10
  N11{{"11. 작성자 = 로그인 사용자 이름"}}
  N10 --> N11
  N12{{"12. 작성일 = 오늘 날짜(yyyy-MM-dd)"}}
  N11 --> N12
  N13{{"13. 작성부서는 읽기 전용이다 (본인 소속 부서 자동)"}}
  N12 --> N13
  N14{{"14. 작성자는 읽기 전용이다"}}
  N13 --> N14
  N15{{"15. 작성일은 읽기 전용이다"}}
  N14 --> N15
  N16["16. [시트 2] 제목을 비운 채 [결재상신]을 누른다"]
  N15 --> N16
  N17{{"17. '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다)"}}
  N16 --> N17
  N18["18. 화면을 캡처한다 (증적)"]
  N17 --> N18
  N19["19. 안내창의 [확인]을 누른다"]
  N18 --> N19
  N20[/"20. [시트 3] 출장기간 종료일을 시작일보다 앞선 날짜로 선택시 '출장기간 종료일이 시작일보다 빠릅니다."/]
  N19 --> N20
  N21[/"21. [시트 4] 출장경비내역의 환율 칸 클릭시 환율정보 팝업이 열리고(최근 1개월 자동 조회), 행 클릭"/]
  N20 --> N21
  N22[/"22. [시트 5] 기준일당, 출장기간, 환율, 원화적용, 인원, 지급율 입력시 총일당이 자동 계산된다. 기"/]
  N21 --> N22
  N23[/"23. [시트 6] 행 합계(총일당 + 기타(교통비) + 항공비 + 숙박비)와 합계 행의 열별 합이 자동 표"/]
  N22 --> N23
  N24[/"24. [시트 7] 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가  마지막 행추가, 라인삭제  "/]
  N23 --> N24
  N25["25. 신청정보 제목을 입력한다 (사전작성)"]
  N24 --> N25
  X(["⛔ 결함 발생으로 이후 9단계 미수행"])
  N25 --> X
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N17 chk;
  class N11,N12,N13,N14,N15,N25 fail;
```

## 4. 단계별 수행 내역
| No | 사용자 행동 | 입력 데이터 | 기대 결과 | 실제 결과 | 판정 | 소요 |
|---|---|---|---|---|---|---|
| 1 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | 기대대로 동작 | ✅ | 4.9s |
| 2 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 11.7s |
| 3 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | 기대대로 동작 | ✅ | 0.3s |
| 4 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | 기대대로 동작 | ✅ | 0.3s |
| 5 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 2.1s |
| 6 | 양식명 검색창에 신청서 양식명을 입력한다 | 국내외출장신청서-MiCoAI | 입력한 값이 입력란에 표시된다 | 기대대로 동작 | ✅ | 0.4s |
| 7 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | 기대대로 동작 | ✅ | 0.4s |
| 8 | '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI) | - | 오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동) | 기대대로 동작 | ✅ | 0.1s |
| 9 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | [결재상신] 버튼이 보인다 | 기대대로 동작 | ✅ | 0.3s |
| 10 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |
| 11 | [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | - | 작성자 = 로그인 사용자 이름 | **expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td in** | ❌ | 15.1s |
| 12 | [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | - | 작성일 = 오늘 날짜(yyyy-MM-dd) | **expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td in** | ❌ | 15.1s |
| 13 | [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | - | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성부서") + td inpu** | ❌ | 15.0s |
| 14 | [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | - | 작성자는 읽기 전용이다 | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input** | ❌ | 15.0s |
| 15 | [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | - | 작성일은 읽기 전용이다 | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input** | ❌ | 15.1s |
| 16 | [시트 2] 제목을 비운 채 [결재상신]을 누른다 | - | 상신하지 않고 안내창이 뜬다 | 기대대로 동작 | ✅ | 0.2s |
| 17 | [시트 2] '제목을 입력해 주세요' 안내 문구를 확인한다 | - | '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다) | 기대대로 동작 | ✅ | 0.1s |
| 18 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.5s |
| 19 | 안내창의 [확인]을 누른다 | - | 안내창이 닫히고 신청서 입력 화면에 머문다 | 기대대로 동작 | ✅ | 0.2s |
| 20 | [시트 3] 출장기간 종료일을 시작일보다 앞선 날짜로 선택시 '출장기간 종료일이 시작일보다 빠릅니다.' 안내 문구가 출력되고, 그대로 결재상신시 상신이 중지된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 21 | [시트 4] 출장경비내역의 환율 칸 클릭시 환율정보 팝업이 열리고(최근 1개월 자동 조회), 행 클릭시 해당 줄 환율 칸에 '현찰살때' 값이 입력되고 팝업이 닫힌다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 22 | [시트 5] 기준일당, 출장기간, 환율, 원화적용, 인원, 지급율 입력시 총일당이 자동 계산된다. 기대값: 총일당 = 기준일당 × 출장기간 × 환율 × 원화적용 × 인원 × 지급율 ÷ 100 | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 23 | [시트 6] 행 합계(총일당 + 기타(교통비) + 항공비 + 숙박비)와 합계 행의 열별 합이 자동 표시된다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 24 | [시트 7] 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가 > 마지막 행추가, 라인삭제 > 아래에서부터 행삭제 (1행만 남아도 삭제되어 0행까지 삭제됨) | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 25 | 신청정보 제목을 입력한다 (사전작성) | [UC] UC단위테스트 ${NOW} 국내외출장신청서-MiCoAI | 입력한 제목이 보인다 | **locator.fill: Timeout 15000ms exceeded. Call log:   - waiting for locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('input[placehol** | ❌ | 15.0s |
| 26 | 화면을 캡처한다 (증적) | - | - | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 27 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다 | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 28 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 29 | 화면을 캡처한다 (증적) | - | - | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 30 | [시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다 | - | 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다) | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 31 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 32 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 33 | 화면을 캡처한다 (증적) | - | - | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |
| 34 | [시트 8] 결재상신 버튼 클릭 후 결재창에서 화면에 입력한 내용은 제목 하단 에디터 안에 표현되며, 결재창에서 수정할 수 있다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | 미수행 (앞 단계 결함으로 중단) | ⏸ | - |

## 5. 결함 상세 및 조치 요청

### DEF-R004-017 [중] [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 11단계 (expectValue) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 작성자 = 로그인 사용자 이름 |
| **실제 결과** | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: "정정원" Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: "정정원" Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-017](증적/R004_DEF-R004-017_step11.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-018 [중] [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 12단계 (expectValue) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 작성일 = 오늘 날짜(yyyy-MM-dd) |
| **실제 결과** | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: "2026-12-17" Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다
12. [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: "2026-12-17" Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-018](증적/R004_DEF-R004-018_step12.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-019 [중] [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 13단계 (expectReadonly) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) |
| **실제 결과** | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성부서") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다
12. [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다
13. [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성부서") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-019](증적/R004_DEF-R004-019_step13.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-020 [중] [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 14단계 (expectReadonly) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 작성자는 읽기 전용이다 |
| **실제 결과** | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다
12. [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다
13. [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다
14. [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-020](증적/R004_DEF-R004-020_step14.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-021 [중] [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 15단계 (expectReadonly) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 작성일은 읽기 전용이다 |
| **실제 결과** | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다
12. [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다
13. [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다
14. [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다
15. [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input').first().first() Expected: not editable Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-021](증적/R004_DEF-R004-021_step15.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-022 [상] 신청정보 제목을 입력한다 (사전작성)

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 25단계 (fill) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 입력한 제목이 보인다 |
| **실제 결과** | locator.fill: Timeout 15000ms exceeded. Call log:   - waiting for locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('input[placeholder="제목을 입력하세요."], tr:has(th:text-is("제목")) input:not([readonly])').first().first()  |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `국내외출장신청서-MiCoAI`
7. [검색]을 누른다
8. '국내외출장신청서-MiCoAI' 양식을 누른다 (미코AI)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다
12. [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다
13. [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다
14. [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다
15. [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다
16. [시트 2] 제목을 비운 채 [결재상신]을 누른다
17. [시트 2] '제목을 입력해 주세요' 안내 문구를 확인한다
18. 화면을 캡처한다 (증적)
19. 안내창의 [확인]을 누른다
20. [시트 3] 출장기간 종료일을 시작일보다 앞선 날짜로 선택시 '출장기간 종료일이 시작일보다 빠릅니다.' 안내 문구가 출력되고, 그대로 결재상신시 상신이 중지된다.
21. [시트 4] 출장경비내역의 환율 칸 클릭시 환율정보 팝업이 열리고(최근 1개월 자동 조회), 행 클릭시 해당 줄 환율 칸에 '현찰살때' 값이 입력되고 팝업이 닫힌다.
22. [시트 5] 기준일당, 출장기간, 환율, 원화적용, 인원, 지급율 입력시 총일당이 자동 계산된다. 기대값: 총일당 = 기준일당 × 출장기간 × 환율 × 원화적용 × 인원 × 지급율 ÷ 100
23. [시트 6] 행 합계(총일당 + 기타(교통비) + 항공비 + 숙박비)와 합계 행의 열별 합이 자동 표시된다.
24. [시트 7] 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가 > 마지막 행추가, 라인삭제 > 아래에서부터 행삭제 (1행만 남아도 삭제되어 0행까지 삭제됨)
25. 신청정보 제목을 입력한다 (사전작성) — 입력: `[UC] UC단위테스트 ${NOW} 국내외출장신청서-MiCoAI`  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
locator.fill: Timeout 15000ms exceeded. Call log:   - waiting for locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('input[placeholder="제목을 입력하세요."], tr:has(th:text-is("제목")) input:not([readonly])').first().first() 
```
</details>

**증적 캡처**

![DEF-R004-022](증적/R004_DEF-R004-022_step25.png)

**개발자 조치 요청**
- 화면 요소를 찾지 못함 → 해당 버튼/메뉴가 사라졌거나 이름·위치가 바뀌었는지 확인
- 의도된 화면 변경이면 테스트팀에 알려 시나리오 수정 (결함 아님)


## 6. 조치 후 확인 방법
1. 개발자가 조치하고 아래 처리 이력에 "조치완료" 를 기록합니다.
2. 테스트 담당(에이전트)이 재테스트합니다: `npm run round -- --cases UC-EA-171`
   (기본 회차 실행에도 직전 실패 케이스라 자동 포함됩니다)
3. 판정 기준: 위 기대 결과가 모두 충족되면 PASS → 케이스 이력에 "조치 확인" 으로 남습니다.
4. 결함이 아니라 **시나리오 기대값 오류**로 판단되면 시나리오를 수정하고 version·변경이력을 갱신한 뒤 재수행합니다.

## 7. 처리 이력
| 일자 | 상태 | 담당 | 내용 |
|---|---|---|---|
| 2026-12-17 | 신규 | 테스트(에이전트) | R004 회차에서 발견 |
| | 확인 | | |
| | 조치완료 | | |
| | 재테스트 완료 | | |
