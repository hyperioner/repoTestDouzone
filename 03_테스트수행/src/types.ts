export interface FrameInventory {
  frameUrl: string;
  frameName: string;
  title: string;
  lang: string;
  headings: string[];
  buttons: string[];
  inputs: { tag: string; type: string; name: string; label: string; required: boolean; readonly: boolean }[];
  grids: { headers: string[]; rows: number }[];
  tabs: string[];
  overflowTexts: string[];
  iframes: string[];
  hScroll: boolean;
}

export interface ScreenInventory {
  id: string;
  menu: string;
  url: string;
  capturedAt: string;
  loadMs: number;
  screenshot: string;
  frames: FrameInventory[];
  consoleErrors: string[];
  failedResponses: string[];
  a11y: { critical: number; serious: number; moderate: number; minor: number; rules: string[] };
}

/** 실행 시나리오(MD) 한 단계 */
export interface Step {
  action: string;
  target?: string;
  value?: string;
  name?: string;
  frame?: string;
  std?: string;
  desc?: string;
  timeout?: number;
  optional?: boolean;
  /** 이 선택자가 이미 보이면 단계를 건너뜀 */
  skipIf?: string;
  /** 사람이 읽는 입력 데이터 설명 (없으면 value 사용) */
  input?: string;
  /** 사람이 읽는 기대 결과(출력). 없으면 action 으로 자동 서술 */
  expect?: string;
  [k: string]: unknown;
}

export interface Scenario {
  file: string;
  meta: {
    id: string;
    title: string;
    screen?: string;
    priority?: 'High' | 'Medium' | 'Low';
    tags?: string[];
    std_items?: string[];
    data_change?: boolean;
    viewport?: { width: number; height: number };
    /** 영역 폴더명 (A_전자결재홈 …) */
    area?: string;
    /** 수행방식: 자동 | 반자동 | 수동 (수동은 실행기가 건너뜀) */
    type?: '자동' | '반자동' | '수동';
    /** draft = 셀렉터 미확정(실행 제외), ready = 실행 가능 */
    status?: 'draft' | 'ready';
    /** 시나리오 버전. 단계·판정이 바뀌면 올리고 변경이력에 기록 */
    version?: string | number;
    /** 사용자 역할 (기안자/결재자 …) */
    actor?: string;
    /** 실행 브라우저: 기본 chromium, msedge 지정 시 Edge 로 실행 (UX-C-01) */
    browser?: 'chromium' | 'msedge';
    /** 업무테스트: 업무프로세스 ID (BP02 …) — 06_통합관리 추적성에 사용 */
    process?: string;
    /** 업무테스트: 정상 | 예외 | 고의오류 */
    case_type?: '정상' | '예외' | '고의오류';
    /** 확장테스트: 대상 결재양식명 (결재작성 > 전체 양식) */
    form?: string;
    /** 확장테스트: 결재 흐름 변형 (승인·반려재상신·합의·병렬·참조·수신·회람 …) */
    flow?: string;
    /** 확장테스트: 신청서 양식 그룹 (결재 지원 > 신청서 양식 선택: 공용 · 미코 · 미코파워 · 현대중공업파워시스템 …) */
    form_group?: string;
    /** UC단위테스트: 보고용 시트의 원본 행 (No · 업무구분 · Level1~4 · 문의처) */
    uc?: { no: number; biz?: string; l1?: string; l2?: string; l3?: string; l4?: string; contact?: string };
    /** 담당자 — 사용자가 지정한 경우에만 기록 */
    owner?: string;
    /** UI/UX 시나리오 중 이 업무테스트와 함께 보는 케이스 */
    related?: string[];
  };
  steps: Step[];
}
