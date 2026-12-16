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
  };
  steps: Step[];
}
