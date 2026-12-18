# 🐞 결함보고서 — TS-EA-103 양식 선택 시 기안 작성 창 열림 및 기본값

> **회차 R007** · 2026-12-17 17:22 · 시나리오 v1.5 · 결함 **4건** (상 1 / 중 3 / 하 0) · 상태 **신규**

## 1. 한눈에 보기
| 결함ID | 심각도 | 단계 | 무엇을 하다가 | 기대 결과 | 실제 결과 |
|---|---|---|---|---|---|
| DEF-R007-001 | 중 | 17단계 | 결재문서 작성 창이 다 그려질 때까지 기다린다 → 상단 버튼을 확인한다 | [미리보기] [보관] [상신] 버튼이 보인다 | expect(locator).toBeVisible() failed  Locator: locator('role=button[name="상신"]').first() Expected: visible Timeout: 15000ms Error: element(s |
| DEF-R007-002 | 중 | 18단계 | 결재문서 작성 창이 다 그려질 때까지 기다린다 → 화면 요소가 보이는지 확인한다 | 'text=기안부서' 이(가) 화면에 보인다 | expect(locator).toBeVisible() failed  Locator: locator('text=기안부서').first() Expected: visible Timeout: 15000ms Error: element(s) not found |
| DEF-R007-003 | 중 | 21단계 | 결재문서 작성 창이 다 그려질 때까지 기다린다 → [후속검증] 결재창 본문에 보고서명 값이 들어갔는지 확인한다 | 본문에 '2026년 12월 주간 업무 보고' 가 보인다 | expect(locator).toContainText(expected) failed  Locator: locator('iframe#editorView_UBAP001').contentFrame().locator('iframe#dzeditor_0').co |
| DEF-R007-004 | 상 | 22단계 | 결재문서 작성 창이 다 그려질 때까지 기다린다 → 작성 창 접근성(레이블·버튼 이름)을 점검한다 | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | 접근성 위반(critical/serious) 5건: autocomplete-valid(serious,4): autocomplete attribute must be used correctly; button-name(critical,12): Buttons |

## 2. 재현 환경
| 항목 | 내용 |
|---|---|
| 시나리오 | [TS-EA-103 양식 선택 시 기안 작성 창 열림 및 기본값](../../../02_테스트시나리오/B_결재작성/TS-EA-103_양식선택시기안작성창열림및기본값.md) (v1.5) |
| 화면 | SCR-03 기안 작성 창(팝업, uc-dev /#/popup) |
| 사용자 역할 | 기안자 |
| 브라우저 | chromium-1920 (Playwright 1.66.0) |
| 해상도 | 1920×1080 |
| 수행 일시 | 2026-12-17 17:22 |
| 수행 기록 | [R007_20261217_1722/수행기록.md](../../../03_테스트수행/수행이력/R007_20261217_1722/수행기록.md) |

## 3. 사용자 수행 흐름 (시작 → 결함 발생)
빨간 단계에서 결함이 발생했습니다.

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
  N5["5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다"]
  N4 --> N5
  N6["6. 양식명 검색창에 '보고서'를 입력한다"]
  N5 --> N6
  N7["7. [검색]을 누른다"]
  N6 --> N7
  N8["8. 공용 › '보고서' 양식을 누른다"]
  N7 --> N8
  N9["9. 신청정보 입력 화면이 다 그려질 때까지 기다린다"]
  N8 --> N9
  N10["10. [입력값][유효값] 계획에서 정의한 제목을 입력한다"]
  N9 --> N10
  N11{{"11. 제목 = 정의한 제목"}}
  N10 --> N11
  N12["12. [입력값][유효값] 보고서명에 정의값을 입력한다"]
  N11 --> N12
  N13{{"13. 보고서명 = '2026년 12월 주간 업무 보고'"}}
  N12 --> N13
  N14["14. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)"]
  N13 --> N14
  N15["15. [결재상신]을 누른다"]
  N14 --> N15
  N16["16. 결재문서 작성 창이 다 그려질 때까지 기다린다"]
  N15 --> N16
  N17{{"17. [미리보기] [보관] [상신] 버튼이 보인다"}}
  N16 --> N17
  N18{{"18. 'text=기안부서' 이(가) 화면에 보인다"}}
  N17 --> N18
  N19[/"19. 자동 입력된 기안일시·기안부서·기안자·TEL 을 확인한다"/]
  N18 --> N19
  N20{{"20. 결재창 제목 = 정의한 제목"}}
  N19 --> N20
  N21{{"21. 본문에 '2026년 12월 주간 업무 보고' 가 보인다"}}
  N20 --> N21
  N22{{"22. 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA)"}}
  N21 --> N22
  N23{{"23. 글자가 잘린 버튼·라벨·제목이 없다"}}
  N22 --> N23
  N24["24. 화면을 캡처한다 (증적)"]
  N23 --> N24
  N25["25. 작성 창을 상신하지 않고 닫는다"]
  N24 --> N25
  N26["26. 좌측 메뉴 '상신/보관함' 이 접혀 있으면 펼친다"]
  N25 --> N26
  N27["27. 좌측 메뉴 '임시보관문서' 를 누른다"]
  N26 --> N27
  N28["28. 목록 조회를 기다린다"]
  N27 --> N28
  N29{{"29. 이번 테스트 제목의 문서 0건 (상신하지 않고 닫아 문서가 생기지 않음)"}}
  N28 --> N29
  N30["30. 좌측 메뉴 '상신문서' 를 누른다"]
  N29 --> N30
  N31["31. 목록 조회를 기다린다"]
  N30 --> N31
  N32{{"32. 이번 테스트 제목의 문서 0건"}}
  N31 --> N32
  N33["33. 화면을 캡처한다 (증적)"]
  N32 --> N33
  E(["종료"])
  N33 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N11,N13,N20,N23,N29,N32 chk;
  class N17,N18,N21,N22 fail;
```

## 4. 단계별 수행 내역
| No | 사용자 행동 | 입력 데이터 | 기대 결과 | 실제 결과 | 판정 | 소요 |
|---|---|---|---|---|---|---|
| 1 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | 기대대로 동작 | ✅ | 5.3s |
| 2 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 11.6s |
| 3 | 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (팝업이 없으면 건너뜀) | 기대대로 동작 | ✅ | 0.4s |
| 4 | 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음) | - | '결재 지원' 화면(신청서 양식 선택)이 열린다 | 기대대로 동작 | ✅ | 0.3s |
| 5 | '신청서 양식 선택' 검색창이 보일 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 1.3s |
| 6 | 양식명 검색창에 '보고서'를 입력한다 | 보고서 | 입력한 값이 입력란에 표시된다 | 기대대로 동작 | ✅ | 0.5s |
| 7 | [검색]을 누른다 | - | 검색한 양식이 트리에 보인다 | 기대대로 동작 | ✅ | 0.8s |
| 8 | 공용 › '보고서' 양식을 누른다 | - | 오른쪽에 신청정보 입력 화면이 열린다 (작성부서·작성자·작성일 자동 표시) | 기대대로 동작 | ✅ | 0.2s |
| 9 | 신청정보 입력 화면이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 0.1s |
| 10 | [입력값][유효값] 계획에서 정의한 제목을 입력한다 | [TS-103] ${NOW} 보고서 입력값테스트 | 입력한 제목이 보인다 | 기대대로 동작 | ✅ | 0.7s |
| 11 | [입력값][유효값] 제목 입력값을 확인한다 | - | 제목 = 정의한 제목 | 기대대로 동작 | ✅ | 0.6s |
| 12 | [입력값][유효값] 보고서명에 정의값을 입력한다 | 2026년 12월 주간 업무 보고 | 입력한 값이 칸에 들어간다 | 기대대로 동작 | ✅ | 0.7s |
| 13 | [입력값][유효값] 보고서명 입력값을 확인한다 | - | 보고서명 = '2026년 12월 주간 업무 보고' | 기대대로 동작 | ✅ | 0.1s |
| 14 | 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘) | - | - | 기대대로 동작 | ✅ | 3.1s |
| 15 | [결재상신]을 누른다 | - | 결재문서 작성 창(새 창)이 열린다 | 기대대로 동작 | ✅ | 2.2s |
| 16 | 결재문서 작성 창이 다 그려질 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 7.4s |
| 17 | 상단 버튼을 확인한다 | - | [미리보기] [보관] [상신] 버튼이 보인다 | **expect(locator).toBeVisible() failed  Locator: locator('role=button[name="상신"]').first() Expected: visible Timeout: 15000ms Error: element(s) not found** | ❌ | 15.1s |
| 18 | 화면 요소가 보이는지 확인한다 | - | 'text=기안부서' 이(가) 화면에 보인다 | **expect(locator).toBeVisible() failed  Locator: locator('text=기안부서').first() Expected: visible Timeout: 15000ms Error: element(s) not found** | ❌ | 15.1s |
| 19 | 자동 입력된 기안일시·기안부서·기안자·TEL 을 확인한다 | - | 기안일시 = 오늘 날짜, 기안부서·기안자 = 로그인 사용자 정보가 미리 채워져 있다 | 평가자 확인 필요 | 🧑 | - |
| 20 | [후속검증] 결재창 제목이 정의한 제목과 같은지 확인한다 | - | 결재창 제목 = 정의한 제목 | 기대대로 동작 | ✅ | 0.0s |
| 21 | [후속검증] 결재창 본문에 보고서명 값이 들어갔는지 확인한다 | - | 본문에 '2026년 12월 주간 업무 보고' 가 보인다 | **expect(locator).toContainText(expected) failed  Locator: locator('iframe#editorView_UBAP001').contentFrame().locator('iframe#dzeditor_0').contentFrame().locator** | ❌ | 15.1s |
| 22 | 작성 창 접근성(레이블·버튼 이름)을 점검한다 | - | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) | **접근성 위반(critical/serious) 5건: autocomplete-valid(serious,4): autocomplete attribute must be used correctly; button-name(critical,12): Buttons must have discernib** | ❌ | 3.2s |
| 23 | 글자 잘림을 확인한다 | - | 글자가 잘린 버튼·라벨·제목이 없다 | 기대대로 동작 | ✅ | 0.0s |
| 24 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |
| 25 | 작성 창을 상신하지 않고 닫는다 | - | 신청서 입력 화면으로 돌아간다 | 기대대로 동작 | ✅ | 0.1s |
| 26 | 좌측 메뉴 '상신/보관함' 이 접혀 있으면 펼친다 | - | 하위 메뉴가 보인다 (펼쳐져 있으면 건너뜀) | 기대대로 동작 | ✅ | 0.3s |
| 27 | 좌측 메뉴 '임시보관문서' 를 누른다 | - | '임시보관문서' 목록이 열린다 | 기대대로 동작 | ✅ | 0.5s |
| 28 | 목록 조회를 기다린다 | - | - | 기대대로 동작 | ✅ | 3.1s |
| 29 | [후속검증][데이터] 임시보관문서에 이번 테스트 제목의 문서가 없는지 확인한다 | - | 이번 테스트 제목의 문서 0건 (상신하지 않고 닫아 문서가 생기지 않음) | 기대대로 동작 | ✅ | 0.0s |
| 30 | 좌측 메뉴 '상신문서' 를 누른다 | - | '상신문서' 목록이 열린다 | 기대대로 동작 | ✅ | 0.2s |
| 31 | 목록 조회를 기다린다 | - | - | 기대대로 동작 | ✅ | 3.1s |
| 32 | [후속검증][데이터] 상신문서에 이번 테스트 제목의 문서가 없는지 확인한다 | - | 이번 테스트 제목의 문서 0건 | 기대대로 동작 | ✅ | 0.1s |
| 33 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.2s |

## 5. 결함 상세 및 조치 요청

### DEF-R007-001 [중] 상단 버튼을 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | UX-E-03 |
| 발생 단계 | 17단계 (expectVisible) |
| 발생 화면 | `https://uc-dev.intermico.com/#/popup?callComp=UBAP001&docID=2596&approkey=UB_373def7ccfff4198b64be637804c8d83&formId=308&MicroModuleCode=eap&docAuth=0` |
| **기대 결과** | [미리보기] [보관] [상신] 버튼이 보인다 |
| **실제 결과** | expect(locator).toBeVisible() failed  Locator: locator('role=button[name="상신"]').first() Expected: visible Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음)
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 '보고서'를 입력한다 — 입력: `보고서`
7. [검색]을 누른다
8. 공용 › '보고서' 양식을 누른다
9. 신청정보 입력 화면이 다 그려질 때까지 기다린다
10. [입력값][유효값] 계획에서 정의한 제목을 입력한다 — 입력: `[TS-103] ${NOW} 보고서 입력값테스트`
11. [입력값][유효값] 제목 입력값을 확인한다
12. [입력값][유효값] 보고서명에 정의값을 입력한다 — 입력: `2026년 12월 주간 업무 보고`
13. [입력값][유효값] 보고서명 입력값을 확인한다
14. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)
15. [결재상신]을 누른다
16. 결재문서 작성 창이 다 그려질 때까지 기다린다
17. 상단 버튼을 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toBeVisible() failed  Locator: locator('role=button[name="상신"]').first() Expected: visible Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R007-001](증적/R007_DEF-R007-001_step17.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R007-002 [중] 화면 요소가 보이는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | UX-F-06 |
| 발생 단계 | 18단계 (expectVisible) |
| 발생 화면 | `https://uc-dev.intermico.com/#/popup?callComp=UBAP001&docID=2596&approkey=UB_373def7ccfff4198b64be637804c8d83&formId=308&MicroModuleCode=eap&docAuth=0` |
| **기대 결과** | 'text=기안부서' 이(가) 화면에 보인다 |
| **실제 결과** | expect(locator).toBeVisible() failed  Locator: locator('text=기안부서').first() Expected: visible Timeout: 15000ms Error: element(s) not found |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음)
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 '보고서'를 입력한다 — 입력: `보고서`
7. [검색]을 누른다
8. 공용 › '보고서' 양식을 누른다
9. 신청정보 입력 화면이 다 그려질 때까지 기다린다
10. [입력값][유효값] 계획에서 정의한 제목을 입력한다 — 입력: `[TS-103] ${NOW} 보고서 입력값테스트`
11. [입력값][유효값] 제목 입력값을 확인한다
12. [입력값][유효값] 보고서명에 정의값을 입력한다 — 입력: `2026년 12월 주간 업무 보고`
13. [입력값][유효값] 보고서명 입력값을 확인한다
14. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)
15. [결재상신]을 누른다
16. 결재문서 작성 창이 다 그려질 때까지 기다린다
17. 상단 버튼을 확인한다
18. 화면 요소가 보이는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toBeVisible() failed  Locator: locator('text=기안부서').first() Expected: visible Timeout: 15000ms Error: element(s) not found
```
</details>

**증적 캡처**

![DEF-R007-002](증적/R007_DEF-R007-002_step18.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R007-003 [중] [후속검증] 결재창 본문에 보고서명 값이 들어갔는지 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | UX-F-13 |
| 발생 단계 | 21단계 (expectText) |
| 발생 화면 | `https://uc-dev.intermico.com/#/popup?callComp=UBAP001&docID=2596&approkey=UB_373def7ccfff4198b64be637804c8d83&formId=308&MicroModuleCode=eap&docAuth=0` |
| **기대 결과** | 본문에 '2026년 12월 주간 업무 보고' 가 보인다 |
| **실제 결과** | expect(locator).toContainText(expected) failed  Locator: locator('iframe#editorView_UBAP001').contentFrame().locator('iframe#dzeditor_0').contentFrame().locator('body').first() Expected substring: "2026년 12월 주간 업무 보고" Received string:    "" Timeout: 15000ms |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음)
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 '보고서'를 입력한다 — 입력: `보고서`
7. [검색]을 누른다
8. 공용 › '보고서' 양식을 누른다
9. 신청정보 입력 화면이 다 그려질 때까지 기다린다
10. [입력값][유효값] 계획에서 정의한 제목을 입력한다 — 입력: `[TS-103] ${NOW} 보고서 입력값테스트`
11. [입력값][유효값] 제목 입력값을 확인한다
12. [입력값][유효값] 보고서명에 정의값을 입력한다 — 입력: `2026년 12월 주간 업무 보고`
13. [입력값][유효값] 보고서명 입력값을 확인한다
14. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)
15. [결재상신]을 누른다
16. 결재문서 작성 창이 다 그려질 때까지 기다린다
17. 상단 버튼을 확인한다
18. 화면 요소가 보이는지 확인한다
19. 자동 입력된 기안일시·기안부서·기안자·TEL 을 확인한다
20. [후속검증] 결재창 제목이 정의한 제목과 같은지 확인한다
21. [후속검증] 결재창 본문에 보고서명 값이 들어갔는지 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
expect(locator).toContainText(expected) failed  Locator: locator('iframe#editorView_UBAP001').contentFrame().locator('iframe#dzeditor_0').contentFrame().locator('body').first() Expected substring: "2026년 12월 주간 업무 보고" Received string:    "" Timeout: 15000ms
```
</details>

**증적 캡처**

![DEF-R007-003](증적/R007_DEF-R007-003_step21.png)

**개발자 조치 요청**
- 화면 표시 값/상태가 기대 결과와 다름 → 기능 또는 표시 로직 확인
- 기대 결과가 업무 규칙과 다르다면(시나리오 오류) 테스트팀에 회신

---

### DEF-R007-004 [상] 작성 창 접근성(레이블·버튼 이름)을 점검한다

| 구분 | 내용 |
|---|---|
| 표준항목 | UX-A-10 |
| 발생 단계 | 22단계 (a11y) |
| 발생 화면 | `https://uc-dev.intermico.com/#/popup?callComp=UBAP001&docID=2596&approkey=UB_373def7ccfff4198b64be637804c8d83&formId=308&MicroModuleCode=eap&docAuth=0` |
| **기대 결과** | 접근성 심각 위반(critical·serious) 0건 (WCAG 2.2 AA) |
| **실제 결과** | 접근성 위반(critical/serious) 5건: autocomplete-valid(serious,4): autocomplete attribute must be used correctly; button-name(critical,12): Buttons must have discernible text; color-contrast(serious,11): Elements must meet minimum color contrast ratio thresholds; frame-title(serious,1): Frames must have an |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업(ERP공지/회사공지)이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '결재 지원' 을 누른다 ([결재작성] 버튼은 쓰지 않음)
5. '신청서 양식 선택' 검색창이 보일 때까지 기다린다
6. 양식명 검색창에 '보고서'를 입력한다 — 입력: `보고서`
7. [검색]을 누른다
8. 공용 › '보고서' 양식을 누른다
9. 신청정보 입력 화면이 다 그려질 때까지 기다린다
10. [입력값][유효값] 계획에서 정의한 제목을 입력한다 — 입력: `[TS-103] ${NOW} 보고서 입력값테스트`
11. [입력값][유효값] 제목 입력값을 확인한다
12. [입력값][유효값] 보고서명에 정의값을 입력한다 — 입력: `2026년 12월 주간 업무 보고`
13. [입력값][유효값] 보고서명 입력값을 확인한다
14. 본문 편집기 로딩을 기다린다 (로딩 전 [결재상신] 시 안내 문구로 막힘)
15. [결재상신]을 누른다
16. 결재문서 작성 창이 다 그려질 때까지 기다린다
17. 상단 버튼을 확인한다
18. 화면 요소가 보이는지 확인한다
19. 자동 입력된 기안일시·기안부서·기안자·TEL 을 확인한다
20. [후속검증] 결재창 제목이 정의한 제목과 같은지 확인한다
21. [후속검증] 결재창 본문에 보고서명 값이 들어갔는지 확인한다
22. 작성 창 접근성(레이블·버튼 이름)을 점검한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
접근성 위반(critical/serious) 5건: autocomplete-valid(serious,4): autocomplete attribute must be used correctly; button-name(critical,12): Buttons must have discernible text; color-contrast(serious,11): Elements must meet minimum color contrast ratio thresholds; frame-title(serious,1): Frames must have an accessible name; label(critical,8): Form elements must have labels
```
</details>

**증적 캡처**

![DEF-R007-004](증적/R007_DEF-R007-004_step22.png)

**개발자 조치 요청**
- `autocomplete-valid`: 규칙 설명(https://dequeuniversity.com/rules/axe/) 참고해 수정
- `button-name`: 아이콘 버튼에 보이는 텍스트 또는 aria-label 제공
- `color-contrast`: 글자색과 배경색의 명도 대비를 4.5:1 이상(18pt 이상 큰 글자는 3:1)으로 조정
- `frame-title`: iframe 에 title 속성 제공
- `label`: 입력 필드에 <label for> 또는 aria-label 연결


## 6. 조치 후 확인 방법
1. 개발자가 조치하고 아래 처리 이력에 "조치완료" 를 기록합니다.
2. 테스트 담당(에이전트)이 재테스트합니다: `npm run round -- --cases TS-EA-103`
   (기본 회차 실행에도 직전 실패 케이스라 자동 포함됩니다)
3. 판정 기준: 위 기대 결과가 모두 충족되면 PASS → 케이스 이력에 "조치 확인" 으로 남습니다.
4. 결함이 아니라 **시나리오 기대값 오류**로 판단되면 시나리오를 수정하고 version·변경이력을 갱신한 뒤 재수행합니다.

## 7. 처리 이력
| 일자 | 상태 | 담당 | 내용 |
|---|---|---|---|
| 2026-12-17 | 신규 | 테스트(에이전트) | R007 회차에서 발견 |
| | 확인 | | |
| | 조치완료 | | |
| | 재테스트 완료 | | |
