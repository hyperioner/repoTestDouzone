---
id: TS-EA-901
title: 셀프테스트 결재대기 목록
screen: SCR-EA-901
priority: High
tags: [smoke, selftest]
std_items: [UX-N-01, UX-P-01, UX-E-01, UX-E-02, UX-E-07, UX-A-15, UX-P-04, UX-L-02]
---
# 셀프테스트: 결재대기 (결함 3건 기대: 콘솔오류, 접근성, )

## 실행 단계
```yaml
steps:
  - action: goto
    target: '${EA_URL}'
    std: UX-N-01
  - action: perf
    target: '#grid'
    std: UX-P-01
    desc: 목록 로딩
  - action: expectCount
    target: '#grid tbody tr'
    value: '>=3'
    std: UX-E-01
  - action: fill
    target: '#q'
    value: 구매
  - action: click
    target: '#search'
  - action: expectCount
    target: '#grid tbody tr:visible'
    value: '1'
    std: UX-E-02
    desc: 검색 결과 1건
  - action: fill
    target: '#q'
    value: ''
  - action: click
    target: '#search'
  - action: popup
    target: '#doc1'
    std: UX-N-05
  - action: expectTitle
    value: 'EA-001'
    std: UX-E-07
  - action: closePopup
  - action: noConsoleErrors
    std: UX-P-04
  - action: a11y
    std: UX-A-15
  - action: keyboardTab
    value: 5
    reach: [조회]
    std: UX-A-05
  - action: visual
    name: selftest-wait
    std: UX-L-02
```
