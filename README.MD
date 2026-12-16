# TestDouzone — 더존ERP 전자결재 UI/UX 테스트 자동화

https://github.com/hyperioner/repoTestDouzone.git

## 폴더 구조
| 폴더 | 내용 |
|---|---|
| [00_명령프롬프트](00_명령프롬프트/) | 작업 지시 |
| [01_테스트계획](01_테스트계획/) | 계획서, 표준테스트항목(61개), 업무정의서(탐색으로 생성), 템플릿 T01~T05, 검증이력·고도화 |
| [02_테스트시나리오](02_테스트시나리오/) | 01_업무시나리오(사람용) / 02_실행시나리오(에이전트·실행기용 MD) |
| [03_테스트수행](03_테스트수행/) | Playwright 자동화 프로젝트 (로그인 세션, 탐색기, 실행기, 리포트) |
| [04_테스트결과](04_테스트결과/) | 01_결과서 / 02_결함내역 / 03_증적 |

## 빠른 시작
```powershell
cd 03_테스트수행
npm install; npx playwright install chromium
npm run selftest            # 프레임워크 자가 점검 (모의 화면, 실패 = 심어둔 결함 검출 = 정상)
copy config\.env.example config\.env   # 접속 정보 입력
npm run auth:manual         # 브라우저에서 로그인 → 전자결재까지 이동 후 Enter
npm run explore             # 전자결재 순차 탐색 → 업무정의서·시나리오 초안
npm run validate            # 실행 시나리오 형식 검사
npm test                    # 자동 실행
npm run report              # 테스트결과서·결함내역서 생성
```
자세한 절차: [테스트계획서](01_테스트계획/01_계획서/UIUX_테스트계획서.md), [03_테스트수행/README](03_테스트수행/README.md)
