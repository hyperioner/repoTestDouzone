/**
 * 단일 위키 HTML 생성기 (06_통합관리)
 *
 *  - 06_통합관리 의 MD(원본)를 읽어 HTML 파일 1개(통합관리_WIKI.html)로 만든다.
 *    좌측: 목차(+검색) · 중앙: 본문(맨 위에 항상 문서 제목) · 우측: 이 문서의 구성 + 연관 페이지
 *  - 본문 위 TAG(유형 · 프로세스 · 대상화면 · 테스트시나리오)로 문서를 묶어 볼 수 있다 (태그 클릭 → 해당 태그 문서 목록)
 *  - mermaid 도식은 생성 시 SVG 로 미리 그려 넣는다 → 열람 PC 에 인터넷·라이브러리가 없어도 보인다
 *  - 이미지는 IMG/ 상대경로로 참조 → HTML 과 IMG 폴더를 함께 압축하면 그대로 공유된다
 *  - <!-- MD-ONLY --> … <!-- /MD-ONLY --> 구간(세부 인터페이스·ID·셀렉터)은 HTML 에서 뺀다
 *
 * 프런트매터(선택):
 *   title: 문서 제목            type: 유형(보고서·업무프로세스·화면·테스트설계·회차보고서·시나리오결과·템플릿·기준)
 *   process: [BP02]             screen: [SCR-04]          scenario: [BT-EA-101]
 *   related: [상대경로.md]       bp: BP02 (업무프로세스 문서)  scr: SCR-04 (화면 문서)   round: R001
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Marked, type Tokens } from 'marked';
import { load } from 'js-yaml';
import { chromium } from '@playwright/test';
import { ROOT, ensureDir } from './env.js';

export interface WikiPage {
  id: string; file: string; title: string; fm: Record<string, any>;
  body: string; html: string; text: string; toc: { level: number; id: string; text: string }[];
  links: string[]; images: string[]; diagramFirst: boolean;
}
export interface BuildOptions {
  hubDir: string;
  outFile: string;
  /** 위키에 넣을 문서 선택 (회차내보내기용). 없으면 전체 */
  filter?: (id: string, fm: Record<string, any>) => boolean;
  /** 화면 상단 제목 */
  siteTitle?: string;
  /** 시나리오 ID → 제목 (태그 이름 표시용) */
  scenarioTitles?: Record<string, string>;
  /** 내보내기 시 IMG 를 복사할 대상 폴더 (outFile 폴더) */
  copyImagesTo?: string;
  note?: string;
}

const SKIP_DIRS = new Set(['IMG', '_data', 'node_modules']);
const TAG_KINDS: [string, string][] = [['type', '유형'], ['process', '프로세스'], ['screen', '대상화면'], ['scenario', '테스트시나리오']];

/** 자연 정렬 (2.10 이 2.9 뒤에 오도록) */
const natural = (a: string, b: string) => a.localeCompare(b, 'ko', { numeric: true });

export function listHubDocs(hubDir: string): string[] {
  const out: string[] = [];
  (function walk(d: string) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => natural(x.name, y.name))) {
      if (e.name.startsWith('.')) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(p); }
      else if (e.name.endsWith('.md') && !(d === hubDir && /^README\.md$/i.test(e.name))) out.push(p);
    }
  })(hubDir);
  return out;
}

export function readFrontMatter(raw: string): { fm: Record<string, any>; body: string } {
  const t = raw.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = t.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { fm: {}, body: t };
  let fm: Record<string, any> = {};
  try { fm = (load(m[1]) as Record<string, any>) ?? {}; } catch { fm = {}; }
  return { fm, body: t.slice(m[0].length) };
}

/** MD 전용 구간 제거 — 표시는 줄 단독으로 있어야 한다 (템플릿·표 안의 예시 표기는 건드리지 않음) */
export const stripMdOnly = (s: string) => s.replace(/^[ \t]*<!--\s*MD-ONLY\s*-->[ \t]*$[\s\S]*?^[ \t]*<!--\s*\/MD-ONLY\s*-->[ \t]*$/gm, '');
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v === undefined || v === null || v === '' ? [] : [String(v)]);
const escHtml = (s: string) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'sec';
const hash = (s: string) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);

/** 문서 첫 내용 블록이 도식(mermaid·이미지)인지 — "도식을 항상 먼저 배치" 규칙 점검 */
export function startsWithDiagram(body: string): boolean {
  const lines = stripMdOnly(body).split('\n');
  for (const l of lines) {
    const t = l.trim();
    if (!t || /^#{1,3}\s/.test(t) || /^>/.test(t) || /^<!--/.test(t)) continue; // 제목·소제목·안내문·주석은 건너뜀
    return /^```mermaid/.test(t) || /^!\[/.test(t);
  }
  return false;
}

// ===================== mermaid → SVG (Playwright, 캐시) =====================
async function renderMermaid(codes: Map<string, string>): Promise<Map<string, string>> {
  const cacheDir = path.join(ROOT, '.cache', 'mermaid');
  ensureDir(cacheDir);
  const out = new Map<string, string>();
  const todo: [string, string][] = [];
  for (const [h, code] of codes) {
    const f = path.join(cacheDir, `${h}.svg`);
    if (fs.existsSync(f)) out.set(h, fs.readFileSync(f, 'utf8')); else todo.push([h, code]);
  }
  if (!todo.length) return out;
  const lib = path.join(ROOT, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js');
  if (!fs.existsSync(lib)) { for (const [h, c] of todo) out.set(h, `ERR:mermaid 라이브러리가 없습니다 (npm install). ${c.slice(0, 40)}`); return out; }
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.setContent('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body></body></html>');
    await page.addScriptTag({ path: lib });
    await page.evaluate(() => (window as any).mermaid.initialize({
      startOnLoad: false, theme: 'neutral', securityLevel: 'loose',
      fontFamily: '"Malgun Gothic","맑은 고딕","Apple SD Gothic Neo",sans-serif',
      flowchart: { htmlLabels: true, useMaxWidth: true, curve: 'basis' }, sequence: { useMaxWidth: true, mirrorActors: false }, mindmap: { useMaxWidth: true },
    }));
    for (const [h, code] of todo) {
      const svg: string = await page.evaluate(async ([id, c]) => {
        try { const r = await (window as any).mermaid.render(id, c); return r.svg as string; }
        catch (e) { document.querySelectorAll(`#d${id}, #${id}`).forEach((n) => n.remove()); return `ERR:${(e as Error).message}`; }
      }, [`m${h}`, code]);
      out.set(h, svg);
      if (!svg.startsWith('ERR:')) fs.writeFileSync(path.join(cacheDir, `${h}.svg`), svg);
    }
  } finally { await browser.close(); }
  return out;
}

// ===================== MD → 페이지 =====================
function pageIdOf(hubDir: string, file: string) { return path.relative(hubDir, file).replace(/\\/g, '/').replace(/\.md$/, ''); }

export async function buildWiki(o: BuildOptions): Promise<{ file: string; pages: number; warnings: string[]; images: string[] }> {
  const warnings: string[] = [];
  const outDir = path.dirname(o.outFile);
  const files = listHubDocs(o.hubDir);
  const all = files.map((f) => { const { fm, body } = readFrontMatter(fs.readFileSync(f, 'utf8')); return { f, id: pageIdOf(o.hubDir, f), fm, body }; });
  const chosen = all.filter((p) => !o.filter || o.filter(p.id, p.fm));
  const idByFile = new Map(chosen.map((p) => [path.resolve(p.f).toLowerCase(), p.id]));

  // 태그 이름 사전: 업무프로세스(bp)·화면(scr) 문서 제목, 시나리오 제목
  const names: Record<string, Record<string, string>> = { process: {}, screen: {}, scenario: { ...(o.scenarioTitles ?? {}) }, type: {} };
  const tagHome: Record<string, Record<string, string>> = { process: {}, screen: {}, scenario: {}, type: {} };
  for (const p of all) {
    const title = p.fm.title ?? p.body.match(/^#\s+(.+)$/m)?.[1] ?? path.basename(p.f, '.md');
    if (p.fm.bp) { names.process[p.fm.bp] = String(title).replace(/^BP\d+\s*/, ''); if (idByFile.has(path.resolve(p.f).toLowerCase())) tagHome.process[p.fm.bp] = p.id; }
    if (p.fm.scr) { names.screen[p.fm.scr] = String(title).replace(/^SCR-\d+\s*/, ''); if (idByFile.has(path.resolve(p.f).toLowerCase())) tagHome.screen[p.fm.scr] = p.id; }
  }
  const tagName = (k: string, v: string) => names[k]?.[v] ?? (k === 'type' ? v : v);

  // mermaid 수집
  const codes = new Map<string, string>();
  const MERMAID_RE = /```mermaid\n([\s\S]*?)\n```/g;
  for (const p of chosen) for (const m of stripMdOnly(p.body).matchAll(MERMAID_RE)) codes.set(hash(m[1]), m[1]);
  const svgs = await renderMermaid(codes);

  const images = new Set<string>();
  const pages: WikiPage[] = [];
  for (const p of chosen) {
    const dir = path.dirname(p.f);
    let body = stripMdOnly(p.body);
    const h1 = body.match(/^#\s+(.+)$/m);
    const title = String(p.fm.title ?? h1?.[1] ?? path.basename(p.f, '.md'));
    if (h1) body = body.replace(h1[0], ''); // 제목은 상단 제목 영역에 표시
    const diagramFirst = startsWithDiagram(body);
    if (!diagramFirst && p.fm.type !== '템플릿') warnings.push(`도식 우선 배치 아님: ${p.id}`);
    body = body.replace(MERMAID_RE, (_m, code: string) => `\n<div class="diagram" data-mmd="${hash(code)}"></div>\n`);

    const toc: WikiPage['toc'] = [];
    const links = new Set<string>();
    const used = new Map<string, number>();
    const md = new Marked({ gfm: true, breaks: false });
    md.use({
      walkTokens(token) {
        if (token.type !== 'link' && token.type !== 'image') return;
        const t = token as Tokens.Link | Tokens.Image;
        const href = t.href ?? '';
        if (/^(https?:|mailto:|data:)/i.test(href)) return;
        if (href.startsWith('#')) { t.href = `#p=${encodeURIComponent(p.id)}&a=${encodeURIComponent(slug(decodeURIComponent(href.slice(1))))}`; return; }
        const [file, anchor] = href.split('#');
        let abs: string;
        try { abs = path.resolve(dir, decodeURI(file)); } catch { return; }
        if (token.type === 'image') {
          const inHub = !path.relative(o.hubDir, abs).startsWith('..');
          if (!fs.existsSync(abs)) warnings.push(`이미지 없음: ${p.id} → ${href}`);
          if (inHub) { const r = path.relative(o.hubDir, abs).replace(/\\/g, '/'); images.add(r); t.href = encodeURI(r); }
          else t.href = encodeURI(path.relative(outDir, abs).replace(/\\/g, '/'));
          return;
        }
        const target = idByFile.get(abs.toLowerCase());
        if (target) { links.add(target); t.href = `#p=${encodeURIComponent(target)}${anchor ? `&a=${encodeURIComponent(slug(anchor))}` : ''}`; return; }
        if (!o.filter && !fs.existsSync(abs)) warnings.push(`깨진 링크: ${p.id} → ${href}`);
        // 위키 밖 문서(01~05 저장소 원본) → 상대경로 유지 (저장소를 함께 받은 경우에만 열림)
        (t as any).ext = true;
        t.href = encodeURI(path.relative(outDir, abs).replace(/\\/g, '/')) + (anchor ? `#${anchor}` : '');
      },
      renderer: {
        heading({ tokens, depth }) {
          const text = this.parser.parseInline(tokens);
          let id = slug(text);
          const n = used.get(id) ?? 0; used.set(id, n + 1); if (n) id = `${id}-${n}`;
          if (depth <= 3) toc.push({ level: depth, id, text: text.replace(/<[^>]+>/g, '') });
          return `<h${depth} id="${p.id}::${id}" data-a="${id}">${text}</h${depth}>\n`;
        },
        link(tok) {
          const text = this.parser.parseInline(tok.tokens);
          const ext = (tok as any).ext;
          return `<a href="${tok.href}"${ext ? ' class="ext" title="저장소 원본 문서 (위키 밖)"' : ''}${/^https?:/.test(tok.href) ? ' target="_blank" rel="noopener"' : ''}>${text}${ext ? ' <span class="ext-mark">↗</span>' : ''}</a>`;
        },
        image(tok) { return `<figure class="shot"><img src="${tok.href}" alt="${escHtml(tok.text)}" loading="lazy" onclick="zoom(this)"><figcaption>${escHtml(tok.text)}</figcaption></figure>`; },
        table(tok) {
          const head = tok.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</th>`).join('');
          const rows = tok.rows.map((r) => `<tr>${r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`).join('');
          return `<div class="tbl"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
        },
      },
    });
    let html = md.parse(body) as string;
    html = html.replace(/<div class="diagram" data-mmd="(\w+)"><\/div>/g, (_m, h: string) => {
      const svg = svgs.get(h) ?? '';
      if (!svg || svg.startsWith('ERR:')) { warnings.push(`도식 오류: ${p.id} — ${svg.slice(4, 120)}`); return `<div class="diagram err">도식을 그리지 못했습니다: ${escHtml(svg.slice(4, 200))}<pre>${escHtml(codes.get(h) ?? '')}</pre></div>`; }
      return `<div class="diagram">${svg}</div>`;
    });
    html = html.replace(/<p>(✅|❌|⚠️|ℹ️)/g, '<p class="note">$1');
    const text = (title + ' ' + body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').replace(/[#|*_>`[\]()-]/g, ' ')).replace(/\s+/g, ' ').toLowerCase().slice(0, 6000);
    pages.push({ id: p.id, file: p.f, title, fm: p.fm, body, html, text, toc, links: [...links], images: [], diagramFirst });
  }

  // 연관 페이지: 명시(related) + 같은 프로세스·화면·시나리오 태그 + 역참조
  const byId = new Map(pages.map((p) => [p.id, p]));
  const back = new Map<string, Set<string>>();
  for (const p of pages) for (const l of p.links) { if (!back.has(l)) back.set(l, new Set()); back.get(l)!.add(p.id); }
  const rel = (p: WikiPage) => {
    const explicit = arr(p.fm.related).map((r) => idByFile.get(path.resolve(path.dirname(p.file), r).toLowerCase())).filter((x): x is string => !!x && x !== p.id);
    const tagged = (k: string) => pages.filter((q) => q.id !== p.id && arr(q.fm[k]).some((v) => arr(p.fm[k]).includes(v)) || (k === 'process' && q.fm.bp && arr(p.fm.process).includes(q.fm.bp) && q.id !== p.id) || (k === 'screen' && q.fm.scr && arr(p.fm.screen).includes(q.fm.scr) && q.id !== p.id)).map((q) => q.id);
    return {
      explicit: [...new Set(explicit)],
      process: [...new Set(tagged('process'))].filter((x) => !explicit.includes(x)).slice(0, 15),
      screen: [...new Set(tagged('screen'))].filter((x) => !explicit.includes(x)).slice(0, 15),
      back: [...(back.get(p.id) ?? [])].filter((x) => !explicit.includes(x)).slice(0, 15),
    };
  };

  // 목차 트리
  type Node = { name: string; children: Map<string, Node>; pages: WikiPage[] };
  const tree: Node = { name: '', children: new Map(), pages: [] };
  for (const p of pages) {
    const segs = p.id.split('/'); segs.pop();
    let n = tree;
    for (const s of segs) { if (!n.children.has(s)) n.children.set(s, { name: s, children: new Map(), pages: [] }); n = n.children.get(s)!; }
    n.pages.push(p);
  }
  const folderLabel = (s: string) => s.replace(/^(\d+(?:\.\d+)*)_/, (_m, n: string) => `${n}. `).replace(/_/g, ' ');
  const pageLabel = (p: WikiPage) => p.title;
  const navHtml = (n: Node, depth: number): string => {
    const items = [
      ...n.pages.map((p) => `<li><a class="nav-page" data-id="${escHtml(p.id)}" href="#p=${encodeURIComponent(p.id)}">${escHtml(pageLabel(p))}</a></li>`),
      ...[...n.children.values()].sort((a, b) => natural(a.name, b.name)).map((c) => `<li class="folder${depth === 0 ? ' top' : ''}"><details${depth < 1 ? ' open' : ''}><summary>${escHtml(folderLabel(c.name))}</summary><ul>${navHtml(c, depth + 1)}</ul></details></li>`),
    ];
    return items.join('');
  };

  const data = pages.map((p) => ({
    id: p.id, title: p.title, crumbs: p.id.split('/').slice(0, -1).map(folderLabel),
    tags: TAG_KINDS.flatMap(([k, label]) => arr(p.fm[k]).map((v) => ({ k, label, v, name: tagName(k, v), home: tagHome[k]?.[v] ?? '' }))),
    toc: p.toc.filter((t) => t.level === 2 || t.level === 3), rel: rel(p), text: p.text, updated: p.fm.updated ?? '',
  }));
  const titles = Object.fromEntries(pages.map((p) => [p.id, p.title]));
  const articles = pages.map((p) => `<article id="art-${escHtml(p.id)}" data-id="${escHtml(p.id)}" hidden>${p.html}</article>`).join('\n');
  const generated = new Date();
  const stamp = `${generated.getFullYear()}-${String(generated.getMonth() + 1).padStart(2, '0')}-${String(generated.getDate()).padStart(2, '0')} ${String(generated.getHours()).padStart(2, '0')}:${String(generated.getMinutes()).padStart(2, '0')}`;

  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(o.siteTitle ?? '테스트 통합관리')}</title>
<style>${CSS}</style>
</head>
<body>
<header class="top">
  <button class="menu-btn" aria-label="목차 열기/닫기" onclick="document.body.classList.toggle('nav-open')">☰</button>
  <div class="brand">${escHtml(o.siteTitle ?? '테스트 통합관리')}</div>
  <div class="doc-head"><div class="crumbs" id="crumbs"></div><h1 id="docTitle">문서</h1></div>
  <div class="gen">생성 ${stamp}${o.note ? ` · ${escHtml(o.note)}` : ''}</div>
</header>
<div class="wrap">
  <nav class="left" aria-label="문서 목차">
    <div class="search"><input id="q" type="search" placeholder="문서 검색 (제목·본문)" aria-label="문서 검색"></div>
    <ul id="results" class="results" hidden></ul>
    <ul class="tree" id="tree">${navHtml(tree, 0)}</ul>
  </nav>
  <main class="center" id="main">
    <div class="tags" id="tags"></div>
    <div id="articles">${articles}</div>
    <section id="tagview" hidden></section>
  </main>
  <aside class="right" aria-label="연관 페이지">
    <div id="toc"></div>
    <div id="rel"></div>
  </aside>
</div>
<div id="zoom" class="zoom" hidden onclick="this.hidden=true"><img alt=""></div>
<script>
const PAGES=${JSON.stringify(data).replace(/</g, '\\u003c')};
const TITLES=${JSON.stringify(titles).replace(/</g, '\\u003c')};
${JS}
</script>
</body>
</html>`;
  ensureDir(outDir);
  fs.writeFileSync(o.outFile, html);

  // 내보내기: 참조 이미지 복사
  if (o.copyImagesTo) for (const r of images) {
    const src = path.join(o.hubDir, r);
    if (!fs.existsSync(src)) continue;
    const dst = path.join(o.copyImagesTo, r);
    ensureDir(path.dirname(dst));
    fs.copyFileSync(src, dst);
  }
  return { file: o.outFile, pages: pages.length, warnings, images: [...images] };
}

const CSS = `
:root{--bg:#f6f7f9;--fg:#1f2328;--muted:#5b6570;--line:#d8dde3;--acc:#1f6feb;--acc-bg:#e8f0fe;--card:#fff;--ok:#1a7f37;--bad:#cf222e;--warn:#9a6700}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font-family:"Malgun Gothic","맑은 고딕","Apple SD Gothic Neo",system-ui,sans-serif;color:var(--fg);background:var(--bg);font-size:15px;line-height:1.65}
header.top{position:fixed;top:0;left:0;right:0;height:64px;display:flex;align-items:center;gap:16px;padding:0 18px;background:#0f2742;color:#fff;z-index:20;box-shadow:0 1px 4px rgba(0,0,0,.2)}
.brand{font-weight:700;white-space:nowrap;min-width:262px;font-size:15px;opacity:.95}
.doc-head{flex:1;min-width:0}.doc-head h1{margin:0;font-size:20px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.crumbs{font-size:12px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gen{font-size:12px;opacity:.7;white-space:nowrap}
.menu-btn{display:none;background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:6px;font-size:18px;padding:2px 9px;cursor:pointer}
.wrap{display:grid;grid-template-columns:290px minmax(0,1fr) 270px;gap:0;padding-top:64px;height:100%}
nav.left,aside.right{position:sticky;top:64px;height:calc(100vh - 64px);overflow:auto;padding:14px 12px;background:#fff;border-right:1px solid var(--line)}
aside.right{border-right:0;border-left:1px solid var(--line);font-size:13.5px}
.search input{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;font:inherit;font-size:14px}
ul.tree,ul.tree ul,ul.results{list-style:none;margin:0;padding:0}
ul.tree ul{padding-left:12px;border-left:1px dashed var(--line);margin-left:6px}
ul.tree li{margin:1px 0}
ul.tree summary{cursor:pointer;font-weight:600;padding:4px 4px;border-radius:6px;color:#24292f;list-style-position:inside}
li.folder.top>details>summary{font-size:15px;color:#0f2742;margin-top:8px}
a.nav-page,ul.results a{display:block;padding:3px 8px;border-radius:6px;color:#24292f;text-decoration:none;font-size:14px}
a.nav-page:hover,ul.results a:hover{background:#f0f3f6}
a.nav-page.active{background:var(--acc-bg);color:var(--acc);font-weight:700}
ul.results{margin:10px 0}ul.results li small{display:block;color:var(--muted);font-size:12px;padding:0 8px 4px}
main.center{padding:18px 34px 80px;min-width:0}
article{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:22px 30px;max-width:1180px;margin:0 auto}
article h2{font-size:20px;border-bottom:2px solid #e6eaef;padding-bottom:6px;margin-top:34px;scroll-margin-top:80px}
article h3{font-size:17px;margin-top:24px;scroll-margin-top:80px}article h4{scroll-margin-top:80px}
article h2:first-child{margin-top:4px}
article a{color:var(--acc)}a.ext{color:#57606a}.ext-mark{font-size:11px}
.tbl{overflow-x:auto;margin:12px 0}
table{border-collapse:collapse;width:100%;font-size:14px;background:#fff}
th,td{border:1px solid var(--line);padding:6px 10px;vertical-align:top;text-align:left}
th{background:#f3f5f8;font-weight:700;white-space:nowrap}
tr:nth-child(even) td{background:#fbfcfd}
code{background:#f0f3f6;padding:1px 5px;border-radius:4px;font-size:13px}
pre{background:#f6f8fa;border:1px solid var(--line);border-radius:8px;padding:12px;overflow:auto;font-size:13px}
blockquote{margin:12px 0;padding:8px 14px;border-left:4px solid var(--acc);background:#f4f8ff;color:#30363d;border-radius:0 8px 8px 0}
.diagram{margin:14px 0 20px;padding:14px;border:1px solid var(--line);border-radius:10px;background:#fff;text-align:center;overflow-x:auto}
.diagram svg{max-width:100%;height:auto}
.diagram.err{text-align:left;color:var(--bad);font-size:13px}
figure.shot{margin:14px 0;text-align:center}figure.shot img{max-width:100%;border:1px solid var(--line);border-radius:8px;cursor:zoom-in;box-shadow:0 1px 3px rgba(0,0,0,.08)}
figure.shot figcaption{font-size:12.5px;color:var(--muted);margin-top:4px}
.tags{max-width:1180px;margin:0 auto 10px;display:flex;flex-wrap:wrap;gap:6px}
.tag{display:inline-flex;align-items:center;gap:4px;border:1px solid #c9d4e3;background:#fff;border-radius:999px;padding:2px 10px;font-size:12.5px;color:#24292f;cursor:pointer;text-decoration:none}
.tag b{color:var(--muted);font-weight:600}
.tag.type{background:#0f2742;color:#fff;border-color:#0f2742}.tag.type b{color:#b9c7d8}
.tag.process{border-color:#8fb3ff}.tag.screen{border-color:#9fd3b0}.tag.scenario{border-color:#e7c07a}
aside h4{margin:12px 0 6px;font-size:12.5px;color:var(--muted);text-transform:none;letter-spacing:.02em}
aside ul{list-style:none;margin:0 0 6px;padding:0}aside li a{display:block;padding:3px 6px;border-radius:6px;color:#24292f;text-decoration:none}
aside li a:hover{background:#f0f3f6}aside li.l3 a{padding-left:18px;color:var(--muted)}
aside .empty{color:var(--muted);font-size:12.5px;padding:0 6px}
#tagview{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 30px;max-width:1180px;margin:0 auto}
.note{background:#fff8e6;border:1px solid #f0d58c;border-radius:8px;padding:8px 12px}
.zoom{position:fixed;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;z-index:50;cursor:zoom-out}
.zoom img{max-width:96vw;max-height:94vh;background:#fff}
.zoom[hidden]{display:none}
@media (max-width:1280px){.wrap{grid-template-columns:260px minmax(0,1fr)}aside.right{display:none}.brand{min-width:0}}
@media (max-width:860px){.wrap{grid-template-columns:1fr}nav.left{display:none;position:fixed;top:64px;left:0;width:300px;z-index:30;box-shadow:2px 0 8px rgba(0,0,0,.15)}body.nav-open nav.left{display:block}.menu-btn{display:block}.gen{display:none}main.center{padding:14px}article{padding:16px}}
@media print{header.top,nav.left,aside.right,.tags{display:none}.wrap{display:block;padding:0}article{border:0}}
`;

const JS = `
const byId=Object.fromEntries(PAGES.map(p=>[p.id,p]));
const $=s=>document.querySelector(s);
function link(id){return '#p='+encodeURIComponent(id)}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function parse(){const h=location.hash.slice(1);const o={};h.split('&').forEach(kv=>{const i=kv.indexOf('=');if(i>0)o[kv.slice(0,i)]=decodeURIComponent(kv.slice(i+1))});return o}
function relList(title,ids){if(!ids||!ids.length)return '';return '<h4>'+title+'</h4><ul>'+ids.filter(i=>byId[i]).map(i=>'<li><a href="'+link(i)+'">'+esc(TITLES[i])+'</a></li>').join('')+'</ul>'}
function show(){
  const o=parse();
  document.querySelectorAll('article').forEach(a=>a.hidden=true);
  const tv=$('#tagview');
  if(o.tag){
    const [k,v]=[o.tag.slice(0,o.tag.indexOf(':')),o.tag.slice(o.tag.indexOf(':')+1)];
    const hits=PAGES.filter(p=>p.tags.some(t=>t.k===k&&t.v===v));
    const name=(hits[0]&&hits[0].tags.find(t=>t.k===k&&t.v===v)||{}).name||v;
    const label=(hits[0]&&hits[0].tags.find(t=>t.k===k)||{}).label||k;
    $('#docTitle').textContent=label+' : '+name;$('#crumbs').textContent='태그로 모아보기';$('#tags').innerHTML='';
    tv.hidden=false;tv.innerHTML='<p>이 태그가 붙은 문서 '+hits.length+'건</p><ul>'+hits.map(p=>'<li><a href="'+link(p.id)+'">'+esc(p.title)+'</a> <small style="color:#5b6570">'+esc(p.crumbs.join(' › '))+'</small></li>').join('')+'</ul>';
    $('#toc').innerHTML='';$('#rel').innerHTML='';document.title=name;return;
  }
  tv.hidden=true;
  const id=byId[o.p]?o.p:PAGES[0].id;const p=byId[id];
  const art=document.getElementById('art-'+id);art.hidden=false;
  $('#docTitle').textContent=p.title;document.title=p.title;
  $('#crumbs').textContent=p.crumbs.join(' › ')+(p.updated?'  ·  갱신 '+p.updated:'');
  $('#tags').innerHTML=p.tags.map(t=>'<a class="tag '+t.k+'" href="#tag='+encodeURIComponent(t.k+':'+t.v)+'" title="같은 태그 문서 모아보기"><b>'+esc(t.label)+'</b>'+esc(t.name)+'</a>').join('');
  $('#toc').innerHTML=p.toc.length?'<h4>이 문서의 구성</h4><ul>'+p.toc.map(t=>'<li class="l'+t.level+'"><a href="#p='+encodeURIComponent(id)+'&a='+encodeURIComponent(t.id)+'">'+esc(t.text)+'</a></li>').join('')+'</ul>':'';
  const r=p.rel;const homes=p.tags.filter(t=>t.home&&t.home!==id).map(t=>t.home);
  const relHtml=relList('관련 문서',[...new Set([...r.explicit,...homes])])+relList('같은 업무프로세스',r.process)+relList('같은 대상화면',r.screen)+relList('이 문서를 참조하는 문서',r.back);
  $('#rel').innerHTML=relHtml||'<h4>연관 페이지</h4><div class="empty">연관 페이지가 없습니다.</div>';
  document.querySelectorAll('a.nav-page').forEach(a=>{const on=a.dataset.id===id;a.classList.toggle('active',on);if(on){let d=a.closest('details');while(d){d.open=true;d=d.parentElement.closest('details')}}});
  if(o.a){const h=document.getElementById(id+'::'+o.a);if(h){h.scrollIntoView();return}}
  window.scrollTo(0,0);document.body.classList.remove('nav-open');
}
function zoom(img){const z=$('#zoom');z.querySelector('img').src=img.src;z.hidden=false}
$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();const r=$('#results');const t=$('#tree');
  if(!q){r.hidden=true;t.hidden=false;return}
  const hits=PAGES.filter(p=>p.title.toLowerCase().includes(q)||p.text.includes(q)).slice(0,60);
  r.innerHTML=hits.length?hits.map(p=>'<li><a href="'+link(p.id)+'">'+esc(p.title)+'</a><small>'+esc(p.crumbs.join(' › '))+'</small></li>').join(''):'<li><small>검색 결과가 없습니다.</small></li>';
  r.hidden=false;t.hidden=true});
window.addEventListener('hashchange',show);show();
`;
