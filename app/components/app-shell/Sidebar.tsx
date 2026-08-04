"use client";

import { projects, workspaces } from "../../data/mock-data";
import type { AppView } from "../../types/task";
import { Badge, Button, Icon, IconButton, Select } from "../ui";

const navigation: { id: AppView; label: string; icon: string }[] = [
  { id: "board", label: "任务看板", icon: "board" },
  { id: "runs", label: "运行记录", icon: "runs" },
  { id: "approvals", label: "审批中心", icon: "approvals" },
  { id: "changes", label: "代码变更", icon: "changes" },
  { id: "costs", label: "成本统计", icon: "costs" },
];

export function Sidebar({ collapsed, mobileOpen, activeView, pendingApprovals, workspace, project, onCollapse, onMobileClose, onNavigate, onWorkspaceChange, onProjectChange, onAction }: {
  collapsed: boolean; mobileOpen: boolean; activeView: AppView; pendingApprovals: number; workspace: string; project: string;
  onCollapse: () => void; onMobileClose: () => void; onNavigate: (view: AppView) => void; onWorkspaceChange: (value: string) => void; onProjectChange: (value: string) => void; onAction: (message: string) => void;
}) {
  const selectView = (view: AppView) => { onNavigate(view); onMobileClose(); };
  return <>
    <button className={`mobile-overlay ${mobileOpen ? "visible" : ""}`} aria-label="关闭导航" onClick={onMobileClose} />
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="brand-row"><div className="brand-lockup"><span className="brand-mark">C</span><span className="brand-copy"><strong>CCommand</strong><small>Codex Task Hub</small></span></div><IconButton label={collapsed ? "展开侧边栏" : "折叠侧边栏"} icon={collapsed ? "arrow" : "menu"} onClick={onCollapse} /></div>
      <div className="workspace-switcher"><span className="section-eyebrow">工作区</span><Select label="切换工作区" value={workspace} onChange={(event) => onWorkspaceChange(event.target.value)}>{workspaces.map((item) => <option key={item}>{item}</option>)}</Select></div>
      <nav className="primary-nav" aria-label="主导航">{navigation.map((item) => <button key={item.id} className={`nav-link ${activeView === item.id ? "active" : ""}`} onClick={() => selectView(item.id)} aria-current={activeView === item.id ? "page" : undefined}><Icon name={item.icon} /><span>{item.label}</span>{item.id === "approvals" && pendingApprovals > 0 && <Badge tone="warning">{pendingApprovals}</Badge>}</button>)}</nav>
      <section className="project-section"><div className="section-heading"><span>项目</span><IconButton label="新建项目" icon="plus" onClick={() => onAction("项目创建功能将在后端接入后开放")} /></div><div className="project-list">{projects.map((item, index) => <button key={item} className={`project-link ${project === item ? "active" : ""}`} onClick={() => onProjectChange(item)}><span className={`project-avatar project-${index + 1}`}>{item.slice(0, 1).toUpperCase()}</span><span>{item}</span>{project === item && <i />}</button>)}</div><Button variant="ghost" icon="plus" className="new-project" onClick={() => onAction("项目创建功能将在后端接入后开放")}>新建项目</Button></section>
      <div className="sidebar-spacer" />
      <div className="usage-card"><div><span>本周使用量</span><strong>68%</strong></div><div className="usage-meter"><i /></div><small>6.8 小时 / 10 小时</small></div>
      <button className="nav-link settings-link" onClick={() => onAction("设置面板将在下一版本开放")}><Icon name="settings" /><span>设置</span></button>
      <button className="user-card" onClick={() => onAction("当前登录：Haobo Ye")}><span className="user-avatar">HY</span><span className="user-copy"><strong>Haobo Ye</strong><small>haobo@example.com</small></span><Icon name="more" /></button>
    </aside>
  </>;
}
