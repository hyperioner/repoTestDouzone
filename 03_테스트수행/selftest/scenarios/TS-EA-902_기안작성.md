---
id: TS-EA-902
title: 셀프테스트 기안작성 필수값
screen: SCR-EA-902
priority: High
tags: [selftest]
std_items: [UX-N-01, UX-F-01, UX-L-03]
---
# 셀프테스트: 기안작성

## 실행 단계
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
  - action: clickText
    target: 기안작성
    std: UX-N-01
  - action: expectVisible
    target: '#title'
  - action: expectDialog
    target: '#save'
    value: accept
    text: 제목을 입력
    std: UX-F-01
  - action: noOverflow
    target: 'main span, button'
    std: UX-L-03
```
