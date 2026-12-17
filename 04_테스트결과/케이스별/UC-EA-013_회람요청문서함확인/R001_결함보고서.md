# 🐞 결함보고서 — UC-EA-013 회람요청문서 함 확인

> **회차 R001** · 2026-12-17 13:04 · 시나리오 v1.0 · 결함 **2건** (상 0 / 중 0 / 하 2) · 상태 **신규**

## 1. 한눈에 보기
| 결함ID | 심각도 | 단계 | 무엇을 하다가 | 기대 결과 | 실제 결과 |
|---|---|---|---|---|---|
| DEF-R001-009 | 하 | 9단계 | 화면을 캡처한다 (증적) → 화면 스크립트 오류를 확인한다 | 화면 스크립트 오류(콘솔 오류)가 없다 | 콘솔 오류 4건: Permissions policy violation: unload is not allowed in this document. \| Failed to load resource: the server responded with a statu |
| DEF-R001-010 | 하 | 10단계 | 화면을 캡처한다 (증적) → 서버 응답 오류를 확인한다 | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | HTTP 4xx/5xx 1건: 404 https://azalea-dev.intermico.com/gw/derp/checkUser.do?userid=jwjung&comcode=4200&_=1797480454645 |

## 2. 재현 환경
| 항목 | 내용 |
|---|---|
| 시나리오 | [UC-EA-013 회람요청문서 함 확인](../../../02_테스트시나리오/UC_단위테스트/02_상신·보관함/UC-EA-013_회람요청문서함확인.md) (v1.0) |
| 화면 | SCR-13 회람요청문서 |
| 사용자 역할 | 담당자 (회차에서 사용자가 지정) |
| 브라우저 | chromium-1920 (Playwright 1.66.0) |
| 해상도 | 1920×1080 |
| 수행 일시 | 2026-12-17 13:04 |
| 수행 기록 | [R001_20261217_1304/수행기록.md](../../../03_테스트수행/수행이력/R001_20261217_1304/수행기록.md) |

## 3. 사용자 수행 흐름 (시작 → 결함 발생)
빨간 단계에서 결함이 발생했습니다.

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
  N9{{"9. 화면 스크립트 오류(콘솔 오류)가 없다"}}
  N8 --> N9
  N10{{"10. 서버 오류 응답(HTTP 4xx/5xx)이 없다"}}
  N9 --> N10
  E(["종료"])
  N10 --> E
  classDef fail fill:#ffd6d6,stroke:#c00,color:#900;
  classDef chk fill:#eef6ff,stroke:#4a7;
  class N6 chk;
  class N9,N10 fail;
```

## 4. 단계별 수행 내역
| No | 사용자 행동 | 입력 데이터 | 기대 결과 | 실제 결과 | 판정 | 소요 |
|---|---|---|---|---|---|---|
| 1 | 로그인된 상태로 전자결재 화면에 접속한다 | - | 전자결재 화면(결재 HOME)이 열린다 | 기대대로 동작 | ✅ | 7.6s |
| 2 | 좌측 전자결재 메뉴가 표시될 때까지 기다린다 | - | 요소가 표시된다 | 기대대로 동작 | ✅ | 13.0s |
| 3 | 공지 팝업이 뜨면 [닫기]를 누른다 | - | 공지 팝업이 닫힌다 (없으면 건너뜀) | 기대대로 동작 | ✅ | 0.4s |
| 4 | 좌측 메뉴 '상신/보관함' 를 눌러 펼친다 | - | 클릭한 기능이 동작한다 | 기대대로 동작 | ✅ | 0.3s |
| 5 | 좌측 메뉴 '회람요청문서' 를 누른다 | - | '회람요청문서' 화면으로 이동한다 | 기대대로 동작 | ✅ | 0.5s |
| 6 | 화면 제목을 확인한다 | - | '회람요청문서' 목록이 표시된다 | 기대대로 동작 | ✅ | 0.3s |
| 7 | 화면을 캡처한다 (증적) | - | - | 기대대로 동작 | ✅ | 0.3s |
| 8 | [시트 1] 회람요청문서 함의 전자결재 문서가 정상적으로 조회 되고 클릭 했을 경우 정상적으로 팝업되어 표시 되는지 확인 한다. | - | 시트 기대값대로 동작한다 (담당자 판정) | 평가자 확인 필요 | 🧑 | 0.0s |
| 9 | 화면 스크립트 오류를 확인한다 | - | 화면 스크립트 오류(콘솔 오류)가 없다 | **콘솔 오류 4건: Permissions policy violation: unload is not allowed in this document. \| Failed to load resource: the server responded with a status of 404 (Not Found)** | ❌ | 0.0s |
| 10 | 서버 응답 오류를 확인한다 | - | 서버 오류 응답(HTTP 4xx/5xx)이 없다 | **HTTP 4xx/5xx 1건: 404 https://azalea-dev.intermico.com/gw/derp/checkUser.do?userid=jwjung&comcode=4200&_=1797480454645** | ❌ | - |

## 5. 결함 상세 및 조치 요청

### DEF-R001-009 [하] 화면 스크립트 오류를 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 9단계 (noConsoleErrors) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 화면 스크립트 오류(콘솔 오류)가 없다 |
| **실제 결과** | 콘솔 오류 4건: Permissions policy violation: unload is not allowed in this document. \| Failed to load resource: the server responded with a status of 404 (Not Found) \| pageerror: Cannot read properties of null (reading 'refreshCount') \| pageerror: Cannot read properties of null (reading 'refreshCount') |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다
5. 좌측 메뉴 '회람요청문서' 를 누른다
6. 화면 제목을 확인한다
7. 화면을 캡처한다 (증적)
8. [시트 1] 회람요청문서 함의 전자결재 문서가 정상적으로 조회 되고 클릭 했을 경우 정상적으로 팝업되어 표시 되는지 확인 한다.
9. 화면 스크립트 오류를 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
콘솔 오류 4건: Permissions policy violation: unload is not allowed in this document. | Failed to load resource: the server responded with a status of 404 (Not Found) | pageerror: Cannot read properties of null (reading 'refreshCount') | pageerror: Cannot read properties of null (reading 'refreshCount')
```
</details>

**증적 캡처**

![DEF-R001-009](증적/R001_DEF-R001-009_step9.png)

**개발자 조치 요청**
- 아래 오류 원문의 스크립트 예외를 수정
- 외부 리소스(이미지·스크립트) 누락이면 경로 수정

---

### DEF-R001-010 [하] 서버 응답 오류를 확인한다

| 구분 | 내용 |
|---|---|
| 표준항목 | - |
| 발생 단계 | 10단계 (noFailedResponses) |
| 발생 화면 | `https://azalea-dev.intermico.com/UB/UB` |
| **기대 결과** | 서버 오류 응답(HTTP 4xx/5xx)이 없다 |
| **실제 결과** | HTTP 4xx/5xx 1건: 404 https://azalea-dev.intermico.com/gw/derp/checkUser.do?userid=jwjung&comcode=4200&_=1797480454645 |

**재현 절차 (사용자 관점)**
1. 로그인된 상태로 전자결재 화면에 접속한다
2. 좌측 전자결재 메뉴가 표시될 때까지 기다린다
3. 공지 팝업이 뜨면 [닫기]를 누른다
4. 좌측 메뉴 '상신/보관함' 를 눌러 펼친다
5. 좌측 메뉴 '회람요청문서' 를 누른다
6. 화면 제목을 확인한다
7. 화면을 캡처한다 (증적)
8. [시트 1] 회람요청문서 함의 전자결재 문서가 정상적으로 조회 되고 클릭 했을 경우 정상적으로 팝업되어 표시 되는지 확인 한다.
9. 화면 스크립트 오류를 확인한다
10. 서버 응답 오류를 확인한다  ← **결함 발생**

<details><summary>오류 원문</summary>

```text
HTTP 4xx/5xx 1건: 404 https://azalea-dev.intermico.com/gw/derp/checkUser.do?userid=jwjung&comcode=4200&_=1797480454645
```
</details>

**증적 캡처**

![DEF-R001-010](증적/R001_DEF-R001-010_step10.png)

**개발자 조치 요청**
- 실패한 요청 URL 의 서버 로그를 확인해 4xx(권한·경로)/5xx(서버 오류) 원인 수정


## 6. 조치 후 확인 방법
1. 개발자가 조치하고 아래 처리 이력에 "조치완료" 를 기록합니다.
2. 테스트 담당(에이전트)이 재테스트합니다: `npm run round -- --cases UC-EA-013`
   (기본 회차 실행에도 직전 실패 케이스라 자동 포함됩니다)
3. 판정 기준: 위 기대 결과가 모두 충족되면 PASS → 케이스 이력에 "조치 확인" 으로 남습니다.
4. 결함이 아니라 **시나리오 기대값 오류**로 판단되면 시나리오를 수정하고 version·변경이력을 갱신한 뒤 재수행합니다.

## 7. 처리 이력
| 일자 | 상태 | 담당 | 내용 |
|---|---|---|---|
| 2026-12-17 | 신규 | 테스트(에이전트) | R001 회차에서 발견 |
| | 확인 | | |
| | 조치완료 | | |
| | 재테스트 완료 | | |
