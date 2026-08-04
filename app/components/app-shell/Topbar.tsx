"use client";

import type { AppView } from "../../types/task";
import { IconButton, Input } from "../ui";

const viewLabels: Record<AppView, string> = { board: "任务看板", runs: "运行记录", approvals: "审批中心", changes: "代码变更", costs: "成本统计" };

export function Topbar({ project, activeView, query, theme, onQueryChange, onThemeToggle, onMenu, onNotify }: { project: string; activeView: AppView; query: string; theme: "light" | "dark"; onQueryChange: (value: string) => void; onThemeToggle: () => void; onMenu: () => void; onNotify: () => void }) {
  return <header className="topbar">
    <div className="topbar-context"><IconButton label="打开导航" icon="menu" className="mobile-menu-button" onClick={onMenu} /><div className="breadcrumbs"><span>项目</span><b>/</b><strong>{project}</strong><b>/</b><span>{viewLabels[activeView]}</span></div></div>
    <div className="topbar-actions"><Input icon="search" className="global-search" aria-label="全局搜索" placeholder="搜索任务、运行和文件…" value={query} onChange={(event) => onQueryChange(event.target.value)} /><kbd className="shortcut">⌘ K</kbd><IconButton label={theme === "light" ? "切换到深色模式" : "切换到浅色模式"} icon={theme === "light" ? "moon" : "sun"} onClick={onThemeToggle} /><div className="notification-button"><IconButton label="查看通知" icon="bell" onClick={onNotify} /><i /></div><button className="topbar-avatar" aria-label="用户菜单">HY</button></div>
  </header>;
}
