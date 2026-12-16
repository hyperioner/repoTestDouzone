import { ENV } from '../src/env.js';
const menus = ['결재대기', '결재진행', '반려문서함', '결재', '승인', '상신', '문서삭제', '로그아웃', '기안작성', '임시저장함', '일괄결재'];
const ok = (t: string) => !ENV.exploreDeny.includes(t) && !ENV.exploreDenyContains.some((d) => t.includes(d));
console.log(menus.map((t) => `${t}:${ok(t) ? '탐색' : '차단'}`).join(', '));
