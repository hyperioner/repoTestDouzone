# 🐞 결함보고서 — UC-EA-086 법인카드 발급요청서-M 양식 전자결재 상신 테스트

> **회차 R004** · 2026-12-17 15:03 · 시나리오 v1.1 · 결함 **6건** (상 0 / 중 6 / 하 0) · 상태 **신규**

## 1. 한눈에 보기
| 결함ID | 심각도 | 단계 | 무엇을 하다가 | 기대 결과 | 실제 결과 |
|---|---|---|---|---|---|
| DEF-R004-004 | 중 | 11단계 | 화면을 캡처한다 (증적) → [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | 작성자 = 로그인 사용자 이름 | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:te |
| DEF-R004-005 | 중 | 12단계 | 화면을 캡처한다 (증적) → [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | 작성일 = 오늘 날짜(yyyy-MM-dd) | expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:te |
| DEF-R004-006 | 중 | 13단계 | 화면을 캡처한다 (증적) → [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-007 | 중 | 14단계 | 화면을 캡처한다 (증적) → [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | 작성자는 읽기 전용이다 | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-008 | 중 | 15단계 | 화면을 캡처한다 (증적) → [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | 작성일은 읽기 전용이다 | expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text- |
| DEF-R004-009 | 중 | 28단계 | 화면을 캡처한다 (증적) → 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 '업무구분') | 에디터 본문에 '업무구분' 항목이 있는 양식 표가 보인다 | expect(locator).toContainText(expected) failed  Locator: locator('iframe[name="editorView_UBAP001"]').contentFrame().locator('iframe#dzedito |

## 2. 재현 환경
| 항목 | 내용 |
|---|---|
| 시나리오 | [UC-EA-086 법인카드 발급요청서-M 양식 전자결재 상신 테스트](../../../02_테스트시나리오/UC_단위테스트/10_결재지원/UC-EA-086_법인카드발급요청서-M양식전자결재상신테스트.md) (v1.1) |
| 화면 | SCR-50 결재 지원 |
| 사용자 역할 | 담당자 (보고용 시트 1차 테스트 담당자) |
| 브라우저 | chromium-1920 (Playwright 1.66.0) |
| 해상도 | 1920×1080 |
| 수행 일시 | 2026-12-17 15:03 |
| 수행 기록 | [R004_20261217_1503/수행기록.md](../../../03_테스트수행/수행이력/R004_20261217_1503/수행기록.md) |

## 3. 사용자 수행 흐름 (시작 → 결함 발생)
빨간 단계에서 결함이 발생했습니다.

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
  N8["8. '법인카드 발급요청서-M' 양식을 누른다 (미코)"]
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
  N20[/"20. [시트 4] 카드종류는 기명식·하이패스·공용·기타 중 선택된다(기본 기명식)."/]
  N19 --> N20
  N21[/"21. [시트 5] 카드 발급 요청 내역 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가  마지막"/]
  N20 --> N21
  N22["22. 신청정보 제목을 입력한다 (사전작성)"]
  N21 --> N22
  N23["23. 화면을 캡처한다 (증적)"]
  N22 --> N23
  N24["24. [결재상신]을 누른다"]
  N23 --> N24
  N25["25. 결재문서 작성 창이 다 그려질 때까지 기다린다"]
  N24 --> N25
  N26["26. 화면을 캡처한다 (증적)"]
  N25 --> N26
  N27{{"27. 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다)"}}
  N26 --> N27
  N28{{"28. 에디터 본문에 '업무구분' 항목이 있는 양식 표가 보인다"}}
  N27 --> N28
  N29[/"29. [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다"/]
  N28 --> N29
  N30[/"30. [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다"/]
  N29 --> N30
  N31["31. 화면을 캡처한다 (증적)"]
  N30 --> N31
  N32[/"32. [시트 3] 업무구분은 신규발급·재발급 중 하나만 선택되며, 결재창에는 '◉ 신규발급 ○ 재발급'과 "/]
  N31 --> N32
  N33[/"33. [시트 6] 결재상신 버튼 클릭 후 결재창에서 화면에 입력한 내용은 제목 하단 에디터 안에 표현되며,"/]
  N32 --> N33
  E(["종료"])
  N33 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N17,N27 chk;
  class N11,N12,N13,N14,N15,N28 fail;
```

## 4. 단계별 수행 내역
| No | 사용자 행동 | 입력 데이터 | 기대 결과 | 실제 결과 | 판정 | 소요 |
|---|---|---|---|---|---|---|
| 1 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | 기대대로 동작 | ✅ | 4.6s |
| 2 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 11.9s |
| 3 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | 기대대로 동작 | ✅ | 0.6s |
| 4 | 좌측 메뉴 '결재 지원' 를 누른다 | - | '결재 지원' 화면으로 이동한다 | 기대대로 동작 | ✅ | 0.3s |
| 5 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 2.1s |
| 6 | 양식명 검색창에 신청서 양식명을 입력한다 | 법인카드 발급요청서-M | 입력한 값이 입력란에 표시된다 | 기대대로 동작 | ✅ | 0.4s |
| 7 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | 기대대로 동작 | ✅ | 0.8s |
| 8 | '법인카드 발급요청서-M' 양식을 누른다 (미코) | - | 오른쪽에 신청서 입력 화면이 열린다 (작성부서·작성자·작성일 자동) | 기대대로 동작 | ✅ | 0.1s |
| 9 | 신청서 입력 화면이 다 그려질 때까지 기다린다 | - | [결재상신] 버튼이 보인다 | 기대대로 동작 | ✅ | 0.1s |
| 10 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.1s |
| 11 | [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다 | - | 작성자 = 로그인 사용자 이름 | **expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td in** | ❌ | 15.1s |
| 12 | [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다 | - | 작성일 = 오늘 날짜(yyyy-MM-dd) | **expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td in** | ❌ | 15.1s |
| 13 | [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다 | - | 작성부서는 읽기 전용이다 (본인 소속 부서 자동) | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성부서") + td inpu** | ❌ | 15.0s |
| 14 | [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다 | - | 작성자는 읽기 전용이다 | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input** | ❌ | 15.0s |
| 15 | [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다 | - | 작성일은 읽기 전용이다 | **expect(locator).not.toBeEditable() failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성일") + td input** | ❌ | 15.0s |
| 16 | [시트 2] 제목을 비운 채 [결재상신]을 누른다 | - | 상신하지 않고 안내창이 뜬다 | 기대대로 동작 | ✅ | 0.3s |
| 17 | [시트 2] '제목을 입력해 주세요' 안내 문구를 확인한다 | - | '제목을 입력해 주세요.' 안내 문구가 보인다 (결재 창은 열리지 않는다) | 기대대로 동작 | ✅ | 0.2s |
| 18 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.5s |
| 19 | 안내창의 [확인]을 누른다 | - | 안내창이 닫히고 신청서 입력 화면에 머문다 | 기대대로 동작 | ✅ | 0.2s |
| 20 | [시트 4] 카드종류는 기명식·하이패스·공용·기타 중 선택된다(기본 기명식). | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 21 | [시트 5] 카드 발급 요청 내역 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가 > 마지막 행추가, 라인삭제 > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 라인삭제 버튼 비활성) No는 자동으로 순번이 매겨진다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | - |
| 22 | 신청정보 제목을 입력한다 (사전작성) | [UC] UC단위테스트 ${NOW} 법인카드 발급요청서-M | 입력한 제목이 보인다 | 기대대로 동작 | ✅ | 0.1s |
| 23 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |
| 24 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창, 상세작성)이 열리고 사전작성 내용이 양식대로 기입된다 | 기대대로 동작 | ✅ | 2.2s |
| 25 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 10.1s |
| 26 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |
| 27 | [시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다 | - | 결재창 제목 = 입력한 제목 (앞에 양식명이 붙지 않는다) | 기대대로 동작 | ✅ | 0.1s |
| 28 | 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 '업무구분') | - | 에디터 본문에 '업무구분' 항목이 있는 양식 표가 보인다 | **expect(locator).toContainText(expected) failed  Locator: locator('iframe[name="editorView_UBAP001"]').contentFrame().locator('iframe#dzeditor_0').contentFrame()** | ❌ | 15.1s |
| 29 | [양식 반영] 에디터 본문의 양식 표에서 사전작성한 항목별 값이 같은 이름의 칸에 들어갔는지 대조한다: 신청서 입력 화면에 입력한 항목 전부 | - | 모든 항목 값이 해당 칸에 같은 값으로 들어가 있다 (빈 칸·다른 칸·잘린 값·줄바꿈 깨짐 없음) | 평가자 확인 필요 | 🧑 | - |
| 30 | [웹에디터] 에디터 본문에서 문구 한 줄을 추가·수정한 뒤 [미리보기]로 확인한다 | - | 본문이 편집되고 미리보기에 수정 내용이 반영된다 (양식 표 구조는 깨지지 않는다) | 평가자 확인 필요 | 🧑 | - |
| 31 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |
| 32 | [시트 3] 업무구분은 신규발급·재발급 중 하나만 선택되며, 결재창에는 '◉ 신규발급 ○ 재발급'과 같이 표시된다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | 평가자 확인 필요 | 🧑 | - |
| 33 | [시트 6] 결재상신 버튼 클릭 후 결재창에서 화면에 입력한 내용은 제목 하단 에디터 안에 표현되며, 결재창에서 수정할 수 있다. | - | 시트 기대값대로 동작한다 (담당자 판정) — 결재문서 작성 창에서 확인 | 평가자 확인 필요 | 🧑 | - |

## 5. 결함 상세 및 조치 요청

### DEF-R004-004 [중] [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다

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
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
9. 신청서 입력 화면이 다 그려질 때까지 기다린다
10. 화면을 캡처한다 (증적)
11. [시트 1] 작성자가 로그인 사용자 이름으로 자동 입력되었는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toHaveValue(expected) failed  Locator: locator('iframe#content_UB, iframe[name="content_UB"]').contentFrame().locator('th:text-is("작성자") + td input').first().first() Expected: "정정원" Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-004](증적/R004_DEF-R004-004_step11.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-005 [중] [시트 1] 작성일이 오늘 날짜로 자동 입력되었는지 확인한다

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
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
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

![DEF-R004-005](증적/R004_DEF-R004-005_step12.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-006 [중] [시트 1] 작성부서 입력란을 수정할 수 없는지 확인한다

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
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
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

![DEF-R004-006](증적/R004_DEF-R004-006_step13.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-007 [중] [시트 1] 작성자 입력란을 수정할 수 없는지 확인한다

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
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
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

![DEF-R004-007](증적/R004_DEF-R004-007_step14.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-008 [중] [시트 1] 작성일 입력란을 수정할 수 없는지 확인한다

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
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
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

![DEF-R004-008](증적/R004_DEF-R004-008_step15.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R004-009 [중] 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 '업무구분')

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 28단계 (expectText) |
| 발생 화면 | `https://uc-dev.intermico.com/#/popup?callComp=UBAP001&docID=2532&approkey=UB_335e75d9df114197a63d8095c61d4834&formId=157&MicroModuleCode=eap&docAuth=0` |
| **기대 결과** | 에디터 본문에 '업무구분' 항목이 있는 양식 표가 보인다 |
| **실제 결과** | expect(locator).toContainText(expected) failed  Locator: locator('iframe[name="editorView_UBAP001"]').contentFrame().locator('iframe#dzeditor_0').contentFrame().locator('body').first() Expected substring: "업무구분" Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 를 누른다
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 신청서 양식명을 입력한다 — 입력: `법인카드 발급요청서-M`
7. [검색]을 누른다
8. '법인카드 발급요청서-M' 양식을 누른다 (미코)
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
20. [시트 4] 카드종류는 기명식·하이패스·공용·기타 중 선택된다(기본 기명식).
21. [시트 5] 카드 발급 요청 내역 라인추가, 라인삭제시 정상적으로 동작한다 기대값: 라인추가 > 마지막 행추가, 라인삭제 > 아래에서부터 행삭제 (최초 1행, 1행만 남으면 라인삭제 버튼 비활성) No는 자동으로 순번이 매겨진다.
22. 신청정보 제목을 입력한다 (사전작성) — 입력: `[UC] UC단위테스트 ${NOW} 법인카드 발급요청서-M`
23. 화면을 캡처한다 (증적)
24. [결재상신]을 누른다
25. 결재문서 작성 창이 다 그려질 때까지 기다린다
26. 화면을 캡처한다 (증적)
27. [시트 2] 결재창 제목이 입력한 제목과 같은지 확인한다
28. 웹에디터 본문에 신청서 양식 표가 들어갔는지 확인한다 (항목 '업무구분')  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toContainText(expected) failed  Locator: locator('iframe[name="editorView_UBAP001"]').contentFrame().locator('iframe#dzeditor_0').contentFrame().locator('body').first() Expected substring: "업무구분" Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R004-009](증적/R004_DEF-R004-009_step28.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신


## 6. 조치 후 확인 방법
1. 개발자가 조치하고 아래 처리 이력에 "조치완료" 를 기록합니다.
2. 테스트 담당(에이전트)이 재테스트합니다: `npm run round -- --cases UC-EA-086`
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
