import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the CCommand SaaS dashboard", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="zh-CN">/i);
  assert.match(html, /<title>CCommand — Codex Task Hub<\/title>/i);
  assert.match(html, /<main class="app-shell[^\"]*has-detail/i);
  assert.match(html, /aria-label="主导航"/i);
  assert.match(html, /aria-label="搜索任务"/i);
  assert.match(html, /任务看板/);
  assert.match(html, /运行记录/);
  assert.match(html, /审批中心/);
  assert.match(html, /成本统计/);
  assert.match(html, /重构 Codex 任务看板/);
  assert.match(html, /接入 App Server 事件流/);
  assert.match(html, /新建任务/);
  assert.match(html, /<meta[^>]+property="og:image"[^>]+command-codex-task-hub[^>]+og\.png/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/i);
});

test("uses modular task-hub architecture and production metadata", async () => {
  const [page, layout, packageJson, css, hook, board, drawer, views] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/hooks/use-task-hub.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/board/TaskBoard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/board/TaskDetailDrawer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/views/index.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<AppShell/);
  assert.match(page, /useTaskHub\(\)/);
  assert.match(page, /<ApprovalCenter/);
  assert.match(hook, /window\.localStorage/);
  assert.match(hook, /const moveTask/);
  assert.match(board, /onDrop/);
  assert.match(board, /kanban-board/);
  assert.match(drawer, /ConfirmDialog/);
  assert.match(drawer, /drawer-tabs/);
  assert.match(views, /export function RunHistory/);
  assert.match(views, /export function CostAnalytics/);
  assert.match(layout, /CCommand — Codex Task Hub/);
  assert.match(layout, /openGraph:/);
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.doesNotMatch(page, /SkeletonPreview|_sites-preview/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL(".openai/hosting.json", projectRoot));
});
