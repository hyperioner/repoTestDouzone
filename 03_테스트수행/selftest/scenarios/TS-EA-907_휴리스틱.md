---
id: TS-EA-907
title: 셀프테스트 수동 평가 케이스
area: Z_셀프테스트
actor: 평가자
priority: Low
type: 수동
status: ready
version: 1.0
std_items: [UX-H-01]
---
# TS-EA-907 셀프테스트 수동 평가

## 7. 실행 단계 (자동화)
```yaml
steps:
  - action: manual
    desc: 결재 상태가 목록에서 바로 보이는지 평가한다
    expect: 상태 컬럼이 표시된다
    std: UX-H-01
```
