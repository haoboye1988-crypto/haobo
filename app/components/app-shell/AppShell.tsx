"use client";

import type { ReactNode } from "react";
import type { AppView } from "../../types/task";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell({ children, detail, state }: { children: ReactNode; detail?: ReactNode; state: {
  collapsed: boolean; mobileOpen: boolean; activeView: AppView; pendingApprovals: number; workspace: string; project: string; query: string; theme: "light" | "dark";
  onCollapse: () => void; onMobileClose: () => void; onMobileOpen: () => void; onNavigate: (view: AppView) => void; onWorkspaceChange: (value: string) => void; onProjectChange: (value: string) => void; onQueryChange: (value: string) => void; onThemeToggle: () => void; onAction: (message: string) => void;
} }) {
  return <main className={`app-shell ${state.collapsed ? "sidebar-is-collapsed" : ""} ${detail ? "has-detail" : ""}`}>
    <Sidebar collapsed={state.collapsed} mobileOpen={state.mobileOpen} activeView={state.activeView} pendingApprovals={state.pendingApprovals} workspace={state.workspace} project={state.project} onCollapse={state.onCollapse} onMobileClose={state.onMobileClose} onNavigate={state.onNavigate} onWorkspaceChange={state.onWorkspaceChange} onProjectChange={state.onProjectChange} onAction={state.onAction} />
    <section className="application"><Topbar project={state.project} activeView={state.activeView} query={state.query} theme={state.theme} onQueryChange={state.onQueryChange} onThemeToggle={state.onThemeToggle} onMenu={state.onMobileOpen} onNotify={() => state.onAction("你有 3 条未读通知")} /><div className="page-scroll">{children}</div></section>
    {detail}
  </main>;
}
