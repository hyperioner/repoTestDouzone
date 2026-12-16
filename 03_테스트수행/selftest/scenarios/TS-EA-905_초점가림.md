---
id: TS-EA-905
title: 셀프테스트 초점 가림(UX-A-18)
screen: SCR-EA-905
priority: Low
tags: [selftest]
std_items: [UX-A-18]
---
## 실행 단계
```yaml
steps:
  - action: goto
    target: '${FOCUS_URL}'
  - action: keyboardTab
    value: 2
    reach: [보이는버튼]
    requireNotObscured: true
    std: UX-A-18
```
