---
id: TS-EA-904
title: 셀프테스트 상신(데이터 변경)
screen: SCR-EA-902
priority: Low
tags: [selftest]
std_items: [UX-E-06]
data_change: true
---
## 실행 단계
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
    std: UX-E-06
```
